# Prototype

**Կատեգորիա՝** Creational (ստեղծող pattern)

## Ի՞նչ է սա

Prototype-ը pattern է, որտեղ **object-ը ինքն է կարողանում ստեղծել իր պատճենը (copy)**՝ `clone()` method-ով։ Նոր object-ը զրոյից ստեղծելու փոխարեն վերցնում ենք պատրաստի object-ը (prototype) և պատճենում այն, հետո փոխում միայն այն, ինչ պետք է։

## Ի՞նչ խնդիր է լուծում

Պատկերացնենք խաղ, որտեղ կա պատրաստի հերոս՝ անունով, մակարդակով, զենքով։ Եթե ուզում ենք նրա պատճենը, դրսից պետք է իմանալ **բոլոր** field-երը և ձեռքով փոխանցել դրանք `new Character(...)`-ին։ Հետո, երբ class-ում նոր field ավելանա, պետք կլինի փոխել բոլոր այն տեղերը, որտեղ պատճեն ենք սարքում։

Իսկ եթե ուղղակի գրենք `const copy = hero`, պատճեն **չի** ստեղծվի․ երկու փոփոխականները ցույց կտան **նույն** object-ը, և `copy`-ն փոխելիս կփոխվի նաև `hero`-ն։

## Լուծումը

Պատճենելու պատասխանատվությունը տալիս ենք **հենց object-ին**․ class-ը ունի `clone()` method, որը վերադարձնում է **նոր** object՝ իր բոլոր field-երի նույն արժեքներով։ Միայն class-ն ինքը գիտի, թե ինչ field-եր ունի, դրա համար էլ նա է պատճենում։

```
hero ──clone()──► copy (նոր object, նույն արժեքներ)
                   │
                   └─ copy.name = "Clone"  ← hero-ն չի փոխվում
```

## Անալոգիա

**Բջջի բաժանում 🧬** Բջիջը չի կառուցվում զրոյից, այն բաժանվում է և ստեղծում իր ճշգրիտ պատճենը։ Հետո յուրաքանչյուր բջիջ ապրում է իր կյանքով։

## Դիագրամ

```mermaid
classDiagram
    class Character {
        +name string
        +level number
        +weapon string
        +constructor(name string, level number, weapon string)
        +clone() Character
        +print() void
    }

    Character ..> Character : clone()
```

## Իմ օրինակը՝ խաղի հերոս

| Մաս | Դերը pattern-ում | Ինչ է անում |
|---|---|---|
| `Character` | **Prototype** | Պահում է `name`, `level`, `weapon` |
| `clone()` | Պատճենող method | Վերադարձնում է `new Character(...)`՝ իր `this.name`, `this.level`, `this.weapon` արժեքներով |
| `print()` | — | Տպում է հերոսի տվյալները |

`clone()`-ը նման է Memento-ի `save()`-ին․ երկուսն էլ վերադարձնում են `new ...(this.field, ...)`, բայց `save()`-ը ստեղծում է **ուրիշ** class-ի snapshot, իսկ `clone()`-ը՝ **նույն** class-ի լիարժեք պատճեն։

### Արդյունքը

```ts
const hero = new Character("Erik", 10, "sword");
const copy = hero.clone();

copy.name = "Clone";
copy.weapon = "Bow";

hero.print();
copy.print();
console.log(hero === copy);
```

```
Name: Erik, Level: 10, Weapon: sword
Name: Clone, Level: 10, Weapon: Bow
false
```

Պատճենը փոխեցինք, բայց **օրիգինալը մնաց նույնը**։ `false`-ը ապացուցում է, որ սրանք **տարբեր** object-ներ են։

## Տարբերությունը Singleton-ից

| | Singleton | Prototype |
|---|---|---|
| Object-ների քանակը | **Միայն մեկ** | Որքան ուզես պատճեններ |
| `a === b` | `true` (նույն object) | `false` (տարբեր object-ներ) |
| Ինչպես ենք ստանում | `getInstance()` | `clone()` |

## Shallow copy և deep copy

Մեր օրինակում բոլոր field-երը պարզ տիպեր են (`string`, `number`), դրա համար պատճենը լիովին անկախ է։ Եթե field-երից մեկը լիներ **object կամ array** (օրինակ՝ `inventory: string[]`), ապա `new Character(..., this.inventory)` կպատճեներ միայն **հղումը** (shallow copy), և երկու հերոսները կունենային **նույն** array-ը։ Լիարժեք պատճենի (deep copy) համար պետք է պատճենել նաև array-ը, օրինակ՝ `[...this.inventory]` կամ `structuredClone()`։

## Դրական և բացասական կողմեր

**Դրական**
- Պատճեն ստանալու համար պետք չէ իմանալ class-ի բոլոր field-երը։
- Բարդ object-ը կարելի է մեկ անգամ կարգավորել և հետո պարզապես պատճենել։
- Class-ում նոր field ավելացնելիս փոխվում է միայն `clone()`-ը։

**Բացասական**
- Եթե object-ը ներսում ունի ուրիշ object-ներ կամ array-ներ, պետք է հիշել deep copy-ի մասին, այլապես պատճենները կկիսեն նույն տվյալները։

## Ինչպես գործարկել

```bash
node creational/prototype/prototype.ts
```

(Պետք է Node.js 22+)
