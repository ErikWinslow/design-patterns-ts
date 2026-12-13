interface IDatabase {
    query(sql:string): void
}

class RealDatabase implements IDatabase {
    query(sql: string): void {
        console.log(`Executing: ${sql}`) ;
    }
}

class DatabaseProxy implements IDatabase {
    role:string = 'none'
    database = new RealDatabase();
    constructor(role:string) {
       this.role = role ;
    }
    query(sql: string): void {
        if (this.role === 'admin') {this.database.query(sql)} else {throw new Error("Acces denied")}       
    }
}

const admin = new DatabaseProxy("admin").query("DELETE users") ;

// const guest = new DatabaseProxy("guest").query("DELETE users") ; // Error Access denied ;