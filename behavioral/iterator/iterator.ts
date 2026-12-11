interface IIterator {
    hasNext():boolean ;
    next(): string ;
}

class PlayListIterator implements IIterator {
    songs:string[] = []
    index = 0 ;
    constructor (songs:string[]) {
       this.songs = songs ;
    }

    hasNext(): boolean {
        return this.index < this.songs.length ? true : false ;
    }

    next(): string {
        let song = this.songs[this.index]
        this.index++ ;
        return song;
    }
}

class Playlist {
    songs:string[] = [] ;

    addSong(song:string): void {
        this.songs.push(song) ;
    }

    createIterator(): IIterator {
        return new PlayListIterator(this.songs) ;
    }
}

const playlist = new Playlist() 

playlist.addSong("Mala") ;
playlist.addSong("Cry Baby") ;
playlist.addSong("The trail") ;

const it = playlist.createIterator() ;

while(it.hasNext()) {
   console.log(it.next()) ;
}