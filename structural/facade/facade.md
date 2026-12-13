# Facade

**Կատեգորիա՝** Structural (կառուցվածքային pattern)

## Ի՞նչ է սա

Facade-ը (ճակատ) pattern է, որը **բարդ համակարգի առջև դնում է մեկ պարզ «դուռ»**՝ class, որն ունի հասկանալի method-ներ և ներսում ինքն է կառավարում բոլոր մասերը։ Client-ը աշխատում է միայն facade-ի հետ և չգիտի, թե ինչ կա նրա հետևում։

## Ի՞նչ խնդիր է լուծում

Ռեստորանում ճաշ պատվիրելու համար, առանց facade-ի, client-ը պետք է ինքը․

- գնա խոհանոց և ասի խոհարարին, թե ինչ պատրաստել,
- գնա բար և պատվիրի խմիչք,
- գնա դրամարկղ և վճարի։

Նա պետք է իմանա **բոլոր** մասերը, նրանց method-ները և ճիշտ հերթականությունը։ Եթե ռեստորանում ինչ-որ բան փոխվի (օրինակ՝ ավելանա հացաթուխ), պետք է փոխել client-ի կոդը։

## Լուծումը

Ավելացնում ենք **մատուցող** (`Waiter`), որը ներսում պահում է խոհանոցը, բարը և դրամարկղը, իսկ դրսին տալիս է **մեկ** method՝ `order(dish, drink, amount)`։ Մատուցողն ինքն է բոլորին ասում, թե ինչ անել։

```
                ┌──► Cashier.pay()
Client ──order()──► Waiter ─┼──► Bar.makeDrink()
                └──► Kitchen.cook()
```

## Անալոգիա

**Մատուցող ռեստորանում 🧑‍🍳** Դու ասում ես մատուցողին՝ «խորոված և թան», և չես մտածում, թե ով է պատրաստում, ով է լցնում խմիչքը, ով է հաշվում գումարը։ Մատուցողը ռեստորանի ամբողջ «խոհանոցի» պարզ դուռն է։ Նույն կերպ API-ն էլ հաճախ facade է բարդ server-ի համար։

## Դիագրամ

```mermaid
classDiagram
    class Kitchen {
        +cook(dish string) void
    }
    class Bar {
        +makeDrink(drink string) void
    }
    class Cashier {
        +pay(amount number) void
    }
    class Waiter {
        +cashier Cashier
        +barmen Bar
        +kitchen Kitchen
        +order(dish string, drink string, amount number) void
    }

    Waiter *--> Kitchen
    Waiter *--> Bar
    Waiter *--> Cashier
```

## Իմ օրինակը՝ ռեստորան

| Մաս | Դերը pattern-ում | Ինչ է անում |
|---|---|---|
| `Kitchen` | **Subsystem** | `cook(dish)`՝ պատրաստում է ուտեստը |
| `Bar` | **Subsystem** | `makeDrink(drink)`՝ պատրաստում է խմիչքը |
| `Cashier` | **Subsystem** | `pay(amount)`՝ ընդունում է վճարումը |
| `Waiter` | **Facade** | Ներսում ստեղծում է երեքին (`= new Kitchen()` և այլն), իսկ `order()`-ը հերթով կանչում է `pay`, `makeDrink`, `cook` |

Այստեղ interface-ներ պետք չեն․ facade-ի նպատակը ոչ թե class-ները փոխարինելն է, այլ **պարզեցնելը**։ Subsystem-ները ոչինչ չգիտեն facade-ի մասին և կարող են օգտագործվել նաև առանց նրա։

### Արդյունքը

```ts
new Waiter().order("Khorovats", "Tan", 5000);
```

```
The cashier accepts payment 5000
Barmen make drink Tan
Cook make dish Khorovats
```

Client-ը գրեց **մեկ տող** և չգիտի ոչ `Kitchen`-ի, ոչ `Bar`-ի, ոչ էլ `Cashier`-ի մասին։

## Տարբերությունը Mediator-ից և Adapter-ից

| | Facade | Mediator | Adapter |
|---|---|---|---|
| Նպատակը | **Պարզեցնել** բարդ համակարգի օգտագործումը | **Կազմակերպել** object-ների շփումը միմյանց հետ | **Համատեղել** անհամատեղելի interface |
| Մասերը գիտե՞ն նրա մասին | Ոչ, subsystem-ները չգիտեն facade-ի մասին | Այո, մասնակիցները աշխատում են mediator-ի միջոցով | Ոչ |
| Ուղղությունը | Client → facade → համակարգ (մեկ ուղղությամբ) | Բոլորը ↔ mediator | Client → adapter → ուրիշի class |

## Դրական և բացասական կողմեր

**Դրական**
- Client-ի կոդը պարզ է՝ մեկ method բազմաթիվ կանչերի փոխարեն։
- Client-ը կախված չէ համակարգի ներքին մասերից․ դրանք փոխելիս փոխվում է միայն facade-ը։

**Բացասական**
- Facade-ը կարող է դառնալ «ամեն ինչ իմացող» մեծ class (God Object)։
- Եթե client-ին պետք է ավելի նուրբ կառավարում, facade-ը կարող է խանգարել, և նա ստիպված կլինի դիմել մասերին ուղղակիորեն։

## Ինչպես գործարկել

```bash
node structural/facade/facade.ts
```

(Պետք է Node.js 22+)
