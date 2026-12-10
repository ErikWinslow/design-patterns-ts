# Command

**Կատեգորիա՝** Behavioral (վարքային pattern)

## Ի՞նչ է սա

Command-ը pattern է, որը **գործողությունը դարձնում է object**։ Գործողությունը միանգամից չի կատարվում, այլ «գրվում է գրառման վրա», որը կարելի է․
- **կատարել** (`execute`),
- **չեղարկել** (`undo`),
- **պահել պատմության մեջ** (history),
- կատարել **ավելի ուշ** կամ դնել **հերթի մեջ**։

Ամենահայտնի օրինակը **Ctrl+Z**-ն է։

## Ի՞նչ խնդիր է լուծում

Պատկերացնենք text editor։ Եթե editor-ը պարզապես գրում է տեքստը document-ում և **մոռանում** դրա մասին, ապա Ctrl+Z անել հնարավոր չէ, որովհետև չեղարկելու բան չկա։

Բացի այդ, եթե «կոճակը» (editor-ը) ինքն է իմանում, թե ինչպես է կատարվում յուրաքանչյուր գործողություն, ապա ամեն նոր գործողության համար պետք է փոխել editor-ի կոդը։

## Լուծումը

Յուրաքանչյուր գործողություն դառնում է **առանձին object-command**, որն ինքը գիտի․
- **ինչ** անել և **որտեղ** (պահում է document-ի հղումը և տեքստը),
- ինչպես **կատարել** իրեն (`execute`),
- ինչպես **չեղարկել** իրեն (`undo`)։

Editor-ը կատարում է command-ը և **պահում այն ցուցակում**։ Ctrl+Z-ի ժամանակ նա վերցնում է **վերջին** command-ը և ասում նրան՝ «չեղարկվիր»։

## Անալոգիաներ

**Ստիկերներ ✏️**
Յուրաքանչյուր բառ գրում ես առանձին ստիկերի վրա և կպցնում իրար վրա։ Սխալվե՞լ ես, պոկում ես **վերևի** ստիկերը։ Ստիկերը command-ն է, իսկ ստիկերների կույտը՝ history-ն։

**Ունիվերսալ պուլտ 🔘**
Կոճակը չգիտի, թե ինչ է անում, նա միայն «սեղմեցին → կատարիր այն, ինչ կախված է ինձնից»։ Կարելի է կոճակին կախել ցանկացած command՝ առանց պուլտը փոխելու։

## Դիագրամ

```mermaid
classDiagram
    class ICommand {
        <<interface>>
        +execute() void
        +undo() void
    }
    class TextDocument {
        +text string
        +add(value string) void
        +remove(length number) void
        +print() void
    }
    class TypeCommand {
        +document TextDocument
        +value string
        +execute() void
        +undo() void
    }
    class Editor {
        +history ICommand[]
        +run(command ICommand) void
        +undo() void
    }

    ICommand <|.. TypeCommand : implements
    TypeCommand --> TextDocument : receiver
    Editor o--> ICommand : history
```

## Իմ օրինակը՝ text editor Ctrl+Z-ով

| Մաս | Դերը pattern-ում | Ինչ է անում |
|---|---|---|
| `ICommand` | **Command** (interface) | Կանոն․ յուրաքանչյուր command պետք է ունենա `execute()` և `undo()` |
| `TextDocument` | **Receiver** | Պահում է տեքստը։ `add()`-ը գրում է վերջում, `remove()`-ը ջնջում է վերջից, `print()`-ը տպում է |
| `TypeCommand` | **Concrete Command** | Պահում է document-ը և տեքստը։ `execute()`-ը գրում է տեքստը, `undo()`-ն ջնջում է ճիշտ այնքան սիմվոլ, որքան գրել է |
| `Editor` | **Invoker** | `run()`-ը կատարում է command-ը և դնում այն `history`-ի մեջ, `undo()`-ն վերցնում է վերջին command-ը (`pop`) և կանչում նրա `undo()`-ն |

Գլխավորը․ **Editor-ը չգիտի, թե ինչ է անում command-ը**, նա գիտի միայն `ICommand`-ը։ Դրա համար նոր command ավելացնելու համար (օրինակ՝ `DeleteCommand`) Editor-ի կոդը փոխել պետք չէ։

### Ինչ է կատարվում քայլ առ քայլ

```
Ed.run("Hello")  →  document: "Hello"       history: [Hello]
Ed.run("Bro")    →  document: "HelloBro"    history: [Hello, Bro]
Ed.run("!")      →  document: "HelloBro!"   history: [Hello, Bro, !]
Ed.undo()        →  document: "HelloBro"    history: [Hello, Bro]
```

### Արդյունքը

```
HelloBro!
HelloBro
```

`undo()`-ն չեղարկեց **միայն վերջին** գործողությունը (`"!"`), ճիշտ ինչպես Ctrl+Z-ը Word-ում։

## Որտեղ է հանդիպում իրական կյանքում

- **Ctrl+Z / Ctrl+Y**՝ Word, VS Code, Photoshop, Figma
- **Շախմատ**՝ քայլը չեղարկելու հնարավորություն
- **Տպիչի հերթ**՝ document-ները սպասում են հերթով, և կարելի է չեղարկել
- **Խաղեր**՝ ստեղների վերանշանակում (Space = ցատկ)

## Դրական և բացասական կողմեր

**Դրական**
- Կարելի է չեղարկել և կրկնել գործողությունները (undo / redo)։
- Invoker-ը (Editor) չգիտի գործողության մանրամասները։
- Նոր command ավելացնելիս Editor-ը չի փոխվում։
- Command-ները կարելի է պահել, դնել հերթի մեջ կամ կատարել ավելի ուշ։

**Բացասական**
- Յուրաքանչյուր գործողության համար պետք է առանձին class, և class-ների քանակը մեծանում է։

## Ինչպես գործարկել

```bash
node behavioral/command/command.ts
```

(Պետք է Node.js 22+)
