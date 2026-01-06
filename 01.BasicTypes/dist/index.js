"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
let username = "Asif Ahmed Khan";
let isAcive = true;
let count = 42;
let couress = ["Nodejs", "Nestjs", "Express.js"];
let academicInfo = ["Std1234", "Asif", 4221, true];
var Direction;
(function (Direction) {
    Direction[Direction["Up"] = 0] = "Up";
    Direction[Direction["Down"] = 1] = "Down";
    Direction[Direction["Left"] = 2] = "Left";
    Direction[Direction["Right"] = 3] = "Right";
})(Direction || (Direction = {}));
let direction = Direction.Up;
let anything = "any value of any type";
let unknownValue = "hello";
function failMessage(msg) {
    throw new Error(msg);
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
//# sourceMappingURL=index.js.map