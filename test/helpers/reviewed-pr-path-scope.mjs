// The PR-time path scope of the 386 HDD workflow (2026-12-20). Its `controls` job
// ran on every push of every PR; the scope lists exactly what that job reads. This
// projection removes that one exact hunk so every historical digest stays binding:
// any other byte survives and is refused downstream.
import assert from 'node:assert/strict';

export const PATH_SCOPED_HDD_WORKFLOW = '.github/workflows/i80386-hdd-gui-actual.yml';
export const HDD_PR_PATH_SCOPE = [
    "    # Only what the PR-time controls job reads.\n",
    "    paths:\n",
    "      - '.github/workflows/**'\n",
    "      - 'test/i80386-hdd-*'\n",
    "      - 'test/helpers/reviewed-*'\n",
    "      - 'scripts/*i80386*'\n",
    "      - 'scripts/package-provenance.mjs'\n",
    "      - '**/tw-pseudocode/debug-*'\n",
    "      - '**/machine-manager.jsx'\n",
    "      - '**/lib/bw-debug/**'\n",
    "      - '**/lib/bw-machines/**'\n",
    "      - '**/distribution-policy.js'\n",
    "      - '**/package*.json'\n",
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
