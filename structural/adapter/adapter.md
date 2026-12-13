# Adapter

**Կատեգորիա՝** Structural (կառուցվածքային pattern)

## Ի՞նչ է սա

Adapter-ը pattern է, որը թույլ է տալիս **անհամատեղելի interface ունեցող class-ներին աշխատել միասին**։ Adapter-ը «փաթաթում» (wrap) է պատրաստի class-ը և դրսին ցույց է տալիս այն interface-ը, որը մեզ պետք է։ Ոչ մեր կոդը, ոչ էլ պատրաստի class-ը չեն փոխվում։

## Ի՞նչ խնդիր է լուծում

Մեր առցանց խանութն ունի վճարման մեկ կանոն՝ `IPayment`․ «տուր ինձ `pay` method, ես կփոխանցեմ գումարը **դրամով**»։ Idram-ը այդ կանոնը կատարում է։

Հիմա ուզում ենք միացնել PayPal-ը։ Բայց դա **ուրիշի class** է (արտաքին գրադարան), և այն փոխել չենք կարող։ Իսկ նա աշխատում է այլ կերպ․

- method-ը կոչվում է ոչ թե `pay`, այլ `sendPayment`,
- ընդունում է ոչ թե դրամ, այլ **դոլար** և արժույթի անվանումը։

Խանութը ասում է `pay(20000)`, իսկ PayPal-ը չի հասկանում։

## Լուծումը

Ստեղծում ենք **adapter** class (`PaypalAdapter`), որը․

1. իրականացնում է **մեր** interface-ը (`implements IPayment`), այսինքն խանութի համար նա սովորական վճարման եղանակ է,
2. ներսում պահում է PayPal-ի object-ը (field + constructor),
3. `pay(amount)`-ի ներսում **թարգմանում է**․ դրամը վերածում է դոլարի (`amount / 400`) և կանչում PayPal-ի իսկական method-ը՝ `sendPayment(dollars, "USD")`։

```
Խանութ ──pay(20000)──► PaypalAdapter ──sendPayment(50, "USD")──► PayPalPayment
          (դրամ)         (թարգմանիչ)          (դոլար)              (ուրիշի class)
```

## Անալոգիա

**Վարդակի adapter 🔌** Հայկական խրոցը չի մտնում եվրոպական վարդակի մեջ։ Չենք փոխում ոչ խրոցը, ոչ վարդակը, այլ դնում ենք **adapter** նրանց միջև։

**Թարգմանիչ 🗣️** Երկու մարդ խոսում են տարբեր լեզուներով, և թարգմանիչը մեկի խոսքը վերածում է մյուսի համար հասկանալի ձևի։

## Դիագրամ

```mermaid
classDiagram
    class IPayment {
        <<interface>>
        +pay(amount number) void
    }
    class IdramPayment {
        +pay(amount number) void
    }
    class PayPalPayment {
        +sendPayment(dollars number, currency string) void
    }
    class PaypalAdapter {
        +paypal PayPalPayment
        +constructor(paypal PayPalPayment)
        +pay(amount number) void
    }

    IPayment <|.. IdramPayment : implements
    IPayment <|.. PaypalAdapter : implements
    PaypalAdapter o--> PayPalPayment : paypal
```

## Իմ օրինակը՝ վճարում խանութում

| Մաս | Դերը pattern-ում | Ինչ է անում |
|---|---|---|
| `IPayment` | **Target** (interface) | Խանութի կանոնը՝ `pay(amount)` դրամով |
| `IdramPayment` | Սովորական իրականացում | Արդեն համապատասխանում է կանոնին, adapter պետք չէ |
| `PayPalPayment` | **Adaptee** (ուրիշի class) | Ունի իր `sendPayment(dollars, currency)`-ը։ **Չի փոխվում** և չի իրականացնում `IPayment` |
| `PaypalAdapter` | **Adapter** | Իրականացնում է `IPayment`, պահում է `PayPalPayment`-ը, `pay()`-ում դրամը դարձնում է դոլար և կանչում `this.paypal.sendPayment(...)` |

Գլխավորը․ **`PayPalPayment`-ում ոչ մի տող չփոխվեց**, և խանութն էլ չգիտի, որ ներսում PayPal է։ Ամբողջ «թարգմանությունը» adapter-ի մեջ է։

### Արդյունքը

```ts
const idram = new IdramPayment();
const paypal = new PaypalAdapter(new PayPalPayment());

idram.pay(20000);
paypal.pay(20000);
```

```
Idram: paid 20000 AMD
Paypal: sent 50 USD
```

Երկու դեպքում էլ կանչեցինք **նույն** `pay(20000)`-ը։ Idram-ը ստացավ դրամ, իսկ PayPal-ը adapter-ի շնորհիվ ստացավ 50 դոլար։

## Տարբերությունը Strategy-ից և Mediator-ից

| | Adapter | Strategy | Mediator |
|---|---|---|---|
| Նպատակը | **Համատեղել** անհամատեղելի interface | **Ընտրել**, թե ինչպես կատարել գործողությունը | **Կազմակերպել** շատ object-ների շփումը |
| Ինչ է անում | Թարգմանում է կանչը մի ձևից մյուսին | Փոխարինում է ալգորիթմը | Որոշում է, ում ինչ փոխանցել |
| Մասնակիցներ | Սովորաբար 2 (մենք և ուրիշի class-ը) | Context և strategy-ներ | Շատ մասնակիցներ |

Ուշադրություն․ `PaypalAdapter`-ը կարող է օգտագործվել **որպես strategy** (նա իրականացնում է նույն `IPayment`-ը, ինչ Idram-ը), այսինքն pattern-ները հաճախ աշխատում են միասին։

## Դրական և բացասական կողմեր

**Դրական**
- Կարելի է օգտագործել ուրիշի կամ հին կոդը՝ առանց այն փոխելու։
- «Թարգմանության» տրամաբանությունը մեկ տեղում է, ոչ թե ցրված ամբողջ ծրագրով։
- Նոր արտաքին ծառայություն միացնելիս (օրինակ՝ Stripe) բավական է գրել նոր adapter։

**Բացասական**
- Ավելանում է ևս մեկ class յուրաքանչյուր արտաքին ծառայության համար։
- Եթե հնարավոր է ուղղակի փոխել class-ը, adapter-ը ավելորդ բարդություն է։

## Ինչպես գործարկել

```bash
node structural/adapter/payment-adapter.ts
```

(Պետք է Node.js 22+)
