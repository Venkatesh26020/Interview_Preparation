"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
let arr = [1, 2, 3, 0, 4, 5, 6, 0, 8];
let newarr = [];
for (let i = 0; i >= arr.length - 1; i++) {
    if (!arr.includes(0)) {
        newarr.push(i);
    }
}
console.log(newarr);
//# sourceMappingURL=Interview_questions.js.map