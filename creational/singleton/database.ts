class DataBaseConnect {
    private static instance:DataBaseConnect | null = null ;
    private constructor() {console.log(`Conecting to database...`)}
    
    static getInstance():DataBaseConnect {
        if (DataBaseConnect.instance === null) {
           DataBaseConnect.instance = new DataBaseConnect()
        }
        return DataBaseConnect.instance
    }

    query (sql:string): void {
      console.log(`Executing ${sql}`) ;
    }
}

const userDB = DataBaseConnect.getInstance() ;

const orderDB = DataBaseConnect.getInstance() ;

userDB.query("SLECT * FROM users") ;

orderDB.query("SELECT * FROM orders") ;

console.log(userDB === orderDB) ;