# Interpreter

**Կատեգորիա՝** Behavioral (վարքային pattern)

## Ի՞նչ է սա

Interpreter-ը (թարգմանիչ) pattern է, որը ցույց է տալիս, թե ինչպես **կառուցել փոքրիկ լեզվի «հասկացող»**․ լեզվի յուրաքանչյուր կանոն դառնում է առանձին class, իսկ արտահայտությունը (expression) հավաքվում է **ծառի (tree)** տեսքով այդ class-ների object-ներից։ Ծառի յուրաքանչյուր object գիտի, թե ինչպես **հաշվել ինքն իրեն**։

## Ի՞նչ խնդիր է լուծում

Մեզ ամեն օր շրջապատում են փոքրիկ «լեզուներ»․

- հաշվիչ՝ `5 + 3 - 2`,
- Excel-ի բանաձևեր՝ `=A1 + B1`,
- SQL հարցումներ, regular expression-ներ։

Եթե այդպիսի լեզուն հաշվենք մեկ մեծ ֆունկցիայով՝ `if`-երով, ապա նոր գործողություն (օրինակ՝ բազմապատկում) ավելացնելիս պետք կլինի փոխել այդ ամբողջ ֆունկցիան։

## Լուծումը

Լեզվի յուրաքանչյուր կանոն դառնում է class, որն իրականացնում է ընդհանուր interface-ը (`IExpression`)՝ մեկ method-ով՝ `interpret()`։ Class-ները լինում են երկու տեսակի․

- **Terminal** (պարզ)՝ ներսում ուրիշ արտահայտություն չունի, ծառի «տերևն» է։ Մեզ մոտ՝ թիվը (`NumberExpression`)։
- **Non-terminal** (բաղադրյալ)՝ ներսում պահում է **ուրիշ արտահայտություններ** (`left`, `right`)։ Մեզ մոտ՝ գումարումը և հանումը։

`(5 + 3) - 2` արտահայտությունը դառնում է ծառ․

```
        Subtract (-)
         /       \
     Add (+)      2
     /    \
    5      3
```

Հարցնում ենք ծառի գագաթին՝ «որքա՞ն է»․ նա հարցնում է իր երեխաներին, նրանք՝ իրենց երեխաներին, մինչև թվերը։ Պատասխանը բարձրանում է վերև՝ `5 + 3 = 8`, `8 - 2 = 6`։

## Անալոգիա

**Երաժիշտը և նոտաները 🎼** Նոտաները լեզու են՝ իրենց կանոններով։ Երաժիշտը կարդում է նոտաները և **մեկնաբանում (interpret)** դրանք՝ վերածելով երաժշտության։ Յուրաքանչյուր նշան (նոտա, դադար, ակորդ) ունի իր կանոնը, իսկ ամբողջ ստեղծագործությունը այդ նշանների համադրությունն է։

## Դիագրամ

```mermaid
classDiagram
    class IExpression {
        <<interface>>
        +interpret() number
    }
    class NumberExpression {
        +value number
        +constructor(value number)
        +interpret() number
    }
    class AddExpression {
        +left IExpression
        +right IExpression
        +constructor(left IExpression, right IExpression)
        +interpret() number
    }
    class SubtractExpression {
        +left IExpression
        +right IExpression
        +constructor(left IExpression, right IExpression)
        +interpret() number
    }

    IExpression <|.. NumberExpression : implements
    IExpression <|.. AddExpression : implements
    IExpression <|.. SubtractExpression : implements
    AddExpression o--> IExpression : left, right
    SubtractExpression o--> IExpression : left, right
```

## Իմ օրինակը՝ հաշվիչ

| Մաս | Դերը pattern-ում | Ինչ է անում |
|---|---|---|
| `IExpression` | **Abstract Expression** (interface) | Կանոն․ ցանկացած արտահայտություն պետք է կարողանա հաշվել իրեն (`interpret(): number`) |
| `NumberExpression` | **Terminal Expression** | Պահում է թիվը (`value`)։ `interpret()`-ը ուղղակի վերադարձնում է `this.value` |
| `AddExpression` | **Non-terminal Expression** | Պահում է `left` և `right`։ `interpret()`-ը վերադարձնում է `this.left.interpret() + this.right.interpret()` |
| `SubtractExpression` | **Non-terminal Expression** | Նույնը, միայն հանում է (`-`) |

Գլխավորը․ **`AddExpression`-ը չգիտի, թե ինչ է ընկած `left`-ում և `right`-ում**՝ պարզ թի՞վ, թե՞ մի ամբողջ ուրիշ արտահայտություն։ Նրա համար միևնույնն է, նա ուղղակի կանչում է `.interpret()`։ Դա հնարավոր է, որովհետև `left`-ի և `right`-ի տիպը `IExpression` է, ոչ թե `NumberExpression`։

`interpret()`-ը **parameter չունի**, որովհետև յուրաքանչյուր object-ի տվյալները արդեն իր ներսում են (դրված են constructor-ով)։

### Արդյունքը

```ts
const expr = new SubtractExpression(
    new AddExpression(new NumberExpression(5), new NumberExpression(3)),  // (5 + 3)
    new NumberExpression(2)                                               // 2
);

console.log(expr.interpret());
```

```
6
```

Հաշվարկի հերթականությունը․
1. `Subtract`-ը հարցնում է ձախ մասին՝ `Add`-ին,
2. `Add`-ը հարցնում է `5`-ին և `3`-ին, ստանում `5 + 3 = 8`,
3. `Subtract`-ը հարցնում է աջ մասին՝ `2`-ին,
4. `Subtract`-ը հաշվում է `8 - 2 = 6`։

Նոր գործողություն ավելացնելու համար (օրինակ՝ `MultiplyExpression`) բավական է գրել **մեկ նոր class**, իսկ եղածները չեն փոխվում։

## Տարբերությունը Composite-ից

Interpreter-ի ծառը կառուցվածքով նման է Composite pattern-ին (structural)․ երկուսն էլ ունեն պարզ object-ներ (տերևներ) և բաղադրյալներ, որոնք պահում են ուրիշ object-ներ։

| | Composite | Interpreter |
|---|---|---|
| Նպատակը | Աշխատել ծառի հետ որպես մեկ ամբողջի (օրինակ՝ թղթապանակներ և ֆայլեր) | **Հաշվել / կատարել** լեզվի արտահայտությունը |
| Ծառի հանգույցը | Ծառի մաս | Լեզվի **կանոն** (թիվ, գումարում, հանում) |

## Դրական և բացասական կողմեր

**Դրական**
- Լեզուն հեշտ է ընդլայնել․ նոր կանոն՝ նոր class։
- Յուրաքանչյուր կանոն իր class-ում է, կոդը պարզ է և հասկանալի։

**Բացասական**
- Բարդ լեզուների համար class-ները շատանում են, և ծառը դառնում է դժվար կառավարելի։
- Pattern-ը չի ասում, թե ինչպես **տեքստից** (`"5 + 3 - 2"`) ստանալ ծառը․ դրա համար պետք է առանձին parser։
- Գործնականում հազվադեպ է օգտագործվում, դրա համար էլ refactoring.guru-ում այն չկա։

## Ինչպես գործարկել

```bash
node behavioral/interpreter/interpreter.ts
```

(Պետք է Node.js 22+)
