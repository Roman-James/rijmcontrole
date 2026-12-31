// Woordenlijst. Eén regel = één rijmgroep. Zelf iets toevoegen? Zet er gewoon een regel bij.
const PAKKETTEN = {
belasting:{n:'Geld & gezeik',i:'💸',aan:true,w:`
beslag, gedrag, ontslag, lach, beklag, vlag
schuld, geduld, gevuld, gebruld, onthuld, gekruld
geld, held, geteld, gemeld, gekweld, veld
boete, voeten, moeten, wroeten, begroeten, zoete
fraude, koude, houden, verkouden, vertrouwde
bon, ton, balkon, coupon, pardon, kanon
loon, kroon, persoon, telefoon, gewoon, patroon
tv, idee, café, twee, cd, oké
huur, duur, zuur, vuur, bestuur, avontuur
aftrek, gek, bek, lek, gebrek, plek
inspecteur, controleur, humeur, chauffeur, gezeur, deur
envelop, stop, kop, strop, drop, mop
formulier, papier, bier, plezier, vier, manier
bezwaar, jaar, gevaar, klaar, makelaar, handelaar
inkomen, dromen, bomen, stromen, genomen
vermogen, ogen, gelogen, bedrogen, gewogen, gebogen
rekening, tekening, berekening, betekening
saldo, Waldo, Ronaldo
erven, sterven, kerven, zwerven, bederven, scherven
hypotheek, apotheek, bibliotheek, discotheek, week, steek`},
gamen:{n:'Gamen & skaten',i:'🎮',aan:true,w:`
headshot, robot, complot, schavot, marmot, kapot
skaten, zweten, vergeten, eten, weten, scheten
rail, kasteel, geheel, juweel, veel, keel
skateboard, toetsenbord, sport, bord, tekort, kort
controller, roller, voller, holler, toller
pistool, idool, viool, riool, school
granaat, soldaat, fanaat, straat, maat, draad
sniper, knijper, grijper, slijper, rijper
bom, krom, stom, waarom, dom, kom
kickflip, clip, strip, trip, chip, grip
halfpipe, hype, type, Skype
ollie, lolly, Molly, trolley
cheaten, genieten, schieten, gieten, verdrieten
hacken, bekken, trekken, vlekken, plekken
energydrink, klink, flink, stink, vink
kampioen, miljoen, seizoen, schoen, fatsoen, groen
highscore, gehoor, spoor, oor, kantoor, majoor
knop, drop, stop, kop, top, mop
wapen, slapen, gapen, schapen, knapen, rapen
kill, bril, gril, pil, stil, wil
game, claim, frame, fame
wifi, hifi, scifi`},
oudnieuw:{n:'Oud & Nieuw',i:'🎆',aan:true,w:`
oliebol, vol, lol, alcohol, rol, drol
knal, carnaval, overal, ongeval, gal, bal
vuurwerk, sterk, kerk, merk, perk, werk
pijl, stijl, steil, geil, zeil, mijl
rotje, potje, slotje, zotje, kapotje
keukenmeid, tijd, spijt, altijd, strijd, nijd
champagne, campagne, Spanje, oranje, kastanje, franje
middernacht, kracht, gedacht, verwacht, gebracht, zacht
voornemen, problemen, systemen, extremen, zemen
januari, februari, safari, Ferrari, Atari, calamari
aftellen, bellen, bestellen, vertellen, spellen, rebellen
appelflap, stap, grap, kap, klap, trap
knallen, vallen, brallen, lallen, stallen, ballen
buren, uren, vuren, turen, sturen, kuren
kater, water, later, theater, krater, flater
zoenen, schoenen, miljoenen, citroenen, seizoenen
nieuwjaarsduik, buik, struik, gebruik, pruik, fuik
kruit, fluit, ruit, uit, buit, geluid
kou, vrouw, trouw, blauw, jou, gauw
brandweer, weer, meer, beer, sfeer, verkeer
loterij, blij, partij, voorbij, smeerlapperij, erbij`},
drank:{n:'Drank & kater',i:'🍺',aan:true,w:`
bier, kier, zwier, barbier, plezier, hier
wijn, pijn, brein, fijn, gordijn, venijn
kroeg, vroeg, genoeg, ploeg, sloeg, boeg
fles, les, mes, stress, succes, zes
dronken, gezonken, stonken, geklonken, vonken, ronken
glas, was, jas, pas, gras, plas
shotje, potje, spotje, motje, zotje
kotsen, klotsen, rotsen, botsen, hotsen
jenever, zever, lever, gever, wever, bever
kegel, regel, tegel, vlegel, egel, zegel
kan, man, plan, pan, Japan
dorst, worst, borst, vorst, gemorst
slok, sok, rok, klok, gok, bok
brak, zak, dak, gemak, smak, wrak
aspirine, benzine, machine, vitrine, cabine, latrine
lam, dam, ram, kam, stam, Amsterdam
tap, hap, snap, slap, map, grap
zuipen, kruipen, druipen, sluipen, stuipen
rosé, nee, mee, zee, thee, wc
barkruk, stuk, druk, geluk, ongeluk, ruk`},
feest:{n:'Huisfeestje',i:'🪩',aan:true,w:`
feest, beest, geweest, geest, meest, leest
beat, verdriet, biet, graniet, niet, piet
dansvloer, stoer, loer, ouwehoer, voer, moer
muziek, uniek, ziek, kliek, paniek, publiek
polonaise, mayonaise, malaise, française
dansen, kansen, sjansen, Fransen, glansen
huis, muis, kluis, buis, kruis, thuis
bank, stank, klank, slank, dank, plank
gast, kast, last, mast, vast, verrast
confetti, spaghetti, amaretti, libretti
slinger, vinger, springer, indringer, minnezinger
ballon, begon, zon, won, wagon, spon
hoedje, toetje, voetje, groetje, snoetje, goedje
buurvrouw, kabeljauw, flauw, snauw, klauw, miauw
plaat, straat, laat, gepraat, maat, soldaat
ruzie, illusie, conclusie, fusie, transfusie
wc-pot, kapot, bot, vlot, slot, genot
vloer, boer, snoer, broer, tour
soundcheck, gek, plek, drek, bek, trek`},
holland:{n:'Typisch Nederlands',i:'🌷',aan:true,w:`
fiets, niets, iets, zoiets
kaas, baas, haas, Sinterklaas, helaas, dwaas
tulp, hulp, gulp, schulp, stulp
molen, kolen, scholen, dolen, verscholen, Polen
klomp, lomp, pomp, stomp, romp
haring, paring, ervaring, verklaring, besparing, bedaring
dijk, gelijk, rijk, lijk, eik, praktijk
polder, zolder, kolder, bolder, folder
regen, tegen, zegen, wegen, verlegen, gekregen
trein, plein, klein, terrein, Berlijn, konijn
gracht, nacht, macht, wacht, jacht, vracht
koning, woning, honing, beloning, vertoning
Elfstedentocht, bocht, gezocht, vocht, verkocht, mocht
Feyenoord, moord, akkoord, woord, gestoord, noord
Ajax, relax, sax, fax, wax
strand, hand, krant, tand, olifant, brand
vlaai, lawaai, haai, kraai, saai, draai
chipkaart, paard, taart, baard, staart, vaart`},
eten:{n:'Snackbar & keuken',i:'🍟',aan:true,w:`
frikandel, snel, hotel, bel, rel, karamel
kroket, vet, bed, toilet, pet, servet
patat, kat, gat, schat, lat, stad
knoflooksaus, paus, kous, applaus
kip, chip, schip, strip, tip, wip
boterham, ham, tam, zwam, kwam, gram
soep, troep, groep, roep, poep, stoep
bitterbal, kwal, stal, geval, hal, tranendal
pannenkoek, boek, broek, doek, bezoek, vloek
ei, brij, zij, prei, wei, hij
bami, origami, tsunami, Miami, salami
garnaal, schaal, kabaal, normaal, verhaal, kanaal
uien, buien, luien, kruien, ruien
augurk, kurk, schurk, jurk, Turk, lurk
broodje, bootje, pootje, lootje, nootje, zootje
shoarma, karma, Parma, dharma
satéstok, blok, schok, kok, hok, brok
hagelslag, lach, verslag, gezag, dag`},
varken:{n:'Varkens & beesten',i:'🐷',aan:true,w:`
varken, parken, harken, Marken
krul, lul, flauwekul, nul, prul, sul
spek, trek, nek, drek, vlek, hek
snuit, huid, besluit, kruid, fruit, schuit
knor, tor, snor, schor, dor, mor
koe, boe, moe, toe, hoe, taboe
kuil, uil, vuil, muil, ruil, pruil
schaap, aap, slaap, raap, knaap, gaap
giraf, straf, graf, laf, gaf, maf
dinosaurus, thesaurus, Taurus, Centaurus
regenplas, ananas, matras, moeras, terras, kompas
geit, feit, meid, kwijt, majesteit, universiteit
kikker, dikker, knikker, tikker, strikker
kont, hond, mond, grond, stront, blond
gans, kans, dans, krans, glans, Frans
hooi, mooi, gooi, fooi, kooi, zooi`},
straat:{n:'Straat & rap',i:'🎤',aan:true,w:`
flow, show, bro, cadeau, niveau, stro
flex, seks, heks, ex, complex, reflex
money, honey, funny, sunny, bunny
skeer, eer, speer, heer, begeer, peer
chillen, billen, willen, verschillen, pillen, tillen
drip, trip, clip, flip, whip, strip
rapper, dapper, stapper, kapper, knapper, snapper
microfoon, zoon, troon, toon, schoon, cycloon
rijm, lijm, slijm, geheim
tekst, context, geflext, behekst, gerelaxt
diss, vis, mis, pis, gemis, begrafenis
politie, positie, conditie, ambitie, traditie, auditie
ketting, bezetting, besmetting, ontzetting
goud, koud, fout, zout, oud, hout
scooter, computer, shooter, router
baan, gaan, staan, banaan, maan, orgaan
beef, brief, dief, lief, creatief`},
vies:{n:'Vies & fout (18+)',i:'🔞',aan:false,w:`
scheet, zweet, heet, reet, eet, kreet
piemel, gewriemel, gefriemel, gekriemel
tieten, genieten, schieten, gieten, verdrieten
neuken, keuken, beuken, deuken, jeuken, spreuken
condoom, boom, droom, oom, stroom, astronoom
kreunen, steunen, leunen, dreunen, kleunen
pik, dik, schrik, stik, slik, tik
orgasme, sarcasme, enthousiasme, spasme
string, ding, ring, kring, ving, lieveling
bil, stil, wil, gril, pil, bril
diarree, soufflé, slee, tournee, fee, snee
swingen, springen, zingen, dwingen, dingen
kloten, poten, noten, sloten, genoten, blote
tong, sprong, jong, long, zong, gong
lust, kust, rust, gesust, bewust, gerust
naakt, gemaakt, geraakt, kwaakt, gehaakt, gestaakt
schaamhaar, sigaar, gitaar, raar, ooievaar, barbaar
drol, hol, bol, mol, tol, knol`},
werk:{n:'Kantoor',i:'🖨️',aan:false,w:`
kantoor, oor, spoor, koor, gehoor, majoor
collega, mega, vega, omega, bodega
printer, winter, splinter, sprinter
laptop, hiphop, flop, top, galop, shop
burn-out, black-out, scout, stout, fout
Teams, memes, streams, dreams
contract, intact, pact, exact, gepakt, gezakt
lunch, brunch, punch, crunch
automaat, kandidaat, advocaat, resultaat, tomaat, formaat
pensioen, seizoen, miljoen, citroen, kampioen, fatsoen
vakantie, garantie, instantie, substantie
promotie, emotie, commotie, devotie, notie
thuiswerken, merken, kerken, versterken, beperken
agenda, Brenda, hacienda, Glenda, legenda`},
liefde:{n:'Daten & exen',i:'💔',aan:false,w:`
liefde, geliefde, kliefde, griefde
hart, start, smart, apart, zwart, verward
zoen, doen, schoen, poen, groen, toen
kus, bus, dus, plus, zus, klus
Tinder, minder, hinder, vlinder, cilinder
scheiden, lijden, beiden, snijden, verleiden, weiden
jaloers, koers, boers, toers
schoonmoeder, broeder, loeder, voeder, behoeder
trouwen, bouwen, vrouwen, vertrouwen, mouwen
roos, boos, doos, eindeloos, broos, hopeloos
appen, happen, stappen, klappen, grappen, snappen
ghosten, toasten, roasten, oosten, troosten
date, vreet, spleet, planeet, compleet, secreet
relatie, natie, prestatie, reputatie, frustratie, variatie
knuffel, truffel, geschuffel, gesnuffel
romantiek, antiek, tragiek, techniek, fabriek
blind, kind, wind, lint, bemint, begint`},
lastig:{n:'Lange woorden',i:'🧠',aan:false,w:`
ontlasting, betasting, aantasting, belasting
ambulancedienst, verdienst, inlichtingendienst, eredienst, nachtdienst
alcoholist, journalist, optimist, specialist, vergist, kapitalist
administratie, demonstratie, concentratie, hallucinatie, constipatie, reïncarnatie
controleren, hallucineren, reserveren, fantaseren, deserteren, masseren
kilometerteller, propeller, bestseller, sneller, opsteller
oliebollenkraam, bekwaam, naam, onaangenaam, raam
vuurwerkverbod, complot, marmot, gebod, schavot
elektriciteit, realiteit, kwaliteit, identiteit, nationaliteit
kettingreactie, actie, fractie, transactie, attractie, redactie
rijksoverheid, gezelligheid, dronkenheid, gelegenheid, werkelijkheid
burgerservicenummer, drummer, hummer, slummer
teruggave, slaven, graven, haven, draven, beschaven
crematorium, auditorium, moratorium, sanatorium, laboratorium
psycholoog, regenboog, hoog, droog, bedroog, ellenboog`},
onmogelijk:{n:'Rijmt nergens op',i:'🤡',aan:false,los:true,w:`
herfst
twaalf
wulps
kwarts
pinksteren
paprika
rolmops
pinguïn
orgel
shampoo
weduwe
aardbei
kapsalon
sinaasappel
asperge
hersens
oksel
lantaarn
opa
kiwi
zebra
sperzieboon
badeend
tandarts
gemeentehuis
vaatwasser
rotonde
wasknijper
kerstboom
parkeerschijf`},
};

// Plaatjes voor de Plaatjescontrole: elke regel rijmt
const PLAATJES = `
🍺 bier|🐂 stier|4️⃣ vier|📄 papier|🐜 mier
🐈 kat|🐀 rat|🍟 patat|🕳️ gat|🌆 stad
🏠 huis|🐭 muis|✝️ kruis|📺 buis
🦶 voet|🎩 hoed|🩸 bloed|🍬 zoet
🦴 been|🪨 steen|1️⃣ één
🌹 roos|📦 doos|😠 boos
🐄 koe|👻 boe|😩 moe
👄 mond|🐶 hond|🍑 kont|⚪ rond
🐖 zwijn|🍷 wijn|🚂 trein|🐇 konijn
🔥 vuur|⏰ uur|🧱 muur|🍋 zuur
🌙 maan|🦢 zwaan|🐓 haan|🍌 banaan|🚰 kraan
🐑 schaap|🐒 aap|😴 slaap
🧀 kaas|👨‍💼 baas|🐰 haas|🏺 vaas|🎅 Klaas
🐻 beer|🪶 veer|⛈️ weer|🤵 heer
🌳 boom|💭 droom|♨️ stoom|🥛 room
👑 kroon|📱 telefoon|🫘 boon|🎵 toon
🚪 deur|👃 geur|🎨 kleur
🧦 sok|👗 rok|🕰️ klok|👨‍🍳 kok
✋ hand|🏖️ strand|🔥 brand|🦷 tand|🐘 olifant|📰 krant
👂 oor|🎶 koor|🛤️ spoor
🐔 kip|👄 lip|🍟 chip|🚢 schip
🍰 taart|🐴 paard|🧔 baard|🗺️ kaart
✂️ schaar|🚬 sigaar|🎸 gitaar|💇 haar
🌊 zee|☕ thee|🧚 fee|2️⃣ twee|🚽 wc
🦵 knie|3️⃣ drie|🧞 genie|🎿 ski`.trim().split('\n').map(r=>r.split('|').map(x=>{const k=x.indexOf(' ');return{e:x.slice(0,k),w:x.slice(k+1)}}));

// Opdrachten die halverwege binnenkomen
const CHALLENGES = [
'Vanaf nu alleen nog fluisteren','Rap verder met een Limburgs accent','Rap verder als Peppa','Knor na elke regel','Houd je neus dicht','Rap met je tong uit je mond',
'Rap tegen de lamp','Rap alsof je een voicemail inspreekt','Elke zin begint met "Yo moeder"','Doe de rest op je knieën','Kijk je tegenstander recht aan',
'Rap als een boze buurman','Zeg na elke regel "no scope"','Rap alsof je bijna moet niezen','Gebruik de naam van de gastheer','Beledig een meubelstuk',
'Rap in de derde persoon','Rap in slow motion','Doe er een dansje bij','Rap met een Vlaams accent','Rap alsof je net wakker bent','Alleen nog hoge stem',
'Alleen nog lage stem','Rap over je linkerschoen','Houd je handen op je hoofd','Rap alsof je een geheim vertelt','Rap een liefdesverklaring aan een oliebol','Schreeuw elk rijmwoord',
'Rap alsof je bij de drive-through staat','Rap met een Twents accent','Bedank iemand in elke regel','Rap alsof je huilt','Wijs steeds iemand anders aan','Rap als een sportcommentator',
'Doe alsof je op een skateboard staat','Rap als een eindbaas'];

const BOETES = {
slok:['1 slok','2 slokken','3 slokken','Deel 2 slokken uit','Ad fundum, water mag ook','1 slok, met pink omhoog'],
opdracht:['Haal voor iedereen iets te drinken','Doe 10 squats','Knor als een varken tot de volgende ronde','Zing het Wilhelmus, eerste regel','Zeg sorry tegen Papa Big','Geef de winnaar een massage van 10 seconden','Praat tot de volgende ronde als een ridder','Loop een rondje als giraf','Draag je trui achterstevoren'],
oliebol:['1 oliebol','1 oliebol, zonder handen','Een halve appelflap','Veeg poedersuiker op je neus','Voer iemand een oliebol'],
};
const OORDELEN = ['Papa Big snapte er niks van, maar vond het prachtig.','Peppa was te druk met dansen en riep maar wat.','George was de enige die oplette. Hij is vier.','De giraf keek eroverheen. Letterlijk.','Beslist met een muntje. Het muntje is nu kwijt.','De verliezer keek naar de grond. Dan weet je genoeg.','Deze uitslag is bepaald met zeven bier op.','Het rijm was matig. De rest was erger.','Papa Big hoorde "bier" en had meteen een winnaar.','Niemand luisterde naar de tekst. Er is naar de schoenen gekeken.'];
const STEMPELS = ['MVP','Headshot','GG EZ','Pwned','Flawless','360 no scope'];

// ---- rijmklank: grove Nederlandse uitspraak, voor zoeken en controle ----
const UITZ={tv:'E',cd:'E',wc:'E',skaten:'Et@',rail:'El',mail:'El',sniper:'Yp@r',halfpipe:'Yp',type:'Yp',hype:'Yp',skype:'Yp',cheaten:'It@',hacken:'ek@',game:'Em',claim:'Em',frame:'Em',fame:'Em',ollie:'oli',lolly:'oli',molly:'oli',trolley:'oli',highscore:'Or',scheten:'Et@',skateboard:'ort',toetsenbord:'ort',rosé:'E',frikandel:'el',hotel:'el',karamel:'el',beat:'It',beef:'If',date:'Et',computer:'7t@r',router:'7t@r',scooter:'7t@r',shooter:'7t@r',succes:'es',teams:'Ims',memes:'Ims',streams:'Ims',dreams:'Ims',ghosten:'Ost@',toasten:'Ost@',roasten:'Ost@',gerelaxt:'ekst',relax:'aks',champagne:'anj@',campagne:'anj@'};
function rijmklank(woord){
 const u0=UITZ[woord.toLowerCase()];if(u0)return u0;
 let s=woord.toLowerCase().replace(/x/g,'ks').replace(/eau$|ow$/,'oo').replace(/é|ê|è(?=$)/g,'ee').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z]/g,'');
 s=s.replace(/tie$/,'sie').replace(/heid$/,'heit').replace(/(?<=[a-z]{3})(?<!ge)lijk$/,'l@k').replace(/aai/g,'1').replace(/ooi/g,'2').replace(/oei/g,'3').replace(/ieuw/g,'4').replace(/eeuw/g,'5')
  .replace(/auw|ouw|au|ou/g,'W').replace(/ij|ei/g,'Y').replace(/ui/g,'U').replace(/eu/g,'Q').replace(/oe/g,'7').replace(/ie/g,'I').replace(/aa/g,'A').replace(/oo/g,'O').replace(/ee/g,'E').replace(/uu/g,'8')
  .replace(/sch/g,'sx').replace(/ch/g,'x').replace(/ck/g,'k').replace(/c(?=[eiyIEY])/g,'s').replace(/c/g,'k').replace(/qu/g,'kw').replace(/ph/g,'f').replace(/y/g,'I').replace(/nk/g,'Nk').replace(/ng/g,'N');
 const L={a:'A',e:'E',i:'I',o:'O',u:'8'},V='aeiouAEIOUWYQ@12345678';
 let u='';for(let k=0;k<s.length;k++){const c=s[k],n=s[k+1],m=s[k+2];if('aeiou'.includes(c)&&((!n&&c!=='e')||(n&&!V.includes(n)&&m&&V.includes(m))))u+=L[c];else u+=c}
 u=u.replace(/([^aeiouAEIOUWYQ@1-8])\1/g,'$1').replace(/[Ee](n|r|l|m|s|)$/,(m,p,o,h)=>[...h.slice(0,o)].some(c=>V.includes(c))&&!(m[0]==='E'&&/ee[nrlms]?$/.test(woord.toLowerCase()))&&!/é/.test(woord)?'@'+(p==='n'?'':p):m);
 u=u.replace(/d$/,'t').replace(/b$/,'p').replace(/g$/,'x').replace(/v$/,'f').replace(/z$/,'s').replace(/dt$/,'t').replace(/tt$/,'t');
 let k=u.length-1;while(k>=0&&!('aeiouAEIOUWYQ12345678'.includes(u[k])))k--;return k<0?u:u.slice(k)}

const groepen=(id)=>PAKKETTEN[id].w.trim().split('\n').map(r=>r.split(',').map(x=>x.trim()).filter(Boolean));
function zoekRijm(q){q=q.trim();if(!q)return[];const l=q.toLowerCase(),uit=new Set();
 for(const id in PAKKETTEN)if(!PAKKETTEN[id].los)for(const g of groepen(id))if(g.some(w=>w.toLowerCase()===l))g.forEach(w=>uit.add(w));
 const k=rijmklank(q);for(const id in PAKKETTEN)if(!PAKKETTEN[id].los)for(const g of groepen(id))for(const w of g)if(rijmklank(w)===k)uit.add(w);
 for(const w of[...uit])if(w.toLowerCase()===l)uit.delete(w);return[...uit]}
if(typeof module!=='undefined')module.exports={PAKKETTEN,PLAATJES,rijmklank,groepen,zoekRijm};
