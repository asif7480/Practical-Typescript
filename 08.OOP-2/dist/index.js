"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Car {
    _carName;
    _model;
    constructor(_carName, _model) {
        this._carName = _carName;
        this._model = _model;
    }
    get carName() { return this._carName; }
    set carName(value) { this._carName = value; }
    get model() { return this._model; }
    set model(value) { this._model = value; }
}
const car1 = new Car("Suzuki", 2024);
const car2 = new Car("Toyota", 2022);
console.log(car1.carName);
console.log(car2.carName);
//# sourceMappingURL=index.js.map