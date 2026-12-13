class Computer {
    processor:string = 'none' ; 
    RAM:number = 0 ;
    videoCard:string = 'none';
    SSD:number = 0;

    print():void {
        console.log(`PC: CPU ${this.processor}, RAM ${this.RAM}GB, GPU ${this.videoCard}, SSD ${this.SSD}GB`)
    }
}

class ComputerBuilder {
private computer = new Computer() ;
   setProcessor (nameProcessor:string) {
     this.computer.processor = nameProcessor ;
     return this;
   }
   setRAM (gb:number) {
     this.computer.RAM = gb ;
     return this;
   }
   setVideoCard(nameVideoCard:string) {
      this.computer.videoCard = nameVideoCard ;
      return this;
    }
   setSSD(gb:number) {
     this.computer.SSD = gb ;
     return this;
   }
   build () :Computer {
      return this.computer;
   }
}

const computer = new ComputerBuilder().setProcessor('Amd ryzen 5 7535hs').setRAM(16).setSSD(256).setVideoCard('RTX 2050').build();

computer.print()

