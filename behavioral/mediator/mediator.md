# Mediator

**Կատեգորիա՝** Behavioral (վարքային pattern)

## Ի՞նչ է սա

Mediator-ը (միջնորդ) pattern է, որտեղ **object-ները չեն շփվում միմյանց հետ ուղղակիորեն, այլ միայն միջնորդի միջոցով**։ Միջնորդը որոշում է, թե ում ինչ փոխանցել։

## Ի՞նչ խնդիր է լուծում

Եթե object-ները շատ են և յուրաքանչյուրը պետք է իմանա մյուսների մասին, կապերը աճում են շատ արագ․ 4 object-ի դեպքում արդեն 6 կապ է, 10-ի դեպքում՝ 45։ Ամեն object կախված է բոլոր մյուսներից, և նոր object ավելացնելիս պետք է փոխել բոլորին։

```
Առանց Mediator-ի՝         Mediator-ով՝
 A ─── B                    A   B
 │ ╲ ╱ │                     ╲ ╱
 │  ╳  │                   ChatRoom
 │ ╱ ╲ │                     ╱ ╲
 C ─── D                    C   D
```

## Լուծումը

Բոլոր object-ները (`User`) գիտեն **միայն միջնորդի** (`IChatMediator`) մասին։ Երբ user-ը ուզում է ինչ-որ բան ուղարկել, նա ասում է միջնորդին, իսկ միջնորդը (`ChatRoom`) ինքն է բաժանում հաղորդագրությունը մյուսներին։ User-ները **չգիտեն** միմյանց մասին։

## Անալոգիա

**Օդանավակայանի dispatcher ✈️** Տասը ինքնաթիռ ուզում են վայրէջք կատարել։ Եթե օդաչուները պայմանավորվեն միմյանց հետ, կլինի քաոս։ Դրա համար բոլորը խոսում են **միայն dispatcher-ի հետ**, իսկ նա որոշում է հերթականությունը և տեղեկացնում մյուսներին։

**Telegram-ի խումբ 💬** Հաղորդագրությունը գրում ես ոչ թե յուրաքանչյուր ընկերոջը առանձին, այլ խմբում, և խումբն ինքն է այն ուղարկում բոլորին՝ բացի քեզնից։

## Դիագրամ

```mermaid
classDiagram
    class IChatMediator {
        <<interface>>
        +addUser(user User) void
        +sendMessage(message string, sender User) void
    }
    class ChatRoom {
        +users User[]
        +addUser(user User) void
        +sendMessage(message string, sender User) void
    }
    class User {
        +name string
        +chat IChatMediator
        +constructor(name string, chat IChatMediator)
        +send(message string) void
        +receive(message string, from string) void
    }

    IChatMediator <|.. ChatRoom : implements
    User --> IChatMediator : chat
    ChatRoom o--> User : users
```

## Իմ օրինակը՝ խմբային chat

| Մաս | Դերը pattern-ում | Ինչ է անում |
|---|---|---|
| `IChatMediator` | **Mediator** (interface) | Կանոն․ միջնորդը պետք է կարողանա ավելացնել user (`addUser`) և ուղարկել հաղորդագրություն (`sendMessage`) |
| `ChatRoom` | **Concrete Mediator** | Պահում է user-ների array-ը։ `sendMessage()`-ը `for...of`-ով անցնում է բոլորով և կանչում `receive()`՝ բոլորի մոտ, **բացի ուղարկողից** (`user !== sender`) |
| `User` | **Colleague** (մասնակից) | Գիտի միայն իր chat-ը։ `send()`-ը կանչում է `this.chat.sendMessage(message, this)`, `receive()`-ը տպում է ստացված հաղորդագրությունը |

`send()`-ում user-ը փոխանցում է **իրեն** (`this`), որպեսզի `ChatRoom`-ը իմանա, թե ով է ուղարկողը և նրան չուղարկի նույն հաղորդագրությունը։

### Արդյունքը

```ts
const chat = new ChatRoom();

const user1 = new User("Erik", chat);
const user2 = new User("Anna", chat);
const user3 = new User("Gor", chat);

chat.addUser(user1);
chat.addUser(user2);
chat.addUser(user3);

user1.send("Hello Bros");
user2.send("Hello Erik");
user3.send("Hello Erik");
```

```
Anna got from Erik: Hello Bros
Gor got from Erik: Hello Bros
Erik got from Anna: Hello Erik
Gor got from Anna: Hello Erik
Erik got from Gor: Hello Erik
Anna got from Gor: Hello Erik
```

Յուրաքանչյուր հաղորդագրություն հասավ բոլորին՝ բացի ուղարկողից, չնայած **`User` class-ում ոչ մի խոսք չկա մյուս user-ների մասին**։

## Տարբերությունը Observer-ից և Adapter-ից

| | Observer | Mediator | Adapter |
|---|---|---|---|
| Կապը | Մեկը → շատերին | Շատերը ↔ շատերի հետ, միջնորդի միջոցով | Երկու անհամատեղելի object-ների միջև |
| Ով է ուղարկում | Միայն subject-ը (`Stock`) | **Ցանկացած** մասնակից | — |
| Ինչ է անում միջնորդը | — | Որոշում է, **ում** փոխանցել | **Փոխակերպում** է ձևաչափը (ինչպես թարգմանիչը) |

## Դրական և բացասական կողմեր

**Դրական**
- Object-ները կախված չեն միմյանցից, միայն միջնորդից։
- Շփման ամբողջ տրամաբանությունը մեկ տեղում է (`ChatRoom`)։
- Նոր մասնակից ավելացնելիս մյուսները չեն փոխվում։

**Բացասական**
- Միջնորդը կարող է դառնալ շատ մեծ «ամեն ինչ իմացող» class (God Object), եթե նրա մեջ շատ տրամաբանություն լցնենք։
- Եթե object-ները քիչ են, միջնորդը ավելորդ է։

## Ինչպես գործարկել

```bash
node behavioral/mediator/mediator.ts
```

(Պետք է Node.js 22+)
