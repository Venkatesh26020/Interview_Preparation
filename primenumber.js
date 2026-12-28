"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
let number = 29;
let flag = true;
for (let i = 2; i <= Math.sqrt(number); i++) {
    if (number % i === 0) {
        flag = false;
        break;
    }
}
if (flag === true) {
    console.log(`${number} is prime`);
}
else {
    console.log(`${number} is not prime`);
}
let l = 5;
let fact = 1;
for (let i = 1; i <= l; i++) {
    fact = fact * i;
}
console.log(`The factorial of ${l} is:` + fact);
//# sourceMappingURL=primenumber.js.map