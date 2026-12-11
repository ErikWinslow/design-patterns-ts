interface IChatMediator {
    addUser(user: User): void 
    sendMessage(message: string, sender: User): void
}

class User {
    name:string
    chat:IChatMediator ;
    constructor (name:string , chat:IChatMediator) {
        this.name = name
        this.chat = chat ;
    }
    send(message:string): void {
        this.chat.sendMessage(message , this) ;
    }
    receive (message:string , from:string): void {
        console.log(`${this.name} got from ${from}: ${message}`) ;
    }
}

class ChatRoom implements IChatMediator {
    users:User[] = [];
    addUser(user: User): void {
        this.users.push(user) ;
    }
    sendMessage(message: string, sender: User): void {
       for (let user of this.users) {
          if (user !== sender) {
             user.receive(message, sender.name) ;
          }
       }      
    }
}

const chat = new ChatRoom() ;

const user1 = new User("Erik" , chat) ;
const user2 = new User("Anna" , chat) ;
const user3 = new User("Gor" , chat) ;

chat.addUser(user1)
chat.addUser(user2)
chat.addUser(user3)

user1.send("Hello Bros") ;

user2.send("Hello Erik") ;

user3.send("Hello Erik") ;