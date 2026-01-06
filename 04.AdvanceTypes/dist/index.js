"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
// Union
let unionTypeValue;
let employeeInfo = {
    username: "Uzair",
    grade: "A",
    age: 25,
    salary: 55000,
    department: "hr"
};
console.log(employeeInfo);
// Literal Type
let status;
// type narrowing
function printAge(age) {
    if (typeof age === "string") {
        console.log(age.toUpperCase());
    }
    if (typeof age === "number") {
        console.log(Math.floor(age));
    }
}
printAge(17.5);
//# sourceMappingURL=index.js.map