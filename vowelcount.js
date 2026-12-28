"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function vowelcount(str) {
    let count = 0;
    let char = str.toLocaleLowerCase();
    for (let i = 0; i <= char.length - 1; i++) {
        if (char[i] === 'a' || char[i] === 'e' || char[i] === 'i' || char[i] === 'o' || char[i] === 'u') {
            count++;
        }
    }
    return count;
}
console.log(vowelcount('I am working in Prodapt Solutions Company'));
//# sourceMappingURL=vowelcount.js.map