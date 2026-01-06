"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
// long way to declare class properties
class Person {
    username;
    gender;
    age;
    isMarried;
    constructor(username, gender, age, isMarried) {
        this.username = username;
        this.gender = gender;
        this.age = age;
        this.isMarried = isMarried;
    }
    getInfo() {
        return `${this.username} has age: ${this.age}`;
    }
}
const person1 = new Person("abc", "male", 26, false);
const person2 = new Person("xyz", "female", 23, false);
console.log(person1.getInfo());
console.log(person2.getInfo());
console.log(person1.username);
// short way to declare class properties
class Car {
    carBrand;
    price;
    color;
    isUsed;
    constructor(carBrand, price, color, isUsed) {
        this.carBrand = carBrand;
        this.price = price;
        this.color = color;
        this.isUsed = isUsed;
    }
    getCarBrand() { return this.carBrand; }
    getCarPrice() { return this.price; }
    getCarColor() { return this.color; }
    getIsUsed() { return this.isUsed; }
    setCarBrand(carBrand) { this.carBrand = carBrand; }
    setCarPrice(price) { this.price = price; }
    setCarColor(color) { this.color = color; }
    setIsUsed(isUsed) { this.isUsed = isUsed; }
}
const car1 = new Car("lexus", 34343353, "black", false);
//# sourceMappingURL=index.js.map