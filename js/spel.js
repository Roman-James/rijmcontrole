// Schermen, instellingen en opstarten
const rustig=matchMedia('(prefers-reduced-motion: reduce)').matches;
const STAND={vorm:'battle',spelers:[{n:'Speler 1',p:'peppa'},{n:'Speler 2',p:'papa'}],beat:'eigen:truepros',daarna:'alles',pakketten:Object.keys(PAKKETTEN).filter(k=>PAKKETTEN[k].aan),eigen:'',alleenEigen:false,namen:false,bpl:1,regels:4,rondes:2,schema:'paar',vul:'alles',zicht:'blok',zelfde:false,jury:'kies',heffing:1,boete:'slok',gek:rustig?0:1,stem:true,lipsync:false,volume:.8};
window.S={...STAND,...opslag.lees('rijmcontrole-1',{})};
// oude standen eenmalig omzetten
if(!opslag.lees('rijm-blokjes',0)){S.bpl=1;opslag.zet('rijm-blokjes',1)}
if(!opslag.lees('rijm-gamen',0)){if(S.pakketten?.length>1&&!S.pakketten.includes('gamen'))S.pakketten.push('gamen');opslag.zet('rijm-gamen',1)}
if(S.wissel===false)S.daarna='zelfde';delete S.wissel;if(S.schema==='zelf'){S.schema='paar';S.vul='half'}
if(!Muziek.info(S.beat)&&!S.beat?.startsWith('mp3:'))S.beat=STAND.beat;
S.spelers=(S.spelers||[]).filter(p=>p&&POPPEN[p.p]);if(!S.spelers.length)S.spelers=structuredClone(STAND.spelers);
const bewaar=()=>opslag.zet('rijmcontrole-1',S);Muziek.volume=S.volume;
const VORMEN={
battle:{n:'1 tegen 1',t:'Twee rappers om de beurt. Het publiek kiest.',min:2,max:16},
toernooi:{n:'Toernooi',t:'Winnaars gaan door tot er één kampioen is.',min:3,max:16},
vrij:{n:'Freestyle',t:'De mic gaat rond, zonder einde.',min:1,max:16},
keten:{n:'Afvalrace',t:'Eén woord, de kring rond. Te laat kost een leven.',min:2,max:16},
plaatjes:{n:'Plaatjes',t:'Zeg op elke tel wat je ziet.',min:1,max:16}};
const portret=p=>`<canvas class="portret" data-pop="${p}" width="96" height="96"></canvas>`;
function verfPortretten(e=document){$$('canvas[data-pop]',e).forEach(c=>{const g=c.getContext('2d'),m=c.width,p=POPPEN[c.dataset.pop],k=m/(p.kop[1]*2.35);g.clearRect(0,0,m,m);g.save();g.beginPath();g.rect(0,0,m,m);g.clip();tekenPop(g,{pop:c.dataset.pop,dans:0,tel:.5,bek:c.dataset.bek?.6:0},m/2+(p.mid-p.kop[0])*k,m*.55+(p.grond-p.kop[1])*k,p.grond*k);g.restore()})}
function melding(t){const m=$('#melding');m.textContent=t;m.hidden=false;clearTimeout(m.t);m.t=setTimeout(()=>m.hidden=true,6000)}Muziek.melding=melding;

// ---- bouwstenen ----
const optie=(t,k,l,sub='')=>`<div class="optie"><div>${t}${sub?`<small>${sub}</small>`:''}</div><div class="seg" role="group" aria-label="${t}">${l.map(([v,n])=>`<button type="button" data-zet="${k}" data-v='${JSON.stringify(v)}' aria-pressed="${S[k]===v}">${n}</button>`).join('')}</div></div>`;
const vink=(k,t,sub='')=>`<label class="vink"><input type="checkbox" data-vink="${k}" ${S[k]?'checked':''}><span><b>${t}</b>${sub?`<small>${sub}</small>`:''}</span></label>`;
const woordTal=()=>S.pakketten.reduce((a,k)=>a+(PAKKETTEN[k]?groepen(k).flat().length:0),0)+S.eigen.split(/[\n,;]/).filter(x=>x.trim()).length;
const mag=()=>{const v=VORMEN[S.vorm],n=S.spelers.filter(p=>p.n.trim()).length;return n<v.min?`Minstens ${getal(v.min)} spelers nodig`:''};
let pag='home',held,heldRaf;
const VHS='<div class="vhs"></div>';

// ---- hoofdmenu ----
function home(){return `<div class="scherm start"><canvas></canvas>${VHS}
<main class="menu"><h1 class="logo">${graf('logo')}</h1>
<nav class="hoofdmenu"><button data-doe="direct">Snel spel<small>Meteen rappen</small></button>
${Object.entries(VORMEN).map(([k,v])=>`<button data-vorm="${k}">${v.n}<small>${v.t}</small></button>`).join('')}
<button data-venster="opties">Opties</button><button data-venster="scorebord">Scorebord</button></nav></main>
<footer class="klein"><button data-venster="console">Console</button><button data-venster="credits">Credits</button><button data-doe="vol">Volledig scherm</button></footer></div>`}

// ---- lobby: wie, welke beat, welk rijm ----
const stap=(id,naam,doe)=>`<div class="kies" id="${id}"><button data-${doe}="-1" aria-label="Vorige ${naam}">${ic('links')}</button><div class="keus"></div><button data-${doe}="1" aria-label="Volgende ${naam}">${ic('rechts')}</button></div>`;
function lobby(){const rijmt=!['keten','plaatjes'].includes(S.vorm);return `<div class="scherm lobby"><canvas></canvas>${VHS}
<header><button class="tekst" data-ga="home">‹ Menu</button><h1>${graf(S.vorm)}</h1></header>
<main><section class="spelers">${S.spelers.map((p,i)=>`<div><button class="kopknop" data-pop-wissel="${i}" title="Andere rapper" aria-label="Andere rapper voor ${esc(p.n)}">${portret(p.p)}</button><input type="text" aria-label="Naam speler ${i+1}" data-naam="${i}" maxlength="18" value="${esc(p.n)}">${S.spelers.length>1?`<button class="weg" data-weg="${i}" aria-label="${esc(p.n)} verwijderen">×</button>`:''}</div>`).join('')}${S.spelers.length<16?'<button class="tekst erbij" data-doe="erbij">+ Speler</button>':''}</section>
<section class="keuzes">${stap('kbeat','beat','beatstap')}${rijmt?stap('kschema','rijmschema','schema'):''}${S.vorm==='plaatjes'?'':stap('kpak','woorden','pak')}</section></main>
<footer><button class="tekst" data-venster="opties">Opties</button><p class="duur"></p><button class="knop groot" data-doe="start">Start</button></footer></div>`}

// ---- losse vensters ----
const TABS={spel:['Spel',()=>optie('Tempo','bpl',[[2,'Rustig'],[1,'Normaal'],[.5,'Dubbel']])+optie('Beurt','regels',[[4,'4 regels'],[8,'8'],[16,'16']])+optie('Rondes','rondes',[1,2,3,4].map(x=>[x,x]))+optie('Wie kiest','jury',[['kies','Publiek'],['applaus','Applausmeter'],['varken','De varkens']],S.jury==='applaus'?'Meet met je microfoon. Het geluid blijft op dit apparaat.':'')+optie('Challenges','heffing',[[0,'Uit'],[1,'Soms'],[2,'Altijd']])+optie('Straf','boete',[['slok','Slokken'],['opdracht','Opdracht'],['oliebol','Oliebol'],['geen','Geen']])+optie('Volgende beat','daarna',[['alles','Willekeurig'],['stijl','Zelfde stijl'],['hart','Favorieten'],['zelfde','Zelfde beat']])],
rijm:['Rijm',()=>optie('Invullen','vul',[['alles','Alle woorden'],['half','Om en om zelf']])+optie('Woord zien','zicht',[['blok','4 regels vooruit'],['regel','Per regel'],['laat','Op het laatst']])+vink('zelfde','Beide rappers krijgen dezelfde woorden')+vink('namen','Ook rijmen op de namen van spelers')+'<button class="tekst" data-doe="standaard">Alles terug naar standaard</button>'],
beeld:['Geluid en beeld',()=>`<div class="optie"><div>Volume</div><input type="range" min="0" max="1" step=".05" value="${S.volume}" data-volume aria-label="Volume"></div>`+optie('Waanzin','gek',[[0,'Rustig'],[1,'Lekker'],[2,'Van het padje']],S.gek>1?'Veel beweging en onverwachte koppen.':'')+vink('stem','Omroepstem',stemNl?(stemNl.localService?'':'Gebruikt de onlinestem van je browser.'):'Deze browser heeft geen Nederlandse stem.')+vink('lipsync','Varkens rappen mee met je stem','Gebruikt de microfoon.')]};
const VENSTERS={
opties:['opties',()=>`<div class="tabs" role="group" aria-label="Onderdeel">${Object.entries(TABS).map(([k,[t]])=>`<button data-tab="${k}" aria-pressed="${bak.tab===k}">${t}</button>`).join('')}</div>${TABS[bak.tab][1]()}`],
beats:['beats',()=>`<div class="zoekrij"><label class="zoekveld">${ic('zoek')}<input type="search" id="beatzoek" placeholder="Zoek" aria-label="Zoek een beat" value="${esc(bak.q)}" autocomplete="off"></label><select data-sorteer aria-label="Volgorde">${[['mix','Door elkaar'],['naam','Naam'],['maker','Maker'],['traag','Langzaam eerst'],['snel','Snel eerst']].map(([k,t])=>`<option value="${k}" ${bak.sort===k?'selected':''}>${t}</option>`).join('')}</select></div><div class="chips" role="group" aria-label="Stijl"></div><div class="erbijbeat"></div><ul class="beats"></ul>`],
pakketten:['pakketten',()=>`<div class="pakketten">${Object.entries(PAKKETTEN).map(([k,p])=>`<button data-pakket="${k}" aria-pressed="${S.pakketten.includes(k)}">${pictogram(p.i)}<span><b>${p.n}</b></span></button>`).join('')}</div>
<div class="eigen"><label for="eigen"><b>Eigen woorden</b><small>Eén rijmgroep per regel, met komma's ertussen. Eén los woord mag ook, dan komt er vanzelf rijm bij.</small></label><textarea id="eigen" rows="4" placeholder="Henk, slenk, flapdrol&#10;Marieke, schmieke, fabrieken&#10;hangmat">${esc(S.eigen)}</textarea>${vink('alleenEigen','Alleen mijn eigen woorden')}<button class="tekst" data-doe="link">Kopieer link met deze woorden</button></div>`],
scorebord:['scorebord',()=>{const d=Object.entries(opslag.lees('rijm-dossier',{})).sort((a,b)=>b[1].w-a[1].w||a[1].v-b[1].v);return d.length?`<table><tr><th>Naam</th><th>Gewonnen</th><th>Verloren</th></tr>${d.map(([n,x])=>`<tr><td>${esc(n)}</td><td>${x.w}</td><td>${x.v}</td></tr>`).join('')}</table><button class="tekst" data-doe="wis">Alles wissen</button>`:'<p>Nog niks te zien. Speel een partij, dan komt de uitslag hier.</p>'}],
console:['console',()=>`<div class="log" aria-live="polite"><p>Rijmcontrole console. Typ een woord en je krijgt er rijm op.</p></div><form data-form="console"><label for="cinvoer">]</label><input id="cinvoer" type="text" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="oliebol" aria-label="Woord"></form>`],
credits:['credits',()=>`<p>Alles wat hier beweegt of klinkt is vrij te gebruiken materiaal van deze mensen. De beelden zijn ingekort en kregen een VHS-filter.</p><h3>Beeld</h3><ul>${CREDITS.map(([w,t,u,l])=>`<li>${w}, <a href="${u}" target="_blank" rel="noopener">${t}</a> (${l})</li>`).join('')}</ul><h3>Beats en hoezen</h3><p>${[...new Set(BEATS.map(b=>b.s))].map(esc).join(', ')}. <a href="beats/LICENTIE.md" target="_blank">Alle titels en licenties</a></p><h3>Verder</h3><p>Pixelplaatjes naar <a href="https://openmoji.org" target="_blank" rel="noopener">OpenMoji</a> (CC BY-SA 4.0). Letters: Fira Sans (OFL). Graffiti gemaakt met Beatstreet van Danny Bernecker.</p>`]};
const CREDITS=[['Jason Scott','Penny Arcade Expo 2007 Footage','https://archive.org/details/PennyArcadeExpo2007Footage','CC0'],['5-0 Productions, Andrew Livingston','A Closer Look, teaser 2','https://archive.org/details/50productionsandrewlivingston','CC BY-NC-SA 2.0'],['Andrew Cauthen','Turn Up The Suck','https://archive.org/details/tpdv0001','CC BY-SA 2.5'],['50-50.com','Chowder Bowl Contest 2009','https://archive.org/details/chowderbowl_contest_2009_16x9','CC BY-NC-SA 3.0 US'],['Shalimarlady Amy','Night Driving','https://archive.org/details/NightDriving_808','CC0'],['Draena','OpenArena Ratmod, Wolf-Snipe vs Draena','https://archive.org/details/openarena-ratmod-DvW-bloodrun_1','CC BY-SA 4.0']];
function zetVenster(n){const v=$('#venster'),[t,f]=VENSTERS[n];v.className='v-'+n;v.innerHTML=`<header><h2>${graf(t)}</h2><button data-doe="dicht" aria-label="Sluiten">${ic('dicht')}</button></header><div class="inh">${f()}</div>`;if(!v.open)v.showModal();if(n==='console')$('#cinvoer').focus();if(n==='beats'){verfBak();naarBeat(S.beat)}}

// ---- beats: bibliotheek en speler ----
const bak={q:'',sort:'mix',stijl:'alles',tab:'spel'};
const hartjes=()=>opslag.lees('rijm-hart',[]);
const alsBeat=k=>{const i=Muziek.info(k);return i&&{k,n:i.n,a:i.a,bpm:i.bpm,g:i.g}};
const eigenBeats=()=>[...Muziek.bestanden.map(b=>'mp3:'+b.id),...opslag.lees('rijm-links',[]).map(b=>'yt:'+b.id)];
const stijlNaam=b=>b.k.startsWith('yt:')?'YouTube':b.k.startsWith('mp3:')?'Eigen mp3':STIJLEN[b.g]||'';
function beatLijst(){const h=hartjes(),q=bak.q.trim().toLowerCase();let l=bak.stijl==='eigen'?[...eigenBeats(),...BEKEND.map(b=>'yt:'+b.id)]:bak.stijl==='hart'?h:[...Muziek.bestanden.map(b=>'mp3:'+b.id),...BEATS.map(b=>'eigen:'+b.id)];l=l.map(alsBeat).filter(Boolean);
 if(STIJLEN[bak.stijl])l=l.filter(b=>b.g===bak.stijl);if(q)l=l.filter(b=>`${b.n} ${b.a} ${stijlNaam(b)} ${Math.round(b.bpm||0)}`.toLowerCase().includes(q));
 const f={naam:(a,b)=>a.n.localeCompare(b.n),maker:(a,b)=>a.a.localeCompare(b.a)||a.n.localeCompare(b.n),traag:(a,b)=>(a.bpm||999)-(b.bpm||999),snel:(a,b)=>(b.bpm||0)-(a.bpm||0)}[bak.sort];return f?l.sort(f):l}
// welke beat hierna, zonder steeds dezelfde te krijgen
const gehad=[];function volgendeBeat(altijd){const nu=Muziek.nu?.sleutel||S.beat,e=k=>BEATS.find(b=>'eigen:'+b.id===k);let o=S.daarna==='hart'?hartjes().filter(Muziek.info.bind(Muziek)):S.daarna==='stijl'&&e(S.beat)?BEATS.filter(b=>b.g===e(S.beat).g).map(b=>'eigen:'+b.id):[];
 if(o.length<2)o=[...BEATS.map(b=>'eigen:'+b.id),...Muziek.bestanden.map(b=>'mp3:'+b.id)];gehad.push(nu);while(gehad.length>o.length*.6)gehad.shift();const vers=o.filter(k=>k!==nu&&!gehad.includes(k));return kies(vers.length?vers:o.filter(k=>k!==nu))}
const isAan=k=>Muziek.nu?.sleutel===k;
const hartKnop=k=>`<button class="hartje" data-hart="${k}" aria-pressed="${hartjes().includes(k)}" aria-label="Favoriet">${ic('hart')}</button>`;
function verfBak(){const c=$('.chips');if(!c)return;const nH=hartjes().length;c.innerHTML=[['alles','Alles'],['hart',`Favorieten${nH?` (${nH})`:''}`],...Object.entries(STIJLEN),['eigen','+ Eigen']].map(([k,t])=>`<button data-stijl="${k}" aria-pressed="${bak.stijl===k}">${t}</button>`).join('');
 $('.erbijbeat').innerHTML=bak.stijl==='eigen'?`<label class="bestand">Mp3 kiezen<input type="file" accept="audio/*" multiple data-mp3></label><form data-form="yt"><input type="text" id="yturl" placeholder="of plak een YouTube-link" aria-label="YouTube-link"><button>Toevoegen</button></form><small>Bij een mp3 zoekt het spel zelf de tel, en het bestand blijft op dit apparaat. Bij YouTube tik je de eerste keer vier tellen mee.</small>`:'';verfLijst()}
function verfLijst(){const u=$('.beats');if(!u)return;const l=beatLijst(),eigen=eigenBeats();
 u.innerHTML=l.map(b=>`<li class="${S.beat===b.k?'aan':''}${isAan(b.k)?' speelt':''}" data-rij="${b.k}"><button class="kiesbeat" data-beat="${b.k}" aria-pressed="${S.beat===b.k}"><span class="mhoes"><canvas data-hoes="${b.k}" width="80" height="80"></canvas><i></i></span><b>${esc(b.n)}<small>${esc(b.a)}</small></b><span>${b.bpm?Math.round(b.bpm):'?'}</span></button>${eigen.includes(b.k)?`<button class="hartje" data-beatweg="${b.k}" aria-label="Verwijderen">×</button>`:''}${hartKnop(b.k)}</li>`).join('')||`<li class="leeg">${bak.stijl==='hart'&&!bak.q?'Nog geen favorieten. Druk op het hartje naast een beat.':'Geen beat gevonden.'}</li>`;verfHoezen(u)}
const merk=()=>{$$('.beats li[data-rij]').forEach(l=>{const z=l.dataset.rij===S.beat;l.classList.toggle('aan',z);l.classList.toggle('speelt',isAan(l.dataset.rij));$('.kiesbeat',l).setAttribute('aria-pressed',z)});verfKeuzes();ververs()};
async function kiesBeat(k,speel){S.beat=k;if(speel){merk();const r=await Muziek.start(k);if(r.weg)return;if(r.ijk){Muziek.stop();melding('Dit nummer tik je de eerste keer in. Dat gebeurt zodra je begint.')}}merk()}
const beatStop=()=>Muziek.stop();
const naarBeat=k=>$(`[data-rij="${CSS.escape(k)}"]`)?.scrollIntoView({block:'nearest'});
const stapBeat=d=>{const l=beatLijst().map(b=>b.k),i=l.indexOf(S.beat);if(!l.length)return;const k=l[(i+d+l.length)%l.length];kiesBeat(k,true)};

// hoezen: zonder eigen hoes krijgt een nummer zijn eigen varken
const hoesKast={},HKL=[['#ff2f7d','#7a0a4a'],['#ffb52e','#c4500a'],['#19b5ff','#0b3fc4'],['#e8f000','#2f7d0b'],['#9a4bff','#2a0a6e'],['#22e0a0','#01689b'],['#ff5a3c','#5a0018'],['#c7ccda','#23252f'],['#f7a8c4','#a90061'],['#8dff3c','#14371a']];
function hoes(k,m){return hoesKast[k+m]??=doek(m,m,g=>{let z=7;for(const c of k)z=z*31+c.charCodeAt(0)|0;const r=zaad(z);for(let i=0;i<5;i++)r();const[a,b]=HKL[r()*HKL.length|0],q=r()*6|0;g.fillStyle=verloop(g,0,0,m*r(),m,[0,a],[1,b]);g.fillRect(0,0,m,m);g.fillStyle=g.strokeStyle='#ffffff';g.globalAlpha=.2;
 if(q===0)for(let i=0;i<9;i++){g.beginPath();g.moveTo(m/2,m*.6);g.arc(m/2,m*.6,m*1.2,i/9*TAU,(i+.5)/9*TAU);g.fill()}else if(q===1)for(let i=0;i<12;i++)for(let j=0;j<12;j++){g.beginPath();g.arc((i+.5)*m/12,(j+.5)*m/12,m*.036*(1-j/14),0,TAU);g.fill()}else if(q===2){g.rotate(-.5);for(let i=-8;i<14;i++)g.fillRect(-m,i*m*.15,m*3,m*.07);g.rotate(.5)}else if(q===3){g.lineWidth=m*.035;for(let i=1;i<8;i++){g.beginPath();g.arc(m/2,m*.55,i*m*.13,0,TAU);g.stroke()}}else if(q===4)for(let i=0;i<8;i++)for(let j=0;j<8;j++)(i+j)%2&&g.fillRect(i*m/8,j*m/8,m/8,m/8);else{g.lineWidth=m*.045;for(let j=0;j<9;j++){g.beginPath();for(let i=0;i<=20;i++)g.lineTo(i*m/20,j*m*.14+Math.sin(i*.9+j)*m*.035);g.stroke()}}
 g.globalAlpha=1;const pop=POPLIJST[r()*4|0],p=POPPEN[pop],sch=m/(p.kop[1]*(2.05+r()*.35)),sp=r()<.5;g.translate(m/2,m*.6);g.rotate((r()-.5)*.34);tekenPop(g,{pop,dans:0,tel:.5,bek:r()<.65?.35+r()*.6:0,bril:pop!=='papa'&&r()<.55,ketting:r()<.75,hoed:[null,'pet','punt','kroon','pet'][r()*5|0],spiegel:sp},(sp?-1:1)*(p.mid-p.kop[0])*sch,(p.grond-p.kop[1])*sch,p.grond*sch)})}
// echte hoes van de uitgave als die er is, anders een varken; pas tekenen als het plaatje binnen is
const hoesBeeld={};let platenOk=false;platenKlaar.then(()=>platenOk=true);
function verfHoezen(e){$$('canvas[data-hoes]',e).forEach(c=>{const k=c.dataset.hoes,h=BEATS.find(b=>'eigen:'+b.id===k)?.h,g=c.getContext('2d'),varken=()=>{if(platenOk)g.drawImage(hoes(k,c.width),0,0);else platenKlaar.then(()=>c.dataset.hoes===k&&g.drawImage(hoes(k,c.width),0,0))};if(!h)return varken();
 let b=hoesBeeld[h];if(!b){b=hoesBeeld[h]=new Image();b.src=`img/hoes/${h}.webp`}const zet=()=>{if(c.dataset.hoes!==k)return;if(b.naturalWidth){g.imageSmoothingQuality='high';g.drawImage(b,0,0,c.width,c.height)}else varken()};if(b.complete)zet();else{b.addEventListener('load',zet);b.addEventListener('error',zet)}})}

// ---- de drie keuzes in de lobby ----
function verfKeuzes(){const zet=(id,h)=>{const e=$(`#${id} .keus`);if(e)e.innerHTML=h},b=alsBeat(S.beat)||alsBeat(STAND.beat),sp=isAan(b.k),c=SCHEMAS[S.schema]||SCHEMAS.paar,l=S.pakketten,een=l.length===1&&PAKKETTEN[l[0]];
 zet('kbeat',`<button class="hoesknop" data-doe="speel" aria-label="${sp?'Stop':'Luister'}"><canvas data-hoes="${b.k}" width="160" height="160"></canvas>${ic(sp?'stop':'speel')}</button><button class="tekst" data-venster="beats"><b>${esc(b.n)}</b><small>${esc(b.a)}</small></button>`);
 zet('kschema',`<div class="vlakken" aria-label="${c.p}">${[...c.p].map(x=>`<i style="--r:${RIJMKLEUR['ABCD'.indexOf(x)]}"></i>`).join('')}</div><p aria-live="polite"><b>${c.n}</b><small>${c.o}</small></p>`);
 zet('kpak',`<em>${pictogram(PAKKETTEN[een?l[0]:l[0]||'oudnieuw'].i)}</em><button class="tekst" data-venster="pakketten"><b>${een?een.n:l.length?'Alles door elkaar':'Geen pakket gekozen'}</b><small>${een?groepen(l[0]).flat().length:woordTal()} woorden</small></button>`);
 verfHoezen($('#pagina'))}
function stapPak(d){const ids=Object.keys(PAKKETTEN);if(S.pakketten.length!==1)S.mix=S.pakketten;const p=S.pakketten.length===1?ids.indexOf(S.pakketten[0]):-1,n=((p+1+d+ids.length+1)%(ids.length+1))-1;S.pakketten=n<0?(S.mix?.length>1?S.mix:STAND.pakketten):[ids[n]];verfKeuzes();ververs()}

// ---- schermen wisselen ----
function toon(p){pag=p;cancelAnimationFrame(heldRaf);const e=$('#pagina');e.innerHTML=({home,lobby})[p]();verfPortretten(e);if(p!=='lobby'&&!Toneel.aan)Muziek.stop();if(p==='lobby'){verfKeuzes();lobbyStart()}else homeStart();ververs()}
function ververs(){const m=mag(),d=$('.duur');if(d){d.textContent=m}const b=$('[data-doe=start]');if(b)b.disabled=!!m;bewaar()}
const herteken=()=>{const p=$('.lobby main')?.scrollTop||0;toon('lobby');$('.lobby main').scrollTop=p};
function lobbyStart(){const c=$('.lobby canvas');held=new Podium(c,DECORVOOR[S.vorm],true);held.gek=Math.min(1,S.gek);let v=performance.now();
 const lus=n=>{if(pag!=='lobby'||Toneel.aan||!c.isConnected)return;heldRaf=requestAnimationFrame(lus);const dt=Math.min(.1,(n-v)/1000);v=n;const sp=!!Muziek.nu,b=Muziek.beat();if(!rustig)held.teken(sp?b:n/1000*1.3,dt,sp)};
 if(rustig)setTimeout(()=>held.teken(.5,0,false),400);heldRaf=requestAnimationFrame(lus)}
function homeStart(){const c=$('.start canvas'),smal=innerWidth<760;held=new Podium(c,'start',true);held.gek=Math.min(1,S.gek);held.acteurs=[{pop:'giraf',x:.56,y:.98,h:.72,hoed:'punt',seed:2},{pop:'papa',x:.72,y:1.02,h:.84,ketting:1,hoed:'pet',goud:1},{pop:'peppa',x:.9,y:1.04,h:.7,bril:1,ketting:1,seed:1},{pop:'george',x:.625,y:1.03,h:.4,hoed:'kroon',seed:3}];if(smal)held.acteurs.forEach((a,i)=>{a.x=[.14,.5,.86,.3][i];a.h=[.36,.42,.36,.22][i];a.y=.93});
 $$('.hoofdmenu button').forEach(b=>b.onpointerenter=b.onfocus=()=>{const k=DECORVOOR[b.dataset.vorm]||'start';if(!rustig&&k!==held.plek){held.zet(k);held.hik=.22}});
 let v=performance.now();
 const lus=n=>{if(pag!=='home'||Toneel.aan||!c.isConnected)return;heldRaf=requestAnimationFrame(lus);const dt=Math.min(.1,(n-v)/1000);v=n;for(const a of held.acteurs){if(a.porre>0)a.porre-=dt*1.5;a.bek=Math.max(0,a.porre||0)}held.teken(n/1000*1.3,dt,false)};if(rustig)platenKlaar.then(()=>setTimeout(()=>held.teken(.5,0,false),300));else heldRaf=requestAnimationFrame(lus);
 c.onpointerdown=e=>{const a=held.raak(e.clientX,e.clientY);if(a){Muziek.wek();sfx('knor',{f:95*POPPEN[a.pop].stem});a.porre=1}}}

async function startSpel(vorm=S.vorm,sleutel=S.beat){Muziek.wek();beatStop();S.spelers.forEach((p,i)=>p.n=p.n.trim()||`Speler ${i+1}`);bewaar();if(S.lipsync&&!await Mic.aan()){S.lipsync=false;melding('Geen microfoon gevonden. De varkens verzinnen zelf iets.')}
 if(S.gek&&!rustig){document.body.classList.add('zap');sfx('wissel');await wacht(380);document.body.classList.remove('zap')}
 $('#pagina').hidden=true;const ok=await Toneel.open(sleutel,DECORVOOR[vorm]);if(ok)await Vormen[vorm]()}
function stopSpel(){if(!Toneel.aan)return;Toneel.sluit();$('#pagina').hidden=false;toon(pag)}
const ytId=u=>(u.match(/(?:v=|youtu\.be\/|shorts\/|embed\/|live\/)([\w-]{11})/)||u.trim().match(/^([\w-]{11})$/)||[])[1];
function kiesVorm(k){S.vorm=k;while(S.spelers.length<VORMEN[k].min)erbij()}
document.addEventListener('click',async e=>{const b=e.target.closest('button');if(e.target.id==='venster')return e.target.close();if(!b||b.closest('#toneel'))return;const d=b.dataset;
 if(d.ga)toon(d.ga);
 else if(d.venster)zetVenster(d.venster);
 else if(d.vorm){kiesVorm(d.vorm);toon('lobby')}
 else if(d.tab){bak.tab=d.tab;zetVenster('opties')}
 else if(d.beatstap)stapBeat(+d.beatstap);
 else if(d.zet){S[d.zet]=JSON.parse(d.v);if(d.zet==='gek'&&held)held.gek=Math.min(1,S.gek);$$(`[data-zet="${d.zet}"]`).forEach(x=>x.setAttribute('aria-pressed',x===b));if(d.zet==='jury'||d.zet==='gek')zetVenster('opties');ververs()}
 else if(d.popWissel){const p=S.spelers[d.popWissel];p.p=POPLIJST[(POPLIJST.indexOf(p.p)+1)%POPLIJST.length];const c=$('canvas',b);c.dataset.pop=p.p;verfPortretten(b);Muziek.wek();sfx('knor',{f:95*POPPEN[p.p].stem,kort:1});ververs()}
 else if(d.weg){S.spelers.splice(+d.weg,1);herteken()}
 else if(d.pakket){const i=S.pakketten.indexOf(d.pakket);i<0?S.pakketten.push(d.pakket):S.pakketten.splice(i,1);b.setAttribute('aria-pressed',i<0);if(S.pakketten.length>1)S.mix=[...S.pakketten];verfKeuzes();ververs()}
 else if(d.beat){if(isAan(d.beat)){beatStop();merk()}else kiesBeat(d.beat,true)}
 else if(d.hart){const h=hartjes(),i=h.indexOf(d.hart);i<0?h.push(d.hart):h.splice(i,1);opslag.zet('rijm-hart',h);$$(`[data-hart="${CSS.escape(d.hart)}"]`).forEach(x=>x.setAttribute('aria-pressed',i<0));if(bak.stijl==='hart'||h.length<2)verfBak();else{const c=$('[data-stijl=hart]');if(c)c.textContent=`Favorieten (${h.length})`}}
 else if(d.stijl){bak.stijl=d.stijl;verfBak();$('.beats').scrollTop=0}
 else if(d.schema){const l=Object.keys(SCHEMAS),i=l.indexOf(S.schema);S.schema=l[(i+ +d.schema+l.length)%l.length];verfKeuzes();ververs()}
 else if(d.pak)stapPak(+d.pak);
 else if(d.beatweg){const[s,id]=d.beatweg.split(':');if(s==='mp3'){Muziek.bestanden=Muziek.bestanden.filter(x=>x.id!==id);kluis.weg(id).catch(()=>{})}else opslag.zet('rijm-links',opslag.lees('rijm-links',[]).filter(x=>x.id!==id));if(S.beat===d.beatweg){Muziek.stop();S.beat=STAND.beat}verfBak();merk()}
 else if(d.doe)({erbij(){erbij();herteken();$$('[data-naam]').at(-1)?.select()},start:()=>startSpel(),direct(){startSpel('vrij','eigen:'+kies(BEATS).id)},
  speel(){if(isAan(S.beat)){beatStop();merk()}else kiesBeat(S.beat,true)},
  standaard(){for(const k of['schema','vul','zicht','regels','rondes','bpl','jury','heffing','boete','daarna','zelfde','pakketten','alleenEigen','namen'])S[k]=structuredClone(STAND[k]);bewaar();zetVenster('opties')},
  vol(){document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen?.().catch(()=>{})},wis(){opslag.zet('rijm-dossier',{});zetVenster('scorebord')},dicht(){$('#venster').close()},
  async link(){const h=new URL(location.href);h.hash='w='+encodeURIComponent(S.eigen);try{await navigator.clipboard.writeText(h.href);melding('Link gekopieerd. Wie hem opent krijgt deze woorden erbij.')}catch{prompt('Kopieer deze link',h.href)}}})[d.doe]?.()});
$('#venster').addEventListener('close',()=>{if(pag==='lobby'&&!Toneel.aan)herteken()});
function zetVolume(x){S.volume=x;Muziek.zetVolume(x);bewaar();$$('[data-volume]').forEach(e=>e.value=x);$('.volume')?.classList.toggle('uit',!x)}
function erbij(){if(S.spelers.length>=16)return;const n=S.spelers.length;S.spelers.push({n:`Speler ${n+1}`,p:POPLIJST[(n+1)%4]})}
document.addEventListener('input',e=>{const t=e.target,d=t.dataset;if(d.naam!=null){S.spelers[d.naam].n=t.value;ververs()}else if(t.id==='eigen'){S.eigen=t.value;ververs()}else if(t.id==='beatzoek'){bak.q=t.value;verfLijst()}else if('volume'in d){zetVolume(+t.value)}});
document.addEventListener('focusin',e=>{if(e.target.dataset?.naam!=null&&/^Speler \d+$/.test(e.target.value))e.target.select()});
document.addEventListener('change',async e=>{const t=e.target,d=t.dataset;if('volume'in d)t.blur();if('sorteer'in d){bak.sort=t.value;verfLijst();$('.beats').scrollTop=0}if(d.vink){S[d.vink]=t.checked;ververs();if(d.vink==='alleenEigen'||d.vink==='namen')verfKeuzes()}else if(t.id==='eigen')verfKeuzes();else if('mp3'in d)mp3Erbij(t.files)});
async function mp3Erbij(l){const f=[...l].filter(x=>/^audio\//.test(x.type)||/\.(mp3|m4a|wav|ogg|flac)$/i.test(x.name));if(!f.length)return melding('Dat zijn geen muziekbestanden.');let goed,k=0;for(const x of f){melding(`Tel zoeken, ${++k} van ${f.length}: ${x.name}`);try{goed=await Muziek.voegToe(x)}catch{melding(`${x.name} kan niet worden gelezen.`)}}if(goed){S.beat='mp3:'+goed.id;bak.stijl='alles';bak.q='';bewaar();toon('lobby');if($('#venster').open)zetVenster('beats');melding(`${k===1?goed.n+' staat':'Je nummers staan'} klaar. Loopt er een toch naast de tel, gebruik dan "tel" bovenin tijdens het spelen. Dat wordt onthouden.`)}}
document.addEventListener('dragover',e=>{if(!Toneel.aan&&e.dataTransfer?.types.includes('Files'))e.preventDefault()});
document.addEventListener('drop',e=>{if(Toneel.aan||!e.dataTransfer?.files.length)return;e.preventDefault();mp3Erbij(e.dataTransfer.files)});
document.addEventListener('submit',e=>{e.preventDefault();const f=e.target.dataset.form;if(f==='console')typ($('#cinvoer'));if(f==='yt'){const id=ytId($('#yturl').value);if(!id)return melding('Dit is geen YouTube-link.');const l=opslag.lees('rijm-links',[]);if(!l.some(x=>x.id===id))l.push({id,n:'YouTube '+id,a:'Eigen link',bpm:null,yt:[id]});opslag.zet('rijm-links',l);S.beat='yt:'+id;verfBak();merk()}});
// console: typ een woord, krijg rijm
const GEHEIM={help:'Typ een woord. Of probeer: godmode, noclip, sv_cheats 1.',godmode:'godmode ON. Helpt niet bij rijmen.',noclip:'noclip ON. Pas op voor de muur.','sv_cheats 1':'Cheats staan uit op deze server. Leer rijmen.',quit:'Nee.'};
function typ(i){const q=i.value.trim(),l=$('.log');if(!q)return;i.value='';const r=GEHEIM[q.toLowerCase()]?[GEHEIM[q.toLowerCase()]]:zoekRijm(q).slice(0,30);const a=document.createElement('p'),b=document.createElement('p');a.textContent=']'+q;a.className='vraag';b.textContent=r.length?r.join(', '):`Unknown command "${q}". Hier rijmt niks op, je staat er alleen voor.`;l.append(a,b);l.scrollTop=l.scrollHeight}
document.addEventListener('keydown',e=>{const t=e.target;if(t.matches('input,textarea,select')||e.ctrlKey||e.metaKey||e.altKey)return;
 if(!Toneel.aan){if(e.key==='`'||e.key==='~'){e.preventDefault();return zetVenster('console')}if(pag!=='home'||$('#venster').open)return;const l=$$('.hoofdmenu button'),i=l.indexOf(document.activeElement),d={ArrowDown:1,ArrowUp:-1}[e.key];if(d){e.preventDefault();l[(i+d+l.length+(i<0&&d<0?1:0))%l.length].focus()}return}
 if(e.repeat){if(e.key===' ')e.preventDefault();return}if(t.closest?.('button')&&e.key==='Enter')return;if(Toneel.toets(e.key))e.preventDefault()});
if(location.hash.startsWith('#w=')){try{const w=decodeURIComponent(location.hash.slice(3)),h=new Set(S.eigen.split('\n').map(x=>x.trim()));for(const r of w.split('\n'))if(r.trim())h.add(r.trim());S.eigen=[...h].filter(Boolean).join('\n').slice(0,8000);history.replaceState(null,'',location.pathname);setTimeout(()=>melding('De meegestuurde woorden staan erbij.'),500)}catch{}}
Muziek.tv=$('#tv');kluis.alles().then(l=>{Muziek.bestanden=l||[];if(l?.length&&pag==='lobby')merk()});
platenKlaar.then(()=>verfPortretten());toon('home');
