class Car{
    constructor(
        private _carName: string,
        private _model: number,
    ){}

    get carName(): string { return this._carName }
    set carName(value: string) { this._carName = value }

    get model(): number { return this._model }
    set model(value: number) { this._model = value }
}

const car1 = new Car("Suzuki", 2024)
const car2 = new Car("Toyota", 2022)

console.log(car1.carName);
console.log(car2.carName);
