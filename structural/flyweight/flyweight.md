# Flyweight

**Կատեգորիա՝** Structural (կառուցվածքային pattern)

## Ի՞նչ է սա

Flyweight-ը («թեթևքաշային») pattern է, որը **խնայում է հիշողությունը**, երբ ունենք շատ նման object-ներ։ Object-ների **ընդհանուր** (կրկնվող) տվյալները պահվում են **մեկ ընդհանուր object-ում**, իսկ ամեն object պահում է միայն **իր սեփական** տվյալները և հղում ընդհանուրին։

- **Intrinsic state** (ներքին, ընդհանուր)՝ նույնն է շատ object-ների մոտ, պահվում է flyweight-ում։
- **Extrinsic state** (արտաքին, սեփական)՝ յուրաքանչյուր object-ի մոտ տարբեր է։

## Ի՞նչ խնդիր է լուծում

Շախմատի տախտակին կա **32 խաղաքար**, բայց **տեսակները** ընդամենը 12-ն են (սպիտակ զինվոր, սպիտակ ձի, … սև արքա)։ Ութ սպիտակ զինվորները **բացարձակապես նույնն են**՝ նույն գույնը, անունը, նշանը, քայլելու կանոնը։ Տարբերվում են միայն **վանդակով**։

Եթե ամեն խաղաքար պահի իր սեփական պատճենը «ինչպես է նա տեսքով և ինչպես է քայլում», նույն տվյալները կկրկնվեն տասնյակ անգամ։ Իսկ շախմատային ծրագիրը, որը առաջ է հաշվում **միլիոնավոր դիրքեր**, կծախսի հսկայական հիշողություն։

Նույն խնդիրը կա խաղերում (հազարավոր ծառեր, փամփուշտներ), տեքստային խմբագրիչներում (ամեն տառ) և այլն։

## Լուծումը

Բաժանում ենք երկու մասի․

1. **`PieceType`** (flyweight)՝ ընդհանուր մասը՝ `color`, `name`, `symbol`։ Ամեն տեսակից ստեղծվում է **միայն մեկ** object։ Նրա `draw(square)` method-ը վանդակը **չի պահում**, այլ ստանում է որպես parameter։
2. **`Piece`**՝ սեփական մասը՝ միայն `square` և **հղում** իր տեսակին (`type: PieceType`)։
3. **`PieceFactory`**՝ հետևում է, որ նույն տեսակը երկու անգամ չստեղծվի․ եթե այդպիսի տեսակ արդեն կա, վերադարձնում է **նույնը**, եթե չկա՝ ստեղծում է նորը։

```
                       ┌─ ♙ a2
"white pawn" (1 հատ) ◄─┼─ ♙ b2       7 խաղաքար,
                       ├─ ♙ c2       բայց ընդամենը 3 PieceType
                       └─ ♙ d2
"white knight" (1 հատ) ◄─┬─ ♘ b1
                         └─ ♘ g1
"black king" (1 հատ) ◄──── ♚ e8
```

## Անալոգիա

**Կինոթատրոնի նստատեղեր 🎬** Դահլիճում կա 300 տեղ, բայց տեսակները ընդամենը 2-ն են՝ սովորական և VIP։ Իմաստ չունի 300 անգամ պահել «VIP՝ փափուկ բազկաթոռ, 3000 դրամ», բավական է մեկ «VIP» object, իսկ ամեն տեղ պահում է միայն իր շարքն ու համարը։

## Դիագրամ

```mermaid
classDiagram
    class PieceType {
        +color string
        +name string
        +symbol string
        +constructor(color string, name string, symbol string)
        +draw(square string) void
    }
    class Piece {
        +square string
        +type PieceType
        +constructor(square string, type PieceType)
        +draw() void
    }
    class PieceFactory {
        -types PieceType[]
        +getType(color string, name string, symbol string) PieceType
        +count() number
    }

    Piece --> PieceType : type (ընդհանուր)
    PieceFactory o--> PieceType : types
```

## Իմ օրինակը՝ շախմատ

| Մաս | Դերը pattern-ում | Ինչ է անում |
|---|---|---|
| `PieceType` | **Flyweight** | Պահում է ընդհանուր տվյալները (intrinsic)՝ գույն, անուն, նշան։ `draw(square)`-ը վանդակը ստանում է դրսից |
| `Piece` | **Context** | Պահում է սեփական տվյալը (extrinsic)՝ `square`, և հղում իր `PieceType`-ին։ `draw()`-ը կանչում է `this.type.draw(this.square)` |
| `PieceFactory` | **Flyweight Factory** | Պահում է ստեղծված տեսակները `types` array-ում։ `getType()`-ը ցիկլով փնտրում է նույն գույնի **և** անվան տեսակը (`&&`)․ գտավ՝ վերադարձնում է այն, չգտավ՝ տպում է `Creating...`, ստեղծում, `push` է անում և վերադարձնում |

`getType()`-ի տրամաբանությունը նման է Singleton-ի `getInstance()`-ին՝ «եթե չկա, ստեղծիր, հետո վերադարձրու», բայց Singleton-ում object-ը **մեկն է ամբողջ class-ի համար**, իսկ այստեղ՝ **մեկը ամեն տեսակի համար**։

Ցիկլի ներսում `return`-ը միանգամից դուրս է գալիս method-ից, դրա համար ցիկլից հետո գրված կոդը կատարվում է **միայն այն դեպքում, երբ ոչինչ չի գտնվել**։

### Արդյունքը

```ts
const factory = new PieceFactory();
const pieces: Piece[] = [];

for (const col of ["a", "b", "c", "d"]) {
    pieces.push(new Piece(`${col}2`, factory.getType("white", "pawn", "♙")));
}

pieces.push(new Piece("b1", factory.getType("white", "knight", "♘")));
pieces.push(new Piece("g1", factory.getType("white", "knight", "♘")));
pieces.push(new Piece("e8", factory.getType("black", "king", "♚")));

for (const p of pieces) {
    p.draw();
}

console.log(`Pieces: ${pieces.length}, piece types: ${factory.count()}`);
```

```
Creating new piece type: white pawn
Creating new piece type: white knight
Creating new piece type: black king
white pawn ♙ at a2
white pawn ♙ at b2
white pawn ♙ at c2
white pawn ♙ at d2
white knight ♘ at b1
white knight ♘ at g1
black king ♚ at e8
Pieces: 7, piece types: 3
```

`Creating...`-ը տպվեց **ընդամենը 3 անգամ**, չնայած խաղաքարերը 7-ն են․ 4 զինվորները օգտագործում են **նույն** «white pawn» object-ը, 2 ձիերը՝ նույն «white knight»-ը։

## Տարբերությունը Singleton-ից և Prototype-ից

| | Flyweight | Singleton | Prototype |
|---|---|---|---|
| Քանի object | **Մեկը ամեն տեսակի համար** | **Մեկը ամբողջ class-ի համար** | Որքան ուզես **պատճեններ** |
| Նպատակը | Խնայել հիշողությունը՝ **կիսելով** ընդհանուր տվյալները | Երաշխավորել, որ object-ը մեկն է | Արագ ստեղծել նոր object պատճենելով |

## Դրական և բացասական կողմեր

**Դրական**
- Խիստ խնայում է հիշողությունը, երբ նման object-ները շատ են։
- Ընդհանուր տվյալները մեկ տեղում են․ փոխելով «white pawn»-ի նշանը՝ այն կփոխվի բոլոր զինվորների մոտ։

**Բացասական**
- Կոդը բարդանում է․ պետք է տվյալները բաժանել ընդհանուրի և սեփականի։
- Flyweight-ը **չպետք է փոխվի** մեկ object-ի համար, այլապես կփոխվի բոլորի մոտ։
- Եթե object-ները քիչ են (ինչպես 7 խաղաքարը), խնայողությունը աննշան է․ pattern-ը իմաստ ունի հազարավոր և միլիոնավոր object-ների դեպքում։

## Ինչպես գործարկել

```bash
node structural/flyweight/flyweight.ts
```

(Պետք է Node.js 22+)
