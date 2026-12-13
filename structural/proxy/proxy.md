# Proxy

**Կատեգորիա՝** Structural (կառուցվածքային pattern)

## Ի՞նչ է սա

Proxy-ն (փոխարինող) pattern է, որը **կանգնում է իսկական object-ի առջև և վերահսկում է նրան հասնելը**։ Proxy-ն ունի **նույն interface-ը**, ինչ իսկական object-ը, դրա համար client-ը չի էլ նկատում, որ աշխատում է proxy-ի հետ։ Բայց նախքան հարցումը փոխանցելը proxy-ն կարող է ինչ-որ բան անել՝ ստուգել իրավունքները, պահել արդյունքը (cache), գրել log և այլն։

## Ի՞նչ խնդիր է լուծում

Ունենք database, որի հետ ցանկացածը կարող է կատարել ցանկացած հարցում, նույնիսկ `DELETE users`։ Պետք է, որ վտանգավոր գործողությունները կատարի **միայն admin-ը**։

Եթե ստուգումը գրենք database-ի class-ի մեջ, այն կխառնվի database-ի հիմնական աշխատանքին։ Իսկ եթե գրենք client-ի մոտ, պետք կլինի այն կրկնել ամեն տեղ, որտեղ database-ին դիմում ենք։

## Լուծումը

Ստեղծում ենք `DatabaseProxy`, որը․

1. իրականացնում է **նույն** `IDatabase` interface-ը, ինչ `RealDatabase`-ը,
2. ներսում պահում է իսկական database-ը,
3. `query()`-ում **նախ ստուգում է** դերը (`role`), և միայն admin-ի դեպքում փոխանցում հարցումը իսկական database-ին։ Մնացածների համար գցում է սխալ (`throw new Error`)։

```
Client ──query()──► DatabaseProxy ──(admin?)── այո ──► RealDatabase.query()
                                        │
                                        └─ ոչ ──► Error: Access denied
```

## Անալոգիա

**Պահակ մուտքի մոտ 🛡️** Շենք մտնելու համար անցնում ես պահակի մոտով։ Նա ստուգում է անցաթուղթը, և միայն դրանից հետո բաց է թողնում։ Շենքը նույնն է, պահակը պարզապես կանգնած է նրա առջև։

**Բանկային քարտ 💳** Քարտը փողի proxy է․ այն ունի նույն «interface»-ը, ինչ կանխիկը (կարելի է վճարել), բայց նախքան վճարումը բանկը ստուգում է PIN-ը և հաշվի մնացորդը։

## Դիագրամ

```mermaid
classDiagram
    class IDatabase {
        <<interface>>
        +query(sql string) void
    }
    class RealDatabase {
        +query(sql string) void
    }
    class DatabaseProxy {
        +role string
        +database RealDatabase
        +constructor(role string)
        +query(sql string) void
    }

    IDatabase <|.. RealDatabase : implements
    IDatabase <|.. DatabaseProxy : implements
    DatabaseProxy o--> RealDatabase : database
```

## Իմ օրինակը՝ database-ի պաշտպանություն

| Մաս | Դերը pattern-ում | Ինչ է անում |
|---|---|---|
| `IDatabase` | **Subject** (interface) | Կանոն․ `query(sql)` |
| `RealDatabase` | **Real Subject** | Իրականում կատարում է հարցումը՝ տպում `Executing: ...`։ Ոչինչ չգիտի ստուգումների մասին |
| `DatabaseProxy` | **Proxy** | Constructor-ով ստանում է `role`-ը, ներսում ստեղծում է `RealDatabase`։ `query()`-ում, եթե `role === 'admin'`, կանչում է `this.database.query(sql)`, հակառակ դեպքում՝ `throw new Error("Access denied")` |

`RealDatabase`-ում **ոչ մի տող չի փոխվել**․ ստուգման ամբողջ տրամաբանությունը proxy-ի մեջ է։

### Արդյունքը

```ts
new DatabaseProxy("admin").query("DELETE users");

// new DatabaseProxy("guest").query("DELETE users"); // Error: Access denied
```

```
Executing: DELETE users
```

Admin-ի հարցումը հասավ database-ին։ Եթե բացենք guest-ի տողը, ծրագիրը կկանգնի `Error: Access denied` սխալով, և հարցումը **չի հասնի** database-ին։

## Proxy-ի տեսակները

| Տեսակ | Ինչ է անում | Օրինակ |
|---|---|---|
| **Protection Proxy** | Ստուգում է իրավունքները | Մեր օրինակը՝ միայն admin |
| **Caching Proxy** | Պահում է արդյունքը և կրկին չի դիմում իսկական object-ին | Նույն հարցման պատասխանը վերցնում է cache-ից |
| **Virtual Proxy** | Ստեղծում է ծանր object-ը միայն այն ժամանակ, երբ այն իրոք պետք է | Մեծ նկարը բեռնվում է միայն երբ էկրանին է հայտնվում |
| **Logging Proxy** | Գրում է log ամեն կանչի մասին | «Ով, երբ և ինչ հարցում արեց» |

## Տարբերությունը Adapter-ից և Decorator-ից

| | Proxy | Adapter | Decorator |
|---|---|---|---|
| Interface-ը | **Նույնն** է, ինչ իսկական object-ինը | **Փոխում** է interface-ը | **Նույնն** է |
| Նպատակը | **Վերահսկել** մուտքը | **Համատեղել** | **Ավելացնել** նոր վարք |
| Ով է ստեղծում իսկական object-ը | Հաճախ ինքը proxy-ն | Դրսից են տալիս | Դրսից են տալիս |

## Դրական և բացասական կողմեր

**Դրական**
- Կարելի է վերահսկել object-ին հասնելը՝ առանց նրան փոխելու։
- Client-ը չի նկատում տարբերությունը, քանի որ interface-ը նույնն է։
- Ստուգումները, cache-ը, log-երը մեկ տեղում են։

**Բացասական**
- Ավելանում է ևս մեկ շերտ, որը կարող է դանդաղեցնել պատասխանը։
- Կոդը դառնում է ավելի բարդ։

## Ինչպես գործարկել

```bash
node structural/proxy/proxy.ts
```

(Պետք է Node.js 22+)
