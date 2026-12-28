"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
let num = 241;
let reverse = 0;
let rem = 0;
while (num > 0) {
    rem = num % 10;
    reverse = (reverse * 10) + rem;
    num = Math.floor(num / 10);
}
console.log(`reverse of digits is:` + reverse);
// count the number of digits
let n = 4567;
let count_n = 0;
while (n > 0) {
    n = Math.floor(n / 10);
    count_n++;
}
console.log(`Count of digits are:` + count_n);
//# sourceMappingURL=reverse_number.js.map