interface IHero {
    getDescription():string
    getPower(): number
}

class Hero implements IHero {
    name:string ;
    health:number ;
    power:number ;
    constructor (name:string , health:number , power:number) {
       this.health = health ;
       this.name = name ;
       this.power = power ;
    }

    getDescription(): string {
       return `Hero Name: ${this.name} Hero health ${this.health}` ;
    }
    getPower(): number {
        return this.power ;
    }
}

abstract class SubjectWeapon implements IHero {
    hero:IHero
    bonusPower:number
    itemName:string
    constructor(hero:IHero , bonusPower:number , itemName:string) {
        this.hero = hero
        this.bonusPower = bonusPower ;
        this.itemName = itemName ;
    }
    getDescription(): string {
        return this.hero.getDescription() + `+ ${this.itemName}` ;
    }
    getPower(): number {
        return this.bonusPower + this.hero.getPower()
    }
} 

class Sword extends SubjectWeapon {
    constructor (hero:IHero) {
       super(hero, 50 , "SilverSword") ;
    }
}
class Armor extends SubjectWeapon {
    constructor (hero:IHero) {
       super(hero, -20 , "Armor-Bear") ;
    }
}
class Potion extends SubjectWeapon {
    constructor (hero:IHero) {
       super(hero, 30 , "Thunderbolt") ;
    }
}

const hero = new Hero("Erik", 100 , 10) ;

const full = new Potion(new Armor(new Sword(hero))) ;

console.log(hero.getDescription()) ;

console.log(full.getDescription()) ;

console.log(full.getPower()) ;

console.log(hero.getPower()) ;