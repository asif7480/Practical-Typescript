// Union
let unionTypeValue: string | number | null

// Intersection
type User = {
    username: string;
    grade: string;
    age: number;
}

type Employee = User & { salary: number; department: string }

let employeeInfo: Employee = {
    username: "Uzair",
    grade: "A",
    age: 25,
    salary: 55000,
    department: "hr"
}   

console.log(employeeInfo);

// Literal Type
let status: "pending" | "approved" | "reject"

// type narrowing
function printAge(age: string | number){
    if(typeof age === "string"){
        console.log(age.toUpperCase());
    }

    if(typeof age === "number"){
        console.log(Math.floor(age));
    }
}
printAge(17.5)