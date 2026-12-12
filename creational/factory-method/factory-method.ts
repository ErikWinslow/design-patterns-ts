interface ITransport {
    deliver(): void ;
}

class Truck implements ITransport {
    deliver(): void {
        console.log(`Delivering by truck`) ;
    }
}

class Drone implements ITransport {
    deliver(): void {
        console.log(`Delivering by drone`) ;
    }
}

abstract class Logistics {
    abstract createTransport(): ITransport;
    planeDelivery(): void {
        const transport = this.createTransport() ;
        transport.deliver()
    }
}

class RoadLogistics extends Logistics {
    createTransport(): ITransport {
        return new Truck() ;
    }
}

class AirLogistics extends Logistics {
    createTransport(): ITransport {
        return new Drone() ;
    }
}

const road = new RoadLogistics().planeDelivery() 
const air = new AirLogistics().planeDelivery() 