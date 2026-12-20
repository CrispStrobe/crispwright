// The PR-time path scope of the 386 HDD workflow (2026-12-20). Its `controls` job
// ran on every push of every PR; the scope lists exactly what that job reads. This
// projection removes that one exact hunk so every historical digest stays binding:
// any other byte survives and is refused downstream.
import assert from 'node:assert/strict';

export const PATH_SCOPED_HDD_WORKFLOW = '.github/workflows/i80386-hdd-gui-actual.yml';
export const HDD_PR_PATH_SCOPE = [
    "    # The PR-time controls job reads only these (2026-12-20: it ran on every push of\n",
    "    # every PR, whatever changed). Main and the label-gated jobs are unaffected: main\n",
    "    # runs these tests in Build, and a 386 HDD label is set on a PR that touches them.\n",
    "    paths:\n",
    "      - '.github/workflows/**'\n",
    "      - 'test/i80386-hdd-gui-actual.test.mjs'\n",
    "      - 'test/i80386-hdd-download.test.mjs'\n",
    "      - 'test/helpers/reviewed-*.mjs'\n",
    "      - 'scripts/package-provenance.mjs'\n",
    "      - 'scripts/run-i80386-hdd-gui-actual.py'\n",
    "      - 'scripts/read-i80386-hdd-gui-originals.py'\n",
    "      - 'scripts/verify-i80386-local-hdd-gui.mjs'\n",
    "      - 'overlay/scratch-gui/src/components/tw-pseudocode/debug-drawer.jsx'\n",
    "      - 'overlay/scratch-gui/src/components/tw-pseudocode/debug-panel.jsx'\n",
    "      - 'overlay/scratch-gui/src/components/tw-pseudocode/machine-manager.jsx'\n",
    "      - 'packages/scratch-gui/src/components/tw-pseudocode/debug-panel.jsx'\n",
    "      - 'overlay/scratch-gui/src/lib/bw-debug/**'\n",
    "      - 'overlay/scratch-gui/src/lib/bw-machines/**'\n",
    "      - 'overlay/scratch-gui/src/lib/distribution-policy.js'\n",
    "      - 'package.json'\n",
    "      - 'package-lock.json'\n",
    "      - 'packages/scratch-gui/package.json'\n",
    "      - 'packages/scratch-gui/package-lock.json'\n",
    "      - 'vendor-pins.json'\n",
].join('');

export const hddWorkflowBeforePathScope = (file, text) => {
    file = file.startsWith('.github/') ? file : `.github/workflows/${String(file).replace(/\.yml$/, '')}.yml`;
    if (file !== PATH_SCOPED_HDD_WORKFLOW) return text;
    // Already projected (an earlier step of the same chain): no scope may remain at all.
    if (!/^    paths:$/m.test(text.split('\n  workflow_dispatch:\n')[0])) return text;
    assert.equal(text.split(HDD_PR_PATH_SCOPE).length, 2, 'one exact reviewed PR path scope');
    assert.equal((text.match(/^    paths:$/gm) || []).length, 1, 'no second, unreviewed paths list');
    const held = text.replace(HDD_PR_PATH_SCOPE, '');
    assert.ok(!/^    paths:$/m.test(held), 'no unreviewed paths list');
    return held;
};
