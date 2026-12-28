"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function repeatingcharacter(str) {
    let freq = {};
    for (const char of str) {
        freq[char] = ((freq[char] || 0) + 1);
    }
    for (const char of str) {
        if (freq[char] != 1) {
            console.log(`First Repeating Character is:` + char);
            break;
        }
    }
    return freq;
}
console.log(repeatingcharacter('abcccde'));
function lastrepeating(str) {
    let frequency = {};
    for (const char of str) {
        frequency[char] = ((frequency[char] || 0) + 1);
    }
    for (let i = str.length - 1; i >= 0; i--) {
        if (frequency[str[i]] != 1) {
            console.log(`Last non repeating character is:` + str[i]);
            break;
        }
    }
    return frequency;
}
console.log(lastrepeating('aabbcdeffg'));
// convert the string into alphanumeric
let word = 'abcddcee';
let result = '';
let count = 1;
for (let i = 0; i <= word.length - 1; i++) {
    if (word[i] === word[i + 1]) {
        count++;
    }
    else {
        result = result + word[i] + count;
        count = 1;
    }
}
console.log(`The resultant string is:` + result);
//# sourceMappingURL=Repeatingcharacter.js.map