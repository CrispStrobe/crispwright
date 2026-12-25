// SPDX-License-Identifier: BSD-3-Clause

// The GUI requires WebGL. Use software ANGLE on headless Linux hosts and
// honor the shared Chromium installation even when Playwright pins differ.
export const guiChromiumOptions = (executablePath = process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH) => ({
    executablePath,
    ...(process.platform === 'linux' ? {
        args: ['--use-angle=swiftshader', '--in-process-gpu', '--enable-unsafe-swiftshader']
    } : {})
});
