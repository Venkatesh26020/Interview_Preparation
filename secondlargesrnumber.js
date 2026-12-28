"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
let numbers = [10, 20, 22, 21, 13, 14];
let largest = -Infinity;
let secondlargest = -Infinity;
for (let i = 0; i <= numbers.length - 1; i++) {
    let current = numbers[i];
    if (current > largest) {
        secondlargest = largest;
        largest = current;
    }
    else if (current > secondlargest && current < largest) {
        secondlargest = current;
    }
}
console.log(`Second largest number is:` + secondlargest);
//# sourceMappingURL=secondlargesrnumber.js.map