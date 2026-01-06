// long way to declare class properties
class Person {
  username: string;
  gender: string;
  age: number;
  isMarried: boolean;

  constructor(
    username: string,
    gender: string,
    age: number,
    isMarried: boolean
  ) {
    this.username = username;
    this.gender = gender;
    this.age = age;
    this.isMarried = isMarried;
  }

  getInfo(): string {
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
  constructor(
    public carBrand: string,
    public price: number,
    public color: string,
    public isUsed: boolean
  ) {}

  getCarBrand(): string { return this.carBrand; }
  getCarPrice(): number { return this.price }
  getCarColor(): string { return this.color }
  getIsUsed(): boolean { return this.isUsed }

  setCarBrand(carBrand: string): void { this.carBrand = carBrand; }
  setCarPrice(price: number): void { this.price = price }
  setCarColor(color: string): void { this.color = color }
  setIsUsed(isUsed: boolean): void { this.isUsed = isUsed }

}

const car1: Car = new Car("lexus", 34343353, "black", false)