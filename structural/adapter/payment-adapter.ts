interface IPayment {
    pay(amount:number):void
}

class IdramPayment implements IPayment{
   pay(amount: number): void {
       console.log(`Idram: paid ${amount} AMD`)
   }
}

class PayPalPayment {
  sendPayment (dollars:number , currency:string): void {
    console.log(`Paypal: sent ${dollars} ${currency}`) ;
  }
}

class PaypalAdapter implements IPayment {
    paypal:PayPalPayment
    constructor (paypal:PayPalPayment) {this.paypal = paypal}
    pay(amount: number): void {
        const totalAmount = amount / 400 ;
        this.paypal.sendPayment(totalAmount, "USD")
    }
}

const idram = new IdramPayment() ;
const paypal = new PaypalAdapter(new PayPalPayment())

idram.pay(20000)
paypal.pay(20000)