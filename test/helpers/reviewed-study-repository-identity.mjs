import assert from 'node:assert/strict';

// RENAME-CW: the completed reference-qualified study still gated on the
// repository's historical name, which is false since the rename. The reviewed
// change replaces exactly these three identity checks with the repository ID
// (1291854269, the same repository). Their exact inverse retains the sealed
// historical digest; every other byte stays bound by it. The admission record
// keeps its historical repositoryName, which the reader contract expects.
const file = '.github/workflows/reference-qualified-instruments.yml';
export const STUDY_IDENTITY_HUNKS = Object.freeze([
    ["    if: github.repository == 'CrispStrobe/brickwright-lite'\n",
        "    if: github.repository_id == '1291854269'\n"],
    ["      github.repository == 'CrispStrobe/brickwright-lite' &&\n",
        "      github.repository_id == '1291854269' &&\n"],
    ["r.repository?.full_name!=='CrispStrobe/brickwright-lite'||",
        "r.repository?.id!==1291854269||"]
]);

export const studyBeforeRepositoryIdentity = (name, text) => {
    if (name !== file) return text;
    const error = 'sealed completed-study source changed: exact reviewed repository identity required';
    assert.equal((text.match(/1291854269/g) || []).length, STUDY_IDENTITY_HUNKS.length, error);
    for (const [before, after] of STUDY_IDENTITY_HUNKS) {
        assert.equal(text.split(after).length, 2, error);
        assert.equal(text.includes(before), false, error);
        text = text.replace(after, before);
    }
    return text;
};
