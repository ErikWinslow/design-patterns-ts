# Observer

**Կատեգորիա՝** Behavioral (վարքային pattern)

## Ի՞նչ է սա

Observer-ը pattern է, որտեղ մի object (**publisher**) պահում է **subscriber**-ների ցուցակը և, երբ իր մոտ ինչ-որ բան փոխվում է, **ինքն է տեղեկացնում** նրանց բոլորին։ Ինչպես YouTube-ում․ բաժանորդագրվում ես ալիքին, և երբ նոր տեսանյութ է հրապարակվում, ծանուցումն ինքն է գալիս։

## Ի՞նչ խնդիր է լուծում

Պատկերացնենք բաժնետոմս (stock), որի գինը փոխվում է։ Այդ մասին պետք է տեղեկացնել mobile app-ին, website-ին, email-ին և Telegram bot-ին։

Եթե Stock-ը **ինքը** կանչի յուրաքանչյուրին (`app.show()`, `site.update()`, `email.send()`…), ապա․
- Stock-ը կոշտ կապված է բոլոր ստացողների հետ,
- նոր ստացող ավելացնելու համար (օրինակ՝ SMS) պետք է փոխել Stock-ի կոդը։

Իսկ եթե ստացողներն իրենք են ամեն րոպե հարցնում «գինը փոխվե՞լ է», դա ավելորդ աշխատանք է։

## Լուծումը

Stock-ը պահում է subscriber-ների **ցուցակը**․
- `subscribe()`-ը ավելացնում է subscriber-ին ցուցակում,
- `unsubscribe()`-ը հեռացնում է,
- երբ գինը փոխվում է, `notify()`-ն անցնում է ցուցակով և յուրաքանչյուրի մոտ կանչում `update(price)`։

```
                 ┌──► MobileApp.update(200)
Stock.setPrice ──┼──► Website.update(200)
    (notify)     └──► EmailAlert.update(200)
```

Stock-ը **չգիտի**, թե կոնկրետ ով է բաժանորդագրված։ Նա գիտի միայն, որ յուրաքանչյուրն ունի `update` method։

## Դիագրամ

```mermaid
classDiagram
    class ISubscriber {
        <<interface>>
        +update(sharePrice number) void
    }
    class MobileApp {
        +update(sharePrice number) void
    }
    class Website {
        +update(sharePrice number) void
    }
    class EmailAlert {
        +update(sharePrice number) void
    }
    class TelegramBot {
        +update(sharePrice number) void
    }
    class Stock {
        -subscribers ISubscriber[]
        -sharePrice number
        +subscribe(subscriber ISubscriber) void
        +unsubscribe(subscriber ISubscriber) void
        +notify() void
        +setPrice(newPrice number) void
    }

    ISubscriber <|.. MobileApp : implements
    ISubscriber <|.. Website : implements
    ISubscriber <|.. EmailAlert : implements
    ISubscriber <|.. TelegramBot : implements
    Stock o--> ISubscriber : subscribers
```

## Իմ օրինակը՝ բաժնետոմսի գնի ծանուցումներ

Մենք ունենք ընդհանուր interface՝ `ISubscriber`, որը սահմանում է, որ յուրաքանչյուր subscriber պետք է ունենա `update` method։ Մի քանի class-ներ (`MobileApp`, `Website`, `EmailAlert`, `TelegramBot`) իրականացնում են այդ interface-ը և ստանում են ծանուցումներ բաժնետոմսի գնի փոփոխության մասին։

`Stock` class-ը publisher-ն է․ այն պահում է subscriber-ների ցուցակը և ընթացիկ գինը։ Subscriber-ները կարող են `subscribe` և `unsubscribe` անել։ Երբ մենք `setPrice`-ով փոխում ենք գինը, Stock-ը `notify`-ով անցնում է ցուցակով և յուրաքանչյուրի մոտ կանչում `update`։

| Մաս | Ինչ է անում |
|---|---|
| `ISubscriber` | Interface-կանոն․ յուրաքանչյուր subscriber պետք է ունենա `update(sharePrice)` |
| `MobileApp`, `Website`, `EmailAlert`, `TelegramBot` | Subscriber-ներ, որոնք console-ում տպում են ստացած գինը |
| `Stock` | Publisher, որը պահում է `subscribers` ցուցակը և `sharePrice` գինը |
| `setPrice()` | Գրում է նոր գինը և կանչում `notify()` |

### Արդյունքը

```ts
stock.subscribe(Abgarik);   // MobileApp
stock.subscribe(Giqor);     // Website
stock.setPrice(200);
stock.unsubscribe(Giqor);
stock.setPrice(150);
```

```
Mobile-app ->: share Price 200
Website ->: share Price 200
Mobile-app ->: share Price 150
```

- Գինը դառնում է 200, և **երկուսն էլ** ստանում են ծանուցում։
- Giqor-ը `unsubscribe` է անում։
- Գինը դառնում է 150, և ծանուցում ստանում է **միայն** Abgarik-ը։

## Գլխավորը

**Stock-ը չգիտի, թե կոնկրետ ով է բաժանորդագրված**, նա գիտի միայն `ISubscriber`-ը։ Դրա համար նոր subscriber ավելացնելու համար (օրինակ՝ `SmsAlert`) Stock-ի կոդը փոխել պետք չէ․ բավական է գրել նոր class, որը `implements ISubscriber`, և անել `stock.subscribe(...)`։

## Տարբերությունը Chain of Responsibility-ից

| | Observer | Chain of Responsibility |
|---|---|---|
| Ով է ստանում | **Բոլոր** subscriber-ները | Request-ը գնում է **հերթով**՝ մեկից մյուսին |
| Կարելի՞ է կանգնեցնել | Ոչ, բոլորը կստանան | Այո, ցանկացած օղակ կարող է կանգնեցնել շղթան |

## Դրական և բացասական կողմեր

**Դրական**
- Publisher-ը և subscriber-ները թույլ են կապված․ նրանք իրար մասին գիտեն միայն interface-ի միջոցով։
- Նոր subscriber ավելացնելիս publisher-ի կոդը չի փոխվում։
- Subscriber-ները կարող են բաժանորդագրվել և ապաբաժանորդագրվել ծրագրի աշխատանքի ընթացքում։

**Բացասական**
- Subscriber-ները ծանուցումներ են ստանում բաժանորդագրվելու հերթականությամբ, և այդ հերթականությունը կառավարել հնարավոր չէ։
- Եթե subscriber-ը մոռանա `unsubscribe` անել, նա կշարունակի ստանալ ծանուցումներ։

## Ինչպես գործարկել

```bash
node behavioral/observer/Observer-Stock.ts
```

(Պետք է Node.js 22+)
