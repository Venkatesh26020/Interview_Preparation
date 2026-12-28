"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function charoccurance(str) {
    let freq = {};
    for (const char of str) {
        freq[char] = ((freq[char] || 0) + 1);
    }
    return freq;
}
console.log(charoccurance('Venkatesh'));
//# sourceMappingURL=characteroccurance.js.map