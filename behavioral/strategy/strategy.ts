interface IPaymentStrategy {
    pay(amount:number) : void 
}

class CardPayment implements IPaymentStrategy {
   pay(amount: number): void {
       console.log(`Card -> Price: ${amount}, tax: ${amount * 0.01}`)
   }
}
class IdramPayment implements IPaymentStrategy {
    pay(amount: number): void {
       console.log(`Idram -> Price + cashback ${amount * 0.02}`)
    }
}
class CashPayment implements IPaymentStrategy {
    pay(amount: number): void {
      console.log(`Cash -> Price: ${amount}`)
    }
}

class Checkout {
    strategy:IPaymentStrategy ;
    constructor (strategy: IPaymentStrategy) {
       this.strategy = strategy ;
    }
    setStrategy(strategy:IPaymentStrategy):void {
       this.strategy = strategy ;
    }
    checkout(amount: number) : void {
       this.strategy.pay(amount) ;
    }
}

const Pay = new Checkout(new CardPayment()) ;

Pay.checkout(10000) ;

Pay.setStrategy(new CashPayment()) ;

Pay.checkout(10000) ;

Pay.setStrategy(new IdramPayment()) ;

Pay.checkout(10000) ;
