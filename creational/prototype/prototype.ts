class Character {
    name:string 
    level:number
    weapon:string
    constructor(name:string , level:number , weapon:string) {
       this.name = name ;
       this.level = level ; 
       this.weapon = weapon ;
    }

    print():void {
      console.log(`Name: ${this.name}, Level: ${this.level}, Weapon: ${this.weapon}`) ;
    }

    clone (): Character {
        return new Character(this.name , this.level , this.weapon) ;
    }
}

const hero = new Character("Erik", 10 ,"sword") ;

const copy = hero.clone() ;

copy.name = "Clone";
copy.weapon = "Bow";

hero.print(); 
copy.print();

console.log(hero === copy) ;