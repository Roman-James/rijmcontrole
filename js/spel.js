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
battle:{n:'1 tegen 1',o:'1v1_boksring',t:'Twee rappers, om de beurt. Het publiek kiest de winnaar. Met meer spelers blijft de winnaar staan.',min:2,max:16},
toernooi:{n:'Toernooi',o:'lan_party',t:'Afvalschema tot er één rijmkampioen over is. Werkt met elk aantal van 3 tot 16.',min:3,max:16},
vrij:{n:'Freestyle',o:'fs_skatepark',t:'Geen winnaar, geen einde. De beat loopt door en de mic gaat rond.',min:1,max:16},
keten:{n:'Afvalrace',o:'race_nacht',t:'Eén woord, de kring rond. Niet op tijd gerijmd kost een leven. Het gaat steeds sneller.',min:2,max:16},
plaatjes:{n:'Plaatjes',o:'dm_dansmat',t:'Acht plaatjes, acht tellen. Zeg op elke tel wat je ziet. Alles rijmt, dus je tong raakt in de knoop.',min:1,max:16}};
const IC={zoek:'<circle cx="21" cy="21" r="13"/><path d="m31 31 11 11"/>',hart:'<path d="M24 41S6 30 6 17c0-11 14-13 18-3 4-10 18-8 18 3 0 13-18 24-18 24Z"/>',vorige:'<path d="M40 8v32L16 24ZM10 8v32"/>',volgende:'<path d="M8 8v32l24-16ZM38 8v32"/>',speel:'<path d="M13 6v36l29-18Z" fill="currentColor"/>',stop:'<path d="M11 11h26v26H11Z" fill="currentColor"/>',dobbel:'<rect x="7" y="7" width="34" height="34"/><g fill="currentColor" stroke="none"><circle cx="16" cy="16" r="3.4"/><circle cx="32" cy="16" r="3.4"/><circle cx="24" cy="24" r="3.4"/><circle cx="16" cy="32" r="3.4"/><circle cx="32" cy="32" r="3.4"/></g>',links:'<path d="M31 8 15 24l16 16"/>',rechts:'<path d="m17 8 16 16-16 16"/>'};
const ic=k=>`<svg viewBox="0 0 48 48" class="ic" aria-hidden="true">${IC[k]}</svg>`;
const portret=p=>`<canvas class="portret" data-pop="${p}" width="96" height="96"></canvas>`;
function verfPortretten(e=document){$$('canvas[data-pop]',e).forEach(c=>{const g=c.getContext('2d'),m=c.width,p=POPPEN[c.dataset.pop],k=m/(p.kop[1]*2.35);g.clearRect(0,0,m,m);g.save();g.beginPath();g.rect(0,0,m,m);g.clip();tekenPop(g,{pop:c.dataset.pop,dans:0,tel:.5,bek:c.dataset.bek?.6:0},m/2+(p.mid-p.kop[0])*k,m*.55+(p.grond-p.kop[1])*k,p.grond*k);g.restore()})}
function melding(t){const m=$('#melding');m.textContent=t;m.hidden=false;clearTimeout(m.t);m.t=setTimeout(()=>m.hidden=true,6000)}Muziek.melding=melding;

// ---- bouwstenen ----
const venster=(id,titel,inh)=>`<section class="win" id="${id}"><h2 class="balkje">${titel}</h2>${inh}</section>`;
const seg=(k,l)=>`<div class="seg" role="group">${l.map(([v,t])=>`<button type="button" data-zet="${k}" data-v='${JSON.stringify(v)}' aria-pressed="${S[k]===v}">${t}</button>`).join('')}</div>`;
const optie=(t,sub,k,l)=>`<div class="optie"><div><b>${t}</b>${sub?`<small>${sub}</small>`:''}</div>${seg(k,l)}</div>`;
const vink=(k,t,sub='')=>`<label class="vink"><input type="checkbox" data-vink="${k}" ${S[k]?'checked':''}><span><b>${t}</b>${sub?`<small>${sub}</small>`:''}</span></label>`;
const keuze=(k,t,l)=>`<label class="keuze"><span>${t}</span><select data-kies="${k}">${l.map(([x,n])=>`<option value='${JSON.stringify(x)}' ${S[k]===x?'selected':''}>${n}</option>`).join('')}</select></label>`;
const woordTal=()=>S.pakketten.reduce((a,k)=>a+(PAKKETTEN[k]?groepen(k).flat().length:0),0)+S.eigen.split(/[\n,;]/).filter(x=>x.trim()).length;
function duur(){const b=Muziek.info(S.beat)?.bpm||92,maat=240/b,n=S.spelers.length,v=S.regels*S.bpl*maat,m=S.rondes*2*v+2*maat+15;const s={battle:m,toernooi:(n-1)*(m+12)+2*v,keten:n*45,plaatjes:n*60}[S.vorm];return s?`Duurt ongeveer ${s<90?Math.round(s/10)*10+' seconden':Math.round(s/60)+' minuten'}`:'Duurt zo lang je wilt'}
const mag=()=>{const v=VORMEN[S.vorm],n=S.spelers.filter(p=>p.n.trim()).length;return n<v.min?`Minstens ${getal(v.min)} spelers nodig`:''};
const totaal=()=>Object.values(opslag.lees('rijm-dossier',{})).reduce((a,x)=>a+x.w,0);

let pag='home',held,heldRaf;
const VHS='<div class="vhs"></div>';

// ---- hoofdmenu ----
function home(){const tips='Eén tik per blokje, het rijmwoord valt op tel 4 &nbsp;•&nbsp; Toets B wisselt van beat &nbsp;•&nbsp; P is pauze &nbsp;•&nbsp; Esc is stoppen &nbsp;•&nbsp; Drink ook water &nbsp;•&nbsp; Wie gedronken heeft, rijdt niet &nbsp;•&nbsp; ';
return `<div class="scherm start"><canvas></canvas>${VHS}
<div class="osd" aria-hidden="true"><span>PLAY ►</span><span>SP</span></div><div class="osd rechts" aria-hidden="true"><span class="klokje"></span></div>
<main class="menu"><h1 class="logo">Rijmcontrole</h1>
<nav class="hoofdmenu"><button data-doe="direct" data-info="Snel spel|Geen zin in instellen? Er komt een beat en je begint gewoon te rappen.">Snel spel</button><hr>
${Object.entries(VORMEN).map(([k,v])=>`<button data-vorm="${k}">${v.n}</button>`).join('')}<hr>
<button data-venster="opties">Opties</button><button data-venster="scorebord">Scorebord</button><button data-venster="console">Rijmconsole</button><button data-doe="vol">Volledig scherm</button></nav></main>
<aside class="info" aria-live="polite" hidden></aside>
<footer class="oudweb"><div class="krant"><p><span>${tips}</span><span aria-hidden="true">${tips}</span></p></div>
<ul class="knopjes"><li class="k1" aria-hidden="true">RIJM NOW!</li><li class="k2" aria-hidden="true">100% varken</li><li class="k3" aria-hidden="true">best viewed<br>in 1024×768</li><li class="teller">battles hier <b>${String(totaal()).padStart(6,'0')}</b></li><li><button data-venster="credits">Credits</button></li></ul></footer></div>`}

// ---- lobby: alles op een scherm ----
function lobby(){const v=VORMEN[S.vorm],rijmt=!['keten','plaatjes'].includes(S.vorm);return `<div class="scherm lobby" data-paneel="${bak.paneel}"><canvas></canvas>${VHS}
<header class="boven"><button class="terug" data-ga="home">‹ Menu</button><div class="maps" role="group" aria-label="Spelvorm">${Object.entries(VORMEN).map(([k,x])=>`<button data-kiesvorm="${k}" aria-pressed="${k===S.vorm}"><img src="beeld/${DECORVOOR[k]}.jpg" alt="" width="160" height="90"><b>${x.n}</b></button>`).join('')}</div></header>
<p class="uitleg"><b>${v.o}</b> ${v.t}</p>
<nav class="panelen" role="group" aria-label="Onderdeel">${[['spelers','Spelers'],['beats','Beat'],['woorden','Rijm']].map(([k,t])=>`<button data-paneel="${k}" aria-pressed="${bak.paneel===k}">${t}</button>`).join('')}</nav>
<main class="vensters">
${venster('spelers',`Spelers <span class="tel">${S.spelers.length}/16</span>`,`<div class="inh"><div class="spelers">${S.spelers.map((p,i)=>`<div style="--k:${POPPEN[p.p].kleur}"><button class="kopknop" data-pop-wissel="${i}" title="Ander dier" aria-label="Ander dier voor ${esc(p.n)}">${portret(p.p)}</button><input type="text" aria-label="Naam speler ${i+1}" data-naam="${i}" maxlength="18" value="${esc(p.n)}"><button class="weg" data-weg="${i}" aria-label="${esc(p.n)} verwijderen" ${S.spelers.length<2?'disabled':''}>×</button></div>`).join('')}</div>${S.spelers.length<16?'<button class="erbij" data-doe="erbij">+ Speler</button>':''}<p class="tip">Klik op een kop voor een ander dier.</p></div><div class="voet"><button data-venster="opties">Meer opties</button></div>`)}
${venster('beats',`Beats <span class="tel">${BEATS.length}</span>`,`<div class="chips" role="group" aria-label="Stijl"></div><div class="zoekrij"><label class="zoekveld">${ic('zoek')}<input type="search" id="beatzoek" placeholder="Zoek naam, maker of stijl" aria-label="Zoek een beat" value="${esc(bak.q)}" autocomplete="off"></label></div><div class="erbijbeat"></div><div class="kolom">${[['naam','Naam'],['maker','Maker'],['stijl','Stijl'],['bpm','Bpm']].map(([k,t])=>`<button data-sorteer="${k}">${t}</button>`).join('')}</div><ul class="beats"></ul><div class="voet">${keuze('daarna','Na elke partij',[['alles','een andere beat'],['stijl','een andere, zelfde stijl'],['hart','een van mijn favorieten'],['zelfde','dezelfde beat']])}</div>`)}
${venster('woorden','Rijm',S.vorm==='plaatjes'?`<div class="inh"><p>Hier hoef je niks te kiezen. Er komen steeds acht plaatjes die op elkaar rijmen, elk level sneller.</p><div class="proefplaat">${PLAATJES.slice(0,2).flatMap(g=>g.slice(0,4)).map(x=>`<span>${pictogram(x.e)}<small>${x.w}</small></span>`).join('')}</div></div>`:`<div class="inh">
${rijmt?`<div class="blader schemakeus"><button data-schema="-1" aria-label="Vorig rijmschema">${ic('links')}</button><p class="schemanaam" aria-live="polite"></p><button data-schema="1" aria-label="Volgend rijmschema">${ic('rechts')}</button></div><div class="voorbeeld" aria-hidden="true"></div>`:''}
<div class="blader pakkeus"><button data-pak="-1" aria-label="Vorig pakket">${ic('links')}</button><button class="pakkaart" data-venster="pakketten"></button><button data-pak="1" aria-label="Volgend pakket">${ic('rechts')}</button></div>
${rijmt?`<div class="keuzes">${keuze('vul','Invullen',[['alles','Alle woorden'],['half','Om en om zelf rijmen']])}${keuze('regels','Beurt',[4,8,16].map(r=>[r,`${r} regels, ${r*S.bpl} maten`]))}${keuze('zicht','Woord zien',[['blok','4 regels vooruit'],['regel','Per regel'],['laat','Op het laatst']])}${S.vorm==='vrij'?'':keuze('rondes','Rondes',[1,2,3,4].map(r=>[r,r===1?'1 ronde':`${r} rondes`]))}</div>`:'<p class="tip">Er komt een woord in beeld. Om de beurt een ander woord dat erop rijmt.</p>'}</div><div class="voet"><button data-doe="standaard">Standaard</button><button data-venster="pakketten">Woorden kiezen</button></div>`)}
</main>
<footer class="onder"><div class="speler"></div><div class="gaan"><p class="duur"></p><button class="knop groot" data-doe="start">Start</button></div></footer></div>`}

// ---- losse vensters ----
const VENSTERS={
opties:['Opties',()=>`${optie('Tempo','Eén blokje is één tel.','bpl',[[2,'Rustig'],[1,'Normaal'],[.5,'Onverantwoord']])}
${optie('Wie kiest de winnaar','Applaus meet met je microfoon. Het geluid blijft op dit apparaat.','jury',[['kies','Publiek'],['applaus','Applausmeter'],['varken','De varkens']])}
${optie('Challenges','Rare opdrachten midden in je couplet.','heffing',[[0,'Uit'],[1,'Soms'],[2,'Altijd']])}
${optie('Straf voor de verliezer','','boete',[['slok','Slokken'],['opdracht','Opdracht'],['oliebol','Oliebol'],['geen','Geen']])}
${optie('Waanzin','Het hoogste niveau heeft veel beweging en onverwachte koppen.','gek',[[0,'Rustig'],[1,'Lekker'],[2,'Van het padje']])}
<div class="optie"><div><b>Volume</b></div><input type="range" min="0" max="1" step=".05" value="${S.volume}" data-volume aria-label="Volume"></div>
${vink('zelfde','Beide rappers krijgen dezelfde woorden')}${vink('stem','Omroepstem',stemNl?(stemNl.localService?'Leest namen en straffen voor.':'Leest namen en straffen voor met de onlinestem van je browser.'):'Deze browser heeft geen Nederlandse stem.')}${vink('lipsync','Varkens rappen mee met je stem','Gebruikt de microfoon om de bek te bewegen.')}`],
pakketten:['Woorden kiezen',()=>`<div class="pakketten">${Object.entries(PAKKETTEN).map(([k,p])=>`<button data-pakket="${k}" aria-pressed="${S.pakketten.includes(k)}">${pictogram(p.i)}<span><b>${p.n}</b><small>${groepen(k).flat().length} woorden</small></span></button>`).join('')}</div>
<div class="eigen"><label for="eigen"><b>Eigen woorden</b><small>Eén rijmgroep per regel, met komma's ertussen. Eén los woord mag ook, dan komt er vanzelf rijm bij.</small></label><textarea id="eigen" rows="4" placeholder="Henk, slenk, flapdrol&#10;Marieke, schmieke, fabrieken&#10;hangmat">${esc(S.eigen)}</textarea>${vink('alleenEigen','Alleen mijn eigen woorden')}${vink('namen','Laat ook op de namen van spelers rijmen')}<button data-doe="link">Kopieer link met deze woorden</button></div>`],
scorebord:['Scorebord',()=>{const d=Object.entries(opslag.lees('rijm-dossier',{})).sort((a,b)=>b[1].w-a[1].w||a[1].v-b[1].v);return d.length?`<table><tr><th>Naam</th><th>Gewonnen</th><th>Verloren</th></tr>${d.map(([n,x])=>`<tr><td>${esc(n)}</td><td>${x.w}</td><td>${x.v}</td></tr>`).join('')}</table><button data-doe="wis">Alles wissen</button>`:'<p>Nog niks te zien. Speel een partij, dan komt de uitslag hier.</p>'}],
console:['Console',()=>`<div class="log" aria-live="polite"><p>Rijmcontrole console. Typ een woord en je krijgt er rijm op.</p></div><form data-form="console"><label for="cinvoer">]</label><input id="cinvoer" type="text" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="oliebol" aria-label="Woord"></form>`],
credits:['Credits',()=>`<p>Alles wat hier beweegt of klinkt is vrij te gebruiken materiaal van deze mensen. De beelden zijn ingekort en kregen een VHS-filter.</p><h3>Beeld</h3><ul>${CREDITS.map(([w,t,u,l])=>`<li>${w}, <a href="${u}" target="_blank" rel="noopener">${t}</a> (${l})</li>`).join('')}</ul><h3>Beats en hoezen</h3><p>${[...new Set(BEATS.map(b=>b.s))].map(esc).join(', ')}. <a href="beats/LICENTIE.md" target="_blank">Alle titels en licenties</a></p><h3>Verder</h3><p>Pixelplaatjes naar <a href="https://openmoji.org" target="_blank" rel="noopener">OpenMoji</a> (CC BY-SA 4.0). Letters: Sedgwick Ave Display, VT323 en Fira Sans (OFL).</p>`]};
const CREDITS=[['Jason Scott','Penny Arcade Expo 2007 Footage','https://archive.org/details/PennyArcadeExpo2007Footage','CC0'],['5-0 Productions, Andrew Livingston','A Closer Look, teaser 2','https://archive.org/details/50productionsandrewlivingston','CC BY-NC-SA 2.0'],['Andrew Cauthen','Turn Up The Suck','https://archive.org/details/tpdv0001','CC BY-SA 2.5'],['50-50.com','Chowder Bowl Contest 2009','https://archive.org/details/chowderbowl_contest_2009_16x9','CC BY-NC-SA 3.0 US'],['Shalimarlady Amy','Night Driving','https://archive.org/details/NightDriving_808','CC0'],['Draena','OpenArena Ratmod, Wolf-Snipe vs Draena','https://archive.org/details/openarena-ratmod-DvW-bloodrun_1','CC BY-SA 4.0']];
function zetVenster(n){const v=$('#venster'),[t,f]=VENSTERS[n];v.className=n;v.innerHTML=`<h2 class="balkje">${t}<button data-doe="dicht" aria-label="Sluiten">×</button></h2><div class="inh">${f()}</div>`;if(!v.open)v.showModal();if(n==='console')$('#cinvoer').focus()}

// ---- beats: bibliotheek en speler ----
const bak={q:'',sort:'mix',stijl:'alles',paneel:'spelers',plek:0};
const hartjes=()=>opslag.lees('rijm-hart',[]);
const alsBeat=k=>{const i=Muziek.info(k);return i&&{k,n:i.n,a:i.a,bpm:i.bpm,g:i.g}};
const eigenBeats=()=>[...Muziek.bestanden.map(b=>'mp3:'+b.id),...opslag.lees('rijm-links',[]).map(b=>'yt:'+b.id)];
const stijlNaam=b=>b.k.startsWith('yt:')?'YouTube':b.k.startsWith('mp3:')?'Eigen mp3':STIJLEN[b.g]||'';
function beatLijst(){const h=hartjes(),q=bak.q.trim().toLowerCase();let l=bak.stijl==='eigen'?[...eigenBeats(),...BEKEND.map(b=>'yt:'+b.id)]:bak.stijl==='hart'?h:[...Muziek.bestanden.map(b=>'mp3:'+b.id),...BEATS.map(b=>'eigen:'+b.id)];l=l.map(alsBeat).filter(Boolean);
 if(STIJLEN[bak.stijl])l=l.filter(b=>b.g===bak.stijl);if(q)l=l.filter(b=>`${b.n} ${b.a} ${stijlNaam(b)} ${Math.round(b.bpm||0)}`.toLowerCase().includes(q));
 const f={naam:(a,b)=>a.n.localeCompare(b.n),maker:(a,b)=>a.a.localeCompare(b.a)||a.n.localeCompare(b.n),stijl:(a,b)=>stijlNaam(a).localeCompare(stijlNaam(b)),traag:(a,b)=>(a.bpm||999)-(b.bpm||999),snel:(a,b)=>(b.bpm||0)-(a.bpm||0)}[bak.sort];return f?l.sort(f):l}
// welke beat hierna, zonder steeds dezelfde te krijgen
const gehad=[];function volgendeBeat(altijd){const nu=Muziek.nu?.sleutel||S.beat,e=k=>BEATS.find(b=>'eigen:'+b.id===k);let o=S.daarna==='hart'?hartjes().filter(Muziek.info.bind(Muziek)):S.daarna==='stijl'&&e(S.beat)?BEATS.filter(b=>b.g===e(S.beat).g).map(b=>'eigen:'+b.id):[];
 if(o.length<2)o=[...BEATS.map(b=>'eigen:'+b.id),...Muziek.bestanden.map(b=>'mp3:'+b.id)];gehad.push(nu);while(gehad.length>o.length*.6)gehad.shift();const vers=o.filter(k=>k!==nu&&!gehad.includes(k));return kies(vers.length?vers:o.filter(k=>k!==nu))}
const isAan=k=>Muziek.nu?.sleutel===k;
const hartKnop=k=>`<button class="hartje" data-hart="${k}" aria-pressed="${hartjes().includes(k)}" aria-label="Favoriet">${ic('hart')}</button>`;
function verfBak(){const c=$('.chips');if(!c)return;const nH=hartjes().length;c.innerHTML=[['alles','Alles'],['hart',`Favorieten${nH?` (${nH})`:''}`],...Object.entries(STIJLEN),['eigen','+ Eigen']].map(([k,t])=>`<button data-stijl="${k}" aria-pressed="${bak.stijl===k}">${t}</button>`).join('');
 $('.erbijbeat').innerHTML=bak.stijl==='eigen'?`<label class="bestand">Mp3 kiezen<input type="file" accept="audio/*" multiple data-mp3></label><form data-form="yt"><input type="text" id="yturl" placeholder="of plak een YouTube-link" aria-label="YouTube-link"><button>Toevoegen</button></form><small>Bij een mp3 zoekt het spel zelf de tel, en het bestand blijft op dit apparaat. Bij YouTube tik je de eerste keer vier tellen mee.</small>`:'';verfLijst()}
function verfLijst(){const u=$('.beats');if(!u)return;const l=beatLijst(),eigen=eigenBeats(),so={traag:'bpm',snel:'bpm'}[bak.sort]||bak.sort;$$('.kolom button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.sorteer===so));
 u.innerHTML=l.map(b=>`<li class="${S.beat===b.k?'aan':''}${isAan(b.k)?' speelt':''}" data-rij="${b.k}"><button class="kiesbeat" data-beat="${b.k}" aria-pressed="${S.beat===b.k}"><span class="mhoes"><canvas data-hoes="${b.k}" width="80" height="80"></canvas><i></i></span><b>${esc(b.n)}</b><span>${esc(b.a)}</span><span>${stijlNaam(b)}</span><span>${b.bpm?Math.round(b.bpm):'?'}</span></button>${eigen.includes(b.k)?`<button class="hartje" data-beatweg="${b.k}" aria-label="Verwijderen">×</button>`:''}${hartKnop(b.k)}</li>`).join('')||`<li class="leeg">${bak.stijl==='hart'&&!bak.q?'Nog geen favorieten. Druk op het hartje naast een beat.':'Geen beat gevonden.'}</li>`;verfHoezen(u)}
const klok=x=>x?`${x/60|0}:${String(x%60|0).padStart(2,'0')}`:'0:00',duurVan=b=>(BEATS.find(x=>'eigen:'+x.id===b.k)?.maten||0)*240/(b.bpm||1);
// speler onderin, zoals dat hoorde in 2003
function verfSpeler(){const e=$('.speler');if(!e)return;const b=alsBeat(S.beat)||alsBeat(STAND.beat),sp=isAan(b.k),t=`${esc(b.n)} - ${esc(b.a)} &nbsp;(${b.bpm?Math.round(b.bpm)+' bpm':'tempo onbekend'}) &nbsp;***&nbsp; `;
 e.innerHTML=`<canvas data-hoes="${b.k}" width="160" height="160"></canvas><div class="lcd"><b class="tijden">${klok(bak.plek*duurVan(b))}</b><h3 aria-label="${esc(b.n)}, ${esc(b.a)}"><span>${t}</span><span aria-hidden="true">${t}</span></h3><input type="range" class="tijd" min="0" max="1000" value="${Math.round(bak.plek*1000)}" data-tijd aria-label="Plek in de beat"></div>
<div class="knoppen"><button data-doe="vorige" aria-label="Vorige beat">${ic('vorige')}</button><button data-doe="speel" aria-label="${sp?'Stop':'Luister'}">${ic(sp?'stop':'speel')}</button><button data-doe="volgende" aria-label="Volgende beat">${ic('volgende')}</button><button data-doe="dobbel" aria-label="Verras me" title="Verras me">${ic('dobbel')}</button>${hartKnop(b.k)}<input type="range" min="0" max="1" step=".05" value="${S.volume}" data-volume aria-label="Volume"></div>`;verfHoezen(e);e.classList.toggle('draait',sp)}
const merk=()=>{$$('.beats li[data-rij]').forEach(l=>{const z=l.dataset.rij===S.beat;l.classList.toggle('aan',z);l.classList.toggle('speelt',isAan(l.dataset.rij));$('.kiesbeat',l).setAttribute('aria-pressed',z)});verfSpeler();ververs()};
async function kiesBeat(k,speel){if(k!==S.beat)bak.plek=0;S.beat=k;if(speel){const p=bak.plek;merk();const r=await Muziek.start(k);if(r.weg)return;if(r.ijk){Muziek.stop();melding('Dit nummer tik je de eerste keer in. Dat gebeurt zodra je begint.')}else if(p)Muziek.spoel(p)}merk()}
function beatStop(){if(Muziek.nu){const t=Muziek.tijd();if(t&&Muziek.nu.sleutel===S.beat)bak.plek=t.t/t.d;Muziek.stop()}}
const naarBeat=k=>$(`[data-rij="${CSS.escape(k)}"]`)?.scrollIntoView({block:'nearest'});
const stapBeat=d=>{const l=beatLijst().map(b=>b.k),i=l.indexOf(S.beat);if(!l.length)return;const k=l[(i+d+l.length)%l.length];kiesBeat(k,true);naarBeat(k)};

// hoezen: zonder eigen hoes krijgt een nummer zijn eigen varken
const hoesKast={},HKL=[['#ff2f7d','#7a0a4a'],['#ffb52e','#c4500a'],['#19b5ff','#0b3fc4'],['#e8f000','#2f7d0b'],['#9a4bff','#2a0a6e'],['#22e0a0','#01689b'],['#ff5a3c','#5a0018'],['#c7ccda','#23252f'],['#f7a8c4','#a90061'],['#8dff3c','#14371a']];
function hoes(k,m){return hoesKast[k+m]??=doek(m,m,g=>{let z=7;for(const c of k)z=z*31+c.charCodeAt(0)|0;const r=zaad(z);for(let i=0;i<5;i++)r();const[a,b]=HKL[r()*HKL.length|0],q=r()*6|0;g.fillStyle=verloop(g,0,0,m*r(),m,[0,a],[1,b]);g.fillRect(0,0,m,m);g.fillStyle=g.strokeStyle='#ffffff';g.globalAlpha=.2;
 if(q===0)for(let i=0;i<9;i++){g.beginPath();g.moveTo(m/2,m*.6);g.arc(m/2,m*.6,m*1.2,i/9*TAU,(i+.5)/9*TAU);g.fill()}else if(q===1)for(let i=0;i<12;i++)for(let j=0;j<12;j++){g.beginPath();g.arc((i+.5)*m/12,(j+.5)*m/12,m*.036*(1-j/14),0,TAU);g.fill()}else if(q===2){g.rotate(-.5);for(let i=-8;i<14;i++)g.fillRect(-m,i*m*.15,m*3,m*.07);g.rotate(.5)}else if(q===3){g.lineWidth=m*.035;for(let i=1;i<8;i++){g.beginPath();g.arc(m/2,m*.55,i*m*.13,0,TAU);g.stroke()}}else if(q===4)for(let i=0;i<8;i++)for(let j=0;j<8;j++)(i+j)%2&&g.fillRect(i*m/8,j*m/8,m/8,m/8);else{g.lineWidth=m*.045;for(let j=0;j<9;j++){g.beginPath();for(let i=0;i<=20;i++)g.lineTo(i*m/20,j*m*.14+Math.sin(i*.9+j)*m*.035);g.stroke()}}
 g.globalAlpha=1;const pop=POPLIJST[r()*4|0],p=POPPEN[pop],sch=m/(p.kop[1]*(2.05+r()*.35)),sp=r()<.5;g.translate(m/2,m*.6);g.rotate((r()-.5)*.34);tekenPop(g,{pop,dans:0,tel:.5,bek:r()<.65?.35+r()*.6:0,bril:pop!=='papa'&&r()<.55,ketting:r()<.75,hoed:[null,'pet','punt','kroon','pet'][r()*5|0],spiegel:sp},(sp?-1:1)*(p.mid-p.kop[0])*sch,(p.grond-p.kop[1])*sch,p.grond*sch)})}
// echte hoes van de uitgave als die er is, anders een varken; pas tekenen als het plaatje binnen is
const hoesBeeld={};let platenOk=false;platenKlaar.then(()=>platenOk=true);
function verfHoezen(e){$$('canvas[data-hoes]',e).forEach(c=>{const k=c.dataset.hoes,h=BEATS.find(b=>'eigen:'+b.id===k)?.h,g=c.getContext('2d'),varken=()=>{if(platenOk)g.drawImage(hoes(k,c.width),0,0);else platenKlaar.then(()=>c.dataset.hoes===k&&g.drawImage(hoes(k,c.width),0,0))};if(!h)return varken();
 let b=hoesBeeld[h];if(!b){b=hoesBeeld[h]=new Image();b.src=`img/hoes/${h}.webp`}const zet=()=>{if(c.dataset.hoes!==k)return;if(b.naturalWidth){g.imageSmoothingQuality='high';g.drawImage(b,0,0,c.width,c.height)}else varken()};if(b.complete)zet();else{b.addEventListener('load',zet);b.addEventListener('error',zet)}})}

// ---- woorden: rijmschema en pakket ----
let proef=[];
function verfVoorbeeld(nieuw=true){const e=$('.voorbeeld');if(e&&e.clientWidth){if(nieuw||!proef.length)proef=new Molen().blok();if(!e.children.length)e.innerHTML='<i class="blokje"></i>'.repeat(4);const b=e.firstElementChild,verh=b.clientWidth/Math.max(1,b.clientHeight)*.9;
  e.innerHTML=proef.map(x=>`<i class="blokje"></i><i class="blokje"></i><i class="blokje"></i><span class="blokje woord${x.w?'':' zelf'}" style="--r:${RIJMKLEUR[x.g]}">${vulTekst(x.w||'rijm zelf',verh)}</span>`).join('');e.vak=null}
 const s=$('.schemanaam');if(s){const c=SCHEMAS[S.schema]||SCHEMAS.paar;s.innerHTML=`<b>${c.n}</b> <span>${c.p}</span><small>${c.o}</small>`}
 const k=$('.pakkaart');if(!k)return;const ids=Object.keys(PAKKETTEN),l=S.pakketten,een=l.length===1&&PAKKETTEN[l[0]];k.innerHTML=een?`<em>${pictogram(een.i)}</em><span><b>${een.n}</b><small>${ids.indexOf(l[0])+1} van ${ids.length}, ${groepen(l[0]).flat().length} woorden</small></span>`:`<em>${(l.length?l:['oudnieuw']).slice(0,3).map(i=>pictogram(PAKKETTEN[i].i)).join('')}</em><span><b>${l.length?'Alles door elkaar':'Geen pakket gekozen'}</b><small>${l.length} pakketten, ${woordTal()} woorden</small></span>`}
function stapPak(d){const ids=Object.keys(PAKKETTEN);if(S.pakketten.length!==1)S.mix=S.pakketten;const p=S.pakketten.length===1?ids.indexOf(S.pakketten[0]):-1,n=((p+1+d+ids.length+1)%(ids.length+1))-1;S.pakketten=n<0?(S.mix?.length>1?S.mix:STAND.pakketten):[ids[n]];verfVoorbeeld();ververs()}

// ---- schermen wisselen ----
function toon(p){pag=p;cancelAnimationFrame(heldRaf);const e=$('#pagina');e.innerHTML=({home,lobby})[p]();verfPortretten(e);if(p!=='lobby'&&!Toneel.aan)Muziek.stop();if(p==='lobby'){verfBak();verfSpeler();verfVoorbeeld();naarBeat(S.beat);lobbyStart()}else homeStart();ververs()}
function ververs(){const m=mag(),d=$('.duur');if(d){d.textContent=m||duur();d.classList.toggle('mis',!!m)}const b=$('[data-doe=start]');if(b)b.disabled=!!m;bewaar()}
// opnieuw opbouwen zonder je plek in de lijsten kwijt te raken
function herteken(){const plek=$$('.beats,.inh',$('#pagina')).map(x=>x.scrollTop);toon('lobby');$$('.beats,.inh',$('#pagina')).forEach((x,i)=>x.scrollTop=plek[i]||0)}
function lobbyStart(){const c=$('.lobby canvas');held=new Podium(c,DECORVOOR[S.vorm],true);held.gek=Math.min(1,S.gek);let v=performance.now();
 const lus=n=>{if(pag!=='lobby'||Toneel.aan||!c.isConnected)return;heldRaf=requestAnimationFrame(lus);const dt=Math.min(.1,(n-v)/1000);v=n;const sp=!!Muziek.nu,b=Muziek.beat();if(!rustig)held.teken(sp?b:n/1000*1.3,dt,sp);
  if(!sp)return;const t=Muziek.tijd(),r=$('.tijd');if(r&&t&&!r.matches(':active')){r.value=t.t/t.d*1000;$('.tijden').textContent=klok(t.t)}
  const e=$('.voorbeeld');if(e&&b>=0){const vak=Math.floor(b)%16;if(e.vak!==vak){if(vak===0&&e.vak!=null)verfVoorbeeld();e.vak=vak;[...e.children].forEach((x,i)=>{x.classList.toggle('aan',i===vak);x.classList.toggle('geweest',i<vak)})}}};
 if(rustig)setTimeout(()=>held.teken(.5,0,false),400);heldRaf=requestAnimationFrame(lus)}
function homeStart(){const c=$('.start canvas'),smal=innerWidth<760;held=new Podium(c,'start',true);held.gek=Math.min(1,S.gek);held.acteurs=[{pop:'giraf',x:.56,y:.98,h:.72,hoed:'punt',seed:2},{pop:'papa',x:.72,y:1.02,h:.84,ketting:1,hoed:'pet',goud:1},{pop:'peppa',x:.9,y:1.04,h:.7,bril:1,ketting:1,seed:1},{pop:'george',x:.625,y:1.03,h:.4,hoed:'kroon',seed:3}];if(smal)held.acteurs.forEach((a,i)=>{a.x=[.14,.5,.86,.3][i];a.h=[.36,.42,.36,.22][i];a.y=.93});
 const inf=$('.info'),wijs=(k,h)=>{if(h){const[t,x,o]=h;inf.innerHTML=`<b>${t}</b><p>${x}</p>${o?`<small>${o}</small>`:''}`;inf.hidden=false}if(!rustig&&k&&k!==held.plek){held.zet(k);held.hik=.22}};
 $$('.hoofdmenu button').forEach(b=>{b.onpointerenter=b.onfocus=()=>{const v=VORMEN[b.dataset.vorm];v?wijs(DECORVOOR[b.dataset.vorm],[v.n,v.t,`${v.o}, ${v.min} tot ${v.max} spelers`]):b.dataset.info?wijs('start',b.dataset.info.split('|')):(inf.hidden=true,wijs('start'))}});
 const kl=$('.klokje'),tik=()=>{const d=new Date,z=x=>String(x).padStart(2,'0');kl.innerHTML=`${z(d.getHours())}:${z(d.getMinutes())}:${z(d.getSeconds())}<br>${['JAN','FEB','MRT','APR','MEI','JUN','JUL','AUG','SEP','OKT','NOV','DEC'][d.getMonth()]} ${d.getDate()} 2003`};tik();let v=performance.now(),s=0;
 const lus=n=>{if(pag!=='home'||Toneel.aan||!c.isConnected)return;heldRaf=requestAnimationFrame(lus);const dt=Math.min(.1,(n-v)/1000);v=n;if((s+=dt)>1){s=0;tik()}for(const a of held.acteurs){if(a.porre>0)a.porre-=dt*1.5;a.bek=Math.max(0,a.porre||0)}held.teken(n/1000*1.3,dt,false)};if(rustig)platenKlaar.then(()=>setTimeout(()=>held.teken(.5,0,false),300));else heldRaf=requestAnimationFrame(lus);
 c.onpointerdown=e=>{const a=held.raak(e.clientX,e.clientY);if(a){Muziek.wek();sfx('knor',{f:95*POPPEN[a.pop].stem});a.porre=1}}}

async function startSpel(vorm=S.vorm,sleutel=S.beat){Muziek.wek();beatStop();S.spelers.forEach((p,i)=>p.n=p.n.trim()||`Speler ${i+1}`);bewaar();if(S.lipsync&&!await Mic.aan()){S.lipsync=false;melding('Geen microfoon gevonden. De varkens verzinnen zelf iets.')}
 if(S.gek&&!rustig){document.body.classList.add('zap');sfx('wissel');await wacht(380);document.body.classList.remove('zap')}
 $('#pagina').hidden=true;const ok=await Toneel.open(sleutel,DECORVOOR[vorm]);if(ok)await Vormen[vorm]()}
function stopSpel(){if(!Toneel.aan)return;Toneel.sluit();$('#pagina').hidden=false;toon(pag)}
const ytId=u=>(u.match(/(?:v=|youtu\.be\/|shorts\/|embed\/|live\/)([\w-]{11})/)||u.trim().match(/^([\w-]{11})$/)||[])[1];
function kiesVorm(k){S.vorm=k;while(S.spelers.length<VORMEN[k].min)erbij()}
function zetPaneel(k){bak.paneel=k;const l=$('.lobby');if(!l)return;l.dataset.paneel=k;$$('.panelen button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.paneel===k));if(k==='woorden')verfVoorbeeld(false);if(k==='beats')naarBeat(S.beat)}

document.addEventListener('click',async e=>{const b=e.target.closest('button');if(e.target.id==='venster')return e.target.close();if(!b||b.closest('#toneel'))return;const d=b.dataset;
 if(d.ga)toon(d.ga);
 else if(d.venster)zetVenster(d.venster);
 else if(d.vorm){kiesVorm(d.vorm);toon('lobby')}
 else if(d.kiesvorm){kiesVorm(d.kiesvorm);herteken();held.hik=.22}
 else if(d.paneel)zetPaneel(d.paneel);
 else if(d.zet){S[d.zet]=JSON.parse(d.v);if(d.zet==='gek'&&held)held.gek=Math.min(1,S.gek);$$(`[data-zet="${d.zet}"]`).forEach(x=>x.setAttribute('aria-pressed',x===b));ververs()}
 else if(d.popWissel){const p=S.spelers[d.popWissel];p.p=POPLIJST[(POPLIJST.indexOf(p.p)+1)%POPLIJST.length];const c=$('canvas',b);c.dataset.pop=p.p;b.parentElement.style.setProperty('--k',POPPEN[p.p].kleur);verfPortretten(b);Muziek.wek();sfx('knor',{f:95*POPPEN[p.p].stem,kort:1});ververs()}
 else if(d.weg){S.spelers.splice(+d.weg,1);herteken()}
 else if(d.pakket){const i=S.pakketten.indexOf(d.pakket);i<0?S.pakketten.push(d.pakket):S.pakketten.splice(i,1);b.setAttribute('aria-pressed',i<0);if(S.pakketten.length>1)S.mix=[...S.pakketten];verfVoorbeeld();ververs()}
 else if(d.beat){if(isAan(d.beat)){beatStop();merk()}else kiesBeat(d.beat,true)}
 else if(d.hart){const h=hartjes(),i=h.indexOf(d.hart);i<0?h.push(d.hart):h.splice(i,1);opslag.zet('rijm-hart',h);$$(`[data-hart="${CSS.escape(d.hart)}"]`).forEach(x=>x.setAttribute('aria-pressed',i<0));if(bak.stijl==='hart'||h.length<2)verfBak();else{const c=$('[data-stijl=hart]');if(c)c.textContent=`Favorieten (${h.length})`}}
 else if(d.stijl){bak.stijl=d.stijl;verfBak();$('.beats').scrollTop=0}
 else if(d.sorteer){const s=d.sorteer;bak.sort=s==='bpm'?{traag:'snel',snel:'mix'}[bak.sort]||'traag':bak.sort===s?'mix':s;verfLijst();$('.beats').scrollTop=0}
 else if(d.schema){const l=Object.keys(SCHEMAS),i=l.indexOf(S.schema);S.schema=l[(i+ +d.schema+l.length)%l.length];verfVoorbeeld();ververs()}
 else if(d.pak)stapPak(+d.pak);
 else if(d.beatweg){const[s,id]=d.beatweg.split(':');if(s==='mp3'){Muziek.bestanden=Muziek.bestanden.filter(x=>x.id!==id);kluis.weg(id).catch(()=>{})}else opslag.zet('rijm-links',opslag.lees('rijm-links',[]).filter(x=>x.id!==id));if(S.beat===d.beatweg){Muziek.stop();S.beat=STAND.beat}verfBak();merk()}
 else if(d.doe)({erbij(){erbij();herteken();$$('[data-naam]').at(-1)?.select()},start:()=>startSpel(),direct(){startSpel('vrij','eigen:'+kies(BEATS).id)},
  speel(){if(isAan(S.beat)){beatStop();merk()}else kiesBeat(S.beat,true)},vorige(){stapBeat(-1)},volgende(){stapBeat(1)},dobbel(){const l=beatLijst().filter(x=>x.k!==S.beat);if(l.length){const k=kies(l).k;kiesBeat(k,true);naarBeat(k)}},
  standaard(){for(const k of['schema','vul','zicht','regels','rondes','bpl','pakketten','alleenEigen','namen'])S[k]=structuredClone(STAND[k]);herteken()},
  vol(){document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen?.().catch(()=>{})},wis(){opslag.zet('rijm-dossier',{});zetVenster('scorebord')},dicht(){$('#venster').close()},
  async link(){const h=new URL(location.href);h.hash='w='+encodeURIComponent(S.eigen);try{await navigator.clipboard.writeText(h.href);melding('Link gekopieerd. Wie hem opent krijgt deze woorden erbij.')}catch{prompt('Kopieer deze link',h.href)}}})[d.doe]?.()});
$('#venster').addEventListener('close',()=>{if(pag==='lobby'&&!Toneel.aan)herteken()});
function zetVolume(x){S.volume=x;Muziek.zetVolume(x);bewaar();$$('[data-volume]').forEach(e=>e.value=x);$('.volume')?.classList.toggle('uit',!x)}
function erbij(){if(S.spelers.length>=16)return;const n=S.spelers.length;S.spelers.push({n:`Speler ${n+1}`,p:POPLIJST[(n+1)%4]})}
document.addEventListener('input',e=>{const t=e.target,d=t.dataset;if(d.naam!=null){S.spelers[d.naam].n=t.value;ververs()}else if(t.id==='eigen'){S.eigen=t.value;ververs()}else if(t.id==='beatzoek'){bak.q=t.value;verfLijst()}else if('tijd'in d){bak.plek=t.value/1000;if(isAan(S.beat))Muziek.spoel(bak.plek)}else if('volume'in d){zetVolume(+t.value)}});
document.addEventListener('focusin',e=>{if(e.target.dataset?.naam!=null&&/^Speler \d+$/.test(e.target.value))e.target.select()});
document.addEventListener('change',async e=>{const t=e.target,d=t.dataset;if('volume'in d)t.blur();if(d.vink){S[d.vink]=t.checked;ververs();if(d.vink==='alleenEigen'||d.vink==='namen')verfVoorbeeld()}else if(t.id==='eigen')verfVoorbeeld();else if(d.kies){S[d.kies]=JSON.parse(t.value);if(d.kies==='vul')verfVoorbeeld();ververs()}else if('mp3'in d)mp3Erbij(t.files)});
async function mp3Erbij(l){const f=[...l].filter(x=>/^audio\//.test(x.type)||/\.(mp3|m4a|wav|ogg|flac)$/i.test(x.name));if(!f.length)return melding('Dat zijn geen muziekbestanden.');let goed,k=0;for(const x of f){melding(`Tel zoeken, ${++k} van ${f.length}: ${x.name}`);try{goed=await Muziek.voegToe(x)}catch{melding(`${x.name} kan niet worden gelezen.`)}}if(goed){S.beat='mp3:'+goed.id;bak.stijl='alles';bak.q='';bak.paneel='beats';bewaar();toon('lobby');melding(`${k===1?goed.n+' staat':'Je nummers staan'} klaar. Loopt er een toch naast de tel, gebruik dan "tel" bovenin tijdens het spelen. Dat wordt onthouden.`)}}
addEventListener('resize',()=>{if(pag==='lobby'&&!Toneel.aan)verfVoorbeeld(false)});document.fonts?.ready.then(()=>{if(pag==='lobby')verfVoorbeeld(false)});
document.addEventListener('dragover',e=>{if(!Toneel.aan&&e.dataTransfer?.types.includes('Files'))e.preventDefault()});
document.addEventListener('drop',e=>{if(Toneel.aan||!e.dataTransfer?.files.length)return;e.preventDefault();mp3Erbij(e.dataTransfer.files)});
document.addEventListener('submit',e=>{e.preventDefault();const f=e.target.dataset.form;if(f==='console')typ($('#cinvoer'));if(f==='yt'){const id=ytId($('#yturl').value);if(!id)return melding('Dit is geen YouTube-link.');const l=opslag.lees('rijm-links',[]);if(!l.some(x=>x.id===id))l.push({id,n:'YouTube '+id,a:'Eigen link',bpm:null,yt:[id]});opslag.zet('rijm-links',l);S.beat='yt:'+id;verfBak();merk()}});
// console: typ een woord, krijg rijm
const GEHEIM={help:'Typ een woord. Of probeer: godmode, noclip, sv_cheats 1.',godmode:'godmode ON. Helpt niet bij rijmen.',noclip:'noclip ON. Pas op voor de muur.','sv_cheats 1':'Cheats staan uit op deze server. Leer rijmen.',quit:'Nee.'};
function typ(i){const q=i.value.trim(),l=$('.log');if(!q)return;i.value='';const r=GEHEIM[q.toLowerCase()]?[GEHEIM[q.toLowerCase()]]:zoekRijm(q).slice(0,30);const a=document.createElement('p'),b=document.createElement('p');a.textContent=']'+q;a.className='vraag';b.textContent=r.length?r.join(', '):`Unknown command "${q}". Hier rijmt niks op, je staat er alleen voor.`;l.append(a,b);l.scrollTop=l.scrollHeight}
document.addEventListener('keydown',e=>{const t=e.target;if(t.matches('input,textarea,select')||e.ctrlKey||e.metaKey||e.altKey)return;
 if(!Toneel.aan){if(pag!=='home'||$('#venster').open)return;const l=$$('.hoofdmenu button'),i=l.indexOf(document.activeElement),d={ArrowDown:1,ArrowUp:-1}[e.key];if(d){e.preventDefault();l[(i+d+l.length+(i<0&&d<0?1:0))%l.length].focus()}return}
 if(e.repeat){if(e.key===' ')e.preventDefault();return}if(t.closest?.('button')&&e.key==='Enter')return;if(Toneel.toets(e.key))e.preventDefault()});
if(location.hash.startsWith('#w=')){try{const w=decodeURIComponent(location.hash.slice(3)),h=new Set(S.eigen.split('\n').map(x=>x.trim()));for(const r of w.split('\n'))if(r.trim())h.add(r.trim());S.eigen=[...h].filter(Boolean).join('\n').slice(0,8000);history.replaceState(null,'',location.pathname);setTimeout(()=>melding('De meegestuurde woorden staan erbij.'),500)}catch{}}
Muziek.tv=$('#tv');kluis.alles().then(l=>{Muziek.bestanden=l||[];if(l?.length&&pag==='lobby'){verfBak();merk()}});
platenKlaar.then(()=>verfPortretten());toon('home');
