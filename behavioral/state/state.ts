interface ICarState {
    pressStart (car:Car): void 
    pressGas(car:Car): void
    pressBrake(car:Car): void
}



class OffState implements ICarState {
    pressBrake(car: Car): void {
        console.log(`the car is already standing`) ;
    }
    pressGas(car: Car): void {
        console.log(`start the engine first`) ;  
    }
    pressStart(car: Car): void {
        console.log(`engine Started`) ;
        car.setState(new IdleState()) ;
    }
}
class IdleState implements ICarState {
    pressBrake(car: Car): void {
        console.log(`the car is alredy standing`) ;
    }
    pressGas(car: Car): void {
        console.log(`The car is moving`);
        car.setState(new DrivingState())
    }
    pressStart(car: Car): void {
        console.log(`engine stoped`);
        car.setState(new OffState()) ;
    } 
}
class DrivingState implements ICarState {
    pressBrake(car: Car): void {
        console.log(`the car stopped`) ;
        car.setState(new IdleState()) ;
    }
    pressGas(car: Car): void {
        console.log(`speeding up`)
    }
    pressStart(car: Car): void {
        console.log(`can't stop the engine while driving!`) ;
    }   
}

class Car {
    state: ICarState ; 
      constructor (state:ICarState) {
         this.state = state ;
      }
      setState (state : ICarState): void {
         this.state = state ;
      }
      start () : void {
         this.state.pressStart(this) ;
      }
      gas () : void {
         this.state.pressGas(this) ;
      }
      brake () : void {
         this.state.pressBrake(this) ;
      }
} 

const car = new Car(new OffState()) 

car.gas()         
car.start()   
car.gas() 
car.gas()
car.start() 
car.brake() 
car.start()