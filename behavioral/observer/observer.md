Մենք ունենք ընդհանուր interface՝ ISubscriber, որը սահմանում է, որ յուրաքանչյուր subscriber պետք է ունենա update method։ Մի քանի class-ներ (MobileApp, Website, EmailAlert, TelegramBot) իրականացնում են այդ interface-ը և ստանում են ծանուցումներ բաժնետոմսի գնի փոփոխության մասին։

Stock class-ը publisher-ն է․ այն պահում է subscriber-ների ցուցակը և ընթացիկ գինը։ Subscriber-ները կարող են subscribe և unsubscribe անել։ Երբ մենք setPrice-ով փոխում ենք գինը, Stock-ը notify-ով անցնում է ցուցակով և յուրաքանչյուրի մոտ կանչում update։

Գլխավորը՝ Stock-ը չգիտի, թե կոնկրետ ով է բաժանորդագրված, նա գիտի միայն ISubscriber-ը։ Դրա համար նոր subscriber ավելացնելու համար Stock-ի կոդը փոխել պետք չէ։