// Generics in typescript

// without generic
// function identity(arg: any): any{
//     return arg
// }

// ex 1
// with generics
function identity<T>(arg: T): T{
    return arg
}

console.log(identity<number>(2));
console.log(identity<string>("abc"));
console.log(identity<boolean>(false));

// default type of generic
function getDefaultValue<T = string>(): T{
    return "" as T
}
console.log(getDefaultValue<number>());


// ex 2
// generic with interfaces
interface Box<T>{
    value: T
}

let obj1: Box<number> = { value: 2 }
let obj2: Box<string> = { value: "abc"}

console.log(obj1);
console.log(obj2);

// ex 3
function printArr<T>(arr: T[]){
    console.log(arr);
}

printArr<number>([1,2,3,4,5])
printArr<string>(["student1", "student2", "student3"])

// mulitple type parameters
// ex 1
function mergeObjs<T, U>(obj1: T, obj2: U): T & U{
    return { ...obj1, ...obj2 }
}

console.log(mergeObjs({ username: "Asif", "language": "ts"}, { favouriteCar: "Lexus"}));

// ex 2

function mergeArrs<T, U>(arr1: T[], arr2: U[]): (T | U)[]{
    return [...arr1, ...arr2]
}

console.log(mergeArrs([1,2,3,4], ["emp1", "emp2", "emp3"]));

// generic utility type
const values: Array<string> = ["value1", "value2"]
console.log(values);
