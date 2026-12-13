class Kitchen {
  cook (dish: string) {
    console.log(`Cook make dish ${dish}`)
  } 
}
class Bar {
  makeDrink(drink:string) {
    console.log(`Barmen make drink ${drink}`)
  }
}
class Cashier {
  pay (amount:number) {
     console.log(`The cashier accepts payment ${amount}`) ;
  }
}
class Waiter {
  cashier = new Cashier() ;
  barmen = new Bar() ;
  kitchen = new Kitchen() ;
  
  order (dish:string, drink:string , amount:number) {
     this.cashier.pay(amount);
     this.barmen.makeDrink(drink);
     this.kitchen.cook(dish);
  }
}

const order = new Waiter().order("Khorovats", "Tan" , 5000)