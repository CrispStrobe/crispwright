// SPDX-License-Identifier: BSD-3-Clause
// Translates the JavaScript that pinned PXT emits for its simulator (binary.js) to C.
//
// PXT's simulator output is three-address code in a small, fixed set of statement forms.
// Every form accepted here is spelled out; anything else is refused by name.
import {createHash} from 'node:crypto';
import {readFileSync} from 'node:fs';
import {createRequire} from 'node:module';

const guiRequire = createRequire(new URL('../../../../packages/scratch-gui/package.json', import.meta.url));
const ts = guiRequire('typescript');
const K = ts.SyntaxKind;

/** A construct of the compiled program that has no translation. */
export class CompiledProgramError extends Error {
  constructor(message) {
    super(message);
    this.name = 'CompiledProgramError';
  }
}
const refuse = message => { throw new CompiledProgramError(message); };
const show = node => node.getText().replace(/\s+/g, ' ').slice(0, 160);

const MAX_ARGS = 23;
// Frame properties with their own C field; every other property of `s` is a local variable.
const FRAME_FIELDS = new Set(['pc', 'r0', 'retval', 'fn', 'parent', 'depth', 'callLocIdx', 'lambdaArgs', 'caps',
  'stage2Call', 'overwrittenPC', 'argL', 'threadId', 'tryFrame', 'handlerFrame', 'handlerPC', 'hasThrownValue',
  'thrownValue', 'lastBrkId']);
const CONTEXT = new Set(['runtime', 'oops', 'doNothing', 'pxsim', 'globals', 'maybeYield', 'setupDebugger',
  'isBreakFrame', 'breakpoint', 'trace', 'checkStack', 'leave', 'checkResumeConsumed', 'setupResume', 'setupLambda',
  'checkSubtype', 'failedCast', 'buildResume', 'mkVTable', 'bind', 'leaveAccessor']);

let shimArities;
/** Function names and argument counts declared in shims.h. */
const shims = () => {
  if (!shimArities) {
    shimArities = new Map();
    const text = readFileSync(new URL('shims.h', import.meta.url), 'utf8');
    for (const [, name, args] of text.matchAll(/^V px_(\w+)\(([^)]*)\);$/gm)) {
      shimArities.set(name, args === 'void' ? 0 : args.split(',').length);
    }
  }
  return shimArities;
};

const BINARY = new Map([
  [K.PlusToken, 'js_add'], [K.MinusToken, 'js_sub'], [K.AsteriskToken, 'js_mul'], [K.SlashToken, 'js_div'],
  [K.PercentToken, 'js_mod'], [K.AmpersandToken, 'js_and'], [K.BarToken, 'js_or'], [K.CaretToken, 'js_xor'],
  [K.LessThanLessThanToken, 'js_shl'], [K.GreaterThanGreaterThanToken, 'js_shr'],
  [K.GreaterThanGreaterThanGreaterThanToken, 'js_ushr']
]);
const COMPARE = new Map([
  [K.LessThanToken, 'js_lt'], [K.LessThanEqualsToken, 'js_le'], [K.GreaterThanToken, 'js_gt'],
  [K.GreaterThanEqualsToken, 'js_ge'], [K.EqualsEqualsToken, 'js_loose'], [K.ExclamationEqualsToken, '!js_loose'],
  [K.EqualsEqualsEqualsToken, 'js_strict'], [K.ExclamationEqualsEqualsToken, '!js_strict']
]);

const cString = text => `"${[...Buffer.from(text, 'utf8')].map(byte =>
  byte >= 32 && byte < 127 && byte !== 34 && byte !== 92 && byte !== 63
    ? String.fromCharCode(byte) : `\\${byte.toString(8).padStart(3, '0')}`).join('')}"`;
const numberBits = value => {
  const view = new DataView(new ArrayBuffer(8));
  view.setFloat64(0, value);
  return `UINT64_C(0x${view.getBigUint64(0).toString(16)})`;
};
const unwrap = node => {
  while (ts.isParenthesizedExpression(node)) node = node.expression;
  return node;
};

/** A function's text without the numbers PXT gives to names and call sites in one program. */
const shape = node => createHash('sha256').update(node.body.getText().replace(/___\d+|__P\d+|s\.callLocIdx = \d+;/g, '')
  .replace(/\s+/g, ' ')).digest('hex');
// Lines of C. One function in the corpus, a drawing block, has 87,000; optimizing it with its reads in place takes 4 GB.
const LARGE = 20000;
// helpers.sortHelper of the pinned PXT, and the comparison of sprites its scene gives to it.
const SORT = 'e317073ceb12d1ec4288cba3fd8c621cd307fab36f81f1978d7ea1718c110345';
const DRAW_ORDER = 'd5e1fe5ed976216472b5f35110f9d78547cd0e18357abdd44f04816a352c500b';

/** Generated C for one program. */
class Translator {
  constructor(source, id, locate) {
    this.file = ts.createSourceFile('binary.js', source, ts.ScriptTarget.Latest, true, ts.ScriptKind.JS);
    this.aliases = new Map();   // name -> path below pxsim
    this.functions = new Map(); // name -> {node, id, getter, locals, args}
    this.makers = new Map();    // X_mk -> {fn, locals, args}
    this.vtables = new Map();   // name -> object literal
    this.hex = new Map();       // name -> hex digits
    this.strings = new Map();
    this.symbols = new Map();
    this.methods = new Map();
    this.globals = new Map();
    this.config = [];
    this.title = '';
    this.id = id;
    this.locate = locate;
    this.temporaries = 0;
  }

  intern(map, key) {
    if (!map.has(key)) map.set(key, map.size);
    return map.get(key);
  }
  symbol(name) { return this.intern(this.symbols, name); }
  string(text) { return `STR(${this.intern(this.strings, text)})`; }
  global(name) { return `G[${this.intern(this.globals, name)}]`; }
  functionValue(name) { return `FNV(${this.functions.get(name).id})`; }

  // ---- top level ----
  program() {
    const statement = this.file.statements[0];
    if (this.file.statements.length !== 1 || !ts.isExpressionStatement(statement)) refuse('the program is not one function');
    const outer = unwrap(statement.expression);
    if (!ts.isFunctionExpression(outer)) refuse('the program is not one function');
    for (const node of outer.body.statements) {
      if (ts.isFunctionDeclaration(node)) this.declare(node);
    }
    for (const node of outer.body.statements) this.top(node);
    if (!this.main) refuse('the program has no entry point');
    const bodies = [...this.functions.values()].map(fn => this.functionBody(fn));
    const tables = this.tables();
    return [this.declarations(), tables, ...bodies].join('\n');
  }

  declare(node) {
    const name = node.name.text;
    if (!name.endsWith('_mk')) {
      const id = `fn_${name.replace(/[^\w]/g, '_')}`;
      this.functions.set(name, {node, name, id, getter: false, slots: new Map()});
      return;
    }
    const statements = node.body.statements;
    const literal = statements.length === 2 && ts.isReturnStatement(statements[1]) && statements[1].expression;
    if (statements[0].getText() !== 'checkStack(s.depth);' || !literal || !ts.isObjectLiteralExpression(literal)) {
      refuse(`frame constructor ${name}`);
    }
    const maker = {fn: null, locals: 0, args: 0};
    const fixed = {parent: 's', depth: 's.depth + 1', pc: '0', retval: 'undefined', r0: 'undefined',
      overwrittenPC: 'false', lambdaArgs: 'null'};
    for (const property of literal.properties) {
      const key = property.name.getText();
      const value = property.initializer.getText();
      if (key === 'fn') maker.fn = value === 'null' ? null : value;
      else if (key in fixed) { if (fixed[key] !== value) refuse(`frame constructor ${name}: ${key}`); }
      else if (value !== 'undefined') refuse(`frame constructor ${name}: ${key}`);
      else if (/^arg\d+$/.test(key)) maker.args = Math.max(maker.args, Number(key.slice(3)) + 1);
      else if (key !== 'argL') maker.locals++;
    }
    if (maker.args > MAX_ARGS) refuse(`a function with ${maker.args} arguments`);
    this.makers.set(name, maker);
  }

  top(node) {
    if (ts.isFunctionDeclaration(node)) return;
    if (ts.isReturnStatement(node)) {
      const name = node.expression?.getText();
      if (!this.functions.has(name)) refuse(`entry point ${show(node)}`);
      this.main = name;
      return;
    }
    if (ts.isVariableStatement(node)) {
      const [declaration] = node.declarationList.declarations;
      this.topVariable(declaration.name.text, declaration.initializer, node);
      return;
    }
    if (!ts.isExpressionStatement(node)) refuse(`top-level ${show(node)}`);
    const expression = node.expression;
    if (ts.isStringLiteral(expression) && expression.text === 'use strict') return;
    if (ts.isCallExpression(expression)) {
      const callee = expression.expression.getText();
      if (callee === 'ectx.setupYield' &&
        expression.arguments[0].getText().replace(/\s/g, '') === 'function(){yieldSteps=100;}') return;
      if (callee === 'pxsim.setTitle') { this.title = expression.arguments[0].text; return; }
      if (callee === 'pxsim.setConfigData') { this.setConfig(expression.arguments[0]); return; }
      if (callee === '__this.setupPerfCounters' && !expression.arguments[0].elements.length) return;
    }
    if (ts.isBinaryExpression(expression) && expression.operatorToken.kind === K.EqualsToken &&
      ts.isPropertyAccessExpression(expression.left)) {
      const owner = expression.left.expression.getText();
      const key = expression.left.name.text;
      if (owner === 'pxtrt' && key === 'mapKeyNames') return;
      if (this.functions.has(owner)) {
        if (key === 'info') {
          this.functions.get(owner).origin = this.locate?.(JSON.parse(expression.right.getText()));
          return;
        }
        if (key === 'continuations') return; // program counters for the debugger
        if (key === 'isGetter' && expression.right.kind === K.TrueKeyword) {
          this.functions.get(owner).getter = true;
          return;
        }
      }
    }
    refuse(`top-level ${show(node)}`);
  }

  topVariable(name, value, node) {
    const text = value.getText();
    if (text === `ectx.${name}` && CONTEXT.has(name)) return;
    if (text === 'runtime' && name === '__this') return;
    if (name === 'yieldSteps' && text === '1') return;
    if (/^pxsim(\.\w+)+$/.test(text)) { this.aliases.set(name, text.split('.').slice(1)); return; }
    if (ts.isCallExpression(value)) {
      const callee = value.expression.getText();
      if (callee === 'pxsim.BufferMethods.createBufferFromHex' && /^(?:[0-9a-f]{2})*$/.test(value.arguments[0].text)) {
        this.hex.set(name, value.arguments[0].text);
        return;
      }
      if (callee === 'mkVTable') { this.vtables.set(name, value.arguments[0]); return; }
      if (callee === 'setupDebugger') return;
    }
    refuse(`top-level ${show(node)}`);
  }

  setConfig(literal) {
    for (const property of literal.properties) {
      const value = Number(property.initializer.getText());
      if (!Number.isFinite(value)) refuse(`configuration value ${show(property)}`);
      this.config.push([Number(property.name.text), value]);
    }
  }

  // ---- functions ----
  functionBody(fn) {
    this.fn = fn;
    this.lastArgument = 0;
    const [first, reset, loop, ...rest] = fn.node.body.statements;
    if (rest.length || first?.getText() !== 'let r0 = s.r0, step = s.pc;' || reset?.getText() !== 's.pc = -1;' ||
      !loop || !ts.isWhileStatement(loop)) refuse(`function ${fn.name}`);
    const [guard, body, ...more] = loop.statement.statements;
    if (more.length || guard?.getText().replace(/\s+/g, ' ') !==
      'if (yieldSteps-- < 0 && maybeYield(s, step, r0) || runtime !== pxsim.runtime) return null;' ||
      !body || !ts.isSwitchStatement(body)) refuse(`function ${fn.name}`);
    const lines = [];
    for (const clause of body.caseBlock.clauses) {
      if (ts.isDefaultClause(clause)) {
        if (clause.statements.length !== 1 || clause.statements[0].getText() !== 'oops()') refuse(`function ${fn.name}`);
        lines.push('default: rt_unsupported("program counter");');
      } else {
        lines.push(`case ${clause.expression.getText()}:;`, ...this.statements(clause.statements));
      }
    }
    if (fn.getter) fn.read = this.reader(body.caseBlock.clauses, lines);
    if (/sortHelper/.test(fn.name) && shape(fn.node) === SORT) {
      const start = lines.findIndex(line => line.startsWith('if (s->has_lambda_args)'));
      lines.splice(start + 1, 0,
        `if (rt_sort_draw_order(s->a[0], s->a[1], ${this.symbol('z')}, ${this.symbol('id')})) return rt_leave(s, s->a[0]);`);
    }
    fn.drawOrder = /^scene_Scene_render_/.test(fn.name) && shape(fn.node) === DRAW_ORDER;
    const origin = fn.origin ? `// from ${fn.origin.line} ${JSON.stringify(fn.origin.file)}\n` : '';
    const large = lines.length > LARGE;
    const code = lines.join('\n');
    return `${origin}${large ? 'RT_LARGE ' : ''}static Frame *${fn.id}(Frame *s) {
V r0 = s->r0; int32_t step = s->pc; s->pc = -1;
V *L = rt_enter(s, LOCALS_${fn.id});
for (;;) {
if (rt_yield(s, step, r0)) return NULL;
switch (step) {
${large ? code.replace(/\b(?:js_truthy|rec_get|arr_has|px_Array__getAt)(?=\()/g, '$&_call') : code}
} } }${fn.read || ''}`;
  }

  /** The same getter as a plain C function, when it is one clause that only reads its object and calculates. */
  reader(clauses, lines) {
    if (clauses.length !== 2) return null;
    const statements = lines.slice(1, -1).filter(line => !line.startsWith('if (s->has_lambda_args)'));
    const last = /^return rt_leave_accessor\(s, (.*)\);$/.exec(statements.pop());
    if (!last || lines.length - statements.length !== 4) return null;
    const text = [...statements, `return ${last[1]};`].join('\n').replaceAll('s->a[0]', 'self');
    const calls = [...text.matchAll(/([\w>.-]+)\(/g)].map(match => match[1]);
    if (/\bs\b/.test(text) || !calls.every(name => /^(?:if|js_\w+|rt_subtype|rt_failed_cast|rec_get|v_num|v_int|v_bool|UINT64_C|px_Math__idiv)$/.test(name)) ||
      /rec_get\((?!self,)/.test(text)) return null;
    return `
static V read_${this.fn.id}(V self) {
V r0 = UNDEF; V L[${Math.max(1, this.fn.slots.size)}];
${text}
}`;
  }

  statements(nodes) {
    const lines = [];
    for (let i = 0; i < nodes.length; i++) {
      const read = this.propertyRead(nodes, i);
      if (read) i += 2;
      lines.push(read || this.statement(nodes[i]));
    }
    return lines;
  }

  /** Three statements that prepare a call of a property's getter and make it unless the property is a plain field. */
  propertyRead(nodes, i) {
    const made = /^s\.(tmp_\d+) = if_(\w+)_1_mk\(s\);$/.exec(nodes[i].getText());
    const given = made && nodes[i + 1] && ts.isExpressionStatement(nodes[i + 1]) && unwrap(nodes[i + 1].expression);
    if (!given || !ts.isBinaryExpression(given) || given.left.getText() !== `s.${made[1]}.arg0`) return null;
    const call = `s.${made[1]}`;
    const read = nodes[i + 2]?.getText().replace(/\s+/g, ' ');
    const found = read && /iface\[("(?:[^"\\]|\\.)*")\]/.exec(read);
    const pc = read && /s\.callLocIdx = (\d+); s\.pc = (\d+);/.exec(read);
    if (!found || !pc || given.right.getText().includes(call) || read !==
      `if (!${call}.arg0.vtable.iface) { s.retval = pxsim_pxtrt.mapGetByString(${call}.arg0, ${found[1]}); } else { ` +
      `${call}.fn = ${call}.arg0.vtable.iface[${found[1]}]; if (${call}.fn == null) { s.retval = ${call}.arg0.fields[${found[1]}]; } ` +
      `else if (!${call}.fn.isGetter) { s.retval = bind(${call}); } else { s.callLocIdx = ${pc[1]}; s.pc = ${pc[2]}; return ${call}; } }`) return null;
    const key = JSON.parse(found[1]);
    return `{ Frame *f = rt_property(s, ${this.value(given.right)}, ${this.symbol(key)}, ${this.string(key)}, ${pc[2]}); if (f) return f; }`;
  }

  statement(node) {
    if (ts.isBlock(node)) return `{ ${node.statements.map(child => this.statement(child)).join(' ')} }`;
    if (node.kind === K.EmptyStatement) return '';
    if (ts.isContinueStatement(node)) return 'continue;';
    if (ts.isIfStatement(node)) {
      const lambda = node.expression.getText() === 's.lambdaArgs';
      const condition = lambda ? 's->has_lambda_args' : this.condition(node.expression);
      const otherwise = node.elseStatement ? ` else ${this.statement(node.elseStatement)}` : '';
      return `if (${condition}) ${this.statement(node.thenStatement)}${otherwise}`;
    }
    if (ts.isReturnStatement(node)) return this.returned(node.expression);
    if (!ts.isExpressionStatement(node)) refuse(`statement ${show(node)}`);
    const expression = unwrap(node.expression);
    if (ts.isBinaryExpression(expression) && expression.operatorToken.kind === K.EqualsToken) {
      const special = this.frameAssignment(expression);
      if (special !== undefined) return special;
      return `${this.assignment(expression)};${this.unusedCall(expression)}`;
    }
    if (ts.isCallExpression(expression)) {
      const callee = expression.expression.getText();
      const args = expression.arguments;
      if (callee === 'setupLambda') {
        return `rt_setup_lambda(${this.frame(args[0])}, ${this.value(args[1])}, ${args[2] ? Number(args[2].text) : 0});`;
      }
      if (callee === 'setupResume' && args[0].getText() === 's') return `rt_setup_resume(s, ${Number(args[1].text)});`;
      const pending = /^\(function\(cb\) \{ ([\w.]+)\(\)\.then\(cb\) \}\)$/.exec(callee);
      const resume = pending && args.length === 1 && /^buildResume\(s, (\d+)\)$/.exec(args[0].getText());
      if (resume && pending[1] === 'pxsim.music._createSequencer') {
        return `rt_resume_after(s, ${resume[1]}, px_music__createSequencer());`;
      }
      if (callee === 'checkResumeConsumed') return 'rt_check_resume();';
      if (callee === 'failedCast') {
        const table = args[1] ? `VT_${this.table(args[1])}.name` : 'NULL';
        return `rt_failed_cast(${this.value(args[0])}, ${table});`;
      }
      if (callee === 'oops') return 'rt_unsupported("compiled path");';
      return `${this.value(expression)};`;
    }
    return refuse(`statement ${show(node)}`);
  }

  /** Assignments to a frame's own machinery, which have no value. */
  frameAssignment(node) {
    const left = unwrap(node.left);
    if (ts.isIdentifier(left) && left.text === 'step') return `step = ${Number(node.right.getText())};`;
    if (!ts.isPropertyAccessExpression(left)) return undefined;
    const owner = left.expression.getText();
    const key = left.name.text;
    if (owner === 's') {
      if (key === 'callLocIdx') return '';
      if (key === 'pc') return `s->pc = ${Number(node.right.getText())};`;
      if (key === 'lambdaArgs' && node.right.kind === K.NullKeyword) {
        return `s->has_lambda_args = 0; s->nargs = ${this.lastArgument};`;
      }
    }
    if (key === 'stage2Call' && node.right.kind === K.TrueKeyword) return `${this.frame(left.expression)}->stage2 = 1;`;
    return undefined;
  }

  /** PXT prepares a call for every property access; a plain field is read or written without making it. */
  unusedCall({left, right}) {
    const field = /^s\.(tmp_\d+)\.arg0\.fields\[/.exec(left.getText());
    const used = field || (left.getText() === 's.retval' && /\bs\.(tmp_\d+)\.arg0\b|\bbind\(s\.(tmp_\d+)\)/.exec(right.getText()));
    return used ? ` rt_drop_call(&${this.slot(used[1] || used[2])});` : '';
  }

  returned(expression) {
    if (!expression || expression.kind === K.NullKeyword) return 'return NULL;';
    const node = unwrap(expression);
    if (ts.isCallExpression(node)) {
      const callee = node.expression.getText();
      if (callee === 'leave') return `return rt_leave(s, ${this.value(node.arguments[1])});`;
      if (callee === 'leaveAccessor') return `return rt_leave_accessor(s, ${this.value(node.arguments[1])});`;
    }
    if (ts.isPropertyAccessExpression(node)) return `return ${this.frame(node)};`;
    return refuse(`return ${show(expression)}`);
  }

  // ---- expressions ----
  slot(name) {
    if (FRAME_FIELDS.has(name)) refuse(`frame property ${name}`);
    return `L[${this.intern(this.fn.slots, name)}]`;
  }

  argument(name) {
    const index = Number(name.slice(3));
    if (index >= MAX_ARGS) refuse(`argument ${index + 1} of a call`);
    return index;
  }

  /** A local variable that holds the frame of a call being prepared. */
  frame(node) {
    node = unwrap(node);
    if (!ts.isPropertyAccessExpression(node) || node.expression.getText() !== 's' || !/^tmp_\d+$/.test(node.name.text)) {
      refuse(`call frame ${show(node)}`);
    }
    return `as_frame(${this.slot(node.name.text)})`;
  }

  table(node) {
    if (!ts.isIdentifier(node) || !this.vtables.has(node.text)) refuse(`class ${show(node)}`);
    return node.text.replace(/[^\w]/g, '_');
  }

  /** Whether evaluating the node can change something another operand reads. */
  calls(node) {
    let found = false;
    const visit = child => {
      if (ts.isCallExpression(child) || (ts.isBinaryExpression(child) && child.operatorToken.kind === K.EqualsToken)) found = true;
      if (!found) ts.forEachChild(child, visit);
    };
    visit(node);
    return found;
  }

  /** Operands in order. C leaves the order open, so operands with calls are evaluated first into variables. */
  ordered(nodes, build) {
    const values = nodes.map(node => (typeof node === 'string' ? node : this.value(node)));
    if (nodes.filter(node => typeof node !== 'string' && this.calls(node)).length === 0 || nodes.length < 2) {
      return build(values);
    }
    const names = values.map(() => `t${this.temporaries++}`);
    return `({ ${values.map((value, i) => `V ${names[i]} = ${value};`).join(' ')} ${build(names)}; })`;
  }

  assignment(node) {
    const left = unwrap(node.left);
    const right = unwrap(node.right);
    if (ts.isElementAccessExpression(left)) {
      const target = unwrap(left.expression);
      if (ts.isPropertyAccessExpression(target) && target.name.text === 'fields' && ts.isStringLiteral(left.argumentExpression)) {
        const symbol = this.symbol(left.argumentExpression.text);
        return this.ordered([target.expression, right], ([object, value]) => `rec_set(${object}, ${symbol}, ${value})`);
      }
      refuse(`assignment ${show(node)}`);
    }
    return `(${this.place(left)} = ${this.value(right)})`;
  }

  place(left) {
    if (ts.isIdentifier(left) && left.text === 'r0') return 'r0';
    if (!ts.isPropertyAccessExpression(left)) refuse(`assignment to ${show(left)}`);
    const owner = left.expression.getText();
    const key = left.name.text;
    if (owner === 'globals') return this.global(key);
    if (owner === 's') {
      if (key === 'retval') return 's->retval';
      if (/^arg\d+$/.test(key)) {
        const index = this.argument(key);
        this.lastArgument = Math.max(this.lastArgument, index + 1);
        return `s->a[${index}]`;
      }
      return this.slot(key);
    }
    if (/^arg\d+$/.test(key)) return `${this.frame(left.expression)}->a[${this.argument(key)}]`;
    if (key === 'argL') return `${this.frame(left.expression)}->argL`;
    if (key === 'fn') return `${this.frame(left.expression)}->fn`;
    return refuse(`assignment to ${show(left)}`);
  }

  /** An expression used only for its truth. */
  condition(node) {
    node = unwrap(node);
    if (ts.isPrefixUnaryExpression(node) && node.operator === K.ExclamationToken) return `!(${this.condition(node.operand)})`;
    if (ts.isBinaryExpression(node)) {
      const kind = node.operatorToken.kind;
      if (kind === K.AmpersandAmpersandToken) return `(${this.condition(node.left)} && ${this.condition(node.right)})`;
      if (COMPARE.has(kind)) return this.comparison(node, kind);
    }
    if (ts.isPropertyAccessExpression(node)) {
      const key = node.name.text;
      if (key === 'vtable') return `(vt_of(${this.value(node.expression)}) != NULL)`;
      if (key === 'isGetter') return `fn_is_getter(${this.value(node.expression)})`;
      if (key === 'iface') {
        const table = unwrap(node.expression);
        if (ts.isPropertyAccessExpression(table) && table.name.text === 'vtable') return `vt_has_iface(${this.value(table.expression)})`;
      }
    }
    if (ts.isCallExpression(node) && node.expression.getText() === 'checkSubtype') {
      return `rt_subtype(${this.value(node.arguments[0])}, &VT_${this.table(node.arguments[1])})`;
    }
    return `js_truthy(${this.value(node)})`;
  }

  comparison(node, kind) {
    const nullish = operand => operand.kind === K.NullKeyword || (ts.isIdentifier(operand) && operand.text === 'undefined');
    const right = unwrap(node.right);
    if (nullish(right)) {
      const value = this.value(node.left);
      if (kind === K.EqualsEqualsToken) return `is_nullish(${value})`;
      if (kind === K.ExclamationEqualsToken) return `!is_nullish(${value})`;
      // Each caller supplies a condition, a function argument or an operand
      // of &&. An extra pair in if ((x == NULLV)) trips Clang's -Wparentheses-equality.
      if (kind === K.EqualsEqualsEqualsToken) return `${value} == ${this.value(right)}`;
      if (kind === K.ExclamationEqualsEqualsToken) return `(${value} != ${this.value(right)})`;
    }
    return this.ordered([node.left, node.right], ([a, b]) => `${COMPARE.get(kind)}(${a}, ${b})`);
  }

  value(node) {
    node = unwrap(node);
    switch (node.kind) {
      case K.NumericLiteral: return numberBits(Number(node.text));
      case K.StringLiteral: case K.NoSubstitutionTemplateLiteral: return this.string(node.text);
      case K.TrueKeyword: return 'TRUEV';
      case K.FalseKeyword: return 'FALSEV';
      case K.NullKeyword: return 'NULLV';
      case K.Identifier: return this.identifier(node);
      case K.PropertyAccessExpression: return this.property(node);
      case K.ElementAccessExpression: return this.element(node);
      case K.CallExpression: return this.call(node);
      case K.PrefixUnaryExpression: {
        if (node.operator === K.ExclamationToken) return `v_bool(${this.condition(node)})`;
        const operand = unwrap(node.operand);
        if (node.operator === K.MinusToken) {
          return ts.isNumericLiteral(operand) ? numberBits(-Number(operand.text)) : `js_neg(${this.value(operand)})`;
        }
        if (node.operator === K.TildeToken) return `js_not(${this.value(operand)})`;
        if (node.operator === K.PlusToken) return `js_plus(${this.value(operand)})`;
        return refuse(`expression ${show(node)}`);
      }
      case K.BinaryExpression: {
        const kind = node.operatorToken.kind;
        if (kind === K.EqualsToken) return this.assignment(node);
        if (COMPARE.has(kind)) return `v_bool(${this.comparison(node, kind)})`;
        if (BINARY.has(kind)) return this.ordered([node.left, node.right], ([a, b]) => `${BINARY.get(kind)}(${a}, ${b})`);
        return refuse(`expression ${show(node)}`);
      }
      default: return refuse(`expression ${show(node)}`);
    }
  }

  identifier(node) {
    const name = node.text;
    if (name === 'r0') return 'r0';
    if (name === 'undefined') return 'UNDEF';
    if (name === 'NaN') return numberBits(NaN);
    if (name === 'Infinity') return numberBits(Infinity);
    if (this.functions.has(name)) return this.functionValue(name);
    if (this.hex.has(name)) return `HEXV(${name.replace(/[^\w]/g, '_')})`;
    return refuse(`name ${name}`);
  }

  property(node) {
    const key = node.name.text;
    const owner = unwrap(node.expression);
    if (ts.isIdentifier(owner)) {
      if (owner.text === 'globals') return this.global(key);
      if (owner.text === 's') {
        if (key === 'retval') return 's->retval';
        if (/^arg\d+$/.test(key)) {
          const index = this.argument(key);
          return `s->a[${index}]`;
        }
        return this.slot(key);
      }
    }
    if (/^arg\d+$/.test(key)) return `${this.frame(owner)}->a[${this.argument(key)}]`;
    if (key === 'argL') return `${this.frame(owner)}->argL`;
    if (key === 'fn') return `${this.frame(owner)}->fn`;
    if (ts.isPropertyAccessExpression(owner) && owner.name.text === 'methods') {
      const table = unwrap(owner.expression);
      if (ts.isPropertyAccessExpression(table) && table.name.text === 'vtable') {
        return `vt_method(${this.value(table.expression)}, ${this.intern(this.methods, key)})`;
      }
    }
    if (['vtable', 'iface', 'isGetter'].includes(key)) return `v_bool(${this.condition(node)})`;
    return refuse(`property ${show(node)}`);
  }

  element(node) {
    const owner = unwrap(node.expression);
    const index = unwrap(node.argumentExpression);
    if (ts.isPropertyAccessExpression(owner)) {
      const key = owner.name.text;
      if (owner.expression.getText() === 's' && ts.isNumericLiteral(index)) {
        const number = Number(index.text);
        if (key === 'caps') return `rt_caps(s, ${number})`;
        if (key === 'lambdaArgs') return number < 3 ? `s->la[${number}]` : 'UNDEF';
      }
      if (ts.isStringLiteral(index)) {
        const symbol = this.symbol(index.text);
        if (key === 'fields') return `rec_get(${this.value(owner.expression)}, ${symbol})`;
        const table = unwrap(owner.expression);
        if (key === 'iface' && ts.isPropertyAccessExpression(table) && table.name.text === 'vtable') {
          return `vt_iface(${this.value(table.expression)}, ${symbol})`;
        }
      }
    }
    return refuse(`expression ${show(node)}`);
  }

  shimPath(node) {
    const names = [];
    while (ts.isPropertyAccessExpression(node)) {
      names.unshift(node.name.text);
      node = node.expression;
    }
    if (!ts.isIdentifier(node)) return null;
    if (node.text === 'pxsim') return names;
    return this.aliases.has(node.text) ? [...this.aliases.get(node.text), ...names] : null;
  }

  call(node) {
    const callee = node.expression;
    const text = callee.getText();
    if (this.makers.has(text)) {
      const maker = this.makers.get(text);
      if (maker.fn === null) return `rt_mk(s, NULLV, ${maker.locals}, ${maker.args})`;
      return `rt_mk(s, ${this.functionValue(maker.fn)}, LOCALS_${this.functions.get(maker.fn).id}, ${maker.args})`;
    }
    if (text === 'bind') return `rt_bind(${this.frame(node.arguments[0])})`;
    if (text === 'checkSubtype') return `v_bool(${this.condition(node)})`;
    const path = this.shimPath(callee);
    if (!path) return refuse(`call ${show(node)}`);
    const name = path.join('_');
    if (!shims().has(name)) refuse(`simulator function pxsim.${path.join('.')}`);
    if (name === 'pxtcore_mkClassInstance') return `px_${name}(v_int(TABLE_${this.table(node.arguments[0])}))`;
    const arity = shims().get(name);
    const used = [...node.arguments].slice(0, arity);
    if ([...node.arguments].slice(arity).some(argument => this.calls(argument))) refuse(`call ${show(node)}`);
    return this.ordered(used, values => {
      while (values.length < arity) values = [...values, 'UNDEF'];
      return `px_${name}(${values.join(', ')})`;
    });
  }

  // ---- data ----
  tables() {
    const lines = [];
    const names = [...this.vtables.keys()];
    const readers = names.map(name => {
      const fields = new Map(this.vtables.get(name).properties.map(property => [property.name.getText().replace(/^"|"$/g, ''),
        property.initializer]));
      return {id: name.replace(/[^\w]/g, '_'), fields};
    });
    const reference = node => {
      if (node.kind === K.NullKeyword) return 'NULLV';
      if (!ts.isIdentifier(node) || !this.functions.has(node.text)) refuse(`class member ${show(node)}`);
      return this.functionValue(node.text);
    };
    const known = new Set(['name', 'numFields', 'classNo', 'lastSubtypeNo', 'maxBgInstances', 'toStringMethod', 'methods', 'iface']);
    for (const {id, fields} of readers) {
      for (const key of fields.keys()) if (!known.has(key)) refuse(`class property ${key}`);
      const methods = new Map(fields.get('methods').properties.map(property => [
        this.intern(this.methods, property.name.text), reference(property.initializer)]));
      fields.methods = methods;
      fields.iface = fields.get('iface').properties.map(property => [this.symbol(property.name.text), reference(property.initializer)]);
      fields.id = id;
    }
    for (const {id, fields} of readers) {
      const iface = fields.iface.length ? fields.iface : [[0, 'UNDEF']];
      lines.push(`static const IfaceEntry IF_${id}[] = {${iface.map(([symbol, fn]) => `{${symbol}, ${fn}}`).join(', ')}};`);
      const methods = Array.from({length: Math.max(1, this.methods.size)}, (_, i) => fields.methods.get(i) ?? 'UNDEF');
      lines.push(`static const V ME_${id}[] = {${methods.join(', ')}};`);
      const number = key => Number(fields.get(key).getText());
      const toText = fields.has('toStringMethod') && fields.get('toStringMethod').kind !== K.NullKeyword &&
        fields.get('toStringMethod').getText() !== 'undefined' ? reference(fields.get('toStringMethod')) : 'UNDEF';
      lines.push(`static VTable VT_${id} = {${cString(fields.get('name').text)}, ${number('numFields')}, ${number('classNo')}, ` +
        `${number('lastSubtypeNo')}, ${toText}, ME_${id}, IF_${id}, ${fields.iface.length}, NULL};`);
    }
    lines.push(`static VTable *const vtables[] = {${readers.map(({id}) => `&VT_${id}`).join(', ') || 'NULL'}};`);
    lines.push(`static const char *const symbols[] = {${[...this.symbols.keys()].map(cString).join(', ') || '""'}};`);
    lines.push(`static const char *const global_names[] = {${[...this.globals.keys()].map(cString).join(', ') || '""'}};`);
    lines.push(`static const int32_t config_keys[] = {${this.config.map(([key]) => key).join(', ') || 0}};`);
    lines.push(`static const double config_values[] = {${this.config.map(([, value]) => value).join(', ') || 0}};`);
    lines.push(`const Program rt_program = {${cString(this.title)}, ${cString(this.id)}, G, ${this.globals.size}, global_names,
  symbols, ${this.symbols.size}, vtables, ${readers.length}, config_keys, config_values, ${this.config.length}, ${this.functionValue(this.main)}};`);
    return lines.join('\n');
  }

  declarations() {
    const lines = ['#include "runtime.h"',
      '#pragma GCC diagnostic ignored "-Wimplicit-fallthrough"',
      '#pragma GCC diagnostic ignored "-Wunused-variable"',
      '#pragma GCC diagnostic ignored "-Wunused-function"',
      '#pragma GCC diagnostic ignored "-Wunused-label"',
      '#define HEADER(kind) {kind, 0, 1, 0, 0, NULL}',
      '#define FNV(x) ((V)(uintptr_t)&object_##x + V_OBJECT)',
      '#define HEXV(x) ((V)(uintptr_t)&buffer_##x + V_OBJECT)',
      '#define STR(n) ((V)(uintptr_t)&string_##n + V_OBJECT)',
      '#define STRING(n, count, ...) static struct {Obj h; uint32_t len, hash, sym; uint16_t d[count + 1];} string_##n = ' +
        '{HEADER(K_STRING), count, 0, 0, {__VA_ARGS__}}'];
    lines.push(`static V G[${Math.max(1, this.globals.size)}];`);
    for (const [text, index] of this.strings) {
      const units = Array.from({length: text.length}, (_, i) => text.charCodeAt(i));
      lines.push(`STRING(${index}, ${text.length}, ${[...units, 0].join(',')});`);
    }
    for (const [name, digits] of this.hex) {
      const id = name.replace(/[^\w]/g, '_');
      const bytes = Buffer.from(digits, 'hex');
      const octal = [...bytes].map(byte => `\\${byte.toString(8).padStart(3, '0')}`).join('');
      lines.push(`static uint8_t bytes_${id}[] = "${octal}";`,
        `static Buffer buffer_${id} = {HEADER(K_BUFFER), ${bytes.length}, true, bytes_${id}};`);
    }
    for (const {id, slots} of this.functions.values()) lines.push(`enum {LOCALS_${id} = ${slots.size}};`, `static Frame *${id}(Frame *s);`);
    for (const {id, name, getter, slots, read, drawOrder} of this.functions.values()) {
      if (read) lines.push(`static V read_${id}(V self);`);
      lines.push(`static Func object_${id} = {HEADER(K_FUNC), ${id}, ${cString(name)}, ${slots.size}, ${getter}, ${Boolean(drawOrder)}, ${read ? `read_${id}` : 'NULL'}};`);
    }
    lines.push(`enum {${[...this.vtables.keys()].map(name => `TABLE_${name.replace(/[^\w]/g, '_')}`).join(', ') || 'TABLE_NONE'}};`);
    return lines.join('\n');
  }
}

/**
 * C source for a program compiled by pinned PXT. `id` names its saved settings. `locate` finds the
 * authored `{file, line}` of a function from PXT's description of it, or nothing for library code.
 * Throws CompiledProgramError for forms without a translation.
 */
export const translateCompiledProgram = (source, id = '', locate) => new Translator(source, id, locate).program();
