/* Course content, line 2 (red): everyday life. Format notes are in content1.js. */
COURSE.push({
  id: 'red', name: 'Röda linjen', en: 'Handle everyday life', units: [
  {
    id: 'resa', name: 'Åka runt', en: 'Getting around', lessons: [
    { name: 'Go by, go on foot', tip: ['Åka or gå?', 'Gå means walk. If anything with wheels is involved, use åka: Jag åker tunnelbana. Jag går till Göteborg would mean you are walking there.'],
      w: `åka = go (by vehicle)
gå = walk
tåget = the train
tunnelbanan = the metro`,
      s: `Jag {åker|går|kör} buss till jobbet. = I take the bus to work. = Jag tar bussen till jobbet = I go to work by bus
Ska vi {gå|åka|köra} dit? Det är bara fem minuter. = Shall we walk there? It's only five minutes.
{Hur|När|Var} kommer jag till stationen? = How do I get to the station? = Hur tar jag mig till stationen
Jag är {på|i|om} tåget nu. = I'm on the train now. = Nu är jag på tåget
{Var|Vart|Vem} ligger närmaste tunnelbana? = Where is the nearest metro station?` },
    { name: 'Ask the way', tip: ['Var and vart', 'Var asks where something is. Vart asks where someone is going: Vart ska du? Many Swedes mix them up, so nobody will mind if you do.'],
      w: `rakt fram = straight ahead
till höger = to the right
till vänster = to the left
nästa = next`,
      s: `Gå rakt fram och sen till {höger|rätt|höga}. = Go straight ahead and then right. = = Walk straight ahead and then to the right
{Vart|Vad|Vilken} ska du? = Where are you going? = Vart är du på väg = Where are you heading
Vi går av vid {nästa|nära|näst} station. = We're getting off at the next station. = = We get off at the next station
Det ligger till vänster {om|av|på} banken. = It's to the left of the bank.
Är det {långt|lång|länge} härifrån? = Is it far from here? = Är det långt` },
    { name: 'When it goes wrong', tip: ['Inställd is the word to dread', 'Försenad is delayed. Inställd is cancelled. Ersättningsbuss is the replacement bus. You will meet all three on the same winter morning.'],
      w: `försenad = delayed
inställt = cancelled
spår = platform, track
hinna = make it in time`,
      s: `Tåget är {försenat|försenad|försenade}. = The train is delayed.
Bussen är {inställd|inställt|inställda} idag. = The bus is cancelled today. = Idag är bussen inställd
Jag {hinner|tider|kan} inte. = I won't make it in time. = Jag kommer inte hinna = I don't have time
Vilket {spår|väg|hållplats} går det från? = Which platform does it leave from? = Från vilket spår går det = What platform does it leave from
Jag är på {väg|vägen|gång till}! = I'm on my way!` }],
    chat: { title: 'Stuck train', place: 'Text messages', who: 'Johan', steps: [
      ['them', 'Tja, var är du? Vi har börjat äta.', "Hey, where are you? We've started eating."],
      ['pick', 'You are on the train and it is delayed', 'Jag är på tåget, det är försenat.', ['Jag går på tåget, det är inställt.', 'Går på is "boarding", and inställt means it is not running at all.'], ['Jag är tåget, det är sent.', 'That says you are the train.']],
      ['them', 'Aj då! När kommer du fram?', 'Oh no! When do you get here?'],
      ['pick', 'In about half an hour', 'Om en halvtimme ungefär.', ['För en halvtimme sen.', 'That is "half an hour ago".'], ['Halv ett.', 'That is a clock time, 12:30.']],
      ['them', 'Okej! Hittar du hit från stationen?', 'Okay! Can you find your way here from the station?'],
      ['build', 'Is it far from the station?', 'Är det långt från stationen?'],
      ['them', 'Nej, fem minuter. Rakt fram och sen till höger vid kyrkan.', 'No, five minutes. Straight ahead, then right at the church.'],
      ['pick', 'You will walk', 'Perfekt, då går jag.', ['Perfekt, då åker jag gå.', 'Pick one verb. On foot is just går.'], ['Perfekt, då är jag inställd.', 'That says you are cancelled.']],
      ['them', 'Grymt! Vi sparar mat åt dig.', "Great! We'll save you some food."]] }
  },
  {
    id: 'jobbet', name: 'Jobbet', en: 'At work', lessons: [
    { name: 'Office basics', tip: ['First names, all the way up', 'You call your boss, your doctor and your professor by first name and du. Titles sound odd. Hej Anna is also the normal way to start a work email.'],
      w: `en kollega = a colleague
ett möte = a meeting
chefen = the boss
upptagen = busy`,
      s: `Jag {sitter|är sitter|bor} i möte till tre. = I'm in a meeting until three. = Jag är i möte till tre = I am in a meeting till three
Har du {tid|klockan|timme} en stund? = Do you have a moment? = Har du en stund = Do you have time for a moment
Jag är lite {upptagen|uppe|upptaget} just nu. = I'm a bit busy right now. = Just nu är jag lite upptagen
Kan vi ta det {efter|sen|bakom} lunch? = Can we do it after lunch?
Hon är min nya {chef|chefen|jobb}. = She's my new boss.` },
    { name: 'Get help', tip: ['Soft requests', 'Kan du …? is polite enough at work. To soften it more, use Skulle du kunna …? "could you". You do not need a word for please in either.'],
      w: `hjälpa = to help
skicka = to send
fråga = to ask
förstår = understand`,
      s: `Kan du {hjälpa|hjälper|hjälp} mig med en grej? = Can you help me with something? = = Can you help me with a thing
Skulle du kunna {skicka|skickar|skickat} filen? = Could you send the file? = Kan du skicka filen
Jag {förstår|förstå|förstod inte} inte riktigt. = I don't quite understand. = Jag förstår inte = I don't really understand
Får jag {fråga|frågar|frågan} en sak? = Can I ask something? = Kan jag fråga en sak = May I ask one thing
Vad {betyder|menar|heter} det ordet? = What does that word mean? = Vad betyder ordet` },
    { name: 'Workday talk', tip: ['Small words, big meaning', 'Work talk is understated. Det är lite mycket nu, "it is a little much now", means someone is drowning. Take small words seriously.'],
      w: `hinner med = have time for
klar = done, ready
semester = holiday (time off)
jobba hemifrån = work from home`,
      s: `Jag jobbar {hemifrån|hemma från|hem} idag. = I'm working from home today. = Idag jobbar jag hemifrån = I work from home today
Är du {klar|klart|klara}? = Are you done? = Är du färdig = Are you ready / Are you finished
Det är lite {mycket|många|mer} nu. = There's a bit much going on now. = = It's a bit much right now
Jag går på {semester|helgdag|ledig} på fredag. = I'm going on holiday on Friday. = = I go on vacation on Friday
Ska vi ta {lunch|lunchen till|äta}? = Shall we get lunch? = = Should we have lunch` }],
    chat: { title: 'Monday morning', place: 'By the coffee machine', who: 'Karin', steps: [
      ['them', 'God morgon! Har du haft en bra helg?', 'Good morning! Did you have a good weekend?'],
      ['pick', 'Yes, calm, and ask back', 'Ja, lugn och skön. Du då?', ['Ja, lång och tråkig. Hejdå!', '"Long and boring. Bye!" You wanted calm and nice.'], ['Ja, jag är en helg.', 'That says you are a weekend.']],
      ['them', 'Jo, bara bra. Du, har du tid en stund idag?', 'Yeah, all good. Listen, do you have a moment today?'],
      ['build', "I'm in a meeting until three.", 'Jag sitter i möte till tre'],
      ['them', 'Okej, kan vi ta det efter tre då?', 'Okay, can we do it after three then?'],
      ['pick', 'Yes, that works', 'Ja, det funkar bra.', ['Ja, det är klart jobbat.', 'Not a phrase. "That works" is det funkar.'], ['Nej, det funkar.', 'Nej and det funkar cancel each other out.']],
      ['them', 'Toppen. Kan du skicka filen innan dess?', 'Great. Can you send the file before then?'],
      ['pick', 'You will send it right away', 'Absolut, jag skickar den på en gång.', ['Absolut, jag skickade den en gång.', '"I sent it once." På en gång means right away.'], ['Absolut, jag frågar den.', 'Frågar is "ask".']],
      ['them', 'Tack snälla!', 'Thank you, that is kind!']] }
  },
  {
    id: 'vader', name: 'Väder och småprat', en: 'Weather and small talk', lessons: [
    { name: 'The weather', tip: ['Weather is the safest topic', 'Start with Vilket väder! and you have a conversation, in sun or in sleet. Weather uses det: det regnar, det snöar, det blåser.'],
      w: `det regnar = it's raining
det snöar = it's snowing
kallt = cold
solen = the sun`,
      s: `{Vilket|Vilken|Vad} väder! = What weather! = = What great weather
Det {regnar|regn|regna} hela tiden. = It's raining all the time. = = It rains all the time
Det är {skitkallt|skitkall|kalla} ute! = It's freezing out! = Det är jättekallt ute = It's damn cold outside
Äntligen {skiner solen|solen skiner|sol skina}! = Finally the sun is shining! = = The sun is finally shining
Det ska {bli|blir|vara blir} varmt imorgon. = It's going to be warm tomorrow. = Imorgon ska det bli varmt / Det blir varmt imorgon = It will be warm tomorrow` },
    { name: 'Turn it up', tip: ['Jätte and skit', 'Glue jätte- (giant) in front of a word for "very": jättebra, jättekul. Skit- does the same with more punch and a mild swear in it: skitbra. Keep skit- for people you know.'],
      w: `jättebra = really good
skitkul = damn fun
mysig = cosy
tråkigt = boring, sad`,
      s: `Det var {jättekul|jätte kul mycket|jätterolig}! = That was really fun! = Det var jätteroligt / Det var skitkul = It was really fun
Vilken {mysig|mysigt|mysiga} lägenhet! = What a cosy flat! = = What a cosy apartment
Vad {tråkigt|tråkig|tråkiga}! = What a shame! = Vad synd = How sad / That's a shame
Hen är {jättetrevlig|jättetrevligt|trevliga}. = They're really nice. = Hen är väldigt trevlig = They are very nice
Maten var {skitgod|skitgott|skit god bra}. = The food was damn good. = Maten var jättegod = The food was really good` },
    { name: 'Keep it going', tip: ['Listening noises', 'Swedes show they are listening with mm, jaså (oh really) and precis (exactly). In the north, yes can be a quick breath in: a "schwoop" sound. They are not choking.'],
      w: `jaså = oh really
precis = exactly
eller hur = right?
verkligen = really`,
      s: `{Jaså|Precis så|Jo så}, är det sant? = Oh really, is that true?
Visst är det fint, {eller hur|och hur|men hur}? = It's nice, right? = = It's nice, isn't it
Ja, {precis|precist|exakt så är}! = Yes, exactly! = Ja, exakt
Det var {länge sen|lång tid|långt sen}! = Long time no see! = Det var länge sedan = It's been a while
Vad har du {gjort|göra|gör} på sistone? = What have you been up to lately? = = What have you done lately` }],
    chat: { title: 'Waiting for the lift', place: 'Awkward silence', who: 'Birgitta', steps: [
      ['them', 'Vilket väder, va?', 'What weather, huh?'],
      ['pick', 'Agree, it is awful', 'Ja, usch! Det regnar hela tiden.', ['Ja, mums! Det regnar.', 'Mums is "yum".'], ['Ja, jag regnar.', 'That says you are raining.']],
      ['them', 'Men det ska bli fint på lördag.', "But it's supposed to be nice on Saturday."],
      ['pick', 'Show happy surprise', 'Jaså? Vad skönt!', ['Jaså? Vad tråkigt!', 'Tråkigt is for bad news.'], ['Eller hur?', 'Eller hur agrees with something you already knew.']],
      ['them', 'Ja, äntligen lite sol. Ska du göra något kul?', 'Yes, some sun at last. Are you doing anything fun?'],
      ['build', "I'm going to meet a friend.", 'Jag ska träffa en kompis'],
      ['them', 'Åh, vad mysigt!', 'Oh, how cosy!'],
      ['pick', 'Agree warmly', 'Ja, det ska bli jättekul!', ['Ja, det var jättekul!', 'Var is past tense. It has not happened yet.'], ['Ja, det ska bli jätteskit!', 'Jätte works, but skit alone is not what you mean.']],
      ['them', 'Ha det så bra då. Hej hej!', 'Take care then. Bye!']] }
  },
  {
    id: 'krogen', name: 'Ute och äta', en: 'Eating out', lessons: [
    { name: 'Get a table', tip: ['Vi är två', 'At the door, say how many you are: Hej, vi är två. That is all. Boka bord is booking a table, and on a Friday you should.'],
      w: `boka = to book
menyn = the menu
hungrig = hungry
törstig = thirsty`,
      s: `Hej, vi {är|har|blir två} två. = Hi, there are two of us. = = Hi, we are two
Vi har {bokat|bokar|boka} ett bord klockan sju. = We've booked a table for seven. = = We have booked a table at seven
Kan vi få {menyn|meny|en menyn}? = Can we have the menu? = Får vi menyn = Could we get the menu
Jag är {jättehungrig|jättehungrigt|hunger}! = I'm starving! = Jag är skithungrig = I'm really hungry
Är köket {öppet|öppen|öppna}? = Is the kitchen open?` },
    { name: 'Order', tip: ['Dagens is the deal', 'Dagens rätt, or just dagens, is the fixed-price weekday lunch: usually bread, salad, water and coffee are included. Ask Vad är dagens?'],
      w: `dagens = today's lunch special
en öl = a beer
vegetariskt = vegetarian
allergisk = allergic`,
      s: `Vad är {dagens|dagen|daglig}? = What's today's special? = Vad är dagens rätt = What is the lunch special
Jag {tar|äter det|gör} en öl. = I'll have a beer. = = I'll take a beer
Har ni {något|någon|några} vegetariskt? = Do you have anything vegetarian? = = Do you have something vegetarian
Jag är allergisk {mot|för|till} nötter. = I'm allergic to nuts.
Jag {vill ha|vill|vill få ha} samma som hon. = I want the same as her. = Jag tar samma som hon = I'll have the same as her` },
    { name: 'Eat and pay', tip: ['Notan, tack', 'Ask for the bill with Kan vi få notan? Splitting is normal: Vi delar. Paying the exact share for each person is just as normal and nobody finds it stingy.'],
      w: `gott = tasty
notan = the bill
mätt = full (of food)
dela = to share, split`,
      s: `Det var {jättegott|jättegod|jättebra mat gott}! = That was delicious! = Det var skitgott = It was really tasty
Kan vi få {notan|nota|räkning}, tack? = Can we have the bill, please? = Kan vi få notan = Can we get the bill, please
Ska vi {dela|delar|del} på notan? = Shall we split the bill? = = Should we split the bill
Nej tack, jag är {mätt|matt|full}. = No thanks, I'm full. = = No thank you, I'm full
{Skål|Skal|Skåla}! = Cheers!` }],
    chat: { title: 'Friday dinner', place: 'A small restaurant', who: 'Waiter', steps: [
      ['them', 'Hej och välkomna! Har ni bokat?', 'Hi and welcome! Have you booked?'],
      ['pick', 'Yes, for seven, two people', 'Ja, klockan sju. Vi är två.', ['Ja, klockan två. Vi är sju.', 'Seven people at two o\'clock is a different evening.'], ['Ja, vi har två sju.', 'That says "we have two seven".']],
      ['them', 'Perfekt. Vill ni ha något att dricka?', 'Perfect. Would you like something to drink?'],
      ['pick', 'A beer and a glass of water', 'En öl och ett glas vatten, tack.', ['Ett öl och en glas vatten, tack.', 'Swap them: ett glas, en öl.'], ['En öl och ett gläs vatten.', 'Glas, not gläs.']],
      ['them', 'Absolut. Är det någon som har allergier?', 'Of course. Does anyone have allergies?'],
      ['build', "I'm allergic to nuts.", 'Jag är allergisk mot nötter'],
      ['them', 'Tack, det ska jag säga till köket. … Smakade det bra?', "Thanks, I'll tell the kitchen. … Was everything good?"],
      ['pick', 'It was delicious, and ask for the bill', 'Jättegott! Kan vi få notan?', ['Jättegod! Kan vi få noten?', 'After det you need gott, and noten is a musical note.'], ['Jag är full. Notan!', 'Full means drunk. Mätt is full of food.']],
      ['them', 'Självklart, jag kommer med den.', "Of course, I'll bring it."]] }
  },
  {
    id: 'vard', name: 'Må dåligt', en: 'Health and the doctor', lessons: [
    { name: 'Feel ill', tip: ['Ont i plus the body part', 'Jag har ont i halsen, "I have pain in the throat". Use the "the" form of the body part, not "my".'],
      w: `sjuk = ill
ont i halsen = a sore throat
feber = fever
förkyld = having a cold`,
      s: `Jag har {ont|sjuk|dålig} i huvudet. = I have a headache. = Jag har huvudvärk = My head hurts
Jag {mår|är|känner} inte så bra. = I'm not feeling so well. = Jag mår dåligt = I don't feel so good
Jag är {förkyld|förkylning|kall}. = I have a cold. = = I've got a cold
Har du {feber|febrig|het}? = Do you have a fever?
{Krya|Bli|Må} på dig! = Get well soon!` },
    { name: 'Call the clinic', tip: ['1177 first, 112 only in an emergency', 'For advice at any hour, Swedes call or look up 1177. Your local clinic is vårdcentralen. 112 is for danger to life.'],
      w: `vårdcentralen = the health clinic
en tid = an appointment
sen i måndags = since Monday
igår = yesterday`,
      s: `Jag skulle vilja boka en {tid|möte|klocka}. = I'd like to book an appointment. = Jag vill boka en tid = I would like to book a time
Hur {länge|lång|långt} har du haft ont? = How long have you been in pain? = = How long have you had pain
Det började {igår|imorgon|ikväll}. = It started yesterday.
Jag har {varit|vara|var} sjuk i en vecka. = I've been ill for a week. = = I have been sick for a week
Har ni {någon tid|något tid|några tid} idag? = Do you have any appointments today? = = Do you have any times today` },
    { name: 'At the pharmacy', tip: ['Apoteket is the pharmacy', 'You say på apoteket, "on the pharmacy". Värktabletter are painkillers. Alvedon is a brand, but people use it as the word for paracetamol.'],
      w: `ett recept = a prescription
värktabletter = painkillers
ta det lugnt = take it easy
bättre = better`,
      s: `Jag ska hämta ett {recept|kvitto|receptet}. = I'm picking up a prescription. = = I'm going to pick up a prescription
Har ni något {mot|för mot|till} hosta? = Do you have anything for a cough? = = Do you have something for a cough
Hur {ofta|många|oftast} ska jag ta dem? = How often should I take them?
Jag mår {bättre|bra än|godare} nu. = I feel better now. = Nu mår jag bättre = I'm feeling better now
Ta det {lugnt|lugn|lugna}! = Take it easy!` }],
    chat: { title: 'Calling the clinic', place: 'On the phone', who: 'Nurse', steps: [
      ['them', 'Vårdcentralen, hej. Vad kan jag hjälpa dig med?', 'Health clinic, hi. How can I help you?'],
      ['pick', 'Book an appointment', 'Hej, jag skulle vilja boka en tid.', ['Hej, jag skulle vilja boka en klocka.', 'Klocka is a watch. An appointment is en tid.'], ['Hej, jag är en tid.', 'That says you are a time.']],
      ['them', 'Okej, vad gäller det?', 'Okay, what is it about?'],
      ['pick', 'Sore throat and fever', 'Jag har ont i halsen och feber.', ['Jag har ont i min hals och är het.', 'Understandable, but het also means "hot stuff".'], ['Jag har hals och ont.', 'That says "I have a throat and pain".']],
      ['them', 'Hur länge har du haft det?', 'How long have you had it?'],
      ['pick', 'For three days', 'I tre dagar.', ['Om tre dagar.', 'That is "in three days", so not yet.'], ['På tre dagar.', 'På is for how long something takes to finish.']],
      ['them', 'Vi har en tid klockan halv tio imorgon. Passar det?', 'We have a slot at 9:30 tomorrow. Does that work?'],
      ['build', 'Yes, that works well, thanks.', 'Ja, det passar bra, tack'],
      ['them', 'Bra, då ses vi då. Krya på dig!', 'Good, see you then. Get well soon!']] }
  },
  {
    id: 'forra', name: 'Förra helgen', en: 'Talk about the past', lessons: [
    { name: 'What you did', tip: ['Most past tense ends in -de', 'Jobbar becomes jobbade, pratar becomes pratade. The common verbs are irregular, so learn them as words: är/var, går/gick, gör/gjorde, äter/åt.'],
      w: `var = was, were
gjorde = did
gick = went, walked
åt = ate`,
      s: `Vad {gjorde|gör|göra} du i helgen? = What did you do this weekend? = = What did you do at the weekend
Vi {åt|äter|ätit} middag hos en kompis. = We had dinner at a friend's place. = = We ate dinner at a friend's
Jag {var|är|varit} hemma hela dagen igår. = I was home all day yesterday. = = I was at home all day yesterday
Hon {gick|går|gått} hem tidigt. = She went home early. = = She left for home early
Hur {var|varit|är} festen? = How was the party?` },
    { name: 'Have you ever', tip: ['Har plus a new form', 'Jag har ätit, "I have eaten". Use it when the time does not matter, and the simple past when you say when: Jag åt igår.'],
      w: `sett = seen
varit = been
hört = heard
någonsin = ever`,
      s: `Har du {sett|såg|se} den? = Have you seen it?
Jag har aldrig {varit|var|vara} i Kiruna. = I've never been to Kiruna. = = I have never been in Kiruna
Har du {hört|hörde|höra}? De ska gifta sig! = Have you heard? They're getting married!
Har du {redan|än|någonsin} ätit? = Have you already eaten? = = Have you eaten already
Jag har inte {hunnit|hinner|hann} än. = I haven't had time yet. = = I haven't got to it yet` },
    { name: 'Tell a story', tip: ['Så, sen, plötsligt', 'String a story together with så (so), sen (then) and plötsligt (suddenly). After sen the verb comes first: Sen gick vi hem.'],
      w: `sen = then, later
plötsligt = suddenly
först = first
till slut = in the end`,
      s: `Sen {gick vi|vi gick|gå vi} hem. = Then we went home. = = Then we walked home
Först {åt vi|vi åt|äta vi}, sen dansade vi. = First we ate, then we danced.
Plötsligt {började|börjar|börja} det regna. = Suddenly it started to rain. = = Suddenly it started raining
Till {slut|slutet|sluta} hittade jag nyckeln. = In the end I found the key. = = Finally I found the key
Gissa vem jag {träffade|träffar|träffa} igår! = Guess who I met yesterday! = = Guess who I ran into yesterday` }],
    chat: { title: 'How was the weekend?', place: 'Text messages', who: 'Elin', steps: [
      ['them', 'Hur var din helg??', 'How was your weekend??'],
      ['pick', 'Really good, you were at a party', 'Jättebra! Jag var på fest.', ['Jättebra! Jag är på fest.', 'Är means you are still there.'], ['Jättebra! Jag varit på fest.', 'Varit needs har: Jag har varit.']],
      ['them', 'Åh, hos vem?', 'Ooh, at whose place?'],
      ['pick', "At Amir's", 'Hos Amir.', ['På Amir.', 'På is "on". At someone\'s place is hos.'], ['Till Amir.', 'Till is for going there.']],
      ['them', 'Kul! Vad gjorde ni?', 'Fun! What did you do?'],
      ['build', 'First we ate, then we danced.', 'Först åt vi, sen dansade vi'],
      ['them', 'Haha, dansade DU?', 'Haha, YOU danced?'],
      ['pick', 'Yes, all night', 'Ja, hela kvällen!', ['Ja, hel kväll!', '"The whole evening" is hela kvällen, with "the" on the end.'], ['Ja, imorgon!', 'Tomorrow? That was last weekend.']],
      ['them', 'Asså, jag måste hänga med nästa gång.', 'Okay, I have to come along next time.']] }
  }]
});
