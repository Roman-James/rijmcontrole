// Pagina's, instellingen en opstarten
const SNUIT='<svg viewBox="0 0 48 40" fill="#fff" aria-hidden="true"><path d="M8 3 16 12 6 16ZM40 3 32 12 42 16Z"/><ellipse cx="24" cy="24" rx="20" ry="14"/><ellipse cx="17" cy="24" rx="4" ry="6" fill="#154273"/><ellipse cx="31" cy="24" rx="4" ry="6" fill="#154273"/></svg>';
const rustig=matchMedia('(prefers-reduced-motion: reduce)').matches;
const STAND={vorm:'battle',spelers:[{n:'Speler 1',p:'peppa'},{n:'Speler 2',p:'papa'}],beat:'eigen:truepros',wissel:true,pakketten:Object.keys(PAKKETTEN).filter(k=>PAKKETTEN[k].aan),eigen:'',alleenEigen:false,namen:false,bpl:1,regels:4,rondes:2,schema:'paar',zicht:'blok',zelfde:false,jury:'kies',heffing:1,boete:'slok',gek:rustig?0:1,stem:true,lipsync:false,volume:.8};
window.S={...STAND,...opslag.lees('rijmcontrole-1',{})};
// oude stand (twee maten per regel) eenmalig omzetten naar vier blokjes op vier tellen
if(!opslag.lees('rijm-blokjes',0)){S.bpl=1;opslag.zet('rijm-blokjes',1)}
if(!Muziek.info(S.beat)&&!S.beat?.startsWith('mp3:'))S.beat=STAND.beat;
S.spelers=(S.spelers||[]).filter(p=>p&&POPPEN[p.p]);if(!S.spelers.length)S.spelers=structuredClone(STAND.spelers);
const bewaar=()=>opslag.zet('rijmcontrole-1',S);Muziek.volume=S.volume;
const VORMEN={
battle:{n:'1 tegen 1',o:'Bezwaar en beroep',t:'Twee rappers, om de beurt. Het publiek wijst een winnaar aan. Met meer spelers blijft de winnaar staan.',min:2,max:16,i:'<path d="M6 12h14v18H6zM28 12h14v18H28zM20 21h8M10 38h6M32 38h6"/>'},
toernooi:{n:'Toernooi',o:'Landelijke rijmcontrole',t:'Een afvalschema tot er één rijmkampioen over is. Werkt met elk aantal van 3 tot 16.',min:3,max:16,i:'<path d="M6 8h10v10H6M6 30h10V18M16 18h10v12h16M26 30v0"/><circle cx="38" cy="30" r="6"/>'},
vrij:{n:'Freestyle',o:'Vrije aangifte',t:'Geen winnaar, geen einde. De beat loopt door en de microfoon gaat rond.',min:1,max:16,i:'<rect x="17" y="5" width="14" height="22" rx="7"/><path d="M10 20c0 18 28 18 28 0M24 34v9M16 43h16"/>'},
keten:{n:'Afvalrace',o:'Ketenaansprakelijkheid',t:'Eén woord, de kring rond. Wie niet op tijd rijmt verliest een leven. Het gaat steeds sneller.',min:2,max:16,i:'<circle cx="24" cy="24" r="17"/><path d="M24 12v12l9 5"/>'},
plaatjes:{n:'Plaatjes',o:'Zeg het op de beat',t:'Acht plaatjes, acht tellen. Zeg op elke tel wat u ziet. Alles rijmt, dus uw tong raakt in de knoop.',min:1,max:16,i:'<rect x="6" y="8" width="15" height="13"/><rect x="27" y="8" width="15" height="13"/><rect x="6" y="27" width="15" height="13"/><path d="M30 33l4 4 8-9"/>'}};
const icoon=i=>`<svg viewBox="0 0 48 48" class="ic" aria-hidden="true">${i}</svg>`;
const portret=(p,extra='')=>`<canvas class="portret" data-pop="${p}" ${extra} width="160" height="160"></canvas>`;
function verfPortretten(e=document){$$('canvas[data-pop]',e).forEach((c,i)=>{const g=c.getContext('2d'),p=POPPEN[c.dataset.pop],k=160/(p.kop[1]*2.35);g.clearRect(0,0,160,160);g.save();g.beginPath();g.rect(0,0,160,160);g.clip();tekenPop(g,{pop:c.dataset.pop,dans:0,tel:.5,bek:c.dataset.bek?.6:0},80+(p.mid-p.kop[0])*k,88+(p.grond-p.kop[1])*k,p.grond*k);g.restore()})}
function melding(t){const m=$('#melding');m.textContent=t;m.hidden=false;clearTimeout(m.t);m.t=setTimeout(()=>m.hidden=true,6000)}Muziek.melding=melding;

const seg=(k,l)=>`<div class="seg" role="group">${l.map(([v,t])=>`<button type="button" data-zet="${k}" data-v='${JSON.stringify(v)}' aria-pressed="${S[k]===v}">${t}</button>`).join('')}</div>`;
const rij=(t,sub,k,l)=>`<div class="optie"><div><b>${t}</b><small>${sub}</small></div>${seg(k,l)}</div>`;
const vink=(k,t,sub='')=>`<label class="vink"><input type="checkbox" data-vink="${k}" ${S[k]?'checked':''}><span><b>${t}</b>${sub?`<small>${sub}</small>`:''}</span></label>`;
const beatNaam=()=>{const b=Muziek.info(S.beat);return b?b.n:'True Pros'};
const woordTal=()=>S.pakketten.reduce((a,k)=>a+(PAKKETTEN[k]?groepen(k).flat().length:0),0)+S.eigen.split(/[\n,;]/).filter(x=>x.trim()).length;
function duur(){const b=Muziek.info(S.beat)?.bpm||92,maat=240/b,n=S.spelers.length,v=S.regels*S.bpl*maat,m=S.rondes*2*v+2*maat+15;const s={battle:m,toernooi:(n-1)*(m+12)+2*v,keten:n*45,plaatjes:n*60}[S.vorm];return s?`ongeveer ${s<90?Math.round(s/10)*10+' seconden':Math.round(s/60)+' minuten'}`:'net zo lang als u wilt'}
const mag=()=>{const v=VORMEN[S.vorm],n=S.spelers.filter(p=>p.n.trim()).length;return n<v.min?`Voor ${v.n.toLowerCase()} zijn minstens ${getal(v.min)} spelers nodig.`:''};

let pag='home',held,heldRaf;
const kopHtml=()=>`<header><div class="top"><div class="lint">${SNUIT}</div><span>Beschonkendienst</span></div>
<nav class="nav"><div class="in"><button data-ga="home">Home</button><button data-ga="spelers">Spelers</button><button data-ga="beats">Beats</button><button data-ga="woorden">Woorden</button><button data-ga="regels">Regels</button><button data-ga="dossier">Dossier</button><i></i><button data-doe="snuit" class="inlog">Inloggen met SnuitID</button><button data-doe="vol">Volledig scherm</button></div></nav></header>`;
const voetHtml=()=>`<footer><div class="in"><div><b>Beschonkendienst</b><p>Leuker kunnen we het niet maken. Wel harder.</p></div><div><b>Goed om te weten</b><p>Dit is een parodie en geen site van de overheid. We vragen nergens om gegevens. Namen, woorden en uitslagen blijven op dit apparaat.</p></div><div><b>Vannacht</b><p>Drink ook water. Wie gedronken heeft, rijdt niet. Vuurwerk en freestylen gaan slecht samen.</p></div></div></footer>`;
function home(){return `${kopHtml()}<main>
<section class="held"><canvas></canvas><div class="in"><h1>Rijmcontrole</h1><p>U heeft tot middernacht om te rijmen.</p>
<form class="zoek" data-form="zoek"><label for="zoek">Waar rijmt u op?</label><div><input id="zoek" type="text" autocomplete="off" placeholder="Bijvoorbeeld: oliebol"><button class="knop">Zoeken</button></div><div class="vondst" aria-live="polite"></div></form></div></section>
<section class="in vormen">${Object.entries(VORMEN).map(([k,v])=>`<button data-vorm="${k}">${icoon(v.i)}<b>${v.n}</b><small>${v.o}</small><span>${v.t}</span></button>`).join('')}</section>
<section class="in tweeluik"><div class="blok"><h2>Direct rijmen</h2><p>Geen zin in formulieren? Het varken kiest een beat en u begint gewoon.</p><button class="knop" data-doe="direct">Begin nu</button></div>
<div class="blok licht"><h2>Uw gegevens</h2><dl class="gegevens"><dt>Spelers</dt><dd>${S.spelers.map(p=>esc(p.n)).join(', ')}</dd><dt>Beat</dt><dd>${esc(beatNaam())}${S.wissel?', daarna steeds een andere':''}</dd><dt>Woorden</dt><dd>${woordTal()} woorden in ${S.pakketten.length} pakketten</dd><dt>Waanzin</dt><dd>${['Ambtelijk','Vrijmibo','Helemaal van het padje'][S.gek]}</dd></dl><button class="wit" data-ga="spelers">Alles aanpassen</button></div></section>
</main>${voetHtml()}`}
function aangifte(){const v=VORMEN[S.vorm];return `${kopHtml()}<main class="in aangifte"><p class="kruimel"><button data-ga="home">Home</button> › Aangifte doen</p><h1>Aangifte doen</h1>
<div class="tabs" role="group" aria-label="Spelvorm">${Object.entries(VORMEN).map(([k,x])=>`<button data-kiesvorm="${k}" aria-pressed="${k===S.vorm}">${icoon(x.i)}${x.n}</button>`).join('')}</div><p class="intro">${v.t}</p>
<section id="spelers"><h2>Spelers</h2><p>Klik op een kop om een ander dier te worden.</p><div class="spelers">${S.spelers.map((p,i)=>`<div style="--k:${POPPEN[p.p].kleur}"><button class="kopknop" data-pop-wissel="${i}" title="Ander dier">${portret(p.p)}</button><input type="text" aria-label="Naam speler ${i+1}" data-naam="${i}" maxlength="18" value="${esc(p.n)}"><button class="weg" data-weg="${i}" aria-label="${esc(p.n)} verwijderen" ${S.spelers.length<2?'disabled':''}>×</button></div>`).join('')}${S.spelers.length<16?'<button class="erbij" data-doe="erbij">+ Speler toevoegen</button>':''}</div></section>
<section id="beats"><h2>Beat</h2>${vink('wissel','Na elke partij een andere beat','De eerste kiest u hieronder zelf, daarna kiest het varken er een van dezelfde soort. Van YouTube alleen nummers die al een keer zijn ingetikt.')}${beatsHtml()}</section>
<section id="woorden"><h2>Woorden</h2><div class="pakketten">${Object.entries(PAKKETTEN).map(([k,p])=>`<button data-pakket="${k}" aria-pressed="${S.pakketten.includes(k)}"><em>${pictogram(p.i)}</em><b>${p.n}</b><small>${groepen(k).flat().length} woorden</small></button>`).join('')}</div>
<div class="eigen"><label for="eigen"><b>Eigen woorden</b><small>Eén rijmgroep per regel, met komma's ertussen. Eén los woord mag ook, dan zoeken wij er rijm bij.</small></label><textarea id="eigen" rows="6" placeholder="Henk, slenk, flapdrol&#10;Marieke, schmieke, fabrieken&#10;hangmat">${esc(S.eigen)}</textarea><div class="rij"><button class="wit" data-doe="link">Kopieer link met deze woorden</button></div>${vink('alleenEigen','Alleen mijn eigen woorden')}${vink('namen','Laat ook op de namen van spelers rijmen')}</div></section>
<section id="regels"><h2>Regels</h2>
${rij('Tempo','Elke regel is vier blokjes, het woord valt op het vierde. Normaal is één blokje per tel.','bpl',[[2,'Rustig'],[1,'Normaal'],[.5,'Onverantwoord']])}
${rij('Regels per beurt','','regels',[[4,'4'],[8,'8'],[16,'16']])}
${rij('Rondes per partij','In de finale komt er één bij.','rondes',[[1,'1'],[2,'2'],[3,'3'],[4,'4']])}
${rij('Rijmschema','Welke regels op elkaar moeten rijmen.','schema',[['paar','Paren'],['kwart','Vier op rij'],['om','Om en om'],['zelf','Zelf aanvullen'],['los','Chaos']])}
${rij('Woord verschijnt','Hoe later, hoe moeilijker.','zicht',[['blok','Per vier'],['regel','Per regel'],['laat','Op het laatst']])}
${rij('Wie bepaalt de winnaar','Applaus meet met de microfoon. Het geluid blijft op dit apparaat.','jury',[['kies','Publiek'],['applaus','Applausmeter'],['varken','De varkens']])}
${rij('Naheffingen','Rare opdrachten midden in uw couplet.','heffing',[[0,'Uit'],[1,'Soms'],[2,'Altijd']])}
${rij('Boete voor de verliezer','','boete',[['slok','Slokken'],['opdracht','Opdracht'],['oliebol','Oliebol'],['geen','Geen']])}
${rij('Waanzin','Het hoogste niveau heeft veel beweging en onverwachte koppen.','gek',[[0,'Ambtelijk'],[1,'Vrijmibo'],[2,'Van het padje']])}
<div class="optie"><div><b>Volume</b><small></small></div><input type="range" min="0" max="1" step=".05" value="${S.volume}" data-volume aria-label="Volume"></div>
${vink('zelfde','Beide rappers krijgen dezelfde woorden')}${vink('stem','Omroepstem',stemNl?(stemNl.localService?'Leest namen en boetes voor.':'Leest namen en boetes voor met de onlinestem van uw browser.'):'Deze browser heeft geen Nederlandse stem.')}${vink('lipsync','Varkens rappen mee met uw stem','Gebruikt de microfoon om de bek te bewegen.')}</section>
</main><div class="onderbalk"><div class="in"><p><b>${v.n}</b><span class="duur"></span></p><button class="knop" data-doe="start">Ondertekenen en beginnen</button></div></div>${voetHtml()}`}
function beatsHtml(){const l=opslag.lees('rijm-links',[]),r=(s,n,a,b,x='')=>`<li class="${S.beat===s?'aan':''}"><button class="kiesbeat" data-beat="${s}" aria-pressed="${S.beat===s}"><b>${esc(n)}</b><small>${esc(a)}</small></button><span class="bpm">${b?Math.round(b):'?'} bpm</span>${x}<button class="luister" data-luister="${s}" aria-label="Luister naar ${esc(n)}">▶</button></li>`;const wegk=s=>`<button class="luister" data-beatweg="${s}" aria-label="Verwijderen">×</button>`;
 return `<div class="beatkol"><div><h3>Klaar om te spelen</h3><p>Echte beats van echte producers. Lopen meteen op de tel, zonder intikken.</p><ul class="beats">${BEATS.map(b=>r('eigen:'+b.id,b.n,b.s,b.bpm)).join('')}</ul></div>
<div><h3>Uw eigen mp3's</h3><p>Sleep ze hierheen, zoveel u wilt. Het spel zoekt zelf de tel. Ze blijven op deze computer.</p><label class="wit bestand">Mp3's kiezen<input type="file" accept="audio/*" multiple data-mp3></label><ul class="beats">${Muziek.bestanden.map(b=>r('mp3:'+b.id,b.n,'Eigen mp3',b.bpm,wegk('mp3:'+b.id))).join('')}</ul></div>
<div><h3>Via YouTube</h3><p>Hier moet u de eerste keer wel vier tellen meetikken. Liever niet? Gebruik een mp3.</p><form data-form="yt" class="ytlink"><input type="text" id="yturl" placeholder="YouTube-link" aria-label="YouTube-link"><button class="wit">Toevoegen</button></form><ul class="beats">${l.map(b=>r('yt:'+b.id,b.n,b.a,b.bpm,wegk('yt:'+b.id))).join('')}${BEKEND.map(b=>r('yt:'+b.id,b.n,b.a,b.bpm)).join('')}</ul></div></div>`}
function dossier(){const d=Object.entries(opslag.lees('rijm-dossier',{})).sort((a,b)=>b[1].w-a[1].w||a[1].v-b[1].v);return `${kopHtml()}<main class="in aangifte"><p class="kruimel"><button data-ga="home">Home</button> › Dossier</p><h1>Dossier</h1>${d.length?`<table><tr><th>Naam</th><th>Gewonnen</th><th>Verloren</th></tr>${d.map(([n,x])=>`<tr><td>${esc(n)}</td><td>${x.w}</td><td>${x.v}</td></tr>`).join('')}</table><p><button class="wit" data-doe="wis">Dossier vernietigen</button></p>`:'<p>Er is nog niemand veroordeeld. Speel een partij, dan komt de uitslag hier te staan.</p><p><button class="knop" data-ga="home">Naar de spelvormen</button></p>'}</main>${voetHtml()}`}

function toon(p,anker){pag=p;cancelAnimationFrame(heldRaf);const e=$('#pagina'),y=scrollY;e.innerHTML=({home,aangifte,dossier})[p]();verfPortretten(e);ververs();if(p==='home')heldStart();if(anker)$('#'+anker)?.scrollIntoView({block:'start'});else if(anker===null)scrollTo(0,y);else scrollTo(0,0)}
function ververs(){const m=mag(),d=$('.duur');if(d)d.textContent=m||`Duurt ${duur()}.`;const b=$('[data-doe=start]');if(b)b.disabled=!!m;bewaar()}
function heldStart(){const c=$('.held canvas');held=new Podium(c,innerWidth>=760?.55:2,true);held.gek=Math.min(1,S.gek);held.acteurs=[{pop:'giraf',x:.6,y:.94,h:.8,hoed:'punt',seed:2},{pop:'papa',x:.76,y:1,h:.92,ketting:1,hoed:'pet',goud:1},{pop:'peppa',x:.93,y:1.02,h:.76,bril:1,ketting:1,seed:1},{pop:'george',x:.665,y:1.02,h:.44,hoed:'kroon',seed:3}];
 const smal=()=>{if(innerWidth<760)held.acteurs.forEach((a,i)=>{a.x=[.2,.5,.84,.68][i];a.h=[.5,.58,.48,.28][i];a.y=1})};smal();let v=performance.now();const lus=n=>{if(pag!=='home'||Toneel.aan)return;heldRaf=requestAnimationFrame(lus);const dt=Math.min(.1,(n-v)/1000);v=n;const sp=!!Muziek.nu;for(const a of held.acteurs){if(a.porre>0)a.porre-=dt*1.5;a.bek=Math.max(0,a.porre||0,sp?rapBek(Muziek.beat(),a.seed||0)*.7:0)}held.teken(sp?Muziek.beat():n/1000*1.3,dt,sp)};if(rustig){platenKlaar.then(()=>held.teken(.5,0,false))}else heldRaf=requestAnimationFrame(lus);
 c.onpointerdown=e=>{const a=held.raak(e.clientX,e.clientY);if(a){Muziek.wek();sfx('knor',{f:95*POPPEN[a.pop].stem});a.porre=1}}}

async function startSpel(vorm=S.vorm,sleutel=S.beat){Muziek.wek();S.spelers.forEach((p,i)=>p.n=p.n.trim()||`Speler ${i+1}`);bewaar();if(S.lipsync&&!await Mic.aan()){S.lipsync=false;melding('Geen microfoon gevonden. De varkens verzinnen zelf iets.')}
 if(S.gek){const e=$('#pagina');e.classList.add('instort');$$('header,main>*,main>section>*,.spelers>div,.onderbalk',e).forEach(x=>{x.style.setProperty('--x',(Math.random()*60-30)+'vw');x.style.setProperty('--r',(Math.random()*120-60)+'deg');x.style.setProperty('--d',Math.random()*.25+'s')});sfx('gil',{m:74});await wacht(800);e.classList.remove('instort')}
 $('#pagina').hidden=true;const ok=await Toneel.open(sleutel);if(ok)await Vormen[vorm]()}
function stopSpel(){if(!Toneel.aan)return;Toneel.sluit();$('#pagina').hidden=false;toon(pag==='dossier'?'home':pag)}
function luister(s,b){if(Muziek.nu?.sleutel===s||b.classList.contains('bezig')){Muziek.stop();$$('.luister.bezig').forEach(x=>{x.classList.remove('bezig');x.textContent='▶'});return}$$('.luister.bezig').forEach(x=>{x.classList.remove('bezig');x.textContent='▶'});b.classList.add('bezig');b.textContent='■';Muziek.start(s)}
const ytId=u=>(u.match(/(?:v=|youtu\.be\/|shorts\/|embed\/|live\/)([\w-]{11})/)||u.trim().match(/^([\w-]{11})$/)||[])[1];

document.addEventListener('click',async e=>{const b=e.target.closest('button');if(!b||b.closest('#toneel'))return;const d=b.dataset;
 if(d.ga){if(d.ga==='home'||d.ga==='dossier')toon(d.ga);else if(pag==='aangifte')$('#'+d.ga).scrollIntoView({block:'start',behavior:rustig?'auto':'smooth'});else toon('aangifte',d.ga)}
 else if(d.vorm){S.vorm=d.vorm;while(S.spelers.length<VORMEN[d.vorm].min)erbij();toon('aangifte')}
 else if(d.kiesvorm){S.vorm=d.kiesvorm;while(S.spelers.length<VORMEN[d.kiesvorm].min)erbij();toon('aangifte',null)}
 else if(d.zet){S[d.zet]=JSON.parse(d.v);$$(`[data-zet="${d.zet}"]`).forEach(x=>x.setAttribute('aria-pressed',x===b));ververs()}
 else if(d.popWissel){const p=S.spelers[d.popWissel];p.p=POPLIJST[(POPLIJST.indexOf(p.p)+1)%POPLIJST.length];const c=$('canvas',b);c.dataset.pop=p.p;b.parentElement.style.setProperty('--k',POPPEN[p.p].kleur);verfPortretten(b);Muziek.wek();sfx('knor',{f:95*POPPEN[p.p].stem,kort:1});ververs()}
 else if(d.weg){S.spelers.splice(+d.weg,1);toon('aangifte',null)}
 else if(d.pakket){const i=S.pakketten.indexOf(d.pakket);i<0?S.pakketten.push(d.pakket):S.pakketten.splice(i,1);b.setAttribute('aria-pressed',i<0);ververs()}
 else if(d.beat){S.beat=d.beat;$$('.beats li').forEach(l=>{const a=$('.kiesbeat',l),z=a.dataset.beat===d.beat;l.classList.toggle('aan',z);a.setAttribute('aria-pressed',z)});ververs()}
 else if(d.luister)luister(d.luister,b);
 else if(d.beatweg){const[s,id]=d.beatweg.split(':');if(s==='mp3'){Muziek.bestanden=Muziek.bestanden.filter(x=>x.id!==id);kluis.weg(id).catch(()=>{})}else opslag.zet('rijm-links',opslag.lees('rijm-links',[]).filter(x=>x.id!==id));if(S.beat===d.beatweg)S.beat='eigen:truepros';toon('aangifte',null)}
 else if(d.doe)({erbij(){erbij();toon('aangifte',null);$$('[data-naam]').at(-1)?.select()},start:()=>startSpel(),direct(){startSpel('vrij','eigen:'+kies(BEATS).id)},
  vol(){document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen?.().catch(()=>{})},wis(){opslag.zet('rijm-dossier',{});toon('dossier')},
  snuit(){Muziek.wek();sfx('gil');const v=$('#venster');v.innerHTML=`<img src="img/pluis.webp" alt="Een pluizig varken van heel dichtbij"><div><h2>Welkom terug</h2><p>U bent herkend aan uw snuit. Een wachtwoord is niet nodig, wij waren al binnen.</p><button class="knop" data-doe="dicht">Oké</button></div>`;v.showModal()},dicht(){$('#venster').close()},
  async link(){const h=new URL(location.href);h.hash='w='+encodeURIComponent(S.eigen);try{await navigator.clipboard.writeText(h.href);melding('Link gekopieerd. Wie hem opent krijgt deze woorden erbij.')}catch{prompt('Kopieer deze link',h.href)}}})[d.doe]?.()});
function zetVolume(x){S.volume=x;Muziek.zetVolume(x);bewaar();$$('[data-volume]').forEach(e=>e.value=x);$('.volume')?.classList.toggle('uit',!x)}
function erbij(){if(S.spelers.length>=16)return;const n=S.spelers.length;S.spelers.push({n:`Speler ${n+1}`,p:POPLIJST[(n+1)%4]})}
document.addEventListener('input',e=>{const t=e.target,d=t.dataset;if(d.naam!=null){S.spelers[d.naam].n=t.value;ververs()}else if(t.id==='eigen'){S.eigen=t.value;ververs()}else if('volume'in d){zetVolume(+t.value)}else if(t.id==='zoek')zoeken(t.value)});
document.addEventListener('focusin',e=>{if(e.target.dataset?.naam!=null&&/^Speler \d+$/.test(e.target.value))e.target.select()});
document.addEventListener('change',async e=>{const t=e.target,d=t.dataset;if('volume'in d)t.blur();if(d.vink){S[d.vink]=t.checked;ververs()}else if('mp3'in d)mp3Erbij(t.files)});
async function mp3Erbij(l){const f=[...l].filter(x=>/^audio\//.test(x.type)||/\.(mp3|m4a|wav|ogg|flac)$/i.test(x.name));if(!f.length)return melding('Dat zijn geen muziekbestanden.');let goed,k=0;for(const x of f){melding(`Tel zoeken, ${++k} van ${f.length}: ${x.name}`);try{goed=await Muziek.voegToe(x)}catch{melding(`${x.name} kan niet worden gelezen.`)}}if(goed){S.beat='mp3:'+goed.id;bewaar();toon('aangifte','beats');melding(`${k===1?goed.n+' staat':'Uw nummers staan'} klaar. Loopt er een toch naast de tel, gebruik dan "tel" bovenin tijdens het spelen. Dat wordt onthouden.`)}}
document.addEventListener('dragover',e=>{if(!Toneel.aan&&e.dataTransfer?.types.includes('Files'))e.preventDefault()});
document.addEventListener('drop',e=>{if(Toneel.aan||!e.dataTransfer?.files.length)return;e.preventDefault();mp3Erbij(e.dataTransfer.files)});
document.addEventListener('submit',e=>{e.preventDefault();const f=e.target.dataset.form;if(f==='zoek')zoeken($('#zoek').value,true);if(f==='yt'){const id=ytId($('#yturl').value);if(!id)return melding('Dit is geen YouTube-link.');const l=opslag.lees('rijm-links',[]);if(!l.some(x=>x.id===id))l.push({id,n:'YouTube '+id,a:'Eigen link',bpm:null,yt:[id]});opslag.zet('rijm-links',l);S.beat='yt:'+id;toon('aangifte',null)}});
function zoeken(q,echt){const v=$('.vondst');if(!q.trim()){v.innerHTML='';return}const r=zoekRijm(q).slice(0,14);v.innerHTML=r.length?r.map(w=>`<span>${esc(w)}</span>`).join(''):echt?'<p>Geen resultaat. U staat er alleen voor.</p>':''}
document.addEventListener('keydown',e=>{if(!Toneel.aan||e.target.matches('input,textarea')||e.ctrlKey||e.metaKey||e.altKey)return;if(e.repeat){if(e.key===' ')e.preventDefault();return}if(e.target.closest?.('button')&&e.key==='Enter')return;if(Toneel.toets(e.key))e.preventDefault()});

if(location.hash.startsWith('#w=')){try{const w=decodeURIComponent(location.hash.slice(3)),h=new Set(S.eigen.split('\n').map(x=>x.trim()));for(const r of w.split('\n'))if(r.trim())h.add(r.trim());S.eigen=[...h].filter(Boolean).join('\n').slice(0,8000);history.replaceState(null,'',location.pathname);setTimeout(()=>melding('De meegestuurde woorden staan erbij.'),500)}catch{}}
Muziek.tv=$('#tv');kluis.alles().then(l=>{Muziek.bestanden=l||[];if(l?.length&&pag==='aangifte')toon('aangifte',null)});
platenKlaar.then(()=>verfPortretten());toon('home');
