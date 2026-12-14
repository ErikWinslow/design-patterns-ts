class PieceType {
    color:string
    name:string
    symbol:string
    constructor (color:string , name:string , symbol:string) {
      this.color = color
      this.name = name ;
      this.symbol = symbol
    }
    draw(square:string): void {
        console.log(`${this.color} ${this.name} ${this.symbol} at ${square}`)
    }
}

class Piece {
    square:string
    type:PieceType
    constructor (square:string , type:PieceType) {
       this.square = square ;
       this.type = type ;
    }

    draw(): void {
        this.type.draw(this.square)
    }
}

class PieceFactory {
    private types:PieceType[] = [] ;
    getType(color:string , name:string , symbol:string): PieceType {
        for (let type of this.types) {
            if (type.color === color && type.name === name ) {
              return type ;
            }
        }
        console.log(`Creating new piece type: ${color} ${name}`) ;

        const newType = new PieceType(color , name , symbol);
        this.types.push(newType) ;
        return newType
    }
}