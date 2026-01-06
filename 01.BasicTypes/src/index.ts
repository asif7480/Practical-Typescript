let username: string = "Asif Ahmed Khan"
let isAcive: boolean = true
let count: number = 42
let couress: string[] = ["Nodejs", "Nestjs", "Express.js"]
let academicInfo: [string, string, number, boolean] = ["Std1234", "Asif", 4221, true]

enum Direction { Up, Down, Left, Right }
let direction: Direction = Direction.Up


let anything: any = "any value of any type"
let unknownValue: unknown = "hello"

function failMessage(msg: string): never{
    throw new Error(msg)
}

console.log(username);
console.log(isAcive);
console.log(count);
console.log(couress);
console.log(academicInfo);

console.log(direction);

console.log(anything);
console.log(unknownValue);

// failMessage("Something went wrong")