// SPDX-License-Identifier: BSD-3-Clause
// Vercel refuses a deployment of more than 15,000 files ("`files` should NOT have more than
// 15000 items"), and says so only after the whole build has run. This counts the prebuilt
// output first and fails with the largest folders named, so a growing site is caught by the
// deploy job's own log rather than by a production that silently stops moving (it sat on a
// 2026-11-14 build for five weeks).
//
//   node scripts/check-vercel-file-budget.mjs <dir> [--limit N]
import {existsSync, readdirSync} from 'node:fs';
import {join, relative} from 'node:path';

export const VERCEL_FILE_LIMIT = 15000;

export function countFiles (root) {
    const byFolder = new Map();
    let total = 0;
    const walk = dir => {
        for (const entry of readdirSync(dir, {withFileTypes: true})) {
            const full = join(dir, entry.name);
            if (entry.isDirectory()) walk(full);
            else {
                total += 1;
                const parts = relative(root, full).split('/');
                const folder = parts.length > 2 ? parts.slice(0, 2).join('/') : parts[0];
                byFolder.set(folder, (byFolder.get(folder) || 0) + 1);
            }
        }
    };
    walk(root);
    return {total, byFolder};
}

export function budgetReport ({total, byFolder}, limit = VERCEL_FILE_LIMIT) {
    const top = [...byFolder].sort((a, b) => b[1] - a[1]).slice(0, 8)
        .map(([folder, n]) => `${folder} ${n}`).join(', ');
    return {ok: total <= limit, message: `${total} files of Vercel's ${limit} (largest: ${top})`};
}

if (import.meta.url === `file://${process.argv[1]}`) {
    const args = process.argv.slice(2);
    const dir = args.find(arg => !arg.startsWith('--'));
    const limitIndex = args.indexOf('--limit');
    const limit = limitIndex >= 0 ? Number(args[limitIndex + 1]) : VERCEL_FILE_LIMIT;
    if (!dir) {
        console.error('usage: node scripts/check-vercel-file-budget.mjs <dir> [--limit N]');
        process.exit(2);
    }
    if (!existsSync(dir)) {
        console.error(`::error::no prebuilt output at ${dir}; the file budget cannot be checked`);
        process.exit(1);
    }
    const report = budgetReport(countFiles(dir), limit);
    if (report.ok) console.log(`vercel file budget: ${report.message}`);
    else {
        console.error(`::error::the build has more files than Vercel accepts: ${report.message}`);
        process.exit(1);
    }
}
