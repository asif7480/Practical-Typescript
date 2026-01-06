"use strict";
// Generics in typescript
Object.defineProperty(exports, "__esModule", { value: true });
// without generic
// function identity(arg: any): any{
//     return arg
// }
// ex 1
// with generics
function identity(arg) {
    return arg;
}
console.log(identity(2));
console.log(identity("abc"));
console.log(identity(false));
// default type of generic
function getDefaultValue() {
    return "";
}
console.log(getDefaultValue());
let obj1 = { value: 2 };
let obj2 = { value: "abc" };
console.log(obj1);
console.log(obj2);
// ex 3
function printArr(arr) {
    console.log(arr);
}
printArr([1, 2, 3, 4, 5]);
printArr(["student1", "student2", "student3"]);
// mulitple type parameters
// ex 1
function mergeObjs(obj1, obj2) {
    return { ...obj1, ...obj2 };
}
console.log(mergeObjs({ username: "Asif", "language": "ts" }, { favouriteCar: "Lexus" }));
// ex 2
function mergeArrs(arr1, arr2) {
    return [...arr1, ...arr2];
}
console.log(mergeArrs([1, 2, 3, 4], ["emp1", "emp2", "emp3"]));
// generic utility type
const values = ["value1", "value2"];
console.log(values);
//# sourceMappingURL=index.js.map