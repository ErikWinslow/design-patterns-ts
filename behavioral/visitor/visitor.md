# Visitor

**Կատեգորիա՝** Behavioral (վարքային pattern)

## Ի՞նչ է սա

Visitor-ը (այցելու) pattern է, որը թույլ է տալիս **ավելացնել նոր գործողություններ class-ների համար՝ առանց այդ class-ները փոխելու**։ Գործողությունը տեղափոխվում է առանձին class-ի մեջ՝ visitor-ի, որը «այցելում է» object-ներին և յուրաքանչյուր տեսակի հետ աշխատում է իր ձևով։

## Ի՞նչ խնդիր է լուծում

Պատկերացնենք կենդանաբանական այգի՝ առյուծով և կապիկով։ Ամեն անգամ, երբ պետք է նոր գործողություն (կերակրել, բուժզննում, մաքրել…), ստիպված կլինենք **յուրաքանչյուր կենդանու class-ում** ավելացնել նոր method (`feed()`, `checkHealth()`, `clean()`…)։ Կենդանիների class-ները կմեծանան, և նրանց մեջ կխառնվեն բոլորովին տարբեր գործողություններ։

## Լուծումը

Յուրաքանչյուր գործողություն դառնում է **առանձին visitor class** (`FeedingVisitor`, `VetVisitor`)։ Կենդանիները ունեն ընդամենը **մեկ** method՝ `accept(visitor)`, որը visitor-ին ասում է՝ «ես առյուծ եմ, արա ինձ հետ այն, ինչ անում ես առյուծների հետ»։

Սա կոչվում է **double dispatch (կրկնակի կանչ)**․

```
animal.accept(visitor)          ← 1-ին կանչ․ ո՞ր կենդանին է
   └─► visitor.visitLion(this)  ← 2-րդ կանչ․ ո՞ր գործողությունն է
```

Արդյունքում ընտրվում է ճիշտ method-ը և՛ ըստ կենդանու տեսակի, և՛ ըստ visitor-ի տեսակի։

## Անալոգիա

**Կենդանաբանական այգի 🦁🐒** Կենդանիների մոտ գալիս են տարբեր աշխատողներ․ կերակրողը առյուծին տալիս է միս, կապիկին՝ բանան, իսկ անասնաբույժը առյուծի մոտ ստուգում է ատամները, կապիկի մոտ՝ պոչը։ Նոր աշխատող (օրինակ՝ մաքրող) ավելացնելիս **կենդանիները չեն փոխվում**։

## Դիագրամ

```mermaid
classDiagram
    class IVisitor {
        <<interface>>
        +visitLion(lion Lion) void
        +visitMonkey(monkey Monkey) void
    }
    class IAnimal {
        <<interface>>
        +accept(visitor IVisitor) void
    }
    class Lion {
        +name string
        +accept(visitor IVisitor) void
    }
    class Monkey {
        +name string
        +accept(visitor IVisitor) void
    }
    class FeedingVisitor {
        +visitLion(lion Lion) void
        +visitMonkey(monkey Monkey) void
    }
    class VetVisitor {
        +visitLion(lion Lion) void
        +visitMonkey(monkey Monkey) void
    }

    IAnimal <|.. Lion : implements
    IAnimal <|.. Monkey : implements
    IVisitor <|.. FeedingVisitor : implements
    IVisitor <|.. VetVisitor : implements
    IAnimal ..> IVisitor : accept
```

## Իմ օրինակը՝ կենդանաբանական այգի

| Մաս | Դերը pattern-ում | Ինչ է անում |
|---|---|---|
| `IVisitor` | **Visitor** (interface) | Կանոն․ visitor-ը պետք է իմանա, թե ինչ անել **յուրաքանչյուր** կենդանու հետ (`visitLion`, `visitMonkey`) |
| `FeedingVisitor` | **Concrete Visitor** | Կերակրում է․ առյուծին՝ միս, կապիկին՝ բանան |
| `VetVisitor` | **Concrete Visitor** | Բուժզննում․ առյուծի ատամները, կապիկի պոչը |
| `IAnimal` | **Element** (interface) | Կանոն․ յուրաքանչյուր կենդանի պետք է ունենա `accept(visitor)` |
| `Lion`, `Monkey` | **Concrete Element** | `accept()`-ում կանչում են իրենց method-ը visitor-ի մոտ՝ `visitor.visitLion(this)` / `visitor.visitMonkey(this)` |

`accept()`-ում կենդանին փոխանցում է **իրեն** (`this`), որպեսզի visitor-ը կարողանա աշխատել նրա տվյալների հետ (օրինակ՝ `lion.name`)։

### Արդյունքը

```ts
const animals: IAnimal[] = [new Lion(), new Monkey()];

for (let animal of animals) {
    animal.accept(new FeedingVisitor());
}

for (let animal of animals) {
    animal.accept(new VetVisitor());
}
```

```
Lion eats meat
Monkey eats bananas
Vet checks Lion's teeth
Vet checks Monkey's tail
```

Նույն `accept()` method-ը, բայց տարբեր visitor-ների դեպքում արդյունքը տարբեր է։ Նոր գործողություն ավելացնելու համար (օրինակ՝ `CleaningVisitor`) բավական է գրել նոր class, և `Lion`-ը ու `Monkey`-ն չեն փոխվում։

## Տարբերությունը Strategy-ից

| | Strategy | Visitor |
|---|---|---|
| Ինչ է փոխվում | **Ինչպես** կատարել մեկ գործողություն | **Ինչ** գործողություն կատարել object-ների վրա |
| Ում հետ է աշխատում | Մեկ object-ի (`Checkout`) | **Տարբեր տեսակի** object-ների (`Lion`, `Monkey`)՝ յուրաքանչյուրի հետ իր ձևով |
| Նոր բան ավելացնելիս | Նոր strategy class | Նոր visitor class |

## Դրական և բացասական կողմեր

**Դրական**
- Նոր գործողություն ավելացնելիս element-ների class-ները չեն փոխվում։
- Մեկ գործողության ամբողջ տրամաբանությունը մեկ class-ում է (օրինակ՝ ամբողջ կերակրումը `FeedingVisitor`-ում)։

**Բացասական**
- Նոր **element** (օրինակ՝ `Elephant`) ավելացնելիս պետք է փոխել **բոլոր** visitor-ները և `IVisitor`-ը (ավելացնել `visitElephant`)։
- Double dispatch-ը սկզբում դժվար է հասկանալ։

## Ինչպես գործարկել

```bash
node behavioral/visitor/visitor.ts
```

(Պետք է Node.js 22+)
