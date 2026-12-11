interface IVisitor {
    visitLion(lion: Lion): void
    visitMonkey(monkey:Monkey): void
}

interface IAnimal {
    accept(visitor:IVisitor): void
}

class Lion implements IAnimal {
    name = "Lion" ;
    accept(visitor: IVisitor): void {
        visitor.visitLion(this) ;
    }
}

class Monkey implements IAnimal {
    name = "Monkey" ;
    accept(visitor: IVisitor): void {
        visitor.visitMonkey(this) ;
    }
}

class FeedingVisitor implements IVisitor {
    visitLion(lion: Lion): void {
        console.log(`${lion.name} eats meat`) ;
    }
    visitMonkey(monkey: Monkey): void {
        console.log(`${monkey.name} eats bananas`) ;
    }
}

class VetVisitor implements IVisitor {
    visitLion(lion: Lion): void {
        console.log(`Vet checks ${lion.name}'s teeth`)
    }
    visitMonkey(monkey: Monkey): void {
        console.log(`Vet checks ${monkey.name}'s tail`)
    }
}

const animals: IAnimal[] = [new Lion(), new Monkey()] ;

for(let animal of animals) {
    animal.accept(new FeedingVisitor()) ;
}

for(let animal of animals) {
    animal.accept(new VetVisitor()) ;
}