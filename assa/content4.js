/* More words and sentence patterns for every unit, by unit id.
   w: three word stops as [name, 'Swedish = English; ...'] with 12 words each
   p: two patterns as [Swedish with ~, English with ~, 'Swedish = English; ...'] with 5 ways to fill the gap */
(typeof window === 'undefined' ? globalThis : window).EXTRA = {
hej: { w: [
  ['People and politeness', 'en människa = a person; en man = a man; en kvinna = a woman; en kille = a guy; en tjej = a girl; ett namn = a name; en granne = a neighbour; god morgon = good morning; god kväll = good evening; god natt = good night; varsågod = here you go; förlåt = sorry'],
  ['Numbers', 'två = two; tre = three; fyra = four; fem = five; sex = six; sju = seven; åtta = eight; nio = nine; tio = ten; tjugo = twenty; hundra = hundred; tusen = thousand'],
  ['Colours and sizes', 'röd = red; blå = blue; grön = green; gul = yellow; svart = black; vit = white; grå = grey; brun = brown; rosa = pink; stor = big; liten = small; ny = new']],
  p: [['Ha en bra ~!', 'Have a good ~!', 'kväll = evening; helg = weekend; resa = trip; vecka = week; lunch = lunch'],
    ['Vi ses ~!', 'See you ~!', 'på måndag = on Monday; nästa vecka = next week; klockan fem = at five; snart = soon; på jobbet = at work']] },
vem: { w: [
  ['Jobs', 'en lärare = a teacher; en läkare = a doctor; en sjuksköterska = a nurse; en ingenjör = an engineer; en snickare = a carpenter; en kock = a chef; en säljare = a salesperson; en elektriker = an electrician; en städare = a cleaner; en student = a student; en polis = a police officer; en chaufför = a driver'],
  ['Countries and languages', 'Sverige = Sweden; Norge = Norway; Danmark = Denmark; Tyskland = Germany; Frankrike = France; Spanien = Spain; engelska = English (language); tyska = German (language); ett land = a country; ett språk = a language; en stad = a city; en by = a village'],
  ['Describe someone', 'gammal = old; ung = young; lång = tall, long; kort = short; snäll = kind; rolig = funny; smart = clever; blyg = shy; gift = married; singel = single; född = born; intresserad = interested']],
  p: [['Jag är ~.', "I'm ~.", 'läkare = a doctor; gift = married; född i Norge = born in Norway; ganska blyg = quite shy; ny här = new here'],
    ['Jag jobbar som ~.', 'I work as ~.', 'kock = a chef; sjuksköterska = a nurse; ingenjör = an engineer; snickare = a carpenter; säljare = a salesperson']] },
fika: { w: [
  ['Drinks and sweet things', 'en kaka = a cookie; en tårta = a cake; socker = sugar; grädde = cream; choklad = chocolate; glass = ice cream; saft = cordial; läsk = fizzy drink; te = tea; havremjölk = oat milk; en mugg = a mug; en sked = a spoon'],
  ['Breakfast', 'frukost = breakfast; smör = butter; ost = cheese; skinka = ham; gröt = porridge; sylt = jam; honung = honey; apelsinjuice = orange juice; ett kokt ägg = a boiled egg; en skiva = a slice; en brödrost = a toaster; en tallrik = a plate'],
  ['Tastes', 'söt = sweet; salt = salty; sur = sour; besk = bitter; varm = warm; kall = cold; god = tasty; färsk = fresh; stark = strong, spicy; svag = weak; tom = empty; hel = whole']],
  p: [['Jag tar ~, tack.', "I'll have ~, please.", 'en kaka = a cookie; en kopp kaffe = a cup of coffee; två bullar = two buns; ett glas saft = a glass of cordial; en macka med ost = a sandwich with cheese'],
    ['Kan jag få ~?', 'Can I have ~?', 'en sked = a spoon; lite socker = some sugar; lite mer mjölk = a little more milk; havremjölk i kaffet = oat milk in the coffee; en tallrik till = another plate']] },
affaren: { w: [
  ['Fruit and vegetables', 'ett äpple = an apple; en banan = a banana; en apelsin = an orange; en citron = a lemon; jordgubbar = strawberries; blåbär = blueberries; potatis = potatoes; lök = onion; vitlök = garlic; en morot = a carrot; en gurka = a cucumber; en tomat = a tomato'],
  ['Meat, fish and basics', 'kött = meat; kyckling = chicken; fisk = fish; lax = salmon; korv = sausage; köttfärs = minced meat; ris = rice; mjöl = flour; olja = oil; peppar = pepper; bönor = beans; svamp = mushrooms'],
  ['In the shop', 'en kundvagn = a shopping trolley; en korg = a basket; en kassa = a checkout; en kö = a queue; ett pris = a price; rea = sale; kontanter = cash; en plånbok = a wallet; toapapper = toilet paper; tvål = soap; diskmedel = washing-up liquid; en inköpslista = a shopping list']],
  p: [['Var hittar jag ~?', 'Where can I find ~?', 'äggen = the eggs; toapappret = the toilet paper; köttfärsen = the minced meat; äpplena = the apples; diskmedlet = the washing-up liquid'],
    ['Vi behöver köpa ~.', 'We need to buy ~.', 'potatis och lök = potatoes and onion; mer toapapper = more toilet paper; kyckling till middag = chicken for dinner; ett kilo tomater = a kilo of tomatoes; något till frukost = something for breakfast']] },
tid: { w: [
  ['Days and time', 'måndag = Monday; tisdag = Tuesday; onsdag = Wednesday; torsdag = Thursday; fredag = Friday; lördag = Saturday; söndag = Sunday; en månad = a month; ett år = a year; en vecka = a week; en timme = an hour; en minut = a minute'],
  ['When and how often', 'morgon = morning; eftermiddag = afternoon; kväll = evening; natt = night; tidigt = early; sent = late; alltid = always; aldrig = never; ofta = often; ibland = sometimes; snart = soon; igen = again'],
  ['Things to do', 'läsa = to read; skriva = to write; lyssna = to listen; titta = to look, watch; sova = to sleep; vakna = to wake up; träna = to work out; simma = to swim; cykla = to cycle; springa = to run; handla = to shop; vila = to rest']],
  p: [['Jag ska ~ ikväll.', "I'm going to ~ tonight.", 'träna = work out; titta på en film = watch a film; handla mat = buy food; laga mat = cook; läsa en bok = read a book'],
    ['Vill du ~ på lördag?', 'Do you want to ~ on Saturday?', 'fika = go for coffee; simma = go swimming; cykla = go cycling; äta middag = have dinner; spela fotboll = play football']] },
hemma: { w: [
  ['Family and pets', "en mamma = a mum; en pappa = a dad; en syster = a sister; en bror = a brother; en son = a son; en dotter = a daughter; mormor = grandma (mum's mum); farfar = grandpa (dad's dad); en moster = an aunt (mum's sister); en farbror = an uncle (dad's brother); en hund = a dog; en katt = a cat"],
  ['Around the room', 'en säng = a bed; en lampa = a lamp; ett fönster = a window; en dörr = a door; ett golv = a floor; ett tak = a ceiling, roof; en vägg = a wall; en hylla = a shelf; en garderob = a wardrobe; en spegel = a mirror; en matta = a rug; en trappa = a staircase'],
  ['Kitchen and chores', 'en gaffel = a fork; en kniv = a knife; ett kylskåp = a fridge; en spis = a stove; en ugn = an oven; en kastrull = a saucepan; en stekpanna = a frying pan; diska = to wash up; dammsuga = to vacuum; tvätta = to wash; slänga = to throw away; sopor = rubbish']],
  p: [['Har du sett ~?', 'Have you seen ~?', 'min telefon = my phone; katten = the cat; mina glasögon = my glasses; min plånbok = my wallet; mina skor = my shoes'],
    ['Jag måste ~ först.', 'I have to ~ first.', 'diska = wash up; dammsuga = vacuum; tvätta = do the laundry; slänga soporna = take out the rubbish; städa köket = clean the kitchen']] },
resa: { w: [
  ['Transport', 'en buss = a bus; en bil = a car; en cykel = a bicycle; ett flygplan = an aeroplane; en båt = a boat; en färja = a ferry; en flygplats = an airport; en hållplats = a bus stop; en biljett = a ticket; en resväska = a suitcase; ett pass = a passport; en resa = a trip'],
  ['Places in town', 'en gata = a street; en väg = a road; ett torg = a square; en bro = a bridge; en kyrka = a church; ett sjukhus = a hospital; en skola = a school; ett bibliotek = a library; en park = a park; ett museum = a museum; en strand = a beach; en skog = a forest'],
  ['Where exactly', 'nära = near; långt borta = far away; bakom = behind; framför = in front of; bredvid = next to; mellan = between; under = under; över = over; norr = north; söder = south; svänga = to turn; stanna = to stop, stay']],
  p: [['Hur kommer jag till ~?', 'How do I get to ~?', 'flygplatsen = the airport; sjukhuset = the hospital; torget = the square; stranden = the beach; biblioteket = the library'],
    ['Jag åker till ~ imorgon.', "I'm going to ~ tomorrow.", "Göteborg = Gothenburg; Norge = Norway; min mamma = my mum's; landet = the countryside; Sverige = Sweden"]] },
jobbet: { w: [
  ['At the desk', 'ett kontor = an office; en dator = a computer; en skärm = a screen; ett tangentbord = a keyboard; en skrivare = a printer; ett mejl = an email; ett lösenord = a password; en mapp = a folder; en penna = a pen; ett papper = a piece of paper; ett samtal = a call, conversation; en anteckning = a note'],
  ['Working life', 'lön = salary; ett företag = a company; en kund = a customer; ett avtal = an agreement; en anställd = an employee; övertid = overtime; en rast = a break; en uppgift = a task; en lösning = a solution; ett schema = a schedule; en praktikant = an intern; ledig = off work, free'],
  ['Work verbs', 'börja = to start; sluta = to stop, finish; planera = to plan; bestämma = to decide; förklara = to explain; svara = to answer; ändra = to change; kolla = to check; skjuta upp = to postpone; delta = to take part; öva = to practise; glömma = to forget']],
  p: [['Kan du ~?', 'Can you ~?', 'skicka rapporten = send the report; förklara det igen = explain it again; kolla mejlet = check the email; boka ett möte = book a meeting; skriva ut avtalet = print the agreement'],
    ['Jag hinner inte ~ idag.', "I don't have time to ~ today.", 'svara på mejl = answer emails; skriva rapporten = write the report; träffa kunden = meet the customer; äta lunch = have lunch; göra klart det = finish it']] },
vader: { w: [
  ['Weather words', 'regn = rain; snö = snow; vind = wind; ett moln = a cloud; en storm = a storm; åska = thunder; dimma = fog; is = ice; en grad = a degree; soligt = sunny; molnigt = cloudy; blåsigt = windy'],
  ['Seasons and nature', 'vår = spring; sommar = summer; höst = autumn; vinter = winter; himlen = the sky; månen = the moon; en stjärna = a star; havet = the sea; en sjö = a lake; ett berg = a mountain; ett träd = a tree; en blomma = a flower'],
  ['Clothes', 'en jacka = a jacket; en tröja = a jumper; byxor = trousers; en skjorta = a shirt; en klänning = a dress; skor = shoes; strumpor = socks; en mössa = a woolly hat; vantar = mittens; en halsduk = a scarf; stövlar = boots; ett paraply = an umbrella']],
  p: [['Det är ~ ute.', "It's ~ outside.", 'soligt = sunny; blåsigt = windy; tio grader = ten degrees; riktigt kallt = really cold; halt = slippery'],
    ['Glöm inte ~!', "Don't forget ~!", 'paraplyet = the umbrella; vantarna = the mittens; din jacka = your jacket; halsduken = the scarf; dina stövlar = your boots']] },
krogen: { w: [
  ['On the menu', 'en förrätt = a starter; en varmrätt = a main course; en efterrätt = a dessert; soppa = soup; sallad = salad; sås = sauce; nötkött = beef; fläsk = pork; räkor = prawns; pommes = chips, fries; vin = wine; en flaska = a bottle'],
  ['At the restaurant', 'ett glas = a glass; dricks = a tip; en servett = a napkin; en beställning = an order; en servitör = a waiter; en gäst = a guest; beställa = to order; smaka = to taste; äta = to eat; dricka = to drink; betala = to pay; rekommendera = to recommend'],
  ['How it was', 'krämig = creamy; stekt = fried; kokt = boiled; grillad = grilled; bränd = burnt; rå = raw; torr = dry; saftig = juicy; full = drunk; nykter = sober; trång = cramped; högljudd = loud']],
  p: [['Jag är allergisk mot ~.', "I'm allergic to ~.", 'räkor = prawns; ägg = eggs; mjölk = milk; fisk = fish; jordgubbar = strawberries'],
    ['Vi skulle vilja ~.', "We'd like to ~.", 'beställa = order; betala = pay; boka ett bord = book a table; sitta ute = sit outside; se menyn = see the menu']] },
vard: { w: [
  ['The body', 'ett huvud = a head; ett öga = an eye; ett öra = an ear; en näsa = a nose; en mun = a mouth; en tand = a tooth; en axel = a shoulder; en mage = a stomach; ett ben = a leg; en fot = a foot; ett knä = a knee; en rygg = a back'],
  ['Symptoms', 'hosta = a cough; snuva = a runny nose; yr = dizzy; illamående = nauseous; ett sår = a wound; blod = blood; svullen = swollen; huvudvärk = headache; magont = stomach ache; bruten = broken (bone); gravid = pregnant; frisk = healthy'],
  ['Getting care', 'en spruta = an injection; medicin = medicine; ett plåster = a plaster; ett apotek = a pharmacy; en tandläkare = a dentist; akuten = A&E, the emergency room; andas = to breathe; ramla = to fall over; röka = to smoke; undersöka = to examine; ett prov = a test; ett piller = a pill']],
  p: [['Jag har ont i ~.', 'My ~ hurts.', 'magen = stomach; ryggen = back; knät = knee; foten = foot; axeln = shoulder'],
    ['Jag behöver ~.', 'I need ~.', 'en tandläkare = a dentist; ett plåster = a plaster; träffa en läkare = to see a doctor; vila = to rest; något mot huvudvärk = something for a headache']] },
forra: { w: [
  ['Past tense 1', 'sa = said; såg = saw; kom = came; fick = got; tog = took; gav = gave; köpte = bought; drack = drank; sov = slept; pratade = talked; jobbade = worked; hade = had'],
  ['Past tense 2', 'skrev = wrote; läste = read (past); sprang = ran; satt = sat; stod = stood; ringde = called; träffade = met; trodde = thought, believed; visste = knew; kunde = could; ville = wanted; blev = became'],
  ['When it happened', 'förra veckan = last week; i förrgår = the day before yesterday; nyss = just now; länge = for a long time; innan = before; medan = while; under tiden = meanwhile; redan = already; fortfarande = still; sist = last; äntligen = finally; för länge sen = a long time ago']],
  p: [['Igår ~.', 'Yesterday ~.', 'köpte jag en ny jacka = I bought a new jacket; sov jag hela dagen = I slept all day; träffade jag en gammal vän = I met an old friend; åt vi ute = we ate out; jobbade hon sent = she worked late'],
    ['Jag har aldrig ~.', "I've never ~.", 'sett snö = seen snow; ätit lax = eaten salmon; åkt båt = been on a boat; varit där = been there; hört det ordet = heard that word']] },
smaord: { w: [
  ['Joining words', 'och = and; men = but; eller = or; också = also; bara = only, just; även = even; utan = without; med = with; för att = in order to; om = if, about; så = so; än = yet, than'],
  ['How much', 'väldigt = very; ganska = quite; ungefär = roughly; nästan = almost; alldeles för = far too; mest = mostly; tillräckligt = enough; särskilt = especially; helt = completely; knappt = barely; lagom = just right; dessutom = besides'],
  ['Asking words', 'vem = who; vad = what; varför = why; hur = how; när = when; vilken = which; någonstans = somewhere; ingenstans = nowhere; alla = everyone; ingen = nobody; allt = everything; ingenting = nothing']],
  p: [['Det är faktiskt ~.', "It's actually ~.", 'ganska kul = quite fun; helt sant = completely true; alldeles för dyrt = far too expensive; nästan klart = almost done; ingenting = nothing'],
    ['Du vet väl ~?', 'You know ~, right?', "vem hon är = who she is; var det är = where it is; vad det kostar = what it costs; när vi börjar = when we start; varför jag ringer = why I'm calling"]] },
sms: { w: [
  ['Phone and online', 'en telefon = a phone; en laddare = a charger; ett batteri = a battery; ett meddelande = a message; en bild = a picture; ett inlägg = a post; en länk = a link; ett konto = an account; en skärmdump = a screenshot; en nyhet = a piece of news; ladda = to charge; radera = to delete'],
  ['Slang', 'en snubbe = a dude; en polare = a mate; stålar = cash (slang); plugga = to study; käka = to eat (casual); keff = bad (slang); taggad = hyped; skum = dodgy, odd; soft = chill; palla = to cope, be up for; fett = super (slang); tagga ner = calm down'],
  ['With friends', 'en kram = a hug; en puss = a kiss; kul = fun; skoja = to joke; skratta = to laugh; hälsa = to say hello; bjuda in = to invite; dyka upp = to show up; ställa in = to cancel; en överraskning = a surprise; en hemlighet = a secret; skvallra = to gossip']],
  p: [['Ska vi ~ sen?', 'Shall we ~ later?', 'käka = eat; plugga ihop = study together; gå ut = go out; ses = meet up; ta en öl = grab a beer'],
    ['Jag är så ~!', "I'm so ~!", 'taggad = hyped; trött = tired; glad = happy; hungrig = hungry; stolt = proud']] },
tycka: { w: [
  ['Good, bad and ugly', 'fantastisk = fantastic; hemsk = terrible; konstig = strange; viktig = important; lätt = easy; svår = difficult; vacker = beautiful; ful = ugly; dum = stupid; rättvis = fair; onödig = unnecessary; möjlig = possible'],
  ['Mind verbs', 'hoppas = to hope; gissa = to guess; minnas = to remember; välja = to choose; föredra = to prefer; hata = to hate; älska = to love; gilla = to like; tvivla = to doubt; mena = to mean; lita på = to trust; påstå = to claim'],
  ['Big topics', 'politik = politics; ett val = an election, choice; en regering = a government; skatt = tax; miljön = the environment; en lag = a law; samhället = society; en åsikt = an opinion; en fråga = a question; ett svar = an answer; sanningen = the truth; ett exempel = an example']],
  p: [['Jag tycker att det är ~.', "I think it's ~.", 'viktigt = important; onödigt = unnecessary; konstigt = strange; för dyrt = too expensive; en bra idé = a good idea'],
    ['Jag hoppas att ~.', 'I hope ~.', "du kan komma = you can come; du mår bättre = you feel better; det går bra = it goes well; hon ringer snart = she calls soon; det inte regnar = it doesn't rain"]] },
kanslor: { w: [
  ['More feelings', 'lycklig = deeply happy; nervös = nervous; rädd = afraid; svartsjuk = jealous; besviken = disappointed; kär = in love; ensam = lonely; stolt = proud; nyfiken = curious; lugn = calm; irriterad = annoyed; förvånad = surprised'],
  ['Relationships', 'en pojkvän = a boyfriend; en flickvän = a girlfriend; ett bråk = a fight; gråta = to cry; trösta = to comfort; sakna = to miss; krama = to hug; förlåta = to forgive; göra slut = to break up; en dejt = a date; gifta sig = to get married; ett löfte = a promise'],
  ['Mind and energy', 'sömn = sleep; en dröm = a dream; koppla av = to relax; oro = worry; hopp = hope; en känsla = a feeling; modig = brave; lat = lazy; utmattad = exhausted; uttråkad = bored; ett leende = a smile; glädje = joy']],
  p: [['Jag är rädd för ~.', "I'm afraid of ~.", 'hundar = dogs; höjder = heights; att flyga = flying; mörkret = the dark; spindlar = spiders'],
    ['Jag känner mig ~.', 'I feel ~.', 'ensam = lonely; lugn = calm; besviken = disappointed; stressad = stressed; lite nervös = a bit nervous']] },
fixa: { w: [
  ['Money and papers', 'en faktura = an invoice; en räkning = a bill; hyra = rent; ett kontrakt = a contract; en avgift = a fee; en försäkring = an insurance policy; en ansökan = an application; en underskrift = a signature; ett personnummer = a personal identity number; en kopia = a copy; en skuld = a debt; spara = to save'],
  ['Tools and DIY', 'ett verktyg = a tool; en hammare = a hammer; en skruv = a screw; en spik = a nail; en skruvmejsel = a screwdriver; en borr = a drill; en stege = a ladder; tejp = tape; måla = to paint; hänga upp = to hang up; montera = to assemble; ett rör = a pipe'],
  ['Things that break', 'en läcka = a leak; ström = electricity; värme = heating; en toalett = a toilet; ett handfat = a sink; en kran = a tap; ett lås = a lock; en diskmaskin = a dishwasher; en tvättmaskin = a washing machine; en hiss = a lift; ett paket = a parcel; en hantverkare = a tradesperson']],
  p: [['~ funkar inte.', "~ doesn't work.", 'Diskmaskinen = The dishwasher; Värmen = The heating; Hissen = The lift; Mitt kort = My card; Låset = The lock'],
    ['Jag skulle vilja ~.', "I'd like to ~.", 'betala räkningen = pay the bill; säga upp avtalet = cancel the contract; hämta ett paket = pick up a parcel; öppna ett konto = open an account; byta tid = change the appointment']] },
hogtid: { w: [
  ['Celebrations', 'en födelsedag = a birthday; en present = a present; ett bröllop = a wedding; en begravning = a funeral; ett dop = a christening; påsk = Easter; jul = Christmas; nyår = New Year; ett ljus = a candle; en gran = a spruce, Christmas tree; julklappar = Christmas presents; ett kalas = a birthday party'],
  ['Party food', "köttbullar = meatballs; sill = pickled herring; pepparkakor = gingerbread biscuits; glögg = mulled wine; en semla = a cream bun for Lent; kräftor = crayfish; nypotatis = new potatoes; gräslök = chives; gräddfil = sour cream; knäckebröd = crispbread; lingonsylt = lingonberry jam; godis = sweets"],
  ['Party verbs', 'dansa = to dance; sjunga = to sing; skåla = to toast; leka = to play (children); spela = to play (games, music); bjuda = to treat someone; baka = to bake; grilla = to barbecue; duka = to set the table; packa upp = to unpack; gratulera = to congratulate; stanna över = to stay over']],
  p: [['Vi ska fira ~.', "We're going to celebrate ~.", 'jul = Christmas; påsk = Easter; hennes födelsedag = her birthday; nyår hemma = New Year at home; midsommar på landet = midsummer in the countryside'],
    ['Kan du ~ innan gästerna kommer?', 'Can you ~ before the guests come?', 'duka = set the table; baka en tårta = bake a cake; städa = clean; köpa vin = buy wine; tända ljusen = light the candles']] },
};
