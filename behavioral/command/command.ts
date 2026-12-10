interface ICommand {
    execute():void ;
    undo(): void ;
}

class TextDocument {
    text:string ;
    constructor (text:string = "") {
       this.text = text ;
    }
    add(value:string): void{
        this.text = this.text + value ;
    }
    remove(length:number): void{
       this.text = this.text.slice(0 , this.text.length - length) ;
    }
    print(): void {
       console.log(this.text) ;
    }
}

class TypeCommand implements ICommand {
    document: TextDocument ;
    value: string ;
    constructor (value:string , document: TextDocument) {
        this.value = value ;
        this.document = document ;
    }
    execute(): void {
        this.document.add(this.value) ;
    }
    undo(): void {
        this.document.remove(this.value.length) ;
    }
}

class Editor {
    history : ICommand[] = [] ;
    run(command:ICommand) : void {
       command.execute() ;
       this.history.push(command) ;
    }
    undo():void {
      let last = this.history.pop() ;
      if (last) last.undo() ;
    }
}

const Doc = new TextDocument() ;
const Ed = new Editor();


Ed.run(new TypeCommand("Hello" , Doc)) ;
Ed.run(new TypeCommand("Bro" , Doc)) ;
Ed.run(new TypeCommand("!" , Doc)) ;

Doc.print()
Ed.undo()
Doc.print()