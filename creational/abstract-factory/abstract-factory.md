# Abstract Factory

**Կատեգորիա՝** Creational (ստեղծող pattern)

## Ի՞նչ է սա

Abstract Factory-ն pattern է, որը թույլ է տալիս **ստեղծել իրար հետ կապված object-ների ամբողջ ընտանիքներ (family)**՝ առանց կապվելու նրանց կոնկրետ class-ներին։ Յուրաքանչյուր factory արտադրում է **մեկ ոճի / բրենդի** ամբողջական հավաքածու, և տարբեր ընտանիքների object-ները **չեն խառնվում**։

## Ի՞նչ խնդիր է լուծում

Պատկերացնենք ավտոգործարան, որը հավաքում է BMW և Toyota մեքենաներ։ Յուրաքանչյուր մեքենայի համար պետք է շարժիչ և թափք (body), ընդ որում **BMW-ի շարժիչը չի համապատասխանում Toyota-ի թափքին**։

Եթե հավաքման կոդում ուղղակիորեն գրենք `new BmwEngine()`, `new ToyotaBody()`, ապա․

- հեշտ է սխալմամբ խառնել տարբեր բրենդների դետալները,
- նոր բրենդ (օրինակ՝ Mercedes) ավելացնելիս պետք է փոխել հավաքման կոդը ամենուր, որտեղ `new` կա։

## Լուծումը

1. Յուրաքանչյուր **դետալի տեսակի** համար ստեղծում ենք interface՝ `IEngine` (կարող է միանալ), `IBody` (կարող է հավաքվել)։
2. Ստեղծում ենք **գործարանի** interface՝ `ICarFactory`, որը կարող է ստեղծել շարժիչ և թափք։ Նրա method-ները վերադարձնում են ոչ թե `BmwEngine`, այլ **ընդհանուր տիպեր**՝ `IEngine` և `IBody`։
3. Յուրաքանչյուր բրենդ ունի **իր գործարանը** (`BmwFactory`, `ToyotaFactory`), որը **ինքն է** ստեղծում իր դետալները `new`-ով։
4. Հավաքման ֆունկցիան (`buildCar`) աշխատում է միայն `ICarFactory`-ի հետ և չգիտի, թե որ բրենդն է։

```
              ICarFactory
             /           \
      BmwFactory       ToyotaFactory
       ├─ BmwEngine      ├─ ToyotaEngine
       └─ BmwBody        └─ ToyotaBody
```

## Անալոգիա

**Ավտոգործարան 🚗** BMW-ի գործարանը արտադրում է միայն BMW-ի դետալներ, Toyota-ինը՝ միայն Toyota-ի։ Գործարանին ասում ես «տուր դետալները», և նա տալիս է **իր բրենդի ամբողջական հավաքածուն**։ Toyota-ի շարժիչը BMW-ի թափքի մեջ չի ընկնի, որովհետև BMW-ի գործարանը պարզապես չգիտի, թե ինչպես սարքել այն։

## Դիագրամ

```mermaid
classDiagram
    class IEngine {
        <<interface>>
        +start() void
    }
    class IBody {
        <<interface>>
        +assembly() void
    }
    class ICarFactory {
        <<interface>>
        +createEngine() IEngine
        +createBody() IBody
    }
    class BmwEngine {
        +start() void
    }
    class ToyotaEngine {
        +start() void
    }
    class BmwBody {
        +assembly() void
    }
    class ToyotaBody {
        +assembly() void
    }
    class BmwFactory {
        +createEngine() IEngine
        +createBody() IBody
    }
    class ToyotaFactory {
        +createEngine() IEngine
        +createBody() IBody
    }

    IEngine <|.. BmwEngine : implements
    IEngine <|.. ToyotaEngine : implements
    IBody <|.. BmwBody : implements
    IBody <|.. ToyotaBody : implements
    ICarFactory <|.. BmwFactory : implements
    ICarFactory <|.. ToyotaFactory : implements
    BmwFactory ..> BmwEngine : creates
    BmwFactory ..> BmwBody : creates
    ToyotaFactory ..> ToyotaEngine : creates
    ToyotaFactory ..> ToyotaBody : creates
```

## Իմ օրինակը՝ ավտոգործարան

| Մաս | Դերը pattern-ում | Ինչ է անում |
|---|---|---|
| `IEngine`, `IBody` | **Abstract Product** | Կանոններ․ ցանկացած շարժիչ կարող է `start()`, ցանկացած թափք կարող է `assembly()` |
| `BmwEngine`, `BmwBody` | **Concrete Product** (BMW ընտանիք) | Տպում են `BMW engine Started!` / `BMW body assembled` |
| `ToyotaEngine`, `ToyotaBody` | **Concrete Product** (Toyota ընտանիք) | Տպում են `Toyota engine Started` / `Toyota body assembled` |
| `ICarFactory` | **Abstract Factory** | Կանոն․ գործարանը պետք է կարողանա `createEngine()` և `createBody()` |
| `BmwFactory`, `ToyotaFactory` | **Concrete Factory** | Ստեղծում են **իրենց** բրենդի դետալները՝ `return new BmwEngine()` և այլն |
| `buildCar(factory)` | **Client** | Ստանում է ցանկացած գործարան, պատվիրում դետալները և հավաքում մեքենան |

Գործարանները **չունեն field-եր և constructor**․ նրանց դրսից ոչինչ պետք չէ, նրանք ամեն ինչ ստեղծում են իրենք։ Եթե դետալները փոխանցվեին constructor-ով, ապա կարելի կլիներ գրել `new BmwFactory(toyotaEngine, toyotaBody)`, և «BMW-ի գործարանը» կտար Toyota-ի դետալներ, այսինքն՝ գործարանը կդառնար պարզապես պահեստ։

### Արդյունքը

```ts
function buildCar(factory: ICarFactory): void {
    const body = factory.createBody();
    const engine = factory.createEngine();

    body.assembly();
    engine.start();
}

const BMW = new BmwFactory();
const Toyota = new ToyotaFactory();

buildCar(BMW);
buildCar(Toyota);
```

```
BMW body assembled
BMW engine Started!
Toyota body assembled
Toyota engine Started
```

`buildCar`-ում **ոչ մի անգամ չի նշվում BMW կամ Toyota**։ Փոխանցեցինք ուրիշ գործարան, և ստացվեց ուրիշ մեքենա։ Նոր բրենդ ավելացնելու համար բավական է գրել նրա դետալները և գործարանը, իսկ `buildCar`-ը չի փոխվում։

## Տարբերությունը Factory Method-ից

| | Factory Method | Abstract Factory |
|---|---|---|
| Ինչ է ստեղծում | **Մեկ** object (օրինակ՝ «տուր առաքում»՝ մեքենա **կամ** դրոն) | Կապված object-ների **ամբողջ հավաքածու** (շարժիչ **և** թափք) |
| Գլխավոր գաղափարը | Ենթադասը որոշում է, թե որ class-ի object ստեղծել | Ընտանիքի բոլոր object-ները համապատասխանում են իրար |

## Դրական և բացասական կողմեր

**Դրական**
- Մեկ ընտանիքի object-ները միշտ համապատասխանում են իրար, խառնել հնարավոր չէ։
- Client-ի կոդը (`buildCar`) կախված չէ կոնկրետ class-ներից։
- Նոր ընտանիք (բրենդ) ավելացնելիս եղած կոդը չի փոխվում։

**Բացասական**
- Շատ class-ներ և interface-ներ (մեր փոքր օրինակում արդեն 3 interface և 6 class)։
- Նոր **դետալի տեսակ** (օրինակ՝ անիվներ) ավելացնելիս պետք է փոխել `ICarFactory`-ը և **բոլոր** գործարանները։

## Ինչպես գործարկել

```bash
node creational/abstract-factory/abstract-factory.ts
```

(Պետք է Node.js 22+)
