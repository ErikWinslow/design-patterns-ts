interface ISubscriber {
    update(sharePrice:number) : void
}

class MobileApp implements ISubscriber {
    update(sharePrice:number) : void{
       console.log(`Mobile-app ->: share Price ${sharePrice}`) ;
    }
}

class Website implements ISubscriber {
    update(sharePrice:number) : void{
       console.log(`Website ->: share Price ${sharePrice}`) ;
    }
}

class EmailAlert implements ISubscriber {
    update(sharePrice:number) : void{
       console.log(`Email-Notification ->: share Price ${sharePrice}`) ;
    }
}

class TelegramBot implements ISubscriber{
    update(sharePrice:number) : void{
       console.log(`Telegram-Bot ->: share Price ${sharePrice}`) ;
    }
}

class Stock {
   private subscribers:ISubscriber [] = [] ;
   private sharePrice:number =  50 ;

   subscribe (subscriber:ISubscriber):void{
       this.subscribers.push(subscriber) ;
   }
   unsubscribe (subscriber:ISubscriber):void {
     this.subscribers = this.subscribers.filter(sub => sub !== subscriber) ;
   }
   notify () : void {
      for (let i = 0 ; i < this.subscribers.length ; ++i) {
         this.subscribers[i].update(this.sharePrice)
      }
    }
   setPrice (newPrice:number): void{
     this.sharePrice= newPrice ;
     this.notify()
   }
}

const stock = new Stock() ;

const Abgarik = new MobileApp() ;
const Giqor = new Website() ;

stock.subscribe(Abgarik) ;
stock.subscribe(Giqor) ;
stock.setPrice(200) ;
stock.unsubscribe(Giqor) ;
stock.setPrice(150);