/* Course content, line 3 (green): sound like a local. Format notes are in content1.js. */
COURSE.push({
  id: 'green', name: 'Gröna linjen', en: 'Sound like you live here', units: [
  {
    id: 'smaord', name: 'Småorden', en: 'The little words', lessons: [
    { name: 'Ju, väl, nog', tip: ['Three words that carry the mood', 'Ju: we both know this. Väl: I think so, right? Nog: probably. They go right after the verb. Han är ju sjuk: he is ill, as you know.'],
      w: `ju = as you know
väl = I suppose, right?
nog = probably
faktiskt = actually`,
      s: `Det är {ju|väl|nog} stängt idag, det vet du! = It's closed today, you know that!
Du kommer {väl|ju|nog att}? = You're coming, right? = = You are coming, aren't you
Det blir {nog|jo|nja} bra. = It'll probably be fine. = = It will probably be good
Det var {faktiskt|faktisk|fakta} riktigt gott. = It was actually really tasty. = = It was actually really good
Du har {ju|väl|nog} redan betalat, jag såg dig! = You've already paid, I saw you!` },
    { name: 'Typ, liksom, asså', tip: ['The filler words', 'Asså is alltså said fast: "I mean" or "like". Typ is "roughly" or "like". Liksom is "sort of". Use one per sentence and you sound at home. Skip them in job applications.'],
      w: `asså = I mean, like
typ = like, about
liksom = sort of
ba = was like (quoting)`,
      s: `Asså, jag {orkar|orka|kraft} inte. = I mean, I can't be bothered. = Alltså, jag orkar inte
Det tar {typ|liksom typen|sort} tio minuter. = It takes like ten minutes. = Det tar ungefär tio minuter = It takes about ten minutes
Det är {liksom|lik|som} inte min grej. = It's sort of not my thing. = = It's just not my thing
Och hon {ba|bara så|bar}: "Nej!" = And she was like: "No!"
{Asså|Typ|Liksom så}, vad menar du? = Like, what do you mean? = Alltså, vad menar du = I mean, what do you mean` },
    { name: 'Jo, nja, jaha', tip: ['There are more answers than ja and nej', 'Jo is "yes" when someone suggests no: Kommer du inte? Jo! Nja is no wrapped in yes. Jaha means "oh, I see", and the tone does the rest.'],
      w: `jo = yes (against a no)
nja = well, not really
jaha = oh, I see
visst = sure`,
      s: `Kommer du inte? {Jo|Ja|Nej}, jag är på väg! = Aren't you coming? Yes, I'm on my way!
{Nja|Jo ja|Visst}, jag vet inte riktigt. = Well, I'm not quite sure. = = Well, I don't really know
{Jaha|Nja|Jo}, då förstår jag! = Oh, now I get it! = = Oh, then I understand
{Visst|Viss|Visste}, inga problem. = Sure, no problem.
Jo, det {stämmer|stäm|rättar} faktiskt. = Yes, that's actually right. = = Yes, that is actually true` }],
    chat: { title: 'Party or sofa?', place: 'At home on a Friday', who: 'Your sambo', steps: [
      ['them', 'Du ska inte med på festen, va?', "You're not coming to the party, are you?"],
      ['pick', 'Contradict: yes you are!', 'Jo, det ska jag!', ['Ja, det ska jag!', 'The question was negative, so yes becomes jo.'], ['Nja, det ska jag!', 'Nja is a soft no and clashes with the rest.']],
      ['them', 'Jaha! Du sa ju att du var trött.', 'Oh! But you did say you were tired.'],
      ['pick', 'A bit, but it will probably be fun', 'Lite, men det blir nog kul.', ['Lite, men det blir ju kul inte.', 'Word salad. Inte goes before kul, and you want it to be fun.'], ['Lite, men det var kul.', 'Var is past. The party is tonight.']],
      ['them', 'Asså, jag orkar typ inte byta om.', "I mean, I can't really be bothered to change."],
      ['pick', 'You look good, actually', 'Du är faktiskt jättefin.', ['Du är fakta jättefin.', 'Fakta is "facts". Actually is faktiskt.'], ['Du är väl jättefin?', 'With väl it sounds like you are not sure. Dangerous.']],
      ['them', 'Haha, okej då. Hur lång tid tar det dit?', 'Haha, okay then. How long does it take to get there?'],
      ['build', 'It takes like ten minutes.', 'Det tar typ tio minuter'],
      ['them', 'Då kör vi!', "Let's go, then!"]] }
  },
  {
    id: 'sms', name: 'Sms och slang', en: 'Texting and slang', lessons: [
    { name: 'Text like a Swede', tip: ['Spoken spelling is normal in texts', 'Mig is said and often written mej, de and dem are both said dom, något becomes nåt. In texts, write as you speak. In work email, use the full forms.'],
      w: `nån = someone (någon)
nåt = something (något)
sån = such (sådan)
dom = they, them (de, dem)`,
      s: `Har det hänt {nåt|nån|nåns}? = Has something happened? = = Did something happen
Är det {nån|nåt|sånt} hemma? = Is anyone home? = = Is someone home
Dom {är|vara|varit} redan här. = They're already here. = = They are here already
Jag vill ha en {sån|sånt|såna}! = I want one of those! = = I want one like that
Säg till om det är {nåt|nån|så nåt}. = Let me know if there's anything. = = Say if there's something` },
    { name: 'Good and great', tip: ['How friends say "good"', 'Grymt, najs, fett, sjukt, soft: all positive among friends. Fett and sjukt also turn things up: sjukt bra, "insanely good".'],
      w: `grymt = awesome
najs = nice
sjukt = insanely, crazy
schysst = decent, fair`,
      s: `{Grymt|Grym att|Grymma} jobbat! = Awesome work! = Bra jobbat = Great job
Det var {sjukt|sjuk|sjukdom} bra! = That was insanely good! = = It was insanely good
Vad {schysst|schyssta|schyst en} av dig! = That's really decent of you! = Vad snällt av dig = That's so kind of you
Det låter {najs|najsa|nåt}. = That sounds nice. = Det låter nice = Sounds nice
{Lugnt|Lugna|Lugnet}, vi har tid. = It's cool, we have time. = Det är lugnt, vi har tid = Relax, we have time` },
    { name: 'Everyday phrases', tip: ['Phrases that do not translate', 'Kör på! is "go for it", Lägg av! is "cut it out", Skärp dig! is "get it together". Word by word they make no sense, so learn them whole.'],
      w: `kör på = go for it
lägg av = cut it out
en grej = a thing
snacka = to chat`,
      s: `{Kör|Köra|Åk} på! Det löser sig. = Go for it! It'll work out.
{Lägg|Ligg|Lägger} av, är det sant? = Get out of here, is that true? = = Come off it, is it true
Vi kan {snacka|snackar|snack} mer imorgon. = We can chat more tomorrow. = Vi kan prata mer imorgon = We can talk more tomorrow
Det är {ingen|inget|inga} grej. = It's no big deal. = = It's not a big deal
Vad {håller|hålla|har} du på med? = What are you up to? = Vad gör du = What are you doing` }],
    chat: { title: 'Group chat energy', place: 'Text messages', who: 'Johan', steps: [
      ['them', 'Tjena! Vad håller du på med?', 'Hey! What are you up to?'],
      ['pick', 'Nothing special', 'Inget särskilt. Själv då?', ['Ingen särskild. Själv då?', 'Ingen särskild is "nobody special". For things, use inget.'], ['Ingenstans. Själv då?', 'That is "nowhere".']],
      ['them', 'Asså jag har fått jobbet!!!', 'Dude, I got the job!!!'],
      ['pick', 'React in disbelief', 'Lägg av! Grymt jobbat!', ['Skärp dig! Bra jobbat.', 'Skärp dig is "pull yourself together". Ouch.'], ['Tyvärr! Grattis.', 'Tyvärr means "unfortunately".']],
      ['them', 'Tack!! Ska vi fira? Öl ikväll?', 'Thanks!! Shall we celebrate? Beer tonight?'],
      ['pick', 'Sounds nice, when?', 'Låter najs! När?', ['Låter trevligt. Vilken tidpunkt?', 'Correct, but it reads like an email to the tax office.'], ['Hör najs! När?', '"Sounds" is låter. Hör is "hear".']],
      ['them', 'Typ sju? Stamstället?', 'Like seven? The usual place?'],
      ['build', "Sure, I'm coming!", 'Visst, jag kommer!'],
      ['them', 'Najs, hörs!', 'Nice, talk later!']] }
  },
  {
    id: 'tycka', name: 'Tycka och tro', en: 'Opinions', lessons: [
    { name: 'Tycker, tror, tänker', tip: ['Three verbs for "think"', 'Tycker: your opinion, you have tried it. Tror: you believe but do not know. Tänker: thoughts in your head, or what you intend to do. Jag tycker den är bra: I saw it. Jag tror den är bra: I have not.'],
      w: `tycker = think (opinion)
tror = think (believe)
tänker = think (thoughts), intend
håller med = agree`,
      s: `Jag såg den igår. Jag {tycker|tror|tänker} den är bra. = I saw it yesterday. I think it's good.
Jag {tror|tycker|tänker} att hon kommer klockan sex. = I think she's coming at six. = Jag tror hon kommer klockan sex = I think that she is coming at six
Vad {tänker|tror|tycker} du på? = What are you thinking about?
Jag håller {med|på|av} dig. = I agree with you. = Jag håller med
Vad {tycker|tänker|vet} du om maten? = What do you think of the food? = = What do you think about the food` },
    { name: 'Disagree nicely', tip: ['Swedish disagreement is quiet', 'Few people say "you are wrong". They say Jag vet inte riktigt, or Fast … ("although …"). If you hear Det kan man ju tycka, "you can think that", you have been firmly disagreed with.'],
      w: `fast = although, but
inte riktigt = not quite
kanske det = maybe so
det beror på = it depends`,
      s: `{Fast|Snabb|Fastän att} det är ju ganska dyrt. = It is quite expensive, though. = = But it is quite expensive
Det {beror|berör|bero} på. = It depends.
Jag håller inte {riktigt|rätt|riktig} med. = I don't quite agree. = = I don't really agree
Jag {vet|känner|kan} inte, vad tycker du? = I don't know, what do you think?
{Spelar|Leker|Spela} ingen roll. = Doesn't matter. = Det spelar ingen roll = It doesn't matter` },
    { name: 'Say why', tip: ['Inte moves in side clauses', 'After att, eftersom and om, inte jumps in front of the verb: Jag kommer inte, but eftersom jag inte kommer. It sounds odd until it suddenly does not.'],
      w: `eftersom = because, since
därför = that's why
även om = even if
hellre = rather`,
      s: `Jag stannar hemma eftersom jag {inte mår|mår inte|inte må} bra. = I'm staying home because I'm not feeling well. = = I'm staying at home because I don't feel well
Jag {vill hellre|hellre vill|vill mer} gå på bio. = I'd rather go to the cinema. = Jag går hellre på bio = I would rather go to the movies
Vi går, även {om|att|när} det regnar. = We're going, even if it rains. = = We'll go even if it's raining
Det är {därför|varför|eftersom} jag flyttade hit. = That's why I moved here. = = That is why I moved here
Han sa att han {inte kan|kan inte|inte kunna} komma. = He said that he can't come. = = He said he can't come` }],
    chat: { title: 'Picking a film', place: 'On the sofa', who: 'Your sambo', steps: [
      ['them', 'Vad är du sugen på att se?', 'What do you feel like watching?'],
      ['pick', 'It depends, what do you think?', 'Det beror på. Vad tycker du?', ['Det beror på. Vad tror du?', 'Tror asks for a guess. You want an opinion, so tycker.'], ['Det berör. Vad tycker du?', 'Berör is "touches".']],
      ['them', 'Den här nya deckaren ska vara bra.', 'This new crime drama is supposed to be good.'],
      ['pick', 'You already saw it, and did not like it much', 'Jag har sett den. Jag tyckte inte den var så bra.', ['Jag har sett den. Jag trodde inte den var så bra.', 'Trodde is what you expected before. You have seen it, so tyckte.'], ['Jag har sett den. Jag tänkte den bra.', 'Tänkte is for thoughts, not verdicts.']],
      ['them', 'Fast alla andra säger ju att den är grym.', 'But everyone else says it is awesome.'],
      ['pick', 'Disagree the Swedish way', 'Jo, men jag håller inte riktigt med.', ['Nej, du har fel.', 'Correct Swedish, but blunt. You will be watching alone.'], ['Jo, men jag håller med.', 'Without inte you just agreed.']],
      ['them', 'Okej, okej. En komedi då?', 'Okay, okay. A comedy, then?'],
      ['build', "I'd rather see a comedy.", 'Jag vill hellre se en komedi'],
      ['them', 'Bra, men jag väljer snacksen.', 'Good, but I pick the snacks.']] }
  },
  {
    id: 'kanslor', name: 'Känslor', en: 'Feelings', lessons: [
    { name: 'Orka', tip: ['A verb English is missing', 'Orka means to have the energy for something. Jag orkar inte: I do not have it in me. Orka! on its own, with an eye roll, is "ugh, who can be bothered".'],
      w: `orkar = have the energy
trött = tired
pigg = alert, rested
stressad = stressed`,
      s: `Jag {orkar|orka|kan ork} inte laga mat ikväll. = I don't have the energy to cook tonight. = Ikväll orkar jag inte laga mat = I can't be bothered to cook tonight
Jag är {skittrött|skittrötta|tröttna}. = I'm dead tired. = Jag är jättetrött = I'm really tired
Du ser {pigg|piggt|pigga} ut! = You look well rested! = = You look alert
Jag är lite {stressad|stressat|stress} just nu. = I'm a bit stressed right now. = Just nu är jag lite stressad
{Orkar|Orka|Ork} du en promenad? = Are you up for a walk? = = Do you have the energy for a walk` },
    { name: 'Happy, sad, angry', tip: ['Blir marks the change', 'Är is how someone feels, blir is how they become: Jag är glad, but Jag blir glad när du ringer. English often says "it makes me happy" here.'],
      w: `glad = happy
ledsen = sad, sorry
arg = angry
orolig = worried`,
      s: `Jag {blir|är blir|bli} så glad! = That makes me so happy! = Jag blir jätteglad = I'm getting so happy
Är du {arg|argt|ilska} på mig? = Are you angry with me? = Är du sur på mig = Are you mad at me
Var inte {orolig|oroligt|oro}! = Don't worry! = Oroa dig inte = Don't be worried
Varför är du {ledsen|ledset|ledsna}? = Why are you sad?
Jag längtar {efter|till på|av} dig. = I miss you. = Jag saknar dig = I long for you` },
    { name: 'Awkward moments', tip: ['Pinsamt, jobbigt, skönt', 'Pinsamt is embarrassing. Jobbigt covers anything tiring, awkward or hard. Skönt is the relief after: a shower, a cancelled meeting, sitting down.'],
      w: `pinsamt = embarrassing
jobbigt = tough, awkward
skönt = lovely, a relief
synd = a pity`,
      s: `Vad {pinsamt|pinsam|pinsamma}! = How embarrassing! = = That's so embarrassing
Det är lite {jobbigt|jobbig|jobbar} just nu. = Things are a bit tough right now. = Just nu är det lite jobbigt = It's a bit tough right now
Vad {skönt|skön|sköna} att höra! = What a relief to hear! = = That's good to hear
Vad {synd|synden|syndig} att du inte kunde komma. = What a pity you couldn't come. = Synd att du inte kunde komma = Too bad you couldn't come
Hur {känns|känner|känna} det? = How does it feel? = = How are you feeling` }],
    chat: { title: 'A friend has a bad day', place: 'Text messages', who: 'Elin', steps: [
      ['them', 'Orka den här dagen.', 'Ugh, this day.'],
      ['pick', 'Ask what happened', 'Åh nej, vad har hänt?', ['Åh nej, vad händer det?', '"What happens it?" For something that happened: vad har hänt.'], ['Vad skönt! Berätta.', 'Skönt is for relief. She is clearly upset.']],
      ['them', 'Jag skickade fel sms till chefen.', 'I sent the wrong text to my boss.'],
      ['pick', 'How embarrassing!', 'Nej! Vad pinsamt!', ['Nej! Vad gott!', 'Gott is "tasty".'], ['Nej! Vad pinsam du är!', 'That calls her embarrassing.']],
      ['them', 'Jag vet!! Tror du att hen är arg?', 'I know!! Do you think they are angry?'],
      ['pick', 'Reassure her', 'Nej, det är nog lugnt. Var inte orolig!', ['Ja, det är ju klart.', '"Yes, obviously." True friend, bad timing.'], ['Nej, var inte ledig!', 'Ledig is "off work". Too close to the truth.']],
      ['them', 'Tack. Du är bäst. Jag är så trött.', "Thanks. You're the best. I'm so tired."],
      ['build', 'Are you up for a walk?', 'Orkar du en promenad?'],
      ['them', 'Ja, det vore jätteskönt.', 'Yes, that would be so nice.']] }
  },
  {
    id: 'fixa', name: 'Fixa grejer', en: 'Get things sorted', lessons: [
    { name: 'On the phone', tip: ['Answer with your name', 'Many Swedes answer the phone with just their name. When you call, say Hej, jag heter … and Jag ringer angående …, "I am calling about".'],
      w: `ringa = to call
angående = regarding
vänta = to wait
kontakta = to contact`,
      s: `Hej, jag ringer {angående|om att|för} lägenheten. = Hi, I'm calling about the flat. = Hej, jag ringer om lägenheten = Hi, I'm calling about the apartment
Kan jag {ringa|ringer|ring} upp dig sen? = Can I call you back later? = Kan jag ringa dig sen = Can I call you later
{Vänta|Väntar|Väntan} lite! = Wait a moment! = Vänta en stund = Hang on a bit
Vem ska jag {kontakta|kontaktar|kontakt}? = Who should I contact?
Kan du {ta|göra|få} det en gång till? = Can you say that one more time? = Kan du säga det en gång till = Can you repeat that` },
    { name: 'Fill it in', tip: ['BankID opens everything', 'BankID is the app you log in and sign with: bank, tax, healthcare, parcels. You need a personnummer to get it. Legitimera dig means "identify yourself".'],
      w: `logga in = to log in
fylla i = to fill in
skriva under = to sign
en blankett = a form`,
      s: `Du kan {logga|loggar|log} in med BankID. = You can log in with BankID.
Du måste fylla {i|in i|på} blanketten. = You have to fill in the form. = = You need to fill in the form
Var ska jag skriva {under|ner|av}? = Where do I sign? = Var ska jag skriva på = Where should I sign
Måste jag göra det {idag|igår|nån}? = Do I have to do it today? = = Must I do it today
Jag har {glömt|glömmer|glömde} lösenordet. = I've forgotten the password. = Jag har glömt mitt lösenord = I forgot the password` },
    { name: 'Something is broken', tip: ['Funkar inte, trasig, sönder', 'Funkar inte is "does not work". Trasig is broken. Gå sönder is to break: Den gick sönder. Tell the landlord with a felanmälan, a fault report.'],
      w: `funkar = works
trasig = broken
hyresvärden = the landlord
laga = to fix (or cook)`,
      s: `Duschen {funkar|funka|jobbar} inte. = The shower doesn't work. = Duschen fungerar inte = The shower isn't working
Min telefon har gått {sönder|sönderna|trasig}. = My phone has broken. = Min telefon är trasig = My phone is broken
När kan ni {laga|lagar|lagat} den? = When can you fix it?
Jag har {pratat|prata|pratade} med hyresvärden. = I've talked to the landlord. = = I have spoken to the landlord
Jag är inte {nöjd|nöjt|nöje} med det här. = I'm not happy with this. = = I'm not satisfied with this` }],
    chat: { title: 'The shower is cold', place: 'Calling the landlord', who: 'Landlord', steps: [
      ['them', 'Ja, hej, det är Bengt.', 'Yes, hello, Bengt speaking.'],
      ['pick', 'Say why you are calling', 'Hej, jag ringer angående duschen.', ['Hej, jag ringer duschen.', 'That says you are phoning the shower.'], ['Hej, jag ringer på duschen.', 'Ringa på is to ring a doorbell.']],
      ['them', 'Jaha, vad är det för fel på den?', 'I see, what is wrong with it?'],
      ['pick', 'No hot water', 'Det finns inget varmvatten.', ['Den är inte het.', 'Close, but this could mean it is not attractive. Say what is missing.'], ['Det är ingen varm.', 'That says "it is no one warm".']],
      ['them', 'Hur länge har det varit så?', 'How long has it been like that?'],
      ['pick', 'Since yesterday', 'Sen igår.', ['Till igår.', 'Till is "until".'], ['För igår.', 'Ago is för … sen, with a length of time. Since is sen.']],
      ['them', 'Okej. Jag kan skicka någon på torsdag.', 'Okay. I can send someone on Thursday.'],
      ['build', "Can't you come today?", 'Kan ni inte komma idag?'],
      ['them', 'Hmm. Jag ska se vad jag kan göra. Jag ringer upp.', "Hmm. I'll see what I can do. I'll call you back."],
      ['pick', 'Thanks, talk soon', 'Tack så mycket, vi hörs!', ['Tack så mycket, vi ses!', 'You will talk, not meet, so hörs.'], ['Tack så mycket, skärp dig!', '"Thanks a lot, get your act together!" Tempting.']]] }
  },
  {
    id: 'hogtid', name: 'Fredagsmys och fest', en: 'Traditions and parties', lessons: [
    { name: 'Friday night', tip: ['Fredagsmys is sacred', 'Fredagsmys is Friday cosiness: tacos, crisps, sofa. Yes, tacos. Mysa is the verb: Vi ska bara mysa hemma.'],
      w: `mysa = get cosy
chips = crisps
soffan = the sofa
lösgodis = pick-and-mix sweets`,
      s: `Vi ska bara {mysa|mysig|myser} hemma ikväll. = We're just going to have a cosy night in. = Ikväll ska vi bara mysa hemma = We're just going to be cosy at home tonight
Ska vi {äta|äter|ätit} tacos på fredag? = Shall we have tacos on Friday? = = Should we eat tacos on Friday
Vem har {ätit|åt|äta} upp chipsen? = Who has eaten all the crisps? = Vem åt upp chipsen = Who ate all the crisps
Jag {somnade|sover|somna} i soffan. = I fell asleep on the sofa.
Vi köper {lösgodis|lös godis|godislös} på vägen hem. = We'll buy pick-and-mix on the way home. = = We're buying pick-and-mix on the way home` },
    { name: 'Be a guest', tip: ['Shoes off, thanks twice', 'Take off your shoes at the door, and be on time. After the meal say Tack för maten. Next time you meet, say Tack för senast, "thanks for last time".'],
      w: `tack för maten = thanks for the meal
tack för senast = thanks for last time
ta med = bring
välkommen = welcome`,
      s: `Ska jag {ta|bära|ha} med mig något? = Should I bring anything? = Ska jag ta med något = Shall I bring something
Tack för {senast|sist|senaste}! = Thanks for last time! = = Thanks for having me last time
Tack för {maten|mat|matens}, det var jättegott! = Thanks for the meal, it was delicious!
Grattis {på|till|för} födelsedagen! = Happy birthday! = Grattis
Känn dig som {hemma|hem|hemmet}! = Make yourself at home! = = Feel at home` },
    { name: 'The big days', tip: ['The eve is the day', 'Swedes celebrate on the evening before: julafton is 24 December, midsommarafton is a Friday in June. Plan for shops to close early.'],
      w: `midsommar = midsummer
julafton = Christmas Eve
snaps = shot of spiced spirit
fira = to celebrate`,
      s: `Hur ska ni {fira|firar|firat} jul? = How are you celebrating Christmas? = = How are you going to celebrate Christmas
Vi ska {ut|ute|utan} på landet på midsommar. = We're going to the countryside for midsummer. = På midsommar ska vi ut på landet = We're going out to the countryside at midsummer
God {jul|julen|julafton} och gott nytt år! = Merry Christmas and happy new year!
Alla {sjunger|sjunga|sjungit} innan man dricker. = Everyone sings before you drink.
Vi dansade {runt|rund|om} midsommarstången. = We danced around the maypole. = Vi dansade kring midsommarstången = We danced around the midsummer pole` }],
    chat: { title: 'Midsummer invite', place: 'Text messages', who: 'Amir', steps: [
      ['them', 'Tjena! Tack för senast!', 'Hey! Thanks for last time!'],
      ['pick', 'Thank him back', 'Tack själv, det var jättekul!', ['Varsågod, det var jättekul!', 'Varsågod is "here you go". Thanks for thanks is tack själv.'], ['Tack för maten!', 'Only right after eating.']],
      ['them', 'Du, vad gör du på midsommar? Vi ska ut på landet.', "Hey, what are you doing for midsummer? We're off to the countryside."],
      ['pick', 'Nothing planned yet', 'Jag har inget planerat än.', ['Jag har ingen planerat än.', 'For "nothing", use inget.'], ['Jag har redan planerat inget.', 'Inget cannot sit there, and redan is "already".']],
      ['them', 'Grymt, häng med! Vi blir typ tio pers.', "Awesome, come along! We'll be like ten people."],
      ['build', 'Gladly! Should I bring anything?', 'Gärna! Ska jag ta med något?'],
      ['them', 'Ta med nåt att dricka. Och bra humör.', 'Bring something to drink. And a good mood.'],
      ['pick', 'Deal, and say you are looking forward to it', 'Absolut! Det ska bli så kul.', ['Absolut! Det var så kul.', 'Var is the past. This is still to come.'], ['Absolut! Jag ser ut så kul.', 'That says "I look so fun".']],
      ['them', 'Och öva på snapsvisorna!', 'And practise the drinking songs!']] }
  }]
});
