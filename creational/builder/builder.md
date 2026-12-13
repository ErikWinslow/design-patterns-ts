# Builder

**Կատեգորիա՝** Creational (ստեղծող pattern)

## Ի՞նչ է սա

Builder-ը pattern է, որը թույլ է տալիս **բարդ object-ը հավաքել քայլ առ քայլ**՝ հասկանալի անուններով method-ներով, և վերջում ստանալ պատրաստի object-ը։ Կարելի է կանչել միայն անհրաժեշտ քայլերը, իսկ մնացածները կմնան լռելյայն (default) արժեքներով։

## Ի՞նչ խնդիր է լուծում

Համակարգիչը ունի շատ դետալներ՝ պրոցեսոր, RAM, վիդեոքարտ, SSD, և **ոչ բոլորն են պարտադիր**․ գրասենյակային համակարգչին վիդեոքարտ պետք չէ։ Եթե ամեն ինչ փոխանցենք constructor-ով, կստացվի այսպես․

```ts
new Computer("i9", 32, "RTX 4090", 1000)
new Computer("i3", 8, ???, 256)   // իսկ եթե վիդեոքարտ չկա՞
```

- Անհասկանալի է, թե որ թիվը ինչ է նշանակում (`32`-ը RAM է, թե SSD)։
- Եթե դետալը չկա, միևնույն է պետք է ինչ-որ բան փոխանցել։
- Ամեն նոր դետալ ավելացնելիս constructor-ը ավելի է երկարում։

## Լուծումը

Object-ի հավաքումը տեղափոխում ենք առանձին class-ի մեջ՝ **builder**։

1. `Computer`-ը **constructor չունի**, իսկ նրա բոլոր field-երն ունեն default արժեքներ (`'none'`, `0`)։
2. `ComputerBuilder`-ը ներսում պահում է հավաքվող համակարգիչը (`private computer = new Computer()`)։
3. Յուրաքանչյուր դետալի համար կա առանձին method (`setProcessor`, `setRAM`, …), որը դնում է արժեքը և **վերադարձնում `this`**՝ builder-ին, որպեսզի կարելի լինի կետով շարունակել հաջորդ քայլը (**method chaining**)։
4. `build()`-ը վերադարձնում է պատրաստի համակարգիչը։

```
new ComputerBuilder()
   .setProcessor(...)   → return this (builder)
   .setRAM(...)         → return this (builder)
   .setSSD(...)         → return this (builder)
   .setVideoCard(...)   → return this (builder)
   .build()             → return this.computer (Computer)
```

## Անալոգիա

**Համակարգչի հավաքում խանութում 💻** Վաճառողին չես ասում բոլոր պարամետրերը մեկ նախադասությամբ։ Ասում ես քայլ առ քայլ՝ «Ryzen պրոցեսոր դրեք», «16GB RAM», «RTX 2050», և վերջում՝ «հավաքեք»։ Գրասենյակային համակարգիչ հավաքողը ուղղակի չի ասում վիդեոքարտի մասին։

## Դիագրամ

```mermaid
classDiagram
    class Computer {
        +processor string
        +RAM number
        +videoCard string
        +SSD number
        +print() void
    }
    class ComputerBuilder {
        -computer Computer
        +setProcessor(nameProcessor string) ComputerBuilder
        +setRAM(gb number) ComputerBuilder
        +setVideoCard(nameVideoCard string) ComputerBuilder
        +setSSD(gb number) ComputerBuilder
        +build() Computer
    }

    ComputerBuilder o--> Computer : computer
```

## Իմ օրինակը՝ համակարգչի հավաքում

| Մաս | Դերը pattern-ում | Ինչ է անում |
|---|---|---|
| `Computer` | **Product** | Պահում է դետալները default արժեքներով (`'none'`, `0`)։ `print()`-ը տպում է համակարգչի նկարագրությունը |
| `ComputerBuilder` | **Builder** | Պահում է հավաքվող `computer`-ը։ `set...()` method-ները դնում են դետալը և վերադարձնում `this`, `build()`-ը վերադարձնում է `this.computer` |

Ամենակարևորը՝ **ով ինչ է վերադարձնում**․

| Method | Վերադարձնում է | Ինչու |
|---|---|---|
| `setProcessor`, `setRAM`, … | `this` (builder) | Որպեսզի կետով կանչվի հաջորդ քայլը |
| `build()` | `this.computer` (Computer) | Սա պատրաստի արդյունքն է |

Եթե `setRAM()`-ը վերադարձներ `this.computer.RAM` (այսինքն՝ թիվ `16`), ապա հաջորդ `.setSSD()`-ը կկանչվեր **թվի** վրա, և ծրագիրը կընկներ, որովհետև թիվը այդպիսի method չունի։

`Computer`-ը չունի constructor, որովհետև նրա բոլոր դետալները դնում է builder-ը։ Եթե constructor-ը պահանջեր բոլոր 4 դետալները, Builder-ի իմաստը կկորեր։

### Արդյունքը

```ts
const computer = new ComputerBuilder()
    .setProcessor('Amd ryzen 5 7535hs')
    .setRAM(16)
    .setSSD(256)
    .setVideoCard('RTX 2050')
    .build();

computer.print();
```

```
PC: CPU Amd ryzen 5 7535hs, RAM 16GB, GPU RTX 2050, SSD 256GB
```

Եթե գրասենյակային համակարգիչ հավաքելիս `setVideoCard()`-ը **չկանչենք**, `videoCard`-ը կմնա իր default արժեքով, և `print()`-ը կտպի `GPU none`։

## Director (ըստ ցանկության)

GoF գրքում Builder-ի հետ հաճախ օգտագործվում է նաև **Director** («պրոֆեսիոնալ հավաքող») class, որը գիտի պատրաստի «բաղադրատոմսեր»՝ օրինակ `buildGamingPC(builder)` կամ `buildOfficePC(builder)`։ Իսկ եթե builder-ները մի քանիսն են (օրինակ՝ մեկը հավաքում է իսկական համակարգիչ, մյուսը՝ նույն քայլերով կազմում է գների կտրոն), ապա նրանց համար ստեղծում են ընդհանուր interface (`IComputerBuilder`)։ Մեր օրինակում builder-ը մեկն է, դրա համար interface և Director պետք չեն։

## Տարբերությունը Abstract Factory-ից

| | Builder | Abstract Factory |
|---|---|---|
| Ինչ է ստեղծում | **Մեկ** բարդ object՝ քայլ առ քայլ | Կապված object-ների **ընտանիք**՝ միանգամից |
| Ով է որոշում դետալները | Client-ը, ով կանչում է `set...()`-երը | Գործարանը (BMW-ի գործարանը միշտ BMW-ի դետալներ է տալիս) |
| Երբ է object-ը պատրաստ | Միայն `build()`-ից հետո | Անմիջապես `create...()`-ից հետո |

## Դրական և բացասական կողմեր

**Դրական**
- Կոդը կարդացվում է ինչպես պատվեր՝ `.setProcessor(...).setRAM(...)`։
- Կարելի է կանչել միայն անհրաժեշտ քայլերը, մնացածը կմնան default։
- Պետք չէ հիշել constructor-ի պարամետրերի հերթականությունը։

**Բացասական**
- Ավելանում է ևս մեկ class (builder)։
- Պարզ object-ների համար (2-3 field) builder-ը ավելորդ է։

## Ինչպես գործարկել

```bash
node creational/builder/computer-builder.ts
```

(Պետք է Node.js 22+)
