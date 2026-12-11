# Memento

**Կատեգորիա՝** Behavioral (վարքային pattern)

## Ի՞նչ է սա

Memento-ն pattern է, որը թույլ է տալիս **պահպանել object-ի վիճակի «լուսանկարը» (snapshot)** և հետո **վերադառնալ այդ վիճակին**։ Ընդ որում object-ն ինքն է ստեղծում իր snapshot-ը և ինքն է վերականգնվում դրանից, իսկ snapshot-երը պահող class-ը դրանց ներսը չի նայում։

## Ի՞նչ խնդիր է լուծում

Պատկերացնենք խաղ․ դու 3-րդ մակարդակում ես, 100 HP։ Boss-ի հետ կռվից առաջ ուզում ես **պահպանվել**, որպեսզի պարտվելու դեպքում վերադառնաս։

Եթե պահպանումը գրենք խաղից դուրս, այդ կոդը պետք է իմանա խաղի բոլոր field-երը (`level`, `health`, ապագայում՝ `coins`, `inventory`…)։ Խաղում նոր field ավելացնելիս պետք կլինի փոխել նաև պահպանման կոդը։

## Լուծումը

Pattern-ը բաժանում է աշխատանքը երեք դերի․

- **Originator** (`Game`)՝ ինքն է ստեղծում իր snapshot-ը (`save()`) և ինքն է վերականգնվում (`restore()`)։ Միայն նա գիտի, թե ինչ field-եր պետք է պահել։
- **Memento** (`GameSnapshot`)՝ snapshot-ը։ Պարզապես պահում է տվյալները որոշակի պահի համար, ոչինչ չի անում։
- **Caretaker** (`SaveManager`)՝ snapshot-երը պահում է array-ում, բայց **դրանց ներսը չի նայում**։ Նա միայն գիտի՝ «պահիր» և «վերադարձրու վերջինը»։

```
           save()                   push
  Game ─────────────► GameSnapshot ──────► SaveManager.saves[]
   ▲                                              │
   └────────────── restore(snapshot) ◄─── pop ────┘
```

## Անալոգիա

**Լուսանկար վերանորոգումից առաջ 📸** Նախքան սենյակում ամեն ինչ տեղափոխելը, լուսանկարում ես այն։ Եթե արդյունքը դուր չեկավ, նայում ես լուսանկարին և ամեն ինչ դասավորում ինչպես առաջ էր։ Լուսանկարը ինքը ոչինչ չի անում, պարզապես հիշում է՝ ինչպես էր։

## Դիագրամ

```mermaid
classDiagram
    class GameSnapshot {
        +level number
        +health number
        +constructor(level number, health number)
    }
    class Game {
        +level number
        +health number
        +levelUp() void
        +takeDamage(amount number) void
        +print() void
        +save() GameSnapshot
        +restore(snapshot GameSnapshot) void
    }
    class SaveManager {
        +game Game
        +saves GameSnapshot[]
        +constructor(game Game)
        +backup() void
        +undo() void
    }

    Game ..> GameSnapshot : creates
    SaveManager --> Game : game
    SaveManager o--> GameSnapshot : saves
```

## Իմ օրինակը՝ պահպանում խաղում

| Մաս | Դերը pattern-ում | Ինչ է անում |
|---|---|---|
| `GameSnapshot` | **Memento** | Պահում է `level`-ը և `health`-ը պահպանման պահին։ Method-ներ չունի |
| `Game` | **Originator** | Խաղն ինքը։ `save()`-ը **վերադարձնում է** նոր `GameSnapshot` ընթացիկ արժեքներով, `restore(snapshot)`-ը արժեքները վերցնում է snapshot-ից և դնում իր field-երում |
| `SaveManager` | **Caretaker** | Պահում է snapshot-երը `saves` array-ում։ `backup()`-ը կանչում է `game.save()` և արդյունքը `push` է անում, `undo()`-ը `pop` է անում վերջին snapshot-ը և տալիս `game.restore()`-ին |

`Game`-ը **constructor չունի**, որովհետև խաղը միշտ սկսվում է նույն արժեքներով (`level = 1`, `health = 100`)։ `SaveManager`-ը ունի constructor, որովհետև նրան պետք է դրսից տալ, թե **որ խաղն** է պահպանում։

Այստեղ interface պետք չէ․ կա միայն մեկ խաղ և snapshot-ի մեկ տեսակ, փոխարինելու բան չկա։

### Արդյունքը

```ts
const game = new Game();
const saves = new SaveManager(game);

game.levelUp();
game.levelUp();
game.print();

saves.backup();       // 💾 պահպանվում ենք boss-ից առաջ
game.takeDamage(90);  // boss-ը հարվածում է
game.print();

saves.undo();         // ⏪ վերադառնում ենք
game.print();
```

```
Information PLayer Level:3 Health:100
Information PLayer Level:3 Health:10
Information PLayer Level:3 Health:100
```

Boss-ից հետո մնացել էր 10 HP, բայց `undo()`-ից հետո խաղը **վերադարձավ պահպանված վիճակին**՝ 100 HP։

## Տարբերությունը Command-ից

Երկուսն էլ կարող են անել `undo`, բայց տարբեր կերպ․

| | Command | Memento |
|---|---|---|
| Ինչ է հիշում | **Գործողությունը** («ավելացրեց "Bro"») | **Ամբողջ վիճակը** (`level` + `health`) |
| Ինչպես է հետ բերում | Կատարում է **հակառակ գործողությունը** (`remove`) | Պարզապես **դնում է հին արժեքները** |
| Ինչ է պահվում array-ում | Command object-ներ | Snapshot-եր |

## Դրական և բացասական կողմեր

**Դրական**
- Կարելի է հեշտությամբ վերադառնալ նախորդ վիճակին։
- Խաղի field-երը չեն բացվում դրսի կոդի համար․ snapshot-ը ստեղծում և կարդում է միայն `Game`-ը։
- `SaveManager`-ը չի փոխվում, եթե `Game`-ում նոր field ավելանա։

**Բացասական**
- Եթե snapshot-երը շատ են կամ վիճակը մեծ է, շատ հիշողություն է ծախսվում։
- Ամեն `save()` ստեղծում է նոր object, որը կարող է դանդաղեցնել ծրագիրը, եթե պահպանվում ենք շատ հաճախ։

## Ինչպես գործարկել

```bash
node behavioral/memento/memento.ts
```

(Պետք է Node.js 22+)
