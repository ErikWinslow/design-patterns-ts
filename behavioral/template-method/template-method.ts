abstract class Beverage {
    boilWater(): void {
        console.log(`the water is boiling`)
    }
    pourInCup(): void {
        console.log(`pouring into a cup`) 
    }
    abstract addExtras(): void ; 

    abstract brew(): void ;

    prepare():void {
        this.boilWater() ;
        this.brew() ;
        this.pourInCup() ;
        this.addExtras() ;
    }
}

class Tea extends Beverage {
   brew(): void {
       console.log(`steeping the tea`) ;
   }
   addExtras(): void {
       console.log(`adding lemon`) ;
   }
}

class Coffee extends Beverage {
  brew(): void {
     console.log(`brewing the coffee`) ;
  }
  addExtras(): void {
     console.log(`adding milk`) ;
  }
}

const  T = new Tea() ;
const  C = new Coffee() ;

T.prepare() ;
C.prepare() ;