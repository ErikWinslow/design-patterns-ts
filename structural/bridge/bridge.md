# Bridge

**Կատեգորիա՝** Structural (կառուցվածքային pattern)

## Ի՞նչ է սա

Bridge-ը (կամուրջ) pattern է, որը **բաժանում է մեծ class-ը երկու անկախ մասի՝ «ԻՆՉ» (abstraction) և «ԻՆՉՊԵՍ» (implementation)**, և միացնում է դրանք «կամրջով»՝ field-ի միջոցով։ Այդ երկու մասերը կարող են զարգանալ իրարից անկախ և համադրվել ցանկացած ձևով։

## Ի՞նչ խնդիր է լուծում

Պատրաստում ենք ծանուցումներ։ Հաղորդագրությունները լինում են **սովորական** և **շտապ**, իսկ ուղարկել կարելի է **Email**-ով և **SMS**-ով։ Եթե ամեն համադրության համար գրենք առանձին class․

```
TextEmail, TextSms, UrgentEmail, UrgentSms   ← 4 class
```

Ավելացրինք Telegram՝ արդեն **6**։ Ավելացրինք «հիշեցում» տեսակը՝ **9**։ Class-ների քանակը աճում է բազմապատկման աղյուսակի պես (class explosion)։

## Լուծումը

Բաժանում ենք երկու հիերարխիայի․

- **ԻՆՉ ենք ուղարկում** (abstraction)՝ `Message` → `TextMessage`, `UrgentMessage`
- **ԻՆՉՊԵՍ ենք ուղարկում** (implementation)՝ `ISender` → `EmailSender`, `SMSSender`

`Message`-ը ներսում **պահում է** `ISender`-ը (`protected sender`) և ուղղակի ասում նրան՝ «ուղարկիր»։ Սա է «կամուրջը»։ Արդյունքում 2 × 2-ի փոխարեն ունենք 2 + 2 class, իսկ Telegram ավելացնելը **մեկ** նոր class է։

```
   Message ─────── կամուրջ ───────► ISender
   ├─ TextMessage                   ├─ EmailSender
   └─ UrgentMessage                 └─ SMSSender
```

## Անալոգիա

**Database driver-ներ 🗄️** Ծրագիրը գրում է հարցումները միշտ նույն կերպ, իսկ դրա տակ աշխատում է MySQL-ի կամ PostgreSQL-ի driver-ը։ Ծրագիրը և driver-ները զարգանում են իրարից անկախ։ Նման է API-ին․ `ISender`-ը պայմանագիր է՝ «ես ունեմ `send(text)`», իսկ թե ներսում ինչպես է ուղարկվում, հաղորդագրությանը չի հետաքրքրում։

## Դիագրամ

```mermaid
classDiagram
    class ISender {
        <<interface>>
        +send(text string) void
    }
    class EmailSender {
        +send(text string) void
    }
    class SMSSender {
        +send(text string) void
    }
    class Message {
        <<abstract>>
        #sender ISender
        +constructor(sender ISender)
        +sendMessage(text string)* void
    }
    class TextMessage {
        +sendMessage(text string) void
    }
    class UrgentMessage {
        +sendMessage(text string) void
    }

    ISender <|.. EmailSender : implements
    ISender <|.. SMSSender : implements
    Message <|-- TextMessage : extends
    Message <|-- UrgentMessage : extends
    Message o--> ISender : sender (կամուրջ)
```

## Իմ օրինակը՝ ծանուցումներ

| Մաս | Դերը pattern-ում | Ինչ է անում |
|---|---|---|
| `ISender` | **Implementation** (interface) | Կանոն․ ցանկացած ալիք կարող է `send(text)` |
| `EmailSender`, `SMSSender` | **Concrete Implementation** | Տպում են `Email: ...` / `SMS: ...` |
| `Message` | **Abstraction** (abstract class) | Պահում է `protected sender: ISender` (կամուրջը), constructor-ով ստանում է այն, ունի abstract `sendMessage()` |
| `TextMessage`, `UrgentMessage` | **Refined Abstraction** | Իրենց ձևով օգտագործում են `this.sender.send(...)`։ Շտապ հաղորդագրությունը նախ տպում է `URGENT: ...` |

Constructor-ը գրված է **միայն** `Message`-ում․ ժառանգները այն ստանում են `extends`-ով։ `protected` նշանակում է, որ `sender`-ը հասանելի է ժառանգներին, բայց ոչ դրսից։

### Արդյունքը

```ts
new TextMessage(new EmailSender()).sendMessage("Hello");
new UrgentMessage(new SMSSender()).sendMessage("Server is down");
```

```
Email: Hello
URGENT: Server is down
SMS: Server is down
```

Ցանկացած հաղորդագրություն կարելի է միացնել ցանկացած ալիքի՝ `new UrgentMessage(new EmailSender())`, `new TextMessage(new SMSSender())` և այլն, առանց նոր class գրելու։

## Տարբերությունը Adapter-ից և Strategy-ից

| | Bridge | Adapter | Strategy |
|---|---|---|---|
| Երբ է կիրառվում | **Նախագծման սկզբում**, որ class-ները չբազմանան | Երբ արդեն կա **անհամատեղելի** class | Երբ պետք է փոխել ալգորիթմը |
| Քանի հիերարխիա | **Երկու**, երկուսն էլ զարգանում են | Մեր interface + ուրիշի class | Մեկ context + strategy-ներ |

Կոդով Bridge-ը նման է Strategy-ին (field-ում պահվում է interface), բայց Bridge-ում **ձախ կողմն էլ** ունի իր ժառանգները (`TextMessage`, `UrgentMessage`)։

## Դրական և բացասական կողմեր

**Դրական**
- Class-ների քանակը աճում է գումարումով, ոչ թե բազմապատկումով։
- «Ինչ»-ը և «ինչպես»-ը փոխվում են իրարից անկախ։
- Նոր ալիք կամ նոր հաղորդագրության տեսակ ավելացնելիս մյուս կողմը չի փոխվում։

**Բացասական**
- Կոդը դառնում է ավելի բարդ, եթե իրականում ունենք միայն մեկ-երկու համադրություն։
- Պետք է նախօրոք ճիշտ որոշել, թե որն է «ինչ»-ը, և որը՝ «ինչպես»-ը։

## Ինչպես գործարկել

```bash
node structural/bridge/bridge.ts
```

(Պետք է Node.js 22+)
