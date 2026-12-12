# Factory Method

**Կատեգորիա՝** Creational (ստեղծող pattern)

## Ի՞նչ է սա

Factory Method-ը pattern է, որտեղ **ծնող class-ը ասում է «ինձ պետք է object», իսկ թե կոնկրետ որ class-ի object, որոշում են ժառանգ (child) class-ները**։ Object ստեղծելու համար ծնողը `new` չի գրում, այլ կանչում է հատուկ method՝ **factory method**, որը ժառանգները վերասահմանում (override) են։

## Ի՞նչ խնդիր է լուծում

Պատկերացնենք առաքման ծառայություն, որը սկզբում աշխատում էր միայն բեռնատարներով։ Ամբողջ կոդում գրված է `new Truck()`։ Հետո որոշեցին ավելացնել դրոններով առաքում, և պետք է գտնել ու փոխել **բոլոր** այն տեղերը, որտեղ ստեղծվում է `Truck`, ավելացնելով `if`-եր․

```
if (type === "road") transport = new Truck();
else if (type === "air") transport = new Drone();
```

Առաքման ամեն նոր տեսակ (նավ, գնացք) նոր `if` է և փոփոխություններ ամբողջ կոդում։

## Լուծումը

1. Բոլոր տրանսպորտները իրականացնում են ընդհանուր interface՝ `ITransport` (`deliver()`)։
2. Ծնող `abstract class Logistics`-ն ունի **abstract method `createTransport()`**, սա է factory method-ը։ Ծնողը չգիտի, թե ինչ տրանսպորտ կստեղծվի։
3. `planDelivery()`-ն ծնողի մեջ է․ նա կանչում է `this.createTransport()` և ստացված տրանսպորտին ասում `deliver()`։
4. Ժառանգները (`RoadLogistics`, `AirLogistics`) վերասահմանում են `createTransport()`-ը և վերադարձնում իրենց տրանսպորտը։

```
        Logistics (abstract)
        ├─ planDelivery()        ← ընդհանուր տրամաբանություն
        └─ createTransport()     ← abstract, լրացնում են ժառանգները
             /              \
   RoadLogistics          AirLogistics
   → new Truck()          → new Drone()
```

## Անալոգիա

**Առաքման ընկերության մասնաճյուղեր 🚚🚁** Գլխավոր գրասենյակը սահմանում է կանոնը՝ «պատվերը վերցնել, տրանսպորտ ստանալ, առաքել»։ Իսկ թե ինչ տրանսպորտ, որոշում է մասնաճյուղը․ քաղաքային մասնաճյուղը տալիս է բեռնատար, լեռնայինը՝ դրոն։ Գլխավոր գրասենյակի կանոնը չի փոխվում։

## Դիագրամ

```mermaid
classDiagram
    class ITransport {
        <<interface>>
        +deliver() void
    }
    class Truck {
        +deliver() void
    }
    class Drone {
        +deliver() void
    }
    class Logistics {
        <<abstract>>
        +createTransport()* ITransport
        +planDelivery() void
    }
    class RoadLogistics {
        +createTransport() ITransport
    }
    class AirLogistics {
        +createTransport() ITransport
    }

    ITransport <|.. Truck : implements
    ITransport <|.. Drone : implements
    Logistics <|-- RoadLogistics : extends
    Logistics <|-- AirLogistics : extends
    RoadLogistics ..> Truck : creates
    AirLogistics ..> Drone : creates
    Logistics ..> ITransport : uses
```

## Իմ օրինակը՝ առաքում

| Մաս | Դերը pattern-ում | Ինչ է անում |
|---|---|---|
| `ITransport` | **Product** (interface) | Կանոն․ ցանկացած տրանսպորտ կարող է `deliver()` |
| `Truck`, `Drone` | **Concrete Product** | Տպում են, թե ինչով է կատարվում առաքումը |
| `Logistics` | **Creator** (abstract class) | Ունի abstract `createTransport()` և ընդհանուր `planDelivery()` |
| `RoadLogistics`, `AirLogistics` | **Concrete Creator** | Վերասահմանում են `createTransport()`-ը՝ `return new Truck()` / `return new Drone()` |

Գլխավորը․ **`planDelivery()`-ն գրված է մեկ անգամ ծնողի մեջ** և չգիտի, թե բեռնատար է, թե դրոն։ Նոր տեսակ (օրինակ՝ `SeaLogistics` → `Ship`) ավելացնելու համար բավական է գրել երկու նոր class, իսկ `Logistics`-ը չի փոխվում։

### Արդյունքը

```ts
new RoadLogistics().planDelivery();
new AirLogistics().planDelivery();
```

```
Delivering by truck
Delivering by drone
```

## Տարբերությունը Abstract Factory-ից և Template Method-ից

| | Factory Method | Abstract Factory | Template Method |
|---|---|---|---|
| Ինչ է ստեղծում | **Մեկ** object | Կապված object-ների **ընտանիք** (շարժիչ + թափք) | Ոչինչ, դա behavioral pattern է |
| Ինչպես | Ժառանգը վերասահմանում է **մեկ** method | Առանձին factory object՝ մի քանի `create...()` method-ով | Ժառանգը լրացնում է ալգորիթմի **քայլերը** |
| Ընդհանուր | Factory Method-ը իրականում Template Method-ի մասնավոր դեպք է՝ «քայլը», որը լրացնում է ժառանգը, object-ի ստեղծումն է | | |

## Դրական և բացասական կողմեր

**Դրական**
- Ծնող class-ը կախված չէ կոնկրետ class-ներից (`Truck`, `Drone`)։
- Նոր տեսակ ավելացնելիս եղած կոդը չի փոխվում։
- Object-ի ստեղծումը մեկ տեղում է, ոչ թե ցրված ամբողջ կոդով։

**Բացասական**
- Յուրաքանչյուր նոր product-ի համար պետք է նոր creator class, և class-ները շատանում են։

## Ինչպես գործարկել

```bash
node creational/factory-method/factory-method.ts
```

(Պետք է Node.js 22+)
