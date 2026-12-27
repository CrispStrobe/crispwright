// SPDX-License-Identifier: BSD-3-Clause

export const basicConsoleOutput = {
    greeting: 'HELLO, BRICKWRIGHT!',
    'rectangle-area': '42',
    'count-up': '1 2 3 4 5',
    'count-down': '5 4 3 2 1 GO!',
    'choose-message': 'LEVEL COMPLETE',
    sum: '15',
    squares: '1 4 9 16 25',
    coordinates: '11 12 13 21 22 23',
    'powers-of-two': '1 2 4 8 16 32',
    swap: '2514',
    'reading-average': '24',
    'account-balance': '39 37 34 30'
};

export const tclBranchOutput = 'ready';

export function dosExampleOutput (row, id) {
    if (row.profile === 'i8086-ubasic' && id.startsWith('basic-i8086-i8086-ubasic-')) {
        return basicConsoleOutput[id.slice('basic-i8086-i8086-ubasic-'.length)];
    }
    if (row.language === 'tcl' && row.profile === 'dos' && ['tcl-branch', 'tcl-branch-stage'].includes(id)) {
        return tclBranchOutput;
    }
    return undefined;
}
