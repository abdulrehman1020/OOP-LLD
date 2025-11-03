class Car{
    constructor(model){
        this.model = model;
        this._fuelLevel = 100;
    }

    startEngine(){
        console.log(`${this.model} engine started`)
    }

    drive(){
        if (this._fuelLevel > 0) {
            this._fuelLevel -= 10
            console.log(`${this.model} is driving...`)
        }else{
            console.log("PLease Refuel!")
        }
    }
}

const car1 = new Car("Toyota")
car1.startEngine()
car1.drive()
