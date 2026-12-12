interface IExpression {
    interpret() : number
}

class NumberExpression implements IExpression{
   value:number
   constructor (value:number) {
      this.value = value ;
   }
   interpret():number {
     return this.value ;
   }
}

class AddExpression implements IExpression{
    left:IExpression ;
    right:IExpression ;
    constructor (left:IExpression , right:IExpression) {
        this.left = left ;
        this.right= right ;
    }
    interpret(): number {
        return this.left.interpret() + this.right.interpret() ;
    }

}

class SubtractExpression implements IExpression{
    left:IExpression ;
    right:IExpression ;
    constructor (left:IExpression , right:IExpression) {
        this.left = left ;
        this.right= right ;
    }
    interpret(): number {
        return this.left.interpret() - this.right.interpret() ;
    }
}

const expr = new SubtractExpression(
    new AddExpression(new NumberExpression(5) ,  new NumberExpression(3)),
    new NumberExpression(2) 
)

console.log(expr.interpret()) ;