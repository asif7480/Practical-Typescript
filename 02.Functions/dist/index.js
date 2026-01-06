"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function fn1() {
    console.log(`Basic function with no parameter and return type`);
}
function fn2() {
    return `Function with a string return type.`;
}
function add(n1, n2) {
    return n1 + n2;
}
const welcome = (username) => `Welcome ${username}`;
fn1();
console.log(fn2());
console.log(add(2, 5));
console.log(welcome("Asif"));
//# sourceMappingURL=index.js.map