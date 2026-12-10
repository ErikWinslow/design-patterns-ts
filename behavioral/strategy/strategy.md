# Strategy

**Կատեգորիա՝** Behavioral (վարքային pattern)

## Ի՞նչ է սա

Strategy-ն pattern է, որտեղ **մեկ նպատակին հասնելու մի քանի եղանակ** կա, և յուրաքանչյուր եղանակ (strategy) առանձին class է։ Գլխավոր object-ը պահում է **ընթացիկ strategy-ն** և կարող է այն **փոխել ծրագրի աշխատանքի ընթացքում**՝ առանց իր կոդը փոխելու։

## Ի՞նչ խնդիր է լուծում

Պատկերացնենք խանութի դրամարկղ, որտեղ կարելի է վճարել քարտով, կանխիկ կամ Idram-ով, և յուրաքանչյուր եղանակ ունի իր տրամաբանությունը։ Եթե այդ ամենը գրենք մեկ method-ի մեջ, կստացվի `if`-երի կույտ․

```
if (method === "card") { ...միջնորդավճար... }
else if (method === "cash") { ... }
else if (method === "idram") { ...cashback... }
```

Նոր եղանակ ավելացնելու համար (օրինակ՝ PayPal) պետք կլինի փոխել դրամարկղի կոդը և ավելացնել ևս մեկ `if`։

## Լուծումը

Յուրաքանչյուր վճարման եղանակ դառնում է **առանձին class**, որն իրականացնում է ընդհանուր interface-ը (`IPaymentStrategy`)։ Դրամարկղը (`Checkout`) պահում է **մեկ** strategy և ուղղակի ասում նրան՝ «վճարիր»։ Թե ինչպես կվճարվի, դրամարկղը չգիտի։

```
              ┌─► CardPayment   (միջնորդավճար 1%)
Checkout ─────┼─► CashPayment   (առանց միջնորդավճարի)
 strategy     └─► IdramPayment  (cashback 2%)
```

## Անալոգիա

**Նավիգատոր 🗺️** Նպատակը մեկն է՝ հասնել տնից ինստիտուտ, բայց եղանակները տարբեր են՝ ոտքով, ավտոբուսով, մեքենայով։ Սեղմում ես մյուս կոճակը, և նավիգատորը նորից հաշվում է, ընդ որում նավիգատորն ինքը չի փոխվում, փոխվում է միայն strategy-ն։

## Դիագրամ

```mermaid
classDiagram
    class IPaymentStrategy {
        <<interface>>
        +pay(amount number) void
    }
    class CardPayment {
        +pay(amount number) void
    }
    class CashPayment {
        +pay(amount number) void
    }
    class IdramPayment {
        +pay(amount number) void
    }
    class Checkout {
        +strategy IPaymentStrategy
        +constructor(strategy IPaymentStrategy)
        +setStrategy(strategy IPaymentStrategy) void
        +checkout(amount number) void
    }

    IPaymentStrategy <|.. CardPayment : implements
    IPaymentStrategy <|.. CashPayment : implements
    IPaymentStrategy <|.. IdramPayment : implements
    Checkout o--> IPaymentStrategy : strategy
```

## Իմ օրինակը՝ վճարում խանութում

| Մաս | Դերը pattern-ում | Ինչ է անում |
|---|---|---|
| `IPaymentStrategy` | **Strategy** (interface) | Կանոն․ յուրաքանչյուր վճարման եղանակ պետք է ունենա `pay(amount)` |
| `CardPayment` | **Concrete Strategy** | Վճարում քարտով, բանկը վերցնում է 1% միջնորդավճար (`amount * 0.01`) |
| `CashPayment` | **Concrete Strategy** | Վճարում կանխիկ, առանց միջնորդավճարի |
| `IdramPayment` | **Concrete Strategy** | Վճարում Idram-ով, վերադարձվում է 2% cashback (`amount * 0.02`) |
| `Checkout` | **Context** | Պահում է ընթացիկ strategy-ն։ `setStrategy()`-ը փոխում է այն, `checkout()`-ը կանչում է `this.strategy.pay(amount)` |

`Checkout`-ը ունի **constructor**, որովհետև դրամարկղն առանց վճարման եղանակի չի կարող աշխատել․ strategy-ն պետք է փոխանցել հենց ստեղծելիս։

Գլխավորը․ **`Checkout`-ը չգիտի, թե կոնկրետ որ strategy-ն է օգտագործվում**, նա գիտի միայն `IPaymentStrategy`-ն։ Դրա համար նոր եղանակ ավելացնելու համար (օրինակ՝ `PayPalPayment`) բավական է գրել նոր class, և `Checkout`-ի կոդը չի փոխվում։

### Արդյունքը

```ts
const Pay = new Checkout(new CardPayment());
Pay.checkout(10000);

Pay.setStrategy(new CashPayment());
Pay.checkout(10000);

Pay.setStrategy(new IdramPayment());
Pay.checkout(10000);
```

```
Card -> Price: 10000, tax: 100
Cash -> Price: 10000
Idram -> Price + cashback 200
```

**Նույն դրամարկղը, նույն գումարը, բայց արդյունքը տարբեր է**, որովհետև մենք փոխում էինք միայն strategy-ն։

## Տարբերությունը Observer-ից

| | Observer | Strategy |
|---|---|---|
| Գլխավոր class-ը պահում է | subscriber-ների **ցուցակ** | **մեկ** ընթացիկ strategy |
| Ով է աշխատում | **Բոլոր** subscriber-ները | Միայն **ընտրված** strategy-ն |
| Նպատակը | Տեղեկացնել բոլորին փոփոխության մասին | Ընտրել, **ինչպես** կատարել գործողությունը |

## Դրական և բացասական կողմեր

**Դրական**
- Strategy-ն կարելի է փոխել ծրագրի աշխատանքի ընթացքում (`setStrategy`)։
- `if`-երի կույտի փոխարեն յուրաքանչյուր եղանակ իր class-ում է։
- Նոր եղանակ ավելացնելիս `Checkout`-ը չի փոխվում։

**Բացասական**
- Client-ը պետք է իմանա strategy-ների տարբերությունը, որպեսզի ընտրի ճիշտը։
- Եթե եղանակները քիչ են և չեն փոխվում, ավելորդ class-ները միայն բարդացնում են կոդը։

## Ինչպես գործարկել

```bash
node behavioral/strategy/strategy.ts
```

(Պետք է Node.js 22+)
