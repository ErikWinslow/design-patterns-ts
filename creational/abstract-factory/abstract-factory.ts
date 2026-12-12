interface IEngine {
   start() : void 

}
// aystex sarqumenq interface vor@ vor nkaragrum e meqenayi detalner@
interface IBody {
    assembly(): void
}
// aystex hamaxmbumenq metodner@ ev ev stexcum arandzin class eri hamar irenc brendi naxatesvac meqenaner
interface ICarFactory {
    createEngine(): IEngine
    createBody():IBody ;
}

class BmwEngine implements IEngine {
    start(): void {
        console.log(`BMW engine Started!`) ;
    }
}

class BmwBody implements IBody {
    assembly(): void {
        console.log(`BMW body assembled`)
    }
}

class ToyotaBody implements IBody {
    assembly(): void {
        console.log(`Toyota body assembled`)
    }
}

class ToyotaEngine implements IEngine {
    start(): void {
        console.log(`Toyota engine Started`) ;
    }
}

class BmwFactory implements ICarFactory{
    createBody(): IBody {
        return new BmwBody() ;
    }
    createEngine(): IEngine {
        return new BmwEngine() ;
    }
    
}

class ToyotaFactory implements ICarFactory{
    createBody(): IBody {
        return new ToyotaBody() ;
    }
    createEngine(): IEngine {
        return new ToyotaEngine() ;
    }
}

function buildCar(factory:ICarFactory): void {
   const body = factory.createBody() ;
   const engine = factory.createEngine() ;

   body.assembly();
   engine.start() ;
}

const BMW = new BmwFactory() ;
const Toyota = new ToyotaFactory() ;

buildCar(BMW) ;
buildCar(Toyota) ;