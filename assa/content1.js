/* Course content, line 1 (blue): getting started.
   Word lines:      Swedish = English
   Sentence lines:  Swedish with one {right|wrong|wrong} gap = English = other correct Swedish / ... = other correct English / ...
   Chat steps:      ['them', sv, en]  ['pick', what you want to say, right, [wrong, why], [wrong, why]]  ['build', en, sv] */
(typeof window === 'undefined' ? globalThis : window).COURSE = [
{
  id: 'blue', name: 'Blå linjen', en: 'Get by from day one', units: [
  {
    id: 'hej', name: 'Hej hej', en: 'Greetings', lessons: [
    { name: 'Say hi', tip: ['Hej works on everyone', 'Swedes say hej to friends, bosses and strangers. There is no formal version to worry about. Saying it twice, hej hej, is just friendlier. It also works for goodbye.'],
      w: `hej = hi
tja = hey (casual)
läget? = how's it going?
bra = good`,
      s: `Hej, {läget|tack|bra}? = Hey, how's it going?
Det är {bra|hej|tja}, tack. = I'm good, thanks. = Bara bra, tack / Det är bra tack = It's good, thanks
Hur {är|har|gör} det? = How are you? = Hur är läget / Hur mår du = How is it
Hej hej, {allt|är|vad} bra? = Hi, everything good? = Hej, allt bra = Hi, all good` },
    { name: 'Say thanks', tip: ['Tack does the job of please', 'Swedish has no everyday word for "please". You add tack at the end of a request instead: En kaffe, tack. Tack så mycket is a bigger thank you.'],
      w: `tack = thanks
tack så mycket = thank you very much
ingen fara = no worries
ursäkta = excuse me`,
      s: `{Tack|Hej|Bra} så mycket! = Thank you very much! = = Thanks a lot / Thank you so much
{Ingen|Inte|Ingenting} fara! = No worries! = = No problem
Ursäkta, {pratar|heter|är} du engelska? = Excuse me, do you speak English?
{Förlåt|Tack|Hejdå}, jag är sen. = Sorry, I'm late. = Ursäkta, jag är sen
Tack {själv|dig|mig}! = Thank you too! = = Thanks yourself` },
    { name: 'Say bye', tip: ['Vi ses or vi hörs?', 'Vi ses means "we\'ll see each other", vi hörs means "we\'ll be in touch". Swedes pick based on what happens next: ses if you will meet, hörs if you will text or call.'],
      w: `hejdå = goodbye
vi ses = see you
vi hörs = talk soon
imorgon = tomorrow`,
      s: `Hejdå, vi {ses|ser|sett} imorgon! = Bye, see you tomorrow! = Hej då, vi ses imorgon
Okej, vi {hörs|hör|hört}! = Okay, talk soon! = = Okay, talk to you soon
Ha en bra {dag|hej|tack}! = Have a good day! = Ha det bra
Vi ses {ikväll|igår|läget}! = See you tonight! = = See you this evening
Ha det så {bra|tack|hej}! = Take care! = Ha det bra` }],
    chat: { title: 'Running into a neighbour', place: 'In the stairwell', who: 'Lena', steps: [
      ['them', 'Hej hej!', 'Hi there!'],
      ['pick', 'Greet her back', 'Hej! Läget?', ['Hejdå!', 'Hejdå is only for leaving.'], ['Tack så mycket!', 'That is "thank you very much". She only said hi.']],
      ['them', 'Jo tack, det är bra. Själv då?', 'Good, thanks. And you?'],
      ['build', "I'm good, thanks.", 'Det är bra, tack'],
      ['them', 'Oj, jag måste springa. Bussen går nu!', 'Oh, I have to run. The bus is leaving now!'],
      ['pick', 'Tell her not to worry', 'Ingen fara!', ['Ursäkta!', 'Ursäkta is "excuse me", for when you bother someone.'], ['Läget?', 'She is rushing off, so asking how it goes is odd here.']],
      ['them', 'Vi ses!', 'See you!'],
      ['pick', 'Say bye', 'Hejdå, vi ses!', ['God morgon!', 'That is "good morning", a greeting.'], ['Tack själv!', 'That answers a thank you, and she did not thank you.']]] }
  },
  {
    id: 'vem', name: 'Vem är du?', en: 'Introductions', lessons: [
    { name: 'Your name', tip: ['One verb form for everyone', 'Swedish verbs do not change with the person: jag heter, du heter, hon heter. Learn one form and you can talk about anybody.'],
      w: `jag = I
du = you
heter = am called
trevligt = nice, pleasant`,
      s: `Jag {heter|bor|kommer} Sam. = My name is Sam. = Mitt namn är Sam = I am called Sam
Vad {heter|är|kommer} du? = What's your name? = = What is your name
{Trevligt|Trevlig|Tack} att träffas! = Nice to meet you!
Och {du|jag|det} då? = And you? = Och du = What about you
Vem är {hon|du|heter} där borta? = Who is she over there?` },
    { name: 'Where from', tip: ['The verb always comes second', 'In a statement, the verb sits in second place. Start with "nu" (now) and the verb still comes next: Nu bor jag här. This is the rule that makes you sound Swedish.'],
      w: `kommer från = come from
bor = live
här = here
nu = now`,
      s: `Var {kommer|heter|bor} du ifrån? = Where are you from? = Var kommer du från = Where do you come from
Jag kommer {från|på|till} England. = I'm from England. = = I come from England
Nu {bor jag|jag bor|bor} här. = Now I live here. = Jag bor här nu
Var {bor|heter|är} du? = Where do you live?
Jag har bott här i två {år|dag|klockan}. = I've lived here for two years. = = I have lived here two years` },
    { name: 'What you do', tip: ['Say it without "a"', 'For jobs, Swedish drops the "a": Jag är lärare, "I am teacher". People ask Vad jobbar du med? rather than "what are you".'],
      w: `jobbar = work
pratar = speak, talk
lite = a little
svenska = Swedish (language)`,
      s: `Vad {jobbar|heter|bor} du med? = What do you do for work? = = What do you work with
Jag är {lärare|en lärare|lärarna}. = I'm a teacher.
Jag {pratar|jobbar|är} lite svenska. = I speak a little Swedish. = Jag talar lite svenska
Jag lär mig {svenska|Sverige|svensk}. = I'm learning Swedish.
Kan du prata lite {långsammare|långsam|längre}? = Can you speak a bit slower? = Kan du prata långsammare = Can you talk a little slower` }],
    chat: { title: 'New at a party', place: 'In the kitchen, of course', who: 'Amir', steps: [
      ['them', 'Tja! Jag tror inte vi har träffats. Amir.', "Hey! I don't think we've met. Amir."],
      ['pick', 'Introduce yourself', 'Hej! Jag heter Sam. Trevligt!', ['Hej! Jag bor Sam.', 'Bor means "live". For names, use heter.'], ['Hej! Du heter Sam.', 'Du is "you". That tells Amir his name is Sam.']],
      ['them', 'Kul! Var kommer du ifrån?', 'Nice! Where are you from?'],
      ['build', "I'm from England.", 'Jag kommer från England'],
      ['them', 'Ah, häftigt! Och vad jobbar du med?', 'Ah, cool! And what do you do?'],
      ['pick', 'Say you are a teacher', 'Jag är lärare.', ['Jag är en lärare.', 'You will be understood, but jobs go without en.'], ['Jag pratar lärare.', 'Pratar is "speak".']],
      ['them', 'Men du pratar ju jättebra svenska!', 'But you speak really good Swedish!'],
      ['pick', 'Be modest', 'Tack! Jag pratar bara lite.', ['Ja, det vet jag.', '"Yes, I know." Funny, but Swedes will notice.'], ['Vi hörs!', 'That would end the conversation.']]] }
  },
  {
    id: 'fika', name: 'Fika', en: 'At the café', lessons: [
    { name: 'Order coffee', tip: ['Jag tar beats "I would like"', 'Jag tar en kaffe, "I take a coffee", is how people really order. Kan jag få is just as good. The en is short for en kopp, a cup.'],
      w: `en kaffe = a coffee
en bulle = a bun
en kopp te = a cup of tea
jag tar = I'll have`,
      s: `Jag {tar|är|bor} en kaffe, tack. = I'll have a coffee, please. = Jag tar en kaffe = I'll take a coffee, please
Kan jag {få|ta|är} en bulle? = Can I have a bun? = Får jag en bulle / Kan jag få en bulle, tack = Can I get a bun
{En|Ett|Den} kopp te, tack. = A cup of tea, please.
Vill du {ha|är|få en} mjölk? = Do you want milk? = = Would you like milk
En kaffe och en {kanelbulle|kanel|bullar}. = A coffee and a cinnamon bun.` },
    { name: 'En or ett', tip: ['Two kinds of nouns', 'Every noun is an en word or an ett word: en macka, ett glas. About three in four are en words. There is no reliable rule, so learn the little word together with the noun.'],
      w: `ett glas vatten = a glass of water
en macka = a sandwich
ett bord = a table
en stol = a chair`,
      s: `Kan jag få {ett|en|den} glas vatten? = Can I have a glass of water? = Får jag ett glas vatten = Can I get a glass of water
Jag tar {en|ett|två} macka. = I'll have a sandwich. = = I'll take a sandwich
Finns det {ett|en|flera} ledigt bord? = Is there a free table? = = Is there a table free
Är den här {stolen|stol|en stol} ledig? = Is this chair free? = Är stolen ledig
Vi sitter {där borta|dit|vart}. = We're sitting over there. = = We are sitting over there` },
    { name: 'Take a break', tip: ['Fika is a verb too', 'Ska vi fika? means "shall we go for coffee?", but the coffee is an excuse. It is the standard way to get to know someone, and it happens at work every day.'],
      w: `ska vi? = shall we?
gärna = gladly
sugen på = in the mood for
påtår = coffee refill`,
      s: `Ska vi {fika|kaffe|bulle}? = Shall we go for coffee? = = Should we grab a coffee
Ja, {gärna|gärn|glad}! = Yes, gladly! = = Yes, I'd love to
Jag är {sugen|gärna|vill} på något sött. = I'm in the mood for something sweet. = = I'm craving something sweet
Är det {påtår|bulle|bord} på kaffet? = Are refills included with the coffee? = Ingår påtår = Is there a free coffee refill
Jag {bjuder|köper dig|betalas}! = It's on me! = = My treat / I'm paying` }],
    chat: { title: 'Ordering at the counter', place: 'A busy café', who: 'Barista', steps: [
      ['them', 'Hej! Vad får det lov att vara?', 'Hi! What can I get you?'],
      ['pick', 'Order a coffee', 'Hej! Jag tar en kaffe, tack.', ['Jag är en kaffe, tack.', 'That says you are a coffee.'], ['Ge mig kaffe.', '"Give me coffee" is an order. Jag tar … tack is friendly.']],
      ['them', 'Absolut. Något att äta till?', 'Of course. Anything to eat with that?'],
      ['build', 'Can I have a bun?', 'Kan jag få en bulle?'],
      ['them', 'Ska du äta här eller ta med?', 'Is it for here or to go?'],
      ['pick', 'You are staying', 'Jag äter här.', ['Jag tar med.', 'Ta med is takeaway.'], ['Jag bor här.', 'That says you live in the café.']],
      ['them', 'Då blir det sextiofem kronor.', 'That will be sixty-five kronor.'],
      ['pick', 'Ask about refills', 'Är det påtår på kaffet?', ['Är det ett kaffe?', 'That asks "is it a coffee?". A refill is påtår.'], ['Var är kaffet från?', 'That asks where the coffee is from.']],
      ['them', 'Ja, det är bara att ta!', 'Yes, just help yourself!']] }
  },
  {
    id: 'affaren', name: 'Mataffären', en: 'Groceries and paying', lessons: [
    { name: 'Find things', tip: ['Var finns …?', 'In a shop, ask Var finns mjölken? "Where exists the milk?". Finns is the word for whether something is there at all: Det finns ingen mjölk, there is no milk.'],
      w: `mjölk = milk
bröd = bread
ägg = egg, eggs
finns = there is`,
      s: `Ursäkta, var {finns|har|bor} mjölken? = Excuse me, where is the milk? = Ursäkta, var är mjölken = Excuse me, where's the milk
Vi {behöver|måste|finns} bröd och ägg. = We need bread and eggs.
{Finns|Har|Är} det mer smör? = Is there more butter? = = Is there any more butter
Mjölken är {slut|tom|färdig}. = The milk has run out. = Mjölken har tagit slut = We're out of milk
Kan du köpa {med|på|av} lite ost? = Can you pick up some cheese? = Kan du köpa lite ost` },
    { name: 'At the till', tip: ['The four checkout questions', 'You will hear these fast: Påse? (bag), Kvitto? (receipt), Har du medlemskort? (member card), Kort? (card). Answer Nej, det är bra to turn something down kindly.'],
      w: `en påse = a bag
ett kvitto = a receipt
ett kort = a card
kostar = costs`,
      s: `Vad {kostar|betalar|köper} det? = How much is it? = Hur mycket kostar det = What does it cost
Vill du {ha|är|tar} kvittot? = Do you want the receipt? = = Would you like the receipt
Nej, det är {bra|god|rätt}, tack. = No, I'm fine, thanks. = Nej, det är bra
Kan jag {betala|kosta|köpa} med kort? = Can I pay by card? = = Can I pay with card
Jag behöver {en|ett|den} påse också. = I need a bag too. = = I also need a bag` },
    { name: 'Swish and pant', tip: ['Two words no textbook starts with', 'Swish is the app everyone uses to send money, so swisha is a verb. Pant is the deposit you get back when you return cans and bottles to the machine: panta burkar.'],
      w: `swisha = send money by app
panta = return for deposit
billig = cheap
dyr = expensive`,
      s: `Kan jag {swisha|swish|swishar} dig? = Can I Swish you? = = Can I send you the money by app
Jag ska bara {panta|pant|pantar} burkarna. = I'm just going to return the cans.
Det var {dyrt|dyr|dyra}! = That was expensive!
Den här är {billigare|billig|billigast} än den där. = This one is cheaper than that one. = Den här är billigare = This is cheaper than that
Vad blir min {del|bit|sida}? = What's my share? = Hur mycket är min del = How much is my share` }],
    chat: { title: 'Fast checkout', place: 'The till on a Friday', who: 'Cashier', steps: [
      ['them', 'Hej! Har du medlemskort?', 'Hi! Do you have a member card?'],
      ['pick', 'You don\'t have one', 'Nej, det har jag inte.', ['Nej, det är jag inte.', 'The question used har (have), so answer with har.'], ['Ja, gärna.', '"Yes, gladly" does not fit a yes/no about a card.']],
      ['them', 'Vill du ha en påse?', 'Do you want a bag?'],
      ['pick', 'Turn it down kindly', 'Nej, det är bra, tack.', ['Nej, det är dåligt.', 'That says "no, it is bad".'], ['Nej, jag är slut.', 'That says "no, I am exhausted".']],
      ['them', 'Det blir etthundratolv kronor.', 'That will be one hundred and twelve kronor.'],
      ['build', 'Can I pay by card?', 'Kan jag betala med kort?'],
      ['them', 'Självklart. Vill du ha kvittot?', 'Of course. Do you want the receipt?'],
      ['pick', 'Yes please', 'Ja tack!', ['Ja, snälla!', 'Snälla is begging, "pretty please". For offers, say ja tack.'], ['Varsågod!', 'That is "here you go". The cashier says it.']],
      ['them', 'Varsågod. Ha en trevlig helg!', 'Here you go. Have a nice weekend!']] }
  },
  {
    id: 'tid', name: 'Vad ska du göra?', en: 'Time and plans', lessons: [
    { name: 'What time', tip: ['Half six means half TO six', 'Halv sex is 5:30, not 6:30. Swedes count half towards the next hour. Getting this wrong makes you an hour late, and Swedes are on time.'],
      w: `klockan = the time, o'clock
halv sex = half past five
kvart över = quarter past
kvart i = quarter to`,
      s: `Vad är {klockan|tiden|timmen}? = What time is it? = Hur mycket är klockan = What's the time
Klockan är {halv|hälften|halva} sex. = It's half past five. = Den är halv sex = The time is half past five
Vi ses {klockan|timme|tiden} tre. = See you at three o'clock. = = See you at three
Bussen går {kvart|fjärdedel|kvarter} över åtta. = The bus leaves at quarter past eight.
När {börjar|börja|började} filmen ikväll? = When does the film start tonight? = = When does the movie start tonight` },
    { name: 'Which day', tip: ['Ska is your future tense', 'Swedish has no special future form. Use ska for plans: Jag ska jobba. Often the present plus a time is enough: Jag jobbar imorgon.'],
      w: `idag = today
ikväll = tonight
på lördag = on Saturday
helgen = the weekend`,
      s: `Vad ska du {göra|gör|gjort} i helgen? = What are you doing this weekend? = = What are you going to do this weekend
Jag {ska|är|har} jobba imorgon. = I'm going to work tomorrow. = Jag jobbar imorgon / Imorgon ska jag jobba = I'm working tomorrow
Är du ledig {på|i|om} lördag? = Are you free on Saturday? = = Are you free Saturday
Ikväll {är jag|jag är|är} hemma. = Tonight I'm at home. = Jag är hemma ikväll = I'm at home tonight
Vi kan ta det {nästa|nära|näst} vecka. = We can do it next week.` },
    { name: 'Make a plan', tip: ['Hänga med is "come along"', 'The invite you will hear most is Vill du hänga med? It means "do you want to come along?". Agree with Jag hänger på! To back out softly: Jag kan tyvärr inte.'],
      w: `hänga med = come along
kanske = maybe
tyvärr = unfortunately
passar = suits, works`,
      s: `Vill du {hänga|hänger|häng} med på bio? = Do you want to come along to the cinema? = Vill du följa med på bio = Do you want to come along to the movies
{Tyvärr|Kanske|Gärna}, jag kan inte. = Unfortunately, I can't. = Jag kan tyvärr inte / Tyvärr kan jag inte = Sorry, I can't
{Passar|Kostar|Heter} det på fredag? = Does Friday work? = Funkar det på fredag = Does it suit you on Friday
Jag vet inte, {kanske|gärna|klockan}. = I don't know, maybe.
Det {låter|ser|tar} bra! = Sounds good! = = That sounds good` }],
    chat: { title: 'Plans by text', place: 'Text messages', who: 'Elin', steps: [
      ['them', 'Tja! Vad gör du ikväll?', 'Hey! What are you up to tonight?'],
      ['build', "Tonight I'm at home.", 'Ikväll är jag hemma'],
      ['them', 'Vill du hänga med på bio?', 'Do you want to come along to the cinema?'],
      ['pick', 'Accept', 'Ja, gärna! När börjar den?', ['Ja, tyvärr!', '"Yes, unfortunately!" sends a mixed message.'], ['Jag är en bio.', 'That says you are a cinema.']],
      ['them', 'Halv åtta. Ses vi utanför kvart över sju?', '7:30. Shall we meet outside at 7:15?'],
      ['pick', 'What time should you be there?', '19.15', ['20.15', 'Kvart över sju is quarter past seven.'], ['18.45', 'That would be kvart i sju.']],
      ['them', 'Funkar det?', 'Does that work?'],
      ['pick', 'Yes, see you there', 'Det låter bra, vi ses!', ['Det ser bra, vi låter!', 'Mixed up: låter is "sounds", ses is "see each other".'], ['Det är slut, hejdå!', 'That is "it is over, goodbye". Dramatic.']]] }
  },
  {
    id: 'hemma', name: 'Hemma', en: 'Home and people', lessons: [
    { name: 'Your people', tip: ['Sambo and särbo', 'A partner you live with is your sambo. One you do not live with is your särbo. Both are ordinary words used on forms and at dinner, with no judgement.'],
      w: `en kompis = a friend
en sambo = a live-in partner
ett barn = a child
syskon = siblings`,
      s: `Har du {några|någon|något} syskon? = Do you have any siblings?
Det här är min {sambo|barn|syskon}. = This is my partner. = = This is my live-in partner
Vi har {två|ett|en} barn. = We have two children. = = We have two kids
Jag ska träffa {en|ett|min} kompis. = I'm going to meet a friend. = Jag ska träffa en vän = I'm meeting a friend
{Mina|Min|Mitt} föräldrar bor i Malmö. = My parents live in Malmö.` },
    { name: 'The flat', tip: ['The word for "the" goes on the end', 'Swedish glues "the" to the noun: ett kök, köket (the kitchen). En dörr, dörren (the door). En words get -en, ett words get -et.'],
      w: `en lägenhet = a flat
köket = the kitchen
nyckeln = the key
ett rum = a room`,
      s: `Vi har en {lägenhet|lägenheten|rum} med tre rum. = We have a flat with three rooms. = = We have an apartment with three rooms
Kaffet står i {köket|kök|ett kök}. = The coffee is in the kitchen.
Var är {nycklarna|nycklar|nyckel}? = Where are the keys? = = Where are my keys
Jag har {glömt|glömmer|glömma} min nyckel. = I've forgotten my key. = Jag har glömt nyckeln = I have forgotten my key
Kom {in|inne|innan}! Ta av dig skorna. = Come in! Take your shoes off.` },
    { name: 'Laundry day', tip: ['Position words come in pairs', 'Movement and location use different words. Jag går hem (I go home) but Jag är hemma (I am at home). Same with ut and ute, in and inne, upp and uppe.'],
      w: `tvättstugan = the laundry room
städa = to clean, tidy
laga mat = to cook
hem = home (going there)`,
      s: `Jag har {tvättstugan|tvättstuga|tvätten} ikväll. = I have the laundry room tonight. = = I've got the laundry room tonight
Jag måste {städa|städar|städat} innan de kommer. = I have to tidy before they come. = = I have to clean before they come
Vem ska {laga|göra|lagar} mat ikväll? = Who is cooking tonight? = = Who's going to cook tonight
Jag går {hem|hemma|hemmet} nu. = I'm going home now. = Nu går jag hem
Jag är {hemma|hem|hemmet} om tio minuter. = I'll be home in ten minutes. = Om tio minuter är jag hemma = I'm home in ten minutes` }],
    chat: { title: 'Laundry room trouble', place: 'The basement', who: 'Göran', steps: [
      ['them', 'Ursäkta, är det din tvätt?', 'Excuse me, is this your laundry?'],
      ['pick', 'Apologise, yes it is', 'Oj, förlåt! Ja, det är min.', ['Ja. Och?', '"Yes. And?" In a tvättstuga, this starts a war of notes.'], ['Ja, det är mitt.', 'Close. Tvätt is an en word, so it is min.']],
      ['them', 'Jag har tid nu, klockan sex.', 'I have the slot now, six o\'clock.'],
      ['pick', 'Say you forgot the time', 'Förlåt, jag glömde tiden.', ['Förlåt, jag glömde nyckeln.', 'That is "I forgot the key".'], ['Tack, jag har tid.', 'That claims the slot is yours.']],
      ['them', 'Ingen fara. Behöver du hjälp?', 'No worries. Do you need help?'],
      ['pick', 'No, you will take it out now', 'Nej, det är bra. Jag tar ut den nu.', ['Nej, jag tar ute den nu.', 'Movement needs ut. Ute is for being outside already.'], ['Nej, jag går hemma nu.', 'Movement home is hem, and you still have to take the laundry out.']],
      ['them', 'Toppen. Ha en bra kväll!', 'Great. Have a good evening!'],
      ['pick', 'Same to you', 'Tack, detsamma!', ['Tack, samma sak!', '"The same thing". The set phrase is detsamma.'], ['Ingen fara!', 'That answers an apology.']]] }
  }]
}];
