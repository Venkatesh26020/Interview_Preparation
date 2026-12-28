"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function firstnonrepeating(str) {
    let freq = {};
    for (const char of str) {
        freq[char] = ((freq[char] || 0) + 1);
    }
    for (const char of str) {
        if (freq[char] === 1) {
            console.log('First Non Repeating character is:' + char);
            break;
        }
    }
    return freq;
}
console.log(`First Non repeating character is:`, firstnonrepeating('aaaAAbccd'));
function lastnonrepeating(str) {
    let frequency = {};
    for (const char of str) {
        frequency[char] = ((frequency[char] || 0) + 1);
    }
    for (let i = str.length - 1; i >= 0; i--) {
        if (frequency[str[i]] === 1) {
            console.log(`Last Non Repeating is:` + str[i]);
            break;
        }
    }
    return frequency;
}
console.log(lastnonrepeating('aaAbbBB'));
//# sourceMappingURL=Nonrepeatingcharacter.js.map