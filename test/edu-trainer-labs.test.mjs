// SPDX-License-Identifier: BSD-3-Clause
import assert from 'node:assert/strict';
import test from 'node:test';
import {
    EDU_TRAINER_BOARD_ID,
    EDU_TRAINER_BOARD_PRESET,
    EDU_TRAINER_LABS,
    normalizeEduTrainerLocale,
    getLocalizedEduTrainerLab,
    listLocalizedEduTrainerLabs,
    validateEduTrainerBoardPreset,
    runEduTrainerLabCheck,
    runAllEduTrainerLabChecks
} from '../overlay/scratch-gui/src/lib/edu-trainer-labs.js';
import {handleMcpRequest} from '../scripts/crispwright-mcp.mjs';

test('EDU_TRAINER_BOARD_PRESET is locked, complete, and free of pin conflicts', () => {
    assert.equal(EDU_TRAINER_BOARD_PRESET.id, EDU_TRAINER_BOARD_ID);
    assert.equal(EDU_TRAINER_BOARD_PRESET.locked, true);

    const validation = validateEduTrainerBoardPreset(EDU_TRAINER_BOARD_PRESET);
    assert.equal(validation.valid, true, `Validation errors: ${validation.errors.join('; ')}`);
    assert.equal(validation.errors.length, 0);
    assert.equal(validation.partCount, 6);

    const partTypes = new Set(EDU_TRAINER_BOARD_PRESET.parts.map(p => p.type));
    for (const required of ['esp32', 'seven_seg_mux', 'keypad_4x4', 'lcd_16x2', 'thermal_plant', 'buzzer']) {
        assert.ok(partTypes.has(required), `Missing required peripheral: ${required}`);
    }

    // Every part must be locked with positive, finite coordinates inside board dimensions
    const {widthMm, heightMm} = EDU_TRAINER_BOARD_PRESET.board;
    for (const part of EDU_TRAINER_BOARD_PRESET.parts) {
        assert.equal(part.locked, true, `Part ${part.id} should be locked`);
        assert.ok(Number.isFinite(part.position.x) && part.position.x >= 0);
        assert.ok(Number.isFinite(part.position.y) && part.position.y >= 0);
        assert.ok(part.position.x + part.position.width <= widthMm, `Part ${part.id} exceeds board width`);
        assert.ok(part.position.y + part.position.height <= heightMm, `Part ${part.id} exceeds board height`);
    }

    // Negative test: duplicate MCU pin assignment must be flagged by validator
    const mutated = {
        ...EDU_TRAINER_BOARD_PRESET,
        nets: [
            ...EDU_TRAINER_BOARD_PRESET.nets,
            {name: 'CONFLICT_NET', kind: 'signal', nodes: ['mcu_main.GPIO4', 'buzzer_main.PWM_IN']}
        ]
    };
    const badResult = validateEduTrainerBoardPreset(mutated);
    assert.equal(badResult.valid, false);
    assert.ok(badResult.errors.some(e => e.includes('Pin conflict on mcu_main.GPIO4')));
});

test('all 5 EDU_TRAINER_LABS have complete, distinct bilingual EN and DE content', () => {
    assert.equal(EDU_TRAINER_LABS.length, 5);
    const expectedIds = [
        'lab-01-mux-7seg',
        'lab-02-keypad-buzzer',
        'lab-03-lcd-uart',
        'lab-04-pid-thermal',
        'lab-05-protocol-suite'
    ];
    assert.deepEqual(EDU_TRAINER_LABS.map(l => l.id), expectedIds);

    assert.equal(normalizeEduTrainerLocale('de-DE'), 'de');
    assert.equal(normalizeEduTrainerLocale('de_AT'), 'de');
    assert.equal(normalizeEduTrainerLocale('en-US'), 'en');
    assert.equal(normalizeEduTrainerLocale(''), 'en');
    assert.equal(getLocalizedEduTrainerLab('no-such-lab', 'en'), null);

    for (let i = 0; i < EDU_TRAINER_LABS.length; i++) {
        const lab = EDU_TRAINER_LABS[i];
        assert.equal(lab.order, i + 1);
        assert.equal(lab.boardPresetId, EDU_TRAINER_BOARD_ID);
        assert.equal(lab.lockedBoard, true);
        assert.ok(typeof lab.starterCode === 'string' && lab.starterCode.trim().length > 20);
        assert.ok(Array.isArray(lab.expectedWiring) && lab.expectedWiring.length >= 2);

        const en = getLocalizedEduTrainerLab(lab.id, 'en-US');
        const de = getLocalizedEduTrainerLab(lab.id, 'de-DE');

        assert.equal(en.locale, 'en');
        assert.equal(de.locale, 'de');
        assert.ok(en.title.trim().length > 0 && de.title.trim().length > 0);
        assert.notEqual(en.title, de.title, `Title for ${lab.id} must differ between EN and DE`);
        assert.ok(en.summary.trim().length > 0 && de.summary.trim().length > 0);
        assert.notEqual(en.summary, de.summary, `Summary for ${lab.id} must differ between EN and DE`);

        assert.ok(en.objectives.length >= 3 && en.objectives.length === de.objectives.length);
        for (let j = 0; j < en.objectives.length; j++) {
            assert.ok(en.objectives[j].trim().length > 0);
            assert.ok(de.objectives[j].trim().length > 0);
            assert.notEqual(en.objectives[j], de.objectives[j], `Objective ${j} for ${lab.id} must be translated`);
        }

        assert.ok(en.steps.length >= 3 && en.steps.length === de.steps.length);
        for (let j = 0; j < en.steps.length; j++) {
            assert.equal(en.steps[j].id, de.steps[j].id);
            assert.ok(en.steps[j].title.trim().length > 0 && de.steps[j].title.trim().length > 0);
            assert.notEqual(en.steps[j].title, de.steps[j].title, `Step title ${j} for ${lab.id} must be translated`);
            assert.ok(en.steps[j].instruction.trim().length > 0 && de.steps[j].instruction.trim().length > 0);
            assert.notEqual(en.steps[j].instruction, de.steps[j].instruction, `Step instruction ${j} for ${lab.id} must be translated`);
            assert.ok(en.steps[j].hint.trim().length > 0 && de.steps[j].hint.trim().length > 0);
            assert.notEqual(en.steps[j].hint, de.steps[j].hint, `Step hint ${j} for ${lab.id} must be translated`);
        }
    }

    assert.equal(listLocalizedEduTrainerLabs('de').length, 5);
});

test('runAllEduTrainerLabChecks passes all 10 (5 labs x 2 locales) checks deterministically', () => {
    const run1 = runAllEduTrainerLabChecks(['en', 'de']);
    const run2 = runAllEduTrainerLabChecks(['en-US', 'de-DE']);

    assert.equal(run1.passed, true);
    assert.equal(run1.total, 10);
    assert.equal(run1.passedCount, 10);
    assert.equal(run1.failedCount, 0);
    assert.deepEqual(run1.locales, ['en', 'de']);
    assert.deepEqual(run1, run2, 'Verification harness must be deterministic');

    for (const res of run1.results) {
        assert.equal(res.passed, true, `Lab ${res.labId} (${res.locale}) failed: ${JSON.stringify(res.checks)}`);
        assert.equal(res.lockedBoard, true);
        assert.ok(res.localizedTitle.trim().length > 0);
        assert.ok(res.checks.length >= 6);
    }

    // Verify Lab 4 PID metrics explicitly: convergence within ±1°C without runaway
    const pidRes = runEduTrainerLabCheck('lab-04-pid-thermal', 'en');
    assert.ok(pidRes.metrics.steadyStateErrorC <= 1.0);
    assert.ok(pidRes.metrics.maxTempC < 70.0);

    // Unknown labId throws with JSON-RPC invalid params code
    assert.throws(() => runEduTrainerLabCheck('lab-99-missing', 'en'), err => err.code === -32602);
});

test('crispwright-mcp exposes list_edu_trainer_labs and run_edu_trainer_lab tools', () => {
    const listResp = handleMcpRequest({jsonrpc: '2.0', id: 10, method: 'tools/list'});
    const toolNames = listResp.result.tools.map(t => t.name);
    assert.ok(toolNames.includes('list_edu_trainer_labs'));
    assert.ok(toolNames.includes('run_edu_trainer_lab'));

    const labsDeResp = handleMcpRequest({
        jsonrpc: '2.0',
        id: 11,
        method: 'tools/call',
        params: {name: 'list_edu_trainer_labs', arguments: {locale: 'de-DE', includePreset: true}}
    });
    const labsDe = JSON.parse(labsDeResp.result.content[0].text);
    assert.equal(labsDe.locale, 'de');
    assert.equal(labsDe.lockedBoard, true);
    assert.equal(labsDe.labCount, 5);
    assert.equal(labsDe.boardPreset.id, EDU_TRAINER_BOARD_ID);

    const runOneResp = handleMcpRequest({
        jsonrpc: '2.0',
        id: 12,
        method: 'tools/call',
        params: {name: 'run_edu_trainer_lab', arguments: {labId: 'lab-05-protocol-suite', locale: 'de'}}
    });
    const runOne = JSON.parse(runOneResp.result.content[0].text);
    assert.equal(runOne.passed, true);
    assert.equal(runOne.locale, 'de');
    assert.equal(runOne.labId, 'lab-05-protocol-suite');

    const runAllResp = handleMcpRequest({
        jsonrpc: '2.0',
        id: 13,
        method: 'tools/call',
        params: {name: 'run_edu_trainer_lab', arguments: {}}
    });
    const runAll = JSON.parse(runAllResp.result.content[0].text);
    assert.equal(runAll.passed, true);
    assert.equal(runAll.total, 10);
});
