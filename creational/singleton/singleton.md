# Singleton

**Կատեգորիա՝** Creational (ստեղծող pattern)

## Ի՞նչ է սա

Singleton-ը pattern է, որը երաշխավորում է, որ **class-ը կունենա միայն մեկ object ամբողջ ծրագրում**, և տալիս է այդ object-ին հասնելու մեկ ընդհանուր եղանակ։ Քանի անգամ էլ խնդրես, կստանաս **նույն** object-ը։

## Ի՞նչ խնդիր է լուծում

Database-ի հետ կապ (connection) բացելը **թանկ** գործողություն է․ պետք է միանալ server-ին, անցնել ստուգում (authorization), և դա ժամանակ է խլում։ Եթե ծրագրի յուրաքանչյուր մաս (user-ներ, պատվերներ, վճարումներ) բացի **իր** connection-ը, database-ը կծանրաբեռնվի, իսկ ծրագիրը կդանդաղի։

Պետք է, որ connection-ը լինի **մեկը**, և բոլորը օգտագործեն հենց այն։

## Լուծումը

Singleton-ը օգտագործում է երեք բան․

1. **`private constructor`**՝ դրսից `new DataBaseConnect()` գրել **հնարավոր չէ**, TypeScript-ը թույլ չի տա։
2. **`private static instance`**՝ field, որտեղ պահվում է այդ միակ object-ը։ `static` նշանակում է, որ field-ը պատկանում է **class-ին**, ոչ թե առանձին object-ի, այսինքն՝ այն մեկն է բոլորի համար։
3. **`static getInstance()`**՝ object ստանալու միակ եղանակը․ եթե object-ը դեռ չկա, ստեղծում է, իսկ եթե արդեն կա, վերադարձնում է **նույնը**։

```
getInstance()
   │
   ├─ instance === null ?  ── այո ──► instance = new DataBaseConnect()
   │                                          │
   └──────────────────────────────────────────┴──► return instance
```

## Անալոգիա

**Բանալին կախիչի վրա 🔑** Պատին կա կախիչ database-ի բանալու համար։ Մարդիկ գալիս են և ասում՝ «տուր բանալին»։ Եթե կախիչը **դատարկ** է, պատրաստում ենք բանալի և կախում։ Հետո տալիս ենք բանալին **կախիչից**։ Առաջին մարդը կստանա նոր բանալի, իսկ երկրորդը, երրորդը, տասներորդը՝ **նույն** բանալին։

- կախիչը՝ `static instance` field-ն է,
- «տուր բանալին»՝ `getInstance()` method-ն է։

## Դիագրամ

```mermaid
classDiagram
    class DataBaseConnect {
        -instance$ DataBaseConnect | null
        -constructor()
        +getInstance()$ DataBaseConnect
        +query(sql string) void
    }

    DataBaseConnect --> DataBaseConnect : instance
```

(`$` նշանը Mermaid-ում նշանակում է `static`, `-`՝ `private`)

## Իմ օրինակը՝ database connection

| Մաս | Ինչու է պետք | Ինչ կլինի առանց դրա |
|---|---|---|
| `private constructor` | Դրսից `new` գրել չի կարելի։ Ներսում տպում է `Connecting to database...` | Ցանկացածը կգրի `new DataBaseConnect()` և կբացի երկրորդ connection |
| `static instance` | Կախիչը մեկն է **ամբողջ class-ի** համար | Տեղ չի լինի պահելու connection-ը մինչև object-ի ստեղծումը |
| `private` `instance`-ի մոտ | Դրսից կախիչին չեն դիպչում | Ինչ-որ մեկը կգրի `DataBaseConnect.instance = null` և կփչացնի ամեն ինչ |
| `static getInstance()` | Կանչվում է **առանց object-ի**՝ class-ի անունով | Կստացվեր թակարդ․ method-ը կանչելու համար պետք է object, իսկ object-ը կարելի է ստանալ միայն method-ով 🐔🥚 |
| `query(sql)` | Սովորական method, կատարում է հարցումը | — |

`static` method-ի ներսում static field-ին դիմում ենք **class-ի անունով**՝ `DataBaseConnect.instance`, ոչ թե `this.instance`։

Այստեղ interface պետք չէ․ class-ը մեկն է, և Singleton-ի իմաստն էլ այն է, որ երկրորդ տարբերակ **չպետք է լինի**։

### Արդյունքը

```ts
const userDB = DataBaseConnect.getInstance();
const orderDB = DataBaseConnect.getInstance();

userDB.query("SELECT * FROM users");
orderDB.query("SELECT * FROM orders");

console.log(userDB === orderDB);
```

```
Conecting to database...
Executing SLECT * FROM users
Executing SELECT * FROM orders
true
```

`getInstance()`-ը կանչվեց **երկու անգամ**, բայց `Connecting...` տպվեց **միայն մեկ անգամ**, այսինքն՝ constructor-ը աշխատեց մեկ անգամ։ `true`-ն ապացուցում է, որ `userDB`-ն և `orderDB`-ն **նույն object-ն են**։

## Դրական և բացասական կողմեր

**Դրական**
- Երաշխավորված է, որ object-ը միայն մեկն է։
- Object-ը ստեղծվում է միայն այն ժամանակ, երբ առաջին անգամ պետք է (lazy initialization)։
- Ծրագրի ցանկացած տեղից կարելի է հասնել դրան `getInstance()`-ով։

**Բացասական**
- Իրականում դա **global փոփոխական** է, և դժվար է հետևել, թե ով և երբ է այն փոխում։
- Դժվար է test անել, որովհետև object-ը չի կարելի փոխարինել ուրիշով։
- Class-ը կատարում է երկու գործ՝ իր հիմնական աշխատանքը և վերահսկում, որ object-ը մեկը լինի։

## Ինչպես գործարկել

```bash
node creational/singleton/database.ts
```

(Պետք է Node.js 22+)
