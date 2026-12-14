# Composite

**Կատեգորիա՝** Structural (կառուցվածքային pattern)

## Ի՞նչ է սա

Composite-ը pattern է, որը թույլ է տալիս object-ները հավաքել **ծառի (tree) կառուցվածքի մեջ** և աշխատել **առանձին object-ի և object-ների խմբի հետ նույն կերպ**։ Client-ի համար միևնույնն է՝ նա աշխատում է մեկ մարդու, թե մի ամբողջ ընտանիքի հետ, որովհետև երկուսն էլ ունեն նույն interface-ը։

## Ի՞նչ խնդիր է լուծում

Ուզում ենք հաշվել, թե քանի մարդ կա ընտանիքի ծառում։ Ընտանիքի մեջ կարող են լինել և՛ առանձին մարդիկ, և՛ **ուրիշ ընտանիքներ** (երեխաների ընտանիքները), իսկ նրանց մեջ՝ էլի ընտանիքներ, և այսպես անվերջ։

Առանց Composite-ի ստիպված կլինենք ամեն անգամ ստուգել՝ «սա մա՞րդ է, թե՞ ընտանիք», և ընտանիքների համար գրել ներդրված ցիկլեր։ Որքան խորն է ծառը, այնքան ավելի բարդ է կոդը։

## Լուծումը

1. Ընդհանուր interface՝ `IFamilyMember` (`getName()`, `getCount()`)։
2. **Մարդը** (`Human`)՝ ծառի «տերևն» է (leaf)։ Նա ներսում ոչ ոքի չունի, և `getCount()`-ը միշտ վերադարձնում է `1`։
3. **Ընտանիքը** (`Family`)՝ «ճյուղն» է (composite)։ Նա պահում է անդամների array՝ **`IFamilyMember[]`** տիպով, այսինքն այնտեղ կարելի է դնել և՛ մարդ, և՛ ուրիշ ընտանիք։ Նրա `getCount()`-ը հարցնում է **յուրաքանչյուր անդամին** և գումարում պատասխանները։

```
👨‍👩‍👧 Smith Family                → 2 + 4 + 3 = 9
├─ John
├─ Mary
├─ 👨‍👩‍👧 Tom Family               → 4
│  ├─ Tom
│  ├─ Anna
│  ├─ Lily
│  └─ Max
└─ 👨‍👩‍👦 Kate Family              → 3
   ├─ Kate
   ├─ Mike
   └─ Sam
```

## Անալոգիա

**Թղթապանակներ և ֆայլեր 📁** Համակարգչում թղթապանակի չափը հաշվելիս այն հարցնում է իր ներսում եղած ամեն ինչին՝ և՛ ֆայլերին, և՛ ներդրված թղթապանակներին, իսկ նրանք էլ՝ իրենց ներսինին։ Քեզ համար ֆայլն ու թղթապանակը նույն կերպ ունեն «չափ»։

**Ընտանիքի ծառ 👨‍👩‍👧** Հարցնում ես մեծ ընտանիքին՝ «քանի՞ հոգի եք», իսկ նա հարցնում է իր յուրաքանչյուր անդամին և երեխաների ընտանիքներին։

## Դիագրամ

```mermaid
classDiagram
    class IFamilyMember {
        <<interface>>
        +getName() string
        +getCount() number
    }
    class Human {
        +name string
        +constructor(name string)
        +getName() string
        +getCount() number
    }
    class Family {
        +name string
        +members IFamilyMember[]
        +constructor(name string)
        +getName() string
        +getCount() number
        +addMember(member IFamilyMember) void
    }

    IFamilyMember <|.. Human : implements
    IFamilyMember <|.. Family : implements
    Family o--> IFamilyMember : members
```

## Իմ օրինակը՝ ընտանիքի ծառ

| Մաս | Դերը pattern-ում | Ինչ է անում |
|---|---|---|
| `IFamilyMember` | **Component** (interface) | Կանոն․ ծառի ցանկացած անդամ ունի `getName()` և `getCount()` |
| `Human` | **Leaf** (տերև) | Պահում է անունը, `getCount()`-ը վերադարձնում է `1` |
| `Family` | **Composite** (ճյուղ) | Պահում է `members: IFamilyMember[] = []`։ `addMember()`-ը ավելացնում է անդամ, `getCount()`-ը ցիկլով գումարում է `this.members[i].getCount()` |

Երկու կարևոր կետ․

- **Array-ի տիպը `IFamilyMember[]` է, ոչ թե `string[]` կամ `Human[]`**։ Միայն այդ դեպքում կարելի է ընտանիքի մեջ դնել ուրիշ ընտանիք։
- `getCount()`-ում գրված է `count += this.members[i].getCount()`, ոչ թե `count++`։ `count++`-ը Tom-ի ընտանիքը կհաշվեր որպես **1** մարդ, իսկ `getCount()`-ը հարցնում է հենց անդամին, և Tom-ի ընտանիքը պատասխանում է **4**։

### Արդյունքը

```ts
const SmithFamily = new Family("Smith Family");
const TomsFamily = new Family("Tom Family");
const KateFamily = new Family("Kate Family");

TomsFamily.addMember(new Human("Tom"));
TomsFamily.addMember(new Human("Anna"));
TomsFamily.addMember(new Human("Lily"));
TomsFamily.addMember(new Human("Max"));

KateFamily.addMember(new Human("Kate"));
KateFamily.addMember(new Human("Mike"));
KateFamily.addMember(new Human("Sam"));

SmithFamily.addMember(new Human("John"));
SmithFamily.addMember(new Human("Mary"));

SmithFamily.addMember(TomsFamily);   // ընտանիք՝ ընտանիքի մեջ
SmithFamily.addMember(KateFamily);

console.log(`${SmithFamily.getName()}: ${SmithFamily.getCount()} people`);
```

```
Smith Family: 9 people
```

`SmithFamily`-ն ուղղակիորեն ունի ընդամենը 4 անդամ (John, Mary և երկու ընտանիք), բայց `getCount()`-ը անցավ **ամբողջ ծառով** և գտավ 9 մարդ։

## Տարբերությունը Interpreter-ից և Decorator-ից

| | Composite | Interpreter | Decorator |
|---|---|---|---|
| Կառուցվածքը | Ծառ | Ծառ | «Շերտեր» (մեկը մյուսի մեջ) |
| Քանի երեխա ունի ճյուղը | **Ցանկացած քանակ** (array) | Ֆիքսված (`left`, `right`) | **Մեկ** (`hero`) |
| Նպատակը | Աշխատել խմբի հետ որպես մեկ object-ի | **Հաշվել** լեզվի արտահայտությունը | **Ավելացնել** նոր վարք |

## Դրական և բացասական կողմեր

**Դրական**
- Client-ը աշխատում է մարդու և ընտանիքի հետ նույն կերպ, առանց `if`-երի։
- Ծառը կարող է լինել ցանկացած խորության։
- Նոր տեսակի տերև կամ ճյուղ ավելացնելիս եղած կոդը չի փոխվում։

**Բացասական**
- Interface-ը պետք է լինի ընդհանուր և՛ տերևի, և՛ ճյուղի համար, դրա համար երբեմն դժվար է սահմանափակել, թե ինչ կարելի է դնել ինչի մեջ։
- Շատ խորը ծառի դեպքում ռեկուրսիվ կանչերը կարող են դանդաղ լինել։

## Ինչպես գործարկել

```bash
node structural/composite/composite.ts
```

(Պետք է Node.js 22+)
