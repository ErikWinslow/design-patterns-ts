# Iterator

**Կատեգորիա՝** Behavioral (վարքային pattern)

## Ի՞նչ է սա

Iterator-ը pattern է, որը թույլ է տալիս **հերթով անցնել collection-ի տարրերով՝ առանց իմանալու, թե ինչպես է այն կառուցված ներսից**։ Անցնելու տրամաբանությունը տեղափոխվում է առանձին object-ի մեջ՝ iterator-ի։

Iterator-ն ունի ընդամենը երկու հարց․
- **«Էլի՞ կա»** (`hasNext()`),
- **«Տուր հաջորդը»** (`next()`)։

## Ի՞նչ խնդիր է լուծում

Collection-ները կարող են տարբեր կերպ պահել տվյալները՝ array-ում, ծառում (tree), database-ում, cloud-ում։ Եթե դրսի կոդը ուղղակիորեն աշխատի collection-ի ներքին կառուցվածքի հետ (օրինակ՝ `playlist.songs[i]`), ապա․

- collection-ի կառուցվածքը փոխելիս պետք կլինի փոխել **բոլոր** այն տեղերը, որտեղ նրանով անցնում են,
- անցնելու տարբեր եղանակներ (հերթով, վերջից, պատահական) պետք կլինի գրել ամեն անգամ նորից։

## Լուծումը

Collection-ը (`Playlist`) ստեղծում է iterator (`createIterator()`), իսկ iterator-ը (`PlayListIterator`) հիշում է, թե **որ տարրի վրա ենք հիմա** (`index`)։ Դրսի կոդը աշխատում է միայն `IIterator` interface-ի հետ և չգիտի, որ ներսում array է։

```
Playlist ──createIterator()──► PlayListIterator
 songs[]                         index = 0
                                 hasNext() → index < songs.length
                                 next()    → songs[index], index++
```

## Անալոգիա

**Playlist հեռախոսում 🎵** Սեղմում ես «հաջորդ երգը» և չես մտածում, թե երգերը ինչպես են պահված՝ հեռախոսի հիշողությունում, թե Spotify-ի server-ում։ Կա միայն երկու բան՝ «էլի՞ կա երգ» և «միացրու հաջորդը»։

## Դիագրամ

```mermaid
classDiagram
    class IIterator {
        <<interface>>
        +hasNext() boolean
        +next() string
    }
    class PlayListIterator {
        +songs string[]
        +index number
        +constructor(songs string[])
        +hasNext() boolean
        +next() string
    }
    class Playlist {
        +songs string[]
        +addSong(song string) void
        +createIterator() IIterator
    }

    IIterator <|.. PlayListIterator : implements
    Playlist ..> PlayListIterator : creates
```

## Իմ օրինակը՝ երգերի playlist

| Մաս | Դերը pattern-ում | Ինչ է անում |
|---|---|---|
| `IIterator` | **Iterator** (interface) | Կանոն․ ցանկացած iterator պետք է ունենա `hasNext()` և `next()` |
| `PlayListIterator` | **Concrete Iterator** | Հիշում է ընթացիկ դիրքը (`index`)։ `hasNext()`-ը ստուգում է `index < songs.length`, `next()`-ը վերցնում է `songs[index]`, մեծացնում է `index`-ը և վերադարձնում երգը |
| `Playlist` | **Collection** | Պահում է երգերը։ `addSong()`-ը ավելացնում է երգ, `createIterator()`-ը վերադարձնում է նոր iterator |

`next()`-ում կարևոր է հերթականությունը․ **սկզբում** երգը պահում ենք `let song`-ում, **հետո** `index++`, **հետո** `return song`։ Եթե սկզբում մեծացնենք `index`-ը, կվերադարձնենք ոչ թե ընթացիկ, այլ հաջորդ երգը։

`Playlist`-ը **constructor չունի**, որովհետև playlist-ը միշտ սկսվում է դատարկ (`= []`), իսկ երգերը ավելացվում են հետո։

### Արդյունքը

```ts
const playlist = new Playlist();

playlist.addSong("Mala");
playlist.addSong("Cry Baby");
playlist.addSong("The trail");

const it = playlist.createIterator();

while (it.hasNext()) {
    console.log(it.next());
}
```

```
Mala
Cry Baby
The trail
```

`while` ցիկլը **չգիտի, որ ներսում array է**․ նա միայն հարցնում է «էլի՞ կա» և «տուր հաջորդը»։

## Ինչու՞ ոչ սովորական `for`

1. **Collection-ը թաքցնում է իր կառուցվածքը։** Եթե վաղը երգերը պահվեն ոչ թե array-ում, այլ database-ում, `while`-ով կոդը չի փոխվի։
2. **Կարելի է ունենալ անցնելու տարբեր եղանակներ**՝ առանց `Playlist`-ը փոխելու։ Օրինակ՝ `ReverseIterator`, որը սկսում է վերջից (`index = songs.length - 1`, `index--`), կամ `ShuffleIterator`՝ պատահական հերթականությամբ։ Բոլորն իրականացնում են նույն `IIterator`-ը։

JavaScript-ում այս pattern-ը ներդրված է լեզվի մեջ․ `for...of` ցիկլը ներսից աշխատում է հենց iterator-ով (`Symbol.iterator`)։

## Դրական և բացասական կողմեր

**Դրական**
- Collection-ի ներքին կառուցվածքը թաքցված է։
- Անցնելու տրամաբանությունը առանձին class-ում է, ոչ թե collection-ի մեջ։
- Կարելի է միաժամանակ ունենալ մի քանի iterator նույն collection-ի վրա, և յուրաքանչյուրը կհիշի իր դիրքը։

**Բացասական**
- Պարզ array-ի համար սովորական `for`-ը ավելի հեշտ է, և առանձին iterator-ը ավելորդ է։
- Ավելանում են class-ներ և interface-ներ։

## Ինչպես գործարկել

```bash
node behavioral/iterator/iterator.ts
```

(Պետք է Node.js 22+)
