# Chain of Responsibility

**Կատեգորիա՝** Behavioral (վարքային pattern)

## Ի՞նչ է սա

Chain of Responsibility-ն pattern է, որտեղ request-ը փոխանցվում է handler-ների **շղթայով**։ Յուրաքանչյուր handler առանձին class է և ինքն է որոշում՝
- մշակել request-ը և **փոխանցել հաջորդին**,
- կամ **կանգնեցնել** շղթան։

## Ի՞նչ խնդիր է լուծում

Պատկերացնենք, որ ինստիտուտ ընդունվելու համար պետք է ստուգել անձնագիրը, ատեստատը և գրանցումը (պրոպիսկա)։ Եթե այս բոլոր ստուգումները գրենք մեկ function-ի մեջ, կստացվի `if`-երի մեծ կույտ․

- կոդը դժվար է կարդալ,
- նոր ստուգում ավելացնելու համար պետք է փոխել ամբողջ function-ը,
- ստուգումների հերթականությունը փոխելը վտանգավոր է։

## Լուծումը

Յուրաքանչյուր ստուգում դառնում է **առանձին class**, և այդ class-ները միացվում են շղթայի մեջ։ Յուրաքանչյուր օղակ պահում է հղում **հաջորդ** օղակին (`next`)։

```
Դիմորդ → [Անձնագիր] → [Ատեստատ] → [Գրանցում] → ✅ Ընդունված
            ❌ կանգ        ❌ կանգ        ❌ կանգ
```

Եթե ստուգումը չի անցնում, շղթան կանգ է առնում, և հաջորդ ստուգումներն այլևս չեն կատարվում։

## Դիագրամ

```mermaid
classDiagram
    class Applicant {
        <<interface>>
        +name string
        +hasPassport boolean
        +hasCertificate boolean
        +hasResidence boolean
    }
    class IHandler {
        <<interface>>
        +setNext(handler IHandler) IHandler
        +handle(applicant Applicant) boolean
    }
    class BaseHandler {
        <<abstract>>
        #next IHandler or null
        +setNext(handler IHandler) IHandler
        +handle(applicant Applicant) boolean
    }
    class PassportCheck {
        +handle(applicant Applicant) boolean
    }
    class CertificateCheck {
        +handle(applicant Applicant) boolean
    }
    class ResidenceCheck {
        +handle(applicant Applicant) boolean
    }

    IHandler <|.. BaseHandler : implements
    BaseHandler <|-- PassportCheck : extends
    BaseHandler <|-- CertificateCheck : extends
    BaseHandler <|-- ResidenceCheck : extends
    BaseHandler --> IHandler : next
    IHandler ..> Applicant : uses
```

## Իմ օրինակը՝ ընդունելություն ինստիտուտ

| Մաս | Ինչ է անում |
|---|---|
| `Applicant` | Interface, որը նկարագրում է դիմորդի տվյալները՝ անունը և երեք փաստաթուղթ |
| `IHandler` | Interface-կանոն․ յուրաքանչյուր օղակ պետք է ունենա `setNext()` և `handle()` |
| `BaseHandler` | Abstract class, որը պահում է `next`-ը։ Եթե հաջորդ օղակ կա, request-ը փոխանցում է նրան, իսկ եթե չկա (շղթայի վերջն է), վերադարձնում է `true` |
| `PassportCheck` | Ստուգում է անձնագիրը |
| `CertificateCheck` | Ստուգում է ատեստատը |
| `ResidenceCheck` | Ստուգում է գրանցումը |

Յուրաքանչյուր ստուգում `extends BaseHandler`․
- եթե փաստաթուղթը **չկա**, տպում է մերժում և վերադարձնում `false`, ու շղթան կանգ է առնում,
- եթե փաստաթուղթը **կա**, կանչում է `super.handle(applicant)`, և request-ը գնում է հաջորդ օղակին։

Շղթան հավաքվում է մեկ տողով․

```ts
passport.setNext(certificate).setNext(residence);
```

`setNext`-ը վերադարձնում է իրեն փոխանցված handler-ը, դրա համար կարելի է կանչերը շարել իրար հետևից։

### Արդյունքը

```
You have a passport ani
You have a Certificate ani
You have a Residence ani
You have a passport gexam
You dont have Certificate gexam
Dont have a passport ando
Dont have a passport hegnar
```

- **ani**-ն ունի բոլոր փաստաթղթերը, անցնում է ամբողջ շղթան։
- **gexam**-ը չունի ատեստատ։ Շղթան կանգ է առնում ատեստատի վրա, և գրանցումն **այլևս չի ստուգվում**։
- **ando**-ն և **hegnar**-ը չունեն անձնագիր։ Շղթան կանգ է առնում հենց առաջին օղակի վրա։

## Տարբերությունը Observer-ից

| | Observer | Chain of Responsibility |
|---|---|---|
| Ով է ստանում | **Բոլոր** subscriber-ները | Request-ը գնում է **հերթով**՝ մեկից մյուսին |
| Կարելի՞ է կանգնեցնել | Ոչ, բոլորը կստանան | Այո, ցանկացած օղակ կարող է կանգնեցնել շղթան |

## Դրական և բացասական կողմեր

**Դրական**
- Յուրաքանչյուր ստուգում իր class-ում է, և ստուգումները հեշտ է ավելացնել, հեռացնել կամ տեղերով փոխել։
- Նոր ստուգում ավելացնելու համար (օրինակ՝ բժշկական տեղեկանք) բավական է գրել նոր class և ավելացնել այն շղթայում․ մյուս class-ները չեն փոխվում։
- Client-ը չգիտի, թե կոնկրետ որ օղակը կմշակի request-ը։

**Բացասական**
- Request-ը կարող է անցնել ամբողջ շղթան, և **ոչ ոք այն չմշակի**։ Պաշտպանություն՝ շղթայի վերջում դնել default handler, որը մշակում է այն ամենը, ինչ հասել է իրեն։

## Ինչպես գործարկել

```bash
node behavioral/chain-of-responsibility/chain-of-responsibility.ts
```

(Պետք է Node.js 22+)
