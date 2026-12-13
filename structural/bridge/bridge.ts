interface ISender {
    send(text:string): void 
}

class EmailSender implements ISender {
   send(text: string): void {
       console.log(`Email: ${text}`)
   }
}

class SMSSender implements ISender {
    send(text: string): void {
        console.log(`SMS: ${text}`)
    }
}

abstract class Message {
    protected sender:ISender
    constructor(sender:ISender) {
       this.sender = sender ;
    }
    abstract sendMessage (text:string):void 
}

class TextMessage extends Message {
   sendMessage(text: string): void {
       this.sender.send(text) ;
   }  
}

class UrgentMessage extends Message {
    sendMessage(text: string): void {
        console.log(`URGENT: ${text}`) ;
        this.sender.send(text)
    }
}

const text = new TextMessage(new EmailSender()).sendMessage("Hello")
const urgent = new UrgentMessage(new SMSSender()).sendMessage("Server is down") ;
