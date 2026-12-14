# Decorator

**Կատեգորիա՝** Structural (կառուցվածքային pattern)

## Ի՞նչ է սա

Decorator-ը pattern է, որը թույլ է տալիս **object-ին ավելացնել նոր վարք՝ այն «փաթաթելով» (wrap) մեկ այլ object-ի մեջ**, որն ունի **նույն interface-ը**։ Բուն class-ը չի փոխվում, իսկ փաթաթանները կարելի է հագցնել շերտերով՝ ցանկացած քանակով և հերթականությամբ։

## Ի՞նչ խնդիր է լուծում

RPG խաղում հերոսը կարող է վերցնել սուր, զրահ, խմել էլիքսիր։ Եթե ամեն համադրության համար գրենք առանձին class․

```
HeroWithSword, HeroWithArmor, HeroWithSwordAndArmor,
HeroWithSwordAndPotion, HeroWithSwordAndArmorAndPotion ...
```

class-ների քանակը կաճի շատ արագ, իսկ նոր իր ավելացնելը կպահանջի ևս տասնյակ class։ Իսկ եթե ամեն ինչ գրենք `Hero` class-ի մեջ (`hasSword`, `hasArmor`…), այն կդառնա հսկայական, և ամեն նոր իր կպահանջի փոխել `Hero`-ն։

## Լուծումը

1. Ընդհանուր interface՝ `IHero` (`getDescription()`, `getPower()`)։
2. `Hero`-ն իրականացնում է այն՝ իր բազային ուժով։
3. Ընդհանուր `abstract class SubjectWeapon`-ը (decorator) **նույնպես** իրականացնում է `IHero`-ն և ներսում պահում է **այն, ում փաթաթում է** (`hero: IHero`)։ Նրա method-ները հարցնում են ներսում եղածին և **ավելացնում իրենցը**․
   - `getPower()` → `this.bonusPower + this.hero.getPower()`
   - `getDescription()` → `this.hero.getDescription() + ` + ${this.itemName}``
4. Կոնկրետ իրերը (`Sword`, `Armor`, `Potion`) ժառանգում են `SubjectWeapon`-ը և ունեն միայն constructor, որը `super(...)`-ով փոխանցում է իրենց ուժն ու անունը։

Քանի որ իրն էլ է `IHero`, այն կարելի է **կրկին փաթաթել** մեկ ուրիշ իրով․

```
Potion( Armor( Sword( Hero ) ) )

full.getPower()
 └─ Potion:  30 + Armor.getPower()
              └─ Armor: -20 + Sword.getPower()
                          └─ Sword: 50 + Hero.getPower()
                                       └─ Hero: 10
 = 30 + (-20) + 50 + 10 = 70
```

## Անալոգիա

**Հագուստի շերտեր 🧥** Դու նույն մարդն ես, բայց ցուրտ է՝ հագնում ես սվիտեր, ավելի ցուրտ է՝ վերևից բաճկոն, անձրև է՝ անձրևանոց։ Յուրաքանչյուր շերտ ավելացնում է իրենը, և ցանկացած պահի կարելի է հանել։

**RPG խաղի հերոս ⚔️** Հերոսը վերցնում է սուր, հագնում զրահ, խմում էլիքսիր։ Հերոսն ինքը չի փոխվում, բայց ամեն իր փոխում է նրա ուժը։

## Դիագրամ

```mermaid
classDiagram
    class IHero {
        <<interface>>
        +getDescription() string
        +getPower() number
    }
    class Hero {
        +name string
        +health number
        +power number
        +constructor(name string, health number, power number)
        +getDescription() string
        +getPower() number
    }
    class SubjectWeapon {
        <<abstract>>
        +hero IHero
        +bonusPower number
        +itemName string
        +constructor(hero IHero, bonusPower number, itemName string)
        +getDescription() string
        +getPower() number
    }
    class Sword {
        +constructor(hero IHero)
    }
    class Armor {
        +constructor(hero IHero)
    }
    class Potion {
        +constructor(hero IHero)
    }

    IHero <|.. Hero : implements
    IHero <|.. SubjectWeapon : implements
    SubjectWeapon <|-- Sword : extends
    SubjectWeapon <|-- Armor : extends
    SubjectWeapon <|-- Potion : extends
    SubjectWeapon o--> IHero : hero (փաթաթում է)
```

## Իմ օրինակը՝ RPG հերոս

| Մաս | Դերը pattern-ում | Ինչ է անում |
|---|---|---|
| `IHero` | **Component** (interface) | Կանոն․ `getDescription()` և `getPower()` |
| `Hero` | **Concrete Component** | Բուն հերոսը՝ անուն, առողջություն, բազային ուժ (10) |
| `SubjectWeapon` | **Base Decorator** (abstract class) | Պահում է `hero: IHero`, `bonusPower`, `itemName`։ Method-ները հարցնում են ներսում եղածին և ավելացնում իրենցը |
| `Sword` | **Concrete Decorator** | `super(hero, 50, "SilverSword")` |
| `Armor` | **Concrete Decorator** | `super(hero, -20, "Armor-Bear")`՝ ծանր զրահը նվազեցնում է հարվածի ուժը |
| `Potion` | **Concrete Decorator** | `super(hero, 30, "Thunderbolt")` |

Գլխավորը․ **`hero` field-ի տիպը `IHero` է, ոչ թե `Hero`**։ Դրա շնորհիվ `Armor`-ը կարող է փաթաթել ոչ միայն հերոսին, այլ նաև արդեն սրով հերոսին (`Sword`), որովհետև նա նույնպես `IHero` է։

Ամբողջ տրամաբանությունը գրված է **մեկ անգամ** `SubjectWeapon`-ում, իսկ իրերը տարբերվում են միայն թվերով և անուններով։ Նոր իր ավելացնելու համար (օրինակ՝ `Shield`) բավական է գրել 5 տողանոց class։

### Արդյունքը

```ts
const hero = new Hero("Erik", 100, 10);
const full = new Potion(new Armor(new Sword(hero)));

console.log(hero.getDescription());
console.log(full.getDescription());
console.log(full.getPower());
console.log(hero.getPower());
```

```
Hero Name: Erik Hero health 100
Hero Name: Erik Hero health 100+ SilverSword+ Armor-Bear+ Thunderbolt
70
10
```

`hero`-ն **չփոխվեց**՝ նրա ուժը մնաց 10, իսկ «հագնված» `full`-ի ուժը 70 է (10 + 50 − 20 + 30)։

## Տարբերությունը Proxy-ից և Composite-ից

| | Decorator | Proxy | Composite |
|---|---|---|---|
| Նպատակը | **Ավելացնել** նոր վարք | **Վերահսկել** մուտքը | Աշխատել ծառի հետ որպես մեկ ամբողջի |
| Ներսում պահում է | **Մեկ** object | **Մեկ** object | **Շատ** երեխաներ |
| Շերտեր | Կարելի է փաթաթել շատ անգամ | Սովորաբար մեկ շերտ | Ծառ |
| Ով է ստեղծում ներսի object-ը | Դրսից են տալիս | Հաճախ ինքը proxy-ն | Դրսից են ավելացնում |

## Դրական և բացասական կողմեր

**Դրական**
- Նոր վարք ավելացնելիս բուն class-ը չի փոխվում։
- Իրերը կարելի է համադրել ցանկացած ձևով, առանց նոր class-ների համադրությունների համար։
- Ամեն իր իր փոքր class-ում է։

**Բացասական**
- Շատ շերտերի դեպքում դժվար է debug անել (`Potion(Armor(Sword(...)))`)։
- Դժվար է «հանել» շերտը մեջտեղից, օրինակ՝ զրահը, եթե վերևում էլիքսիր կա։
- Շերտերի հերթականությունը կարող է ազդել արդյունքի վրա։

## Ինչպես գործարկել

```bash
node structural/decorator/decorator.ts
```

(Պետք է Node.js 22+)
