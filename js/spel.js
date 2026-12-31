// Schermen, instellingen en opstarten
const rustig=matchMedia('(prefers-reduced-motion: reduce)').matches;
const STAND={vorm:'battle',spelers:[{n:'Player 1',p:'peppa'},{n:'Player 2',p:'papa'}],beat:'eigen:truepros',daarna:'alles',pakketten:Object.keys(PAKKETTEN).filter(k=>PAKKETTEN[k].aan),taal:'nl',eigen:'',alleenEigen:false,namen:false,bpl:1,regels:4,rondes:2,schema:'paar',vul:'alles',zicht:'blok',zelfde:false,jury:'kies',heffing:1,boete:'slok',gek:rustig?0:1,stem:true,lipsync:false,volume:.8};
window.S={...STAND,...opslag.lees('rijmcontrole-1',{})};
// oude standen eenmalig omzetten
if(!opslag.lees('rijm-blokjes',0)){S.bpl=1;opslag.zet('rijm-blokjes',1)}
if(!opslag.lees('rijm-gamen',0)){if(S.pakketten?.length>1&&!S.pakketten.includes('gamen'))S.pakketten.push('gamen');opslag.zet('rijm-gamen',1)}
if(S.wissel===false)S.daarna='zelfde';delete S.wissel;if(S.schema==='zelf'){S.schema='paar';S.vul='half'}
if(!Muziek.info(S.beat)&&!S.beat?.startsWith('mp3:'))S.beat=STAND.beat;
S.spelers=(S.spelers||[]).filter(p=>p&&POPPEN[p.p]);if(!S.spelers.length)S.spelers=structuredClone(STAND.spelers);
for(const p of S.spelers)p.n=p.n.replace(/^Speler (\d+)$/,'Player $1');
const bewaar=()=>opslag.zet('rijmcontrole-1',S);Muziek.volume=S.volume;
const VORMEN={
battle:{o:'1v1_boksring',n:'1v1',t:'Two rappers take turns. The crowd picks the winner. With more players, the winner stays on.',min:2,max:16},
toernooi:{o:'lan_party',n:'Tournament',t:'Brackets until one rhyme champion is left. Works with 3 to 16 players.',min:3,max:16},
vrij:{o:'fs_skatepark',n:'Freestyle',t:'No winner, no end. The beat keeps going and the mic goes round.',min:1,max:16},
keten:{o:'race_nacht',n:'Knockout',t:'One word, round the circle. Miss your rhyme and you lose a life. It keeps getting faster.',min:2,max:16},
plaatjes:{o:'dm_dansmat',n:'Pictures',t:'Eight pictures, eight beats. Say what you see on every beat. It all rhymes, so your tongue will trip.',min:1,max:16}};
const portret=(p,i)=>`<canvas class="portret" data-pop="${p}" data-wie="${i}" width="96" height="96"></canvas>`;
function verfPortretten(e=document){$$('canvas[data-pop]',e).forEach(c=>{const g=c.getContext('2d'),m=c.width,p=POPPEN[c.dataset.pop],k=m/(p.kop[1]*2.6);g.clearRect(0,0,m,m);g.save();g.beginPath();g.rect(0,0,m,m);g.clip();tekenPop(g,{pop:c.dataset.pop,dans:0,tel:.5,bek:c.dataset.bek?.6:0,...(S.spelers[c.dataset.wie]?kleding(S.spelers[c.dataset.wie]):{})},m/2+(p.mid-p.kop[0])*k,m*.62+(p.grond-p.kop[1])*k,p.grond*k);g.restore()})}
function melding(t,terug){const m=$('#melding');m.textContent=t;if(terug){const b=document.createElement('button');b.textContent='Undo';b.onclick=()=>{m.hidden=true;terug()};m.append(b)}m.hidden=false;clearTimeout(m.t);m.t=setTimeout(()=>m.hidden=true,terug?9000:6000)}Muziek.melding=melding;

// ---- bouwstenen ----
const venster=(id,titel,inh)=>`<section class="win" id="${id}"><h2 class="balkje">${titel}</h2>${inh}</section>`;
const seg=(k,l)=>`<div class="seg" role="group">${l.map(([v,t])=>`<button type="button" data-zet="${k}" data-v='${JSON.stringify(v)}' aria-pressed="${S[k]===v}">${t}</button>`).join('')}</div>`;
const optie=(t,sub,k,l)=>`<div class="optie"><div><b>${t}</b>${sub?`<small>${sub}</small>`:''}</div>${seg(k,l)}</div>`;
const vink=(k,t,sub='')=>`<label class="vink"><input type="checkbox" data-vink="${k}" ${S[k]?'checked':''}><span><b>${t}</b>${sub?`<small>${sub}</small>`:''}</span></label>`;
const keuze=(k,t,l)=>`<label class="keuze"><span>${t}</span><select data-kies="${k}">${l.map(([x,n])=>`<option value='${JSON.stringify(x)}' ${S[k]===x?'selected':''}>${n}</option>`).join('')}</select></label>`;
const woordTal=()=>S.pakketten.reduce((a,k)=>a+(PAKKETTEN[k]?groepen(k).flat().length:0),0)+S.eigen.split(/[\n,;]/).filter(x=>x.trim()).length;
function duur(){const b=Muziek.info(S.beat)?.bpm||92,maat=240/b,n=S.spelers.length,v=S.regels*S.bpl*maat,m=S.rondes*2*v+2*maat+15;const s={battle:m,toernooi:(n-1)*(m+12)+2*v,keten:n*45,plaatjes:n*60}[S.vorm];return s?`Takes about ${s<90?Math.round(s/10)*10+' seconds':Math.round(s/60)+' minutes'}`:'Goes on as long as you like'}
const mag=()=>{const v=VORMEN[S.vorm],n=S.spelers.filter(p=>p.n.trim()).length;return n<v.min?`Needs at least ${getal(v.min)} players`:''};

let pag='home',held,heldRaf;
const VHS='<div class="vhs"></div>';

// ---- hoofdmenu ----
function home(){return `<div class="scherm start"><canvas></canvas>${VHS}
<main class="menu"><h1 class="logo">${graf('logo')}</h1>
<nav class="hoofdmenu"><button data-ga="lobby">Play</button><button data-venster="opties">Options</button><button data-venster="scorebord">Scoreboard</button><button data-venster="credits">Credits</button></nav></main></div>`}

const taalKeus=()=>`<div class="taal"><span>Words in</span>${seg('taal',[['nl','Dutch'],['en','English']])}</div>`;
// ---- lobby: alles op een scherm ----
function lobby(){const v=VORMEN[S.vorm],rijmt=!['keten','plaatjes'].includes(S.vorm);return `<div class="scherm lobby" data-paneel="${bak.paneel}"><canvas></canvas>${VHS}
<header class="boven"><button class="terug" data-ga="home">‹ Menu</button><div class="maps" role="group" aria-label="Game mode">${Object.entries(VORMEN).map(([k,x])=>`<button data-kiesvorm="${k}" aria-pressed="${k===S.vorm}"><img src="beeld/${DECORVOOR[k]}.jpg?2" alt="" width="160" height="90">${graf(k)}</button>`).join('')}</div></header>
<p class="uitleg"><b>${v.o}</b>${v.t}</p>
<nav class="panelen" role="group" aria-label="Section">${[['spelers','Players'],['beats','Beat'],['woorden','Rhymes']].map(([k,t])=>`<button data-paneel="${k}" aria-pressed="${bak.paneel===k}">${t}</button>`).join('')}</nav>
<main class="vensters">
${venster('spelers',`Players <span class="tel">${S.spelers.length}/16</span>`,`<div class="inh"><div class="spelers">${S.spelers.map((p,i)=>`<div style="--k:${POPPEN[p.p].kleur}"><button class="kopknop" data-pop-wissel="${i}" title="Change character" aria-label="Change character for ${esc(p.n)}">${portret(p.p,i)}</button><input type="text" aria-label="Name of player ${i+1}" data-naam="${i}" maxlength="18" value="${esc(p.n)}"><button class="weg" data-weg="${i}" aria-label="Remove ${esc(p.n)}" ${S.spelers.length<2?'disabled':''}>×</button></div>`).join('')}</div>${S.spelers.length<16?'<button class="erbij" data-doe="erbij">+ Player</button>':''}<p class="tip">Click a head to change character.</p></div><div class="voet"><button data-venster="opties">More options</button></div>`)}
${venster('beats',`Beats <span class="tel">${BEATS.length}</span>`,`<div class="chips" role="group" aria-label="Style"></div><div class="zoekrij"><label class="zoekveld">${ic('zoek')}<input type="search" id="beatzoek" placeholder="Search name, artist or style" aria-label="Search beats" value="${esc(bak.q)}" autocomplete="off"></label></div><div class="erbijbeat"></div><div class="kolom">${[['naam','Name'],['maker','Artist'],['stijl','Style'],['bpm','Bpm']].map(([k,t])=>`<button data-sorteer="${k}">${t}</button>`).join('')}</div><ul class="beats"></ul><div class="voet">${keuze('daarna','Next match',[['alles','Different beat'],['stijl','Different beat, same style'],['hart','One of my favourites'],['zelfde','Same beat']])}</div>`)}
${venster('woorden','Rhymes',S.vorm==='plaatjes'?`<div class="inh">${taalKeus()}<p>Nothing to pick here. You get eight pictures that rhyme, faster every level.</p><div class="proefplaat">${platen().slice(1,3).flatMap(g=>g.slice(0,4)).map(x=>`<span>${pictogram(x.e)}<small>${x.w}</small></span>`).join('')}</div></div>`:`<div class="inh">${taalKeus()}
${rijmt?`<div class="blader schemakeus"><button data-schema="-1" aria-label="Previous rhyme scheme">${ic('links')}</button><p class="schemanaam" aria-live="polite"></p><button data-schema="1" aria-label="Next rhyme scheme">${ic('rechts')}</button></div><div class="voorbeeld" aria-hidden="true"></div>`:''}
<div class="blader pakkeus"><button data-pak="-1" aria-label="Previous pack">${ic('links')}</button><button class="pakkaart" data-venster="pakketten"></button><button data-pak="1" aria-label="Next pack">${ic('rechts')}</button></div>
${rijmt?`<div class="keuzes">${keuze('vul','You get',[['alles','Every rhyme word'],['half','Half, you make up the rest']])}${keuze('regels','Turn length',[4,8,16].map(r=>[r,`${r} lines`]))}${keuze('zicht','Words appear',[['blok','4 lines ahead'],['regel','One line at a time'],['laat','At the last moment']])}${S.vorm==='vrij'?'':keuze('rondes','Rounds',[1,2,3,4].map(r=>[r,r===1?'1 round':`${r} rounds`]))}</div>`:'<p class="tip">A word shows up. Take turns with a new word that rhymes.</p>'}</div><div class="voet"><button data-doe="standaard">Reset</button><button data-venster="pakketten">Pick words</button></div>`)}
</main>
<footer class="onder"><div class="speler"></div><div class="gaan"><p class="duur"></p><button class="knop groot" data-doe="start">Start</button></div></footer></div>`}

// ---- losse vensters ----
const VENSTERS={
opties:['Options',()=>`${optie('Tempo','One block is one beat.','bpl',[[2,'Chill'],[1,'Normal'],[.5,'Reckless']])}
${optie('Who picks the winner','Applause uses your microphone. The sound stays on this device.','jury',[['kies','Crowd'],['applaus','Applause meter'],['varken','The pigs']])}
${optie('Challenges','Weird orders in the middle of your verse.','heffing',[[0,'Off'],[1,'Sometimes'],[2,'Always']])}
${optie('Loser has to','','boete',[['slok','Drink'],['opdracht','Do a dare'],['oliebol','Eat oliebol'],['geen','Nothing']])}
${optie('Madness','The top level has lots of movement and sudden faces.','gek',[[0,'Calm'],[1,'Nice'],[2,'Off the rails']])}
<div class="optie"><div><b>Volume</b></div><input type="range" min="0" max="1" step=".05" value="${S.volume}" data-volume aria-label="Volume"></div>
${vink('zelfde','Both rappers get the same words')}${vink('stem','Announcer voice',stemmen.en?(stemmen.en.localService?'Reads out names and dares.':'Reads out names and dares with your browser\'s online voice.'):'This browser has no English voice.')}${vink('lipsync','Characters rap along with your voice','Uses the microphone to move their mouths.')}<div class="rij"><button data-doe="vol">Fullscreen</button><button data-venster="console">Rhyme console</button></div>`],
pakketten:['Pick words',()=>`<div class="pakketten">${Object.entries(PAKKETTEN).map(([k,p])=>`<button data-pakket="${k}" aria-pressed="${S.pakketten.includes(k)}">${pictogram(p.i)}<span><b>${p.n}</b><small>${groepen(k).flat().length} words</small></span></button>`).join('')}</div>
<div class="eigen"><label for="eigen"><b>Your own words</b><small>One rhyme group per line, separated by commas. A single word works too, rhymes get added for you.</small></label><textarea id="eigen" rows="4" placeholder="${engels()?'Rick, brick, slick&#10;Kate, late, mate&#10;pizza':'Henk, slenk, flapdrol&#10;Marieke, schmieke, fabrieken&#10;hangmat'}">${esc(S.eigen)}</textarea>${vink('alleenEigen','Only my own words')}${vink('namen','Also rhyme on player names')}<button data-doe="link">Copy link with these words</button></div>`],
scorebord:['Scoreboard',()=>{const d=Object.entries(opslag.lees('rijm-dossier',{})).sort((a,b)=>b[1].w-a[1].w||a[1].v-b[1].v);return d.length?`<table><tr><th>Name</th><th>Won</th><th>Lost</th></tr>${d.map(([n,x])=>`<tr><td>${esc(n)}</td><td>${x.w}</td><td>${x.v}</td></tr>`).join('')}</table><button data-doe="wis">Clear all</button>`:'<p>Nothing here yet. Play a match and the result shows up.</p>'}],
console:['Console',()=>`<div class="log" aria-live="polite"><p>Rijmcontrole console. Type ${engels()?'an English':'a Dutch'} word and get rhymes for it.</p></div><form data-form="console"><label for="cinvoer">]</label><input id="cinvoer" type="text" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="${engels()?'money':'oliebol'}" aria-label="Word"></form>`],
credits:['Credits',()=>`<p>Everything that moves or sounds here is freely licensed work by these people. The footage was cut and got a VHS filter.</p><h3>Footage</h3><ul>${CREDITS.map(([w,t,u,l])=>`<li>${w}, <a href="${u}" target="_blank" rel="noopener">${t}</a> (${l})</li>`).join('')}</ul><h3>Beats and covers</h3><p>${[...new Set(BEATS.map(b=>b.s))].map(esc).join(', ')}. <a href="beats/LICENTIE.md" target="_blank">All titles and licences</a></p><h3>Other</h3><p>Pixel pictures based on <a href="https://openmoji.org" target="_blank" rel="noopener">OpenMoji</a> (CC BY-SA 4.0). Fonts: Tahoma from the Wine project (LGPL 2.1), DejaVu Sans, VT323 and Fira Sans (OFL). Graffiti made with Beatstreet by Danny Bernecker.</p>`]};
const CREDITS=[['Jason Scott','Penny Arcade Expo 2007 Footage','https://archive.org/details/PennyArcadeExpo2007Footage','CC0'],['5-0 Productions, Andrew Livingston','A Closer Look, teaser 2','https://archive.org/details/50productionsandrewlivingston','CC BY-NC-SA 2.0'],['Andrew Cauthen','Turn Up The Suck','https://archive.org/details/tpdv0001','CC BY-SA 2.5'],['50-50.com','Chowder Bowl Contest 2009','https://archive.org/details/chowderbowl_contest_2009_16x9','CC BY-NC-SA 3.0 US'],['Shalimarlady Amy','Night Driving','https://archive.org/details/NightDriving_808','CC0'],['Draena','OpenArena Ratmod, Wolf-Snipe vs Draena','https://archive.org/details/openarena-ratmod-DvW-bloodrun_1','CC BY-SA 4.0']];
function zetVenster(n){const v=$('#venster'),[t,f]=VENSTERS[n];v.className=n;v.innerHTML=`<h2 class="balkje">${t}<button data-doe="dicht" aria-label="Close">×</button></h2><div class="inh">${f()}</div>`;if(!v.open)v.showModal();if(n==='console')$('#cinvoer').focus()}

// ---- beats: bibliotheek en speler ----
const bak={q:'',sort:'mix',stijl:'alles',paneel:'spelers',plek:0};
const hartjes=()=>opslag.lees('rijm-hart',[]);
const alsBeat=k=>{const i=Muziek.info(k);return i&&{k,n:i.n,a:i.a,bpm:i.bpm,g:i.g}};
const eigenBeats=()=>[...Muziek.bestanden.map(b=>'mp3:'+b.id),...opslag.lees('rijm-links',[]).map(b=>'yt:'+b.id)];
const stijlNaam=b=>b.k.startsWith('yt:')?'YouTube':b.k.startsWith('mp3:')?'Own mp3':STIJLEN[b.g]||'';
function beatLijst(){const h=hartjes(),q=bak.q.trim().toLowerCase();let l=bak.stijl==='eigen'?[...eigenBeats(),...BEKEND.map(b=>'yt:'+b.id)]:bak.stijl==='hart'?h:[...Muziek.bestanden.map(b=>'mp3:'+b.id),...BEATS.map(b=>'eigen:'+b.id)];l=l.map(alsBeat).filter(Boolean);
 if(STIJLEN[bak.stijl])l=l.filter(b=>b.g===bak.stijl);if(q)l=l.filter(b=>`${b.n} ${b.a} ${stijlNaam(b)} ${Math.round(b.bpm||0)}`.toLowerCase().includes(q));
 const f={naam:(a,b)=>a.n.localeCompare(b.n),maker:(a,b)=>a.a.localeCompare(b.a)||a.n.localeCompare(b.n),stijl:(a,b)=>stijlNaam(a).localeCompare(stijlNaam(b)),traag:(a,b)=>(a.bpm||999)-(b.bpm||999),snel:(a,b)=>(b.bpm||0)-(a.bpm||0)}[bak.sort];return f?l.sort(f):l}
// welke beat hierna, zonder steeds dezelfde te krijgen
const gehad=[];function volgendeBeat(altijd){const nu=Muziek.nu?.sleutel||S.beat,e=k=>BEATS.find(b=>'eigen:'+b.id===k);let o=S.daarna==='hart'?hartjes().filter(Muziek.info.bind(Muziek)):S.daarna==='stijl'&&e(S.beat)?BEATS.filter(b=>b.g===e(S.beat).g).map(b=>'eigen:'+b.id):[];
 if(o.length<2)o=[...BEATS.map(b=>'eigen:'+b.id),...Muziek.bestanden.map(b=>'mp3:'+b.id)];gehad.push(nu);while(gehad.length>o.length*.6)gehad.shift();const vers=o.filter(k=>k!==nu&&!gehad.includes(k));return kies(vers.length?vers:o.filter(k=>k!==nu))}
const isAan=k=>Muziek.nu?.sleutel===k;
const hartKnop=(k,los)=>`<button class="hartje" ${los?'':'tabindex="-1" '}data-hart="${k}" aria-pressed="${hartjes().includes(k)}" aria-label="Favourite">${ic('hart')}</button>`;
function verfBak(){const c=$('.chips');if(!c)return;const nH=hartjes().length;c.innerHTML=[['alles','All'],['hart',`Favourites${nH?` (${nH})`:''}`],...Object.entries(STIJLEN),['eigen','+ Your beats']].map(([k,t])=>`<button data-stijl="${k}" aria-pressed="${bak.stijl===k}">${t}</button>`).join('');
 $('.erbijbeat').innerHTML=bak.stijl==='eigen'?`<label class="bestand">Pick mp3<input type="file" accept="audio/*" multiple data-mp3></label><form data-form="yt"><input type="text" id="yturl" placeholder="or paste a YouTube link" aria-label="YouTube link"><button>Add</button></form><small>For mp3s the game finds the beat itself, and the file stays on this device. For YouTube you tap along the first time.</small>`:'';verfLijst()}
function verfLijst(){const u=$('.beats');if(!u)return;const l=beatLijst(),eigen=eigenBeats(),so={traag:'bpm',snel:'bpm'}[bak.sort]||bak.sort;$$('.kolom button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.sorteer===so));
 u.innerHTML=l.map(b=>`<li class="${S.beat===b.k?'aan':''}${isAan(b.k)?' speelt':''}" data-rij="${b.k}"><button class="kiesbeat" tabindex="-1" data-beat="${b.k}" aria-pressed="${S.beat===b.k}"><span class="mhoes"><canvas data-hoes="${b.k}" width="80" height="80"></canvas><i></i></span><b>${esc(b.n)}</b><span>${esc(b.a)}</span><span>${stijlNaam(b)}</span><span>${b.bpm?Math.round(b.bpm):'?'}</span></button>${eigen.includes(b.k)?`<button class="hartje" tabindex="-1" data-beatweg="${b.k}" aria-label="Remove">×</button>`:''}${hartKnop(b.k)}</li>`).join('')||`<li class="leeg">${bak.stijl==='hart'&&!bak.q?'No favourites yet. Hit the heart next to a beat.':`No beats found for “${esc(bak.q)}”. <button data-doe="allebeats">Show all beats</button>`}</li>`;verfHoezen(u);tabBeat()}
// de lijst is een tabstop; daarna met de pijltjes
function tabBeat(){const l=$$('.beats .kiesbeat');l.forEach(b=>b.tabIndex=-1);const a=l.find(b=>b.dataset.beat===S.beat)||l[0];if(a)a.tabIndex=0}
// na opnieuw opbouwen blijft de focus op dezelfde knop
function houdFocus(f){const a=document.activeElement,d=a?.closest?.('#pagina')&&Object.entries(a.dataset)[0];f();if(d&&!a.isConnected)$(`[data-${d[0].replace(/[A-Z]/g,c=>'-'+c.toLowerCase())}="${CSS.escape(d[1])}"]`)?.focus({preventScroll:true})}
const klok=x=>x?`${x/60|0}:${String(x%60|0).padStart(2,'0')}`:'0:00',duurVan=b=>(BEATS.find(x=>'eigen:'+x.id===b.k)?.maten||0)*240/(b.bpm||1);
// speler onderin, zoals dat hoorde in 2003
function verfSpeler(){const e=$('.speler');if(!e)return;const b=alsBeat(S.beat)||alsBeat(STAND.beat),sp=isAan(b.k),t=`${esc(b.n)} - ${esc(b.a)} &nbsp;(${b.bpm?Math.round(b.bpm)+' bpm':'unknown tempo'})`;
 e.innerHTML=`<canvas data-hoes="${b.k}" width="160" height="160"></canvas><div class="lcd"><b class="tijden">${klok(bak.plek*duurVan(b))}</b><h3 aria-label="${esc(b.n)}, ${esc(b.a)}"><span>${t}</span></h3><input type="range" class="tijd" min="0" max="1000" value="${Math.round(bak.plek*1000)}" data-tijd aria-label="Position in the beat"></div>
<div class="knoppen"><button data-doe="vorige" aria-label="Previous beat">${ic('vorige')}</button><button data-doe="speel" aria-label="${sp?'Stop':'Listen'}">${ic(sp?'stop':'speel')}</button><button data-doe="volgende" aria-label="Next beat">${ic('volgende')}</button><button data-doe="dobbel" aria-label="Surprise me" title="Surprise me">${ic('dobbel')}</button>${hartKnop(b.k,1)}<input type="range" min="0" max="1" step=".05" value="${S.volume}" data-volume aria-label="Volume"></div>`;verfHoezen(e);const h=$('h3',e);if(sp&&!rustig&&h.scrollWidth>h.clientWidth+4){h.innerHTML=`<span>${t} &nbsp;***&nbsp; </span>`.repeat(2);e.classList.add('draait')}else e.classList.remove('draait')}
const merk=()=>{$$('.beats li[data-rij]').forEach(l=>{const z=l.dataset.rij===S.beat;l.classList.toggle('aan',z);l.classList.toggle('speelt',isAan(l.dataset.rij));$('.kiesbeat',l).setAttribute('aria-pressed',z)});tabBeat();houdFocus(verfSpeler);ververs()};
async function kiesBeat(k,speel){if(k!==S.beat)bak.plek=0;S.beat=k;if(speel){const p=bak.plek;merk();const r=await Muziek.start(k);if(r.weg)return;if(r.ijk){Muziek.stop();melding('You tap in this track the first time. That happens when you start.')}else if(p)Muziek.spoel(p)}merk()}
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
  e.innerHTML=proef.map(x=>`<i class="blokje"></i><i class="blokje"></i><i class="blokje"></i><span class="blokje woord${x.w?'':' zelf'}" style="--r:${RIJMKLEUR[x.g]}">${vulTekst(x.w||'your rhyme',verh)}</span>`).join('');e.vak=null}
 const s=$('.schemanaam');if(s){const c=SCHEMAS[S.schema]||SCHEMAS.paar;s.innerHTML=`<b>${c.n}</b> <span>${c.p}</span><small>${c.o}</small>`}
 const k=$('.pakkaart');if(!k)return;const ids=Object.keys(PAKKETTEN),l=S.pakketten,een=l.length===1&&PAKKETTEN[l[0]];k.innerHTML=een?`<em>${pictogram(een.i)}</em><span><b>${een.n}</b><small>${ids.indexOf(l[0])+1} of ${ids.length}, ${groepen(l[0]).flat().length} words</small></span>`:`<em>${(l.length?l:['oudnieuw']).slice(0,3).map(i=>pictogram(PAKKETTEN[i].i)).join('')}</em><span><b>${l.length?'Mixed bag':'No pack picked'}</b><small>${l.length} packs, ${woordTal()} words</small></span>`}
function stapPak(d){const ids=Object.keys(PAKKETTEN);if(S.pakketten.length!==1)S.mix=S.pakketten;const p=S.pakketten.length===1?ids.indexOf(S.pakketten[0]):-1,n=((p+1+d+ids.length+1)%(ids.length+1))-1;S.pakketten=n<0?(S.mix?.length>1?S.mix:STAND.pakketten):[ids[n]];verfVoorbeeld();ververs()}

// ---- schermen wisselen ----
function toon(p){pag=p;cancelAnimationFrame(heldRaf);const e=$('#pagina');e.innerHTML=({home,lobby})[p]();verfPortretten(e);if(p!=='lobby'&&!Toneel.aan)Muziek.stop();if(p==='lobby'){verfBak();verfSpeler();verfVoorbeeld();naarBeat(S.beat);lobbyStart()}else homeStart();ververs()}
function ververs(){const m=mag(),d=$('.duur');if(d){d.textContent=m||duur();d.classList.toggle('mis',!!m)}const b=$('[data-doe=start]');if(b)b.disabled=!!m;bewaar()}
// opnieuw opbouwen zonder je plek in de lijsten kwijt te raken
function herteken(){const plek=$$('.beats,.inh',$('#pagina')).map(x=>x.scrollTop);houdFocus(()=>toon('lobby'));$$('.beats,.inh',$('#pagina')).forEach((x,i)=>x.scrollTop=plek[i]||0)}
function lobbyStart(){const c=$('.lobby canvas');held=new Podium(c,DECORVOOR[S.vorm],true);held.gek=Math.min(1,S.gek);let v=performance.now();
 const lus=n=>{if(pag!=='lobby'||Toneel.aan||!c.isConnected)return;heldRaf=requestAnimationFrame(lus);const dt=Math.min(.1,(n-v)/1000);v=n;const sp=!!Muziek.nu,b=Muziek.beat();if(!rustig)held.teken(sp?b:n/1000*1.3,dt,sp);
  if(!sp)return;const t=Muziek.tijd(),r=$('.tijd');if(r&&t&&!r.matches(':active')){r.value=t.t/t.d*1000;$('.tijden').textContent=klok(t.t)}
  const e=$('.voorbeeld');if(e&&b>=0){const vak=Math.floor(b)%16;if(e.vak!==vak){if(vak===0&&e.vak!=null)verfVoorbeeld();e.vak=vak;[...e.children].forEach((x,i)=>{x.classList.toggle('aan',i===vak);x.classList.toggle('geweest',i<vak)})}}};
 if(rustig)setTimeout(()=>held.teken(.5,0,false),400);heldRaf=requestAnimationFrame(lus)}
function homeStart(){const c=$('.start canvas'),smal=innerWidth<760;held=new Podium(c,'start',true);held.gek=Math.min(1,S.gek);held.acteurs=[{pop:'giraf',x:.56,y:.98,h:.72,hoed:'punt',seed:2},{pop:'papa',x:.72,y:1.02,h:.84,ketting:1,hoed:'pet',goud:1},{pop:'peppa',x:.9,y:1.04,h:.7,bril:1,ketting:1,seed:1},{pop:'george',x:.625,y:1.03,h:.4,hoed:'kroon',seed:3}];if(smal)held.acteurs.forEach((a,i)=>{a.x=[.14,.5,.86,.3][i];a.h=[.36,.42,.36,.22][i];a.y=.93});
 let v=performance.now();
 const lus=n=>{if(pag!=='home'||Toneel.aan||!c.isConnected)return;heldRaf=requestAnimationFrame(lus);const dt=Math.min(.1,(n-v)/1000);v=n;for(const a of held.acteurs){if(a.porre>0)a.porre-=dt*1.5;a.bek=Math.max(0,a.porre||0)}held.teken(n/1000*1.3,dt,false)};if(rustig)platenKlaar.then(()=>setTimeout(()=>held.teken(.5,0,false),300));else heldRaf=requestAnimationFrame(lus);
 c.onpointerdown=e=>{const a=held.raak(e.clientX,e.clientY);if(a){Muziek.wek();sfx('knor',{f:95*POPPEN[a.pop].stem});a.porre=1}}}

async function startSpel(vorm=S.vorm,sleutel=S.beat){Muziek.wek();beatStop();S.spelers.forEach((p,i)=>p.n=p.n.trim()||`Player ${i+1}`);bewaar();if(S.lipsync&&!await Mic.aan()){S.lipsync=false;melding('No microphone found. The characters will make something up.')}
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
 else if(d.zet){S[d.zet]=JSON.parse(d.v);if(d.zet==='gek'&&held)held.gek=Math.min(1,S.gek);$$(`[data-zet="${d.zet}"]`).forEach(x=>x.setAttribute('aria-pressed',x===b));ververs();if(d.zet==='taal'){herteken();$(`[data-zet=taal][data-v='${d.v}']`)?.focus({preventScroll:true})}}
 else if(d.popWissel){const p=S.spelers[d.popWissel];p.p=POPLIJST[(POPLIJST.indexOf(p.p)+1)%POPLIJST.length];const c=$('canvas',b);c.dataset.pop=p.p;b.parentElement.style.setProperty('--k',POPPEN[p.p].kleur);verfPortretten();Muziek.wek();sfx('knor',{f:95*POPPEN[p.p].stem,kort:1});ververs()}
 else if(d.weg){const i=+d.weg,[p]=S.spelers.splice(i,1);herteken();melding(`${p.n} removed.`,()=>{if(S.spelers.length<16)S.spelers.splice(i,0,p);herteken()})}
 else if(d.pakket){const i=S.pakketten.indexOf(d.pakket);i<0?S.pakketten.push(d.pakket):S.pakketten.splice(i,1);b.setAttribute('aria-pressed',i<0);if(S.pakketten.length>1)S.mix=[...S.pakketten];verfVoorbeeld();ververs()}
 else if(d.beat){if(isAan(d.beat)){beatStop();merk()}else kiesBeat(d.beat,true)}
 else if(d.hart){const h=hartjes(),i=h.indexOf(d.hart);i<0?h.push(d.hart):h.splice(i,1);opslag.zet('rijm-hart',h);$$(`[data-hart="${CSS.escape(d.hart)}"]`).forEach(x=>x.setAttribute('aria-pressed',i<0));if(bak.stijl==='hart'||h.length<2)verfBak();else{const c=$('[data-stijl=hart]');if(c)c.textContent=`Favourites (${h.length})`}}
 else if(d.stijl){bak.stijl=d.stijl;verfBak();$('.beats').scrollTop=0}
 else if(d.sorteer){const s=d.sorteer;bak.sort=s==='bpm'?{traag:'snel',snel:'mix'}[bak.sort]||'traag':bak.sort===s?'mix':s;verfLijst();$('.beats').scrollTop=0}
 else if(d.schema){const l=Object.keys(SCHEMAS),i=l.indexOf(S.schema);S.schema=l[(i+ +d.schema+l.length)%l.length];verfVoorbeeld();ververs()}
 else if(d.pak)stapPak(+d.pak);
 else if(d.beatweg){const[s,id]=d.beatweg.split(':');if(s==='mp3'){Muziek.bestanden=Muziek.bestanden.filter(x=>x.id!==id);kluis.weg(id).catch(()=>{})}else opslag.zet('rijm-links',opslag.lees('rijm-links',[]).filter(x=>x.id!==id));if(S.beat===d.beatweg){Muziek.stop();S.beat=STAND.beat}verfBak();merk()}
 else if(d.doe)({erbij(){erbij();herteken();$$('[data-naam]').at(-1)?.select()},start:()=>startSpel(),direct(){startSpel('vrij','eigen:'+kies(BEATS).id)},
  speel(){if(isAan(S.beat)){beatStop();merk()}else kiesBeat(S.beat,true)},vorige(){stapBeat(-1)},volgende(){stapBeat(1)},dobbel(){const l=beatLijst().filter(x=>x.k!==S.beat);if(l.length){const k=kies(l).k;kiesBeat(k,true);naarBeat(k)}},
  standaard(){const l=['schema','vul','zicht','regels','rondes','bpl','pakketten','alleenEigen','namen'],oud=structuredClone(l.map(k=>S[k]));for(const k of l)S[k]=structuredClone(STAND[k]);herteken();melding('Rhyme settings are back to default.',()=>{l.forEach((k,i)=>S[k]=oud[i]);herteken()})},
  allebeats(){bak.q='';bak.stijl='alles';$('#beatzoek').value='';verfBak();$('#beatzoek').focus()},
  vol(){document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen?.().catch(()=>{})},wis(){opslag.zet('rijm-dossier',{});zetVenster('scorebord')},dicht(){$('#venster').close()},
  async link(){const h=new URL(location.href);h.hash='w='+encodeURIComponent(S.eigen)+'&t='+S.taal;try{await navigator.clipboard.writeText(h.href);melding('Link copied. Whoever opens it gets these words.')}catch{prompt('Copy this link',h.href)}}})[d.doe]?.()});
$('#venster').addEventListener('close',()=>{if(pag==='lobby'&&!Toneel.aan)herteken()});
function zetVolume(x){S.volume=x;Muziek.zetVolume(x);bewaar();$$('[data-volume]').forEach(e=>e.value=x);$('.volume')?.classList.toggle('uit',!x)}
function erbij(){if(S.spelers.length>=16)return;let n=S.spelers.length+1;while(S.spelers.some(p=>p.n===`Player ${n}`))n++;const tel=k=>S.spelers.filter(p=>p.p===k).length;S.spelers.push({n:`Player ${n}`,p:[...POPLIJST].sort((a,b)=>tel(a)-tel(b))[0]})}
document.addEventListener('input',e=>{const t=e.target,d=t.dataset;if(d.naam!=null){S.spelers[d.naam].n=t.value;ververs()}else if(t.id==='eigen'){S.eigen=t.value;ververs()}else if(t.id==='beatzoek'){bak.q=t.value;verfLijst()}else if('tijd'in d){bak.plek=t.value/1000;if(isAan(S.beat))Muziek.spoel(bak.plek)}else if('volume'in d){zetVolume(+t.value)}});
document.addEventListener('focusin',e=>{if(e.target.dataset?.naam!=null&&/^Player \d+$/.test(e.target.value))e.target.select()});
document.addEventListener('change',async e=>{const t=e.target,d=t.dataset;if('volume'in d)t.blur();if(d.vink){S[d.vink]=t.checked;ververs();if(d.vink==='alleenEigen'||d.vink==='namen')verfVoorbeeld()}else if(t.id==='eigen')verfVoorbeeld();else if(d.kies){S[d.kies]=JSON.parse(t.value);if(d.kies==='vul')verfVoorbeeld();ververs()}else if('mp3'in d)mp3Erbij(t.files)});
async function mp3Erbij(l){const f=[...l].filter(x=>/^audio\//.test(x.type)||/\.(mp3|m4a|wav|ogg|flac)$/i.test(x.name));if(!f.length)return melding('Those are not music files.');let goed,k=0;for(const x of f){melding(`Finding the beat, ${++k} of ${f.length}: ${x.name}`);try{goed=await Muziek.voegToe(x)}catch{melding(`Can't read ${x.name}.`)}}if(goed){S.beat='mp3:'+goed.id;bak.stijl='alles';bak.q='';bak.paneel='beats';bewaar();toon('lobby');melding(`${k===1?goed.n+' is':'Your tracks are'} ready. If one is off beat, use the "beat" buttons at the top while playing. It gets remembered.`)}}
addEventListener('resize',()=>{if(pag==='lobby'&&!Toneel.aan)verfVoorbeeld(false)});document.fonts?.ready.then(()=>{if(pag==='lobby')verfVoorbeeld(false)});
document.addEventListener('dragover',e=>{if(!Toneel.aan&&e.dataTransfer?.types.includes('Files'))e.preventDefault()});
document.addEventListener('drop',e=>{if(Toneel.aan||!e.dataTransfer?.files.length)return;e.preventDefault();mp3Erbij(e.dataTransfer.files)});
document.addEventListener('submit',e=>{e.preventDefault();const f=e.target.dataset.form;if(f==='console')typ($('#cinvoer'));if(f==='yt'){const id=ytId($('#yturl').value);if(!id)return melding('That is not a YouTube link.');const l=opslag.lees('rijm-links',[]);if(!l.some(x=>x.id===id))l.push({id,n:'YouTube '+id,a:'Own link',bpm:null,yt:[id]});opslag.zet('rijm-links',l);S.beat='yt:'+id;verfBak();merk()}});
// console: typ een woord, krijg rijm
const GEHEIM={help:'Type a word. Or try: godmode, noclip, sv_cheats 1.',godmode:'godmode ON. Does not help with rhyming.',noclip:'noclip ON. Watch the wall.','sv_cheats 1':'Cheats are disabled on this server. Learn to rhyme.',quit:'No.'};
function typ(i){const q=i.value.trim(),l=$('.log');if(!q)return;i.value='';const r=GEHEIM[q.toLowerCase()]?[GEHEIM[q.toLowerCase()]]:zoekRijm(q).slice(0,30);const a=document.createElement('p'),b=document.createElement('p');a.textContent=']'+q;a.className='vraag';b.textContent=r.length?r.join(', '):`Unknown command "${q}". Nothing rhymes with this, you are on your own.`;l.append(a,b);l.scrollTop=l.scrollHeight}
document.addEventListener('keydown',e=>{const t=e.target;if(t.matches('input,textarea,select')||e.ctrlKey||e.metaKey||e.altKey)return;
 if(!Toneel.aan){if(e.key==='`'||e.key==='~'){e.preventDefault();return zetVenster('console')}if($('#venster').open)return;
  if(pag==='lobby'){if(e.key==='Escape')return toon('home');const r=t.closest?.('.beats li');if(r&&e.key.startsWith('Arrow')){e.preventDefault();const kn=$$('button',r),i=kn.indexOf(t);if(e.key==='ArrowRight'||e.key==='ArrowLeft')kn[i+(e.key==='ArrowRight'?1:-1)]?.focus();else{const v=e.key==='ArrowDown'?r.nextElementSibling:r.previousElementSibling;if(v)$$('button',v)[i]?.focus()}return}
   if(e.key===' '&&!t.closest?.('button')){e.preventDefault();$('[data-doe=speel]').click()}return}const l=$$('.hoofdmenu button'),i=l.indexOf(document.activeElement),d={ArrowDown:1,ArrowUp:-1}[e.key];if(d){e.preventDefault();l[(i+d+l.length+(i<0&&d<0?1:0))%l.length].focus()}return}
 if(e.repeat){if(e.key===' ')e.preventDefault();return}if(t.closest?.('button')&&e.key==='Enter')return;if(Toneel.toets(e.key))e.preventDefault()});
if(location.hash.startsWith('#w=')){try{const w=decodeURIComponent(location.hash.slice(3).split('&t=')[0]),t=location.hash.split('&t=')[1],h=new Set(S.eigen.split('\n').map(x=>x.trim()));for(const r of w.split('\n'))if(r.trim())h.add(r.trim());if(t==='en'||t==='nl')S.taal=t;S.eigen=[...h].filter(Boolean).join('\n').slice(0,8000);history.replaceState(null,'',location.pathname);setTimeout(()=>melding('The shared words were added.'),500)}catch{}}
Muziek.tv=$('#tv');kluis.alles().then(l=>{Muziek.bestanden=l||[];if(l?.length&&pag==='lobby'){verfBak();merk()}});
platenKlaar.then(()=>verfPortretten());toon('home');
