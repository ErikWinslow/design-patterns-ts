interface IFamilyMember {
    getName():string 
    getCount(): number
}

class Human implements IFamilyMember {
    name:string 
    constructor (name:string , ) {
      this.name = name ;
    }
    getName(): string {
        return this.name ;
    }
    getCount(): number {
        return 1
    }
}

class Family implements IFamilyMember {
    name:string ;
    members:IFamilyMember[] = []
    constructor (name:string) {
      this.name = name ;
    }
    getName(): string {
        return this.name ;
    }
    getCount(): number {
        let count = 0
        for (let i = 0 ; i < this.members.length ; i++) {
           count += this.members[i].getCount() ;
        }
        return count ;
    }
    addMember (member:IFamilyMember) {
       this.members.push(member) ;      
    }
}


const SmithFamily = new Family("Smith Family") ;
const TomsFamily = new Family("Tom Family") ;
const KateFamily = new Family("Kate Family") ;

TomsFamily.addMember(new Human("Tom"))
TomsFamily.addMember(new Human("Klancy"))
TomsFamily.addMember(new Human("Netanyahu"))
TomsFamily.addMember(new Human("ShakilOnil"))

KateFamily.addMember(new Human("Trump")) ;
KateFamily.addMember(new Human("P diddy")) ;
KateFamily.addMember(new Human("Epstein")) ;

SmithFamily.addMember(new Human("john"))
SmithFamily.addMember(new Human("Mary"))

SmithFamily.addMember(TomsFamily);
SmithFamily.addMember(KateFamily);

console.log(`${SmithFamily.getName()}: ${SmithFamily.getCount()} people`)