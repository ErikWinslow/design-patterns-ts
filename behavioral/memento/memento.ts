class GameSnapshot {
    level : number ;
    health: number ;
    constructor (level:number , health: number) {
      this.health = health ;
      this.level = level ;
    }
}

class Game {
    level = 1 ;
    health = 100 ;
     
    levelUp(): void {
        this.level++ ;
    }
    takeDamage (amount: number): void {
        this.health -= amount ;
    }
    print () : void {
        console.log(`Information PLayer Level:${this.level} Health:${this.health}`)
    }
    save ():GameSnapshot{
       return new GameSnapshot(this.level , this.health) ;
    } 
    restore(snapshot:GameSnapshot): void {
        this.health = snapshot.health ;
        this.level = snapshot.level ;
    }
}

class SaveManager {
    game:Game
    saves:GameSnapshot[] = [] ;
    constructor(game:Game) {
      this.game = game ;
    }
    backup(): void {
       this.saves.push(this.game.save())
    }

    undo (): void {
        let last = this.saves.pop() ;
        if (last) this.game.restore(last)
    }
}

const game = new Game() ;

const saves = new SaveManager(game) ;

game.levelUp()
game.levelUp()
game.print() ;
saves.backup() ;
game.takeDamage(90) ;
game.print();
saves.undo();
game.print();
