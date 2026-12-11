# State

**Կատեգորիա՝** Behavioral (վարքային pattern)

## Ի՞նչ է սա

State-ը pattern է, որտեղ **object-ը փոխում է իր վարքը՝ կախված իր ներքին վիճակից (state)**։ Յուրաքանչյուր վիճակ առանձին class է, որը **ինքն է որոշում**, թե ինչ անել և **որ վիճակին անցնել հետո**։

Արտաքինից թվում է, թե object-ը փոխել է իր class-ը․ նույն method-ը կանչում ես, բայց արդյունքը տարբեր է։

## Ի՞նչ խնդիր է լուծում

Պատկերացնենք մեքենա, որը կարող է լինել երեք վիճակում՝ **անջատված**, **միացված, բայց կանգնած** և **ընթացքի մեջ**։ Գազի ոտնակը մեկն է, բայց․

- անջատված մեքենայում գազը ոչինչ չի անում,
- միացված մեքենայում գազը մեքենան շարժում է,
- ընթացքի մեջ գազը արագացնում է։

Եթե այդ ամենը գրենք մեկ class-ի մեջ, յուրաքանչյուր method-ում կստացվի `if`-երի կույտ․

```
gas() {
  if (state === "off") { ... }
  else if (state === "idle") { ...state = "driving"... }
  else if (state === "driving") { ... }
}
```

Նույն `if`-երը կկրկնվեն `start()`-ում, `brake()`-ում և այլն։ Նոր վիճակ ավելացնելու համար (օրինակ՝ «վերանորոգման մեջ») պետք կլինի փոխել **բոլոր** method-ները։

## Լուծումը

Յուրաքանչյուր վիճակ դառնում է **առանձին class**, որն իրականացնում է ընդհանուր interface-ը (`ICarState`)։ Մեքենան (`Car`) պահում է **ընթացիկ վիճակը** և ոչինչ չի ստուգում, այլ ուղղակի ասում է նրան՝ «ինձ վրա գազ սեղմեցին, որոշիր դու»։ Ընդ որում մեքենան փոխանցում է **իրեն** (`this`), որպեսզի վիճակը կարողանա այն փոխարկել հաջորդ վիճակին՝ `car.setState(new ...)`։

```
          pressStart              pressGas
 OffState ──────────► IdleState ──────────► DrivingState
    ▲                   │   ▲                    │
    └───────────────────┘   └────────────────────┘
          pressStart              pressBrake
```

## Անալոգիա

**Հեռախոսի կոճակ 📱** Հեռախոսն ունի միացման մեկ կոճակ, բայց այն տարբեր բաներ է անում․ անջատված հեռախոսը միանում է, կողպված հեռախոսը ցույց է տալիս կողպման էկրանը, ապակողպված հեռախոսի էկրանը մարում է։ Կոճակը նույնն է, արդյունքը կախված է **հեռախոսի ընթացիկ վիճակից**։

## Դիագրամ

```mermaid
classDiagram
    class ICarState {
        <<interface>>
        +pressStart(car Car) void
        +pressGas(car Car) void
        +pressBrake(car Car) void
    }
    class OffState {
        +pressStart(car Car) void
        +pressGas(car Car) void
        +pressBrake(car Car) void
    }
    class IdleState {
        +pressStart(car Car) void
        +pressGas(car Car) void
        +pressBrake(car Car) void
    }
    class DrivingState {
        +pressStart(car Car) void
        +pressGas(car Car) void
        +pressBrake(car Car) void
    }
    class Car {
        +state ICarState
        +constructor(state ICarState)
        +setState(state ICarState) void
        +start() void
        +gas() void
        +brake() void
    }

    ICarState <|.. OffState : implements
    ICarState <|.. IdleState : implements
    ICarState <|.. DrivingState : implements
    Car o--> ICarState : state
```

## Իմ օրինակը՝ մեքենա

| Մաս | Դերը pattern-ում | Ինչ է անում |
|---|---|---|
| `ICarState` | **State** (interface) | Կանոն․ յուրաքանչյուր վիճակ պետք է ունենա `pressStart`, `pressGas`, `pressBrake` method-ները |
| `OffState` | **Concrete State** | Մեքենան անջատված է |
| `IdleState` | **Concrete State** | Մեքենան միացված է, բայց կանգնած |
| `DrivingState` | **Concrete State** | Մեքենան ընթացքի մեջ է |
| `Car` | **Context** | Պահում է ընթացիկ վիճակը։ `start()`, `gas()`, `brake()` method-ները ուղղակի կանչում են `this.state.pressX(this)` |

Ինչ է անում յուրաքանչյուր կոճակը տարբեր վիճակներում (`→` նշանակում է՝ վիճակը փոխարկում է մեքենան)․

| Վիճակ ↓ / Գործողություն → | `pressStart` | `pressGas` | `pressBrake` |
|---|---|---|---|
| `OffState` | միացնում է → `IdleState` | «սկզբում միացրու շարժիչը» | «մեքենան առանց այդ էլ կանգնած է» |
| `IdleState` | անջատում է → `OffState` | շարժվում է → `DrivingState` | «մեքենան առանց այդ էլ կանգնած է» |
| `DrivingState` | «ընթացքի մեջ չի կարելի անջատել» | արագացնում է | կանգնում է → `IdleState` |

Գլխավորը․ **`Car`-ը չունի ոչ մի `if`** և չգիտի, թե որ վիճակից որին է անցնում։ Դա գիտեն միայն վիճակները։ Նոր վիճակ ավելացնելու համար բավական է գրել նոր class։

### Արդյունքը

```ts
const car = new Car(new OffState());

car.gas();
car.start();
car.gas();
car.gas();
car.start();
car.brake();
car.start();
```

```
start the engine first
engine Started
The car is moving
speeding up
can't stop the engine while driving!
the car stopped
engine stoped
```

**`gas()`-ը կանչվեց երեք անգամ, և երեք անգամ արդյունքը տարբեր էր**, որովհետև ամեն անգամ մեքենան տարբեր վիճակում էր։

## Տարբերությունը Strategy-ից

Կոդով State-ը և Strategy-ն շատ նման են (interface + մի քանի class + գլխավոր object, որը պահում է մեկը նրանցից)։ Տարբերությունն այն է, **թե ով է փոխում**․

| | Strategy | State |
|---|---|---|
| Ով է փոխում | **Դրսից**՝ client-ը կանչում է `setStrategy()` | **Վիճակն ինքը**՝ `car.setState(new ...)` |
| Գիտե՞ն արդյոք միմյանց մասին | Ոչ, strategy-ները անկախ են | Այո, յուրաքանչյուր վիճակ գիտի, թե որն է հաջորդը |
| Նպատակը | Ընտրել, **ինչպես** կատարել գործողությունը | Փոխել վարքը՝ **կախված վիճակից** |

## Դրական և բացասական կողմեր

**Դրական**
- `if`-երի կույտի փոխարեն յուրաքանչյուր վիճակ իր class-ում է։
- Նոր վիճակ ավելացնելիս `Car`-ը և մյուս վիճակները չեն փոխվում։
- Վիճակների միջև անցումները պարզ երևում են կոդում։

**Բացասական**
- Եթե վիճակները քիչ են և հազվադեպ են փոխվում, ավելորդ class-ները միայն բարդացնում են կոդը։
- Վիճակները գիտեն միմյանց մասին (`new IdleState()` և այլն), այսինքն կապված են իրար։

## Ինչպես գործարկել

```bash
node behavioral/state/state.ts
```

(Պետք է Node.js 22+)
