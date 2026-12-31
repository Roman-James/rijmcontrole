// Het podium: hier lopen de spelvormen, op de tellen van de beat
const $=(q,e=document)=>e.querySelector(q),$$=(q,e=document)=>[...e.querySelectorAll(q)];
const esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const kies=a=>a[Math.random()*a.length|0],schud=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const getal=n=>['zero','one','two','three','four','five','six','seven','eight','nine','ten'][n]??n;
// graffiti: vaste woorden als plaatje (img/graf), met hun verhouding
const GRAF={"logo":["Rijmcontrole",3.819],"battle":["1v1",1.596],"toernooi":["Tournament",4.196],"vrij":["Freestyle",2.457],"keten":["Knockout",3.273],"plaatjes":["Pictures",3.109],"wie":["Who wins?",2.457],"wint":["wins!",2.024],"challenge":["Challenge",3.106],"sudden":["Sudden death",5.072],"over":["Game over",5.814],"lekker":["Double rhyme",3.427],"monster":["Monster rhyme",3.723],"wicked":["Wicked sick",2.816],"godlike":["Godlike",2.732],"finale":["Final",2.633],"halve":["Semi final",4.32],"kwart":["Quarter final",4.705],"achtste":["Round of 16",4.765],"kampioen":["Rhyme champion",4.085]};
const graf=k=>`<span class="graf" role="img" aria-label="${GRAF[k][0]}" style="--g:url(${new URL(`img/graf/${k}.webp?${encodeURIComponent(GRAF[k][0])}`,document.baseURI)});--v:${GRAF[k][1]}"></span>`;
const IC={luid:'<path d="M6 18v12h9l12 9V9L15 18Z" fill="currentColor"/><path d="M33 17c4 4 4 10 0 14M38 11c8 8 8 18 0 26"/>',pauze:'<path d="M15 9v30M33 9v30" stroke-width="8"/>',dicht:'<path d="m10 10 28 28M38 10 10 38"/>',zoek:'<circle cx="21" cy="21" r="13"/><path d="m31 31 11 11"/>',hart:'<path d="M24 41S6 30 6 17c0-11 14-13 18-3 4-10 18-8 18 3 0 13-18 24-18 24Z"/>',vorige:'<path d="M40 8v32L16 24ZM10 8v32"/>',dobbel:'<rect x="7" y="7" width="34" height="34"/><g fill="currentColor" stroke="none"><circle cx="16" cy="16" r="3.4"/><circle cx="32" cy="16" r="3.4"/><circle cx="24" cy="24" r="3.4"/><circle cx="16" cy="32" r="3.4"/><circle cx="32" cy="32" r="3.4"/></g>',volgende:'<path d="M8 8v32l24-16ZM38 8v32"/>',speel:'<path d="M13 6v36l29-18Z" fill="currentColor"/>',stop:'<path d="M11 11h26v26H11Z" fill="currentColor"/>',links:'<path d="M31 8 15 24l16 16"/>',rechts:'<path d="m17 8 16 16-16 16"/>'};
const ic=k=>`<svg viewBox="0 0 48 48" class="ic" aria-hidden="true">${IC[k]}</svg>`;
const toets=k=>`<kbd>${k}</kbd>`;

// ---- woorden uitdelen ----
class Molen{constructor(){const g=[],l=[],eigen=[];
  for(const r of S.eigen.split('\n')){const w=r.split(/[,;]/).map(x=>x.trim()).filter(Boolean);if(w.length>1)eigen.push(w);else if(w.length)eigen.push(this.vulAan(w[0]))}
  if(S.namen)for(const p of S.spelers)eigen.push(this.vulAan(p.n));
  for(const e of eigen)(e.length>1?g:l).push(e.length>1?e:e[0]);
  if(!(S.alleenEigen&&eigen.length))for(const id of S.pakketten){const p=PAKKETTEN[id];if(!p)continue;if(p.los)groepen(id).forEach(x=>l.push(x[0]));else g.push(...groepen(id))}
  if(!g.length&&!l.length)g.push(...groepen('oudnieuw'));this.g=g;this.l=l;this.stapel=[];this.losstapel=[]}
 vulAan(w){const r=zoekRijm(w);return r.length?[w,...schud(r).slice(0,5)]:[w]}
 groep(min=2){if(!this.g.length)return null;for(let k=0;k<this.g.length*2;k++){if(!this.stapel.length)this.stapel=schud(this.g);const x=this.stapel.pop();if(x.length>=min)return schud(x)}return schud(kies(this.g))}
 los(){if(this.l.length){if(!this.losstapel.length)this.losstapel=schud(this.l);return this.losstapel.pop()}return this.groep(1)[0]}
 // vier regels volgens het rijmschema; elke rijmklank krijgt een eigen kleur (g)
 blok(){const p=(SCHEMAS[S.schema]||SCHEMAS.paar).p,tal={},bron={},nr={},letters=[...new Set(p)];for(const c of p)tal[c]=(tal[c]||0)+1;
  const eentje=()=>this.l.length&&(!this.g.length||Math.random()<.5)?this.los():this.g.length?this.groep(1)[0]:this.los(),vals=S.schema==='paar'&&this.l.length&&Math.random()<.3;
  letters.forEach((c,i)=>{bron[c]=!this.g.length||tal[c]<2||(vals&&i)?null:this.groep(tal[c])});const k0=this.kl=(this.kl||0)%4;this.kl+=Math.min(letters.length,3);
  return[...p].map(c=>{const i=nr[c]=(nr[c]??-1)+1,b=bron[c];return{w:S.vul==='half'&&b&&i%2?null:b?b[i%b.length]:eentje(),g:(k0+letters.indexOf(c))%4}})}}
const SCHEMAS={paar:{n:'Couplets',p:'AABB',o:'Line 1 rhymes with 2, line 3 with 4.'},kwart:{n:'Four in a row',p:'AAAA',o:'Same sound for four lines.'},om:{n:'Alternate',p:'ABAB',o:'Line 1 rhymes with 3, line 2 with 4.'},omarm:{n:'Enclosed',p:'ABBA',o:'Line 1 only comes back in line 4.'},glij:{n:'Slip-up',p:'AABA',o:'Line 3 rhymes with nothing. On purpose.'},los:{n:'Chaos',p:'ABCD',o:'Nothing rhymes. Good luck.'}};
const RIJMKLEUR=['#ffb000','#4fd8ff','#9dff3c','#ff7ad9'];

const rapBek=(t,sd=0)=>{const k=Math.floor(t*4)+sd*31,f=t*4-Math.floor(t*4),h=Math.abs(golf(k*127.1)*43758.5)%1;return h>.22?(.3+.7*h)*Math.sin(f*Math.PI):0};

const Toneel={aan:false,async open(sleutel,plek){this.aan=true;document.body.classList.add('speelt');const e=this.el=$('#toneel');e.hidden=false;
  e.innerHTML=`<canvas></canvas><div class="vhs"></div><header class="speelbalk"><b class="kop"></b><i></i>
   <div class="volume"><button data-a="geluid" aria-label="Sound on or off">${ic('luid')}</button><input type="range" min="0" max="1" step=".05" value="${S.volume}" data-volume aria-label="Volume"></div>
   <button data-a="eerder" title="Shift the beat earlier">‹ beat</button><button data-a="later" title="Shift the beat later">beat ›</button><button data-a="beat" title="Another beat (B)" aria-label="Another beat">${ic('volgende')}</button><button data-a="pauze" title="Pause (P)" aria-label="Pause">${ic('pauze')}</button><button data-a="stop" title="Quit (Esc)" aria-label="Quit">${ic('dicht')}</button></header>
   <main class="vel"></main><div class="tempo"></div><div class="roep" aria-hidden="true"></div><div class="heffing" hidden></div><div class="namen"></div><p class="hint"></p>`;
  this.pod=new Podium($('canvas',e),plek);this.pod.gek=S.gek;this.pod.acteurs=[];this.vel=$('.vel',e);
  e.onclick=v=>{const b=v.target.closest('[data-a]');if(!b)return;this.knop(b.dataset.a)};
  $('canvas',e).onpointerdown=v=>{const a=this.pod.raak(v.clientX,v.clientY);if(a){sfx('knor',{f:95*POPPEN[a.pop].stem});a.porre=1;if(this.prog?.prik)this.prog.prik(this.pod.acteurs.indexOf(a))}};
  Muziek.opHerstart=()=>this.spring();this.vorig=performance.now();cancelAnimationFrame(this.raf);const lus=nu=>{if(!this.aan)return;this.raf=requestAnimationFrame(lus);this.beeld(nu)};this.raf=requestAnimationFrame(lus);
  return this.beat(sleutel)},
 kop(t=''){$('.kop',this.el).textContent=t},
 paneel(html,k=''){$('.roep',this.el)?.classList.remove('nu');this.vel.className='vel '+k;this.vel.innerHTML=html;verfPortretten(this.vel)},
// welke beat dit is, even in beeld
 toonBeat(n){const e=$('.tempo',this.el);e.innerHTML=`<canvas data-hoes="${n.sleutel}" width="112" height="112"></canvas><span><b>${esc(n.n)}</b><small>${esc(n.a||'')}</small></span>`;verfHoezen(e);e.classList.remove('nu');void e.offsetWidth;e.classList.add('nu')},
 hint(h=''){$('.hint',this.el).innerHTML=h},
 roep(k){const r=$('.roep',this.el);r.innerHTML=graf(k);r.classList.remove('nu');void r.offsetWidth;r.classList.add('nu')},
 namen(l=[],nu=-1){$('.namen',this.el).innerHTML=l.map((p,i)=>`<div class="${i?'r':'l'}${i===nu?' actief':''}">${esc(p.n)}</div>`).join('')},
 async beat(sleutel){this.klaarVoor=false;const oud=this.prog;this.prog=null;this.paneel('<p>Loading beat</p>');const r=await Muziek.start(sleutel);if(r.mis){stopSpel();return false}if(r.weg||!this.aan)return false;
  if(r.ijk){const q=await this.ijk();if(q==='anders')return this.beat(volgendeBeat(true));if(!q)return false}const n=Muziek.nu;if(!n||!this.aan)return false;this.toonBeat(n);$('[data-a=eerder]',this.el).hidden=$('[data-a=later]',this.el).hidden=n.soort==='eigen';this.prog=oud;this.base=null;return true},
 ijk(){const n=Muziek.nu,nodig=n.bpm?4:8,tik=[];return new Promise(ok=>{this.kop(n.n);this.pod.acteurs=[{pop:'papa',x:.14,h:.8,ketting:1,hoed:'pet'},{pop:'peppa',x:.87,h:.68,bril:1,ketting:1}];
   const teken=()=>this.paneel(`<h1>Tap along with the beat</h1><p>Wait for the beat to drop. Hit ${toets('space')} right on beat 1, then keep tapping. You only do this once per track.</p><div class="tikken">${Array.from({length:nodig},(_,i)=>`<i class="${i<tik.length?'aan':''}">${i%4+1}</i>`).join('')}</div><div class="rij"><button class="knop" data-a="tik">Tap</button><button class="wit" data-a="opnieuw">Again</button></div>`,'klein');teken();
   this.prog={ijk:true,tik(){},actie:a=>{if(a==='opnieuw'){tik.length=0;teken()}if(a==='tik'){const t=Muziek.ijkTijd();if(tik.length&&t-tik.at(-1)>2.2)tik.length=0;tik.push(t);sfx('tel',{hoog:tik.length%4===1});if(tik.length>=nodig){Muziek.zetIjk(tik);this.prog=null;ok(true)}else teken()}},toets:k=>k===' '&&(this.prog.actie('tik'),true),weg:()=>ok(false),anders:()=>ok('anders')}})},
  spring(){this.door=Math.max(0,Math.ceil((this.lb||0)/4)*4);this.base=null},
 speel(p){this.prog=p;this.base=null;this.door=this.lb=0;$('.heffing',this.el).hidden=true;this.hint('');return new Promise(r=>{p.klaar=v=>{if(this.prog===p)this.prog=null;r(v)};p.weg=()=>r(undefined);p.begin?.()})},
 beeld(nu){const dt=Math.min(.1,(nu-this.vorig)/1000);this.vorig=nu;const b=Muziek.beat(),loopt=!!Muziek.nu&&!Muziek.nu.stil&&Muziek.nu.off!==null;for(const a of this.pod.acteurs)if(a.porre>0){a.porre-=dt*1.6;a.bek=Math.max(a.bek||0,a.porre)}
  this.pod.teken(b,dt,loopt);if(loopt&&this.prog&&!this.prog.ijk){if(Muziek.nu.soort==='yt'&&this.vb!=null&&Math.abs(b-this.vb)>3&&this.base!=null)this.spring();if(this.base==null){this.base=Math.ceil((b+.6)/4)*4-(this.door||0);this.door=0}this.lb=b-this.base;this.prog.tik(this.lb,dt)}this.vb=b},
 async knop(a){if(a==='stop')return stopSpel();if(a==='geluid'){if(S.volume>0){this.luid=S.volume;zetVolume(0)}else zetVolume(this.luid||.8);return}if(a==='pauze'){const p=Muziek.pauze();const k=$('[data-a=pauze]',this.el);k.innerHTML=ic(p?'speel':'pauze');k.setAttribute('aria-label',p?'Resume':'Pause');this.el.classList.toggle('stil',!!p);return}
  if(a==='eerder'||a==='later'){const d=Muziek.nu?.soort==='mp3'?.5:.25;Muziek.schuif(a==='eerder'?d:-d);return}
  if(a==='beat'){const p=this.prog;if(!p||p.ijk){p?.anders?.();return}if(this.wisselt)return;this.wisselt=true;const nb=volgendeBeat(true);await Muziek.haal(nb);this.wisselt=false;if(!this.aan||this.prog!==p)return;sfx('wissel');const t=this.base==null?null:Muziek.beat()-this.base;const r=await Muziek.start(nb);if(r.mis)return stopSpel();const m=Muziek.nu;if(!m)return;this.toonBeat(m);$('[data-a=eerder]',this.el).hidden=$('[data-a=later]',this.el).hidden=m.soort==='eigen';if(t!=null)this.base=-Math.floor(t/4)*4;return}
  this.prog?.actie?.(a)},
 toets(k){if(k==='Escape'){stopSpel();return true}if(k==='p'){this.knop('pauze');return true}if(k==='b'&&!this.prog?.geenBeat){this.knop('beat');return true}if(k===','||k==='.'){this.knop(k===','?'eerder':'later');return true}
  if(this.prog?.toets?.(k))return true;if((k===' '||k==='Enter')&&!this.prog?.ijk){const b=$('.vel [data-hoofd]',this.el);if(b){b.click();return true}}return false},
 heffing(t){const h=$('.heffing',this.el);if(!t){h.hidden=true;return}h.innerHTML=`${graf('challenge')}<p>${esc(t)}</p>`;h.hidden=false;h.style.animation='none';h.offsetWidth;h.style.animation='';sfx('brief');if(S.gek>1){this.pod.schrik=.9;sfx('gil')}else if(S.gek)this.pod.gluur=4},
 sluit(){this.aan=false;this.prog?.weg?.();this.prog=null;cancelAnimationFrame(this.raf);Muziek.stop();if(Muziek.ac?.state==='suspended')Muziek.ac.resume();window.speechSynthesis?.cancel();Mic.uit();document.body.classList.remove('speelt');const e=$('#toneel');e.hidden=true;e.innerHTML='';e.classList.remove('stil')},
};

// elke speler houdt zijn eigen kleding; wie dezelfde pop heeft, krijgt een andere combinatie
const KLEDING=[['pet'],['punt'],['kroon'],[null,1],['pet',1],['punt',1],['kroon',1],[null]];
function kleding(p){const zelfde=S.spelers.filter(q=>q.p===p.p),l=p.p==='papa'?KLEDING.filter(k=>!k[1]):KLEDING,[hoed,bril]=l[Math.max(0,zelfde.indexOf(p))%l.length];return{hoed,bril:!!bril}}
const kostuum=(p,i,x)=>({pop:p.p,ketting:1,goud:i%2===0,...kleding(p),seed:i,...x});
const HOOG={papa:.76,peppa:.72,george:.58,giraf:.86};

const KREET=['lekker','monster','wicked','godlike'];

// ---- couplet: aftellen, daarna rollen de regels zonder pauze door ----
// tekst die het hele blokje vult: opgemeten letters, uitgerekt tot de randen (met een grens, anders wordt het onleesbaar)
const meetDoek=document.createElement('canvas').getContext('2d');document.fonts?.load('800 100px "Fira Sans"');
function vulTekst(s,verh){meetDoek.font='800 100px "Fira Sans",Calibri,sans-serif';const m=meetDoek.measureText(s),x=-m.actualBoundingBoxLeft,y=-m.actualBoundingBoxAscent,w=m.actualBoundingBoxRight-x,h=m.actualBoundingBoxDescent-y,H=Math.max(h,w/(3.4*verh)),B=Math.max(w,.7*h*verh);
 return `<svg viewBox="${x-(B-w)/2} ${y-(H-h)/2} ${B} ${H}" preserveAspectRatio="none" role="img" aria-label="${esc(s)}"><text x="0" y="0">${esc(s)}</text></svg>`}
// beurten.meer (optioneel) levert steeds nieuwe beurten, dan stopt het nooit
function couplet(beurten,{kop,namen}={}){let i=-1,einde=0,begin=0,laatste=-99,regel='',rij=[],bal,bak=null,vorig='';const P={},meer=new Set(beurten.map(x=>x.wie)).size>1;
 const zet=(it)=>{const L=beurten.duo;Toneel.namen(namen||[]);const m=Toneel.pod;m.acteurs=(L||[it.wie]).map((p,k)=>{const act=p===it.wie,o=m.acteurs.find(a=>a.sp===p&&a.kant===k);return Object.assign(o||{},kostuum(p,k,{sp:p,kant:k,x:k?.89:.11,y:.97,h:HOOG[p.p]*(act?1:.72),spiegel:k?POPPEN[p.p].kant>0:POPPEN[p.p].kant<0,actief:act,dans:act?1:.5}))});if(!L){const hp=it.wie.p==='papa'?'peppa':'papa';m.acteurs.push(m.hype?.pop===hp?m.hype:m.hype={pop:hp,x:.9,y:.95,h:HOOG[hp]*.68,dans:.9,ketting:1,hoed:'pet',bril:hp==='peppa',seed:4,spiegel:POPPEN[hp].kant>0})}
  $$('.namen div',Toneel.el).forEach((d,k)=>d.classList.toggle('actief',(namen||[])[k]===it.wie))};
 // regel n vanaf beurt j; loopt door in de volgende beurt
 const op=(j,n)=>{while(beurten[j]?.t==='vers'&&n>=beurten[j].w.length){n-=beurten[j].w.length;j++}const x=beurten[j];return x?.t==='vers'?{it:x,n}:null};
 const html=(r,verh)=>{if(!r)return'';const{it,n}=r,{w,g}=it.w[n];return `<i class="blokje${n===0&&meer?' naam':''}" style="--k:${POPPEN[it.wie.p].kleur}">${n===0&&meer?vulTekst(it.wie.n,verh):''}</i><i class="blokje"></i><i class="blokje"></i><span class="blokje woord${w?'':' zelf'}" style="--r:${RIJMKLEUR[g]}">${vulTekst(w||'your rhyme',verh)}</span>`};
 const bouw=n=>{const it=P.it;if(!bak){Toneel.paneel('<div class="rijen"></div>','form');bak=$('.rijen',Toneel.vel);bal=document.createElement('img');bal.className='bal';bal.src='img/george-boven.webp';bal.alt='';Toneel.vel.append(bal);vorig='';bak.innerHTML='<div class="regel"><i class="blokje"></i></div>'.repeat(4)}
  const p=$('.regel:not(.weg) .blokje',bak),verh=p.clientWidth/p.clientHeight*.9;
  const l=[0,1,2,3].map(d=>html(op(i,n+d),verh));bak.innerHTML=(vorig?`<div class="regel weg">${vorig}</div>`:'')+l.map(h=>`<div class="regel${vorig?' schuif':''}${h?'':' leeg'}">${h}</div>`).join('');vorig=l[0];rij=$$('.regel:not(.weg)',bak);$$('.weg .blokje',bak).forEach(x=>x.classList.add('geweest'));rij[0].classList.add('nu')};
 P.volgende=b=>{i++;while(beurten.meer&&beurten.length-i<4)beurten.push(...beurten.meer());const it=P.it=beurten[i];begin=einde;if(!it){P.klaar(true);return}einde+=it.len;laatste=-99;regel='';zet(it);Toneel.kop([kop,it.onder].filter(Boolean).join(', '));Toneel.heffing('');
  if(it.t==='aftel'){bak=null;Muziek.dof(true);Toneel.paneel(`${it.graf?graf(it.graf):''}<h1 class="reus">${esc(it.wie.n)}</h1><div class="aftel"></div>`);spreek(it.zeg||`${it.wie.n}, you're up.`,POPPEN[it.wie.p].stem>1?1.5:.6)}
  else{Muziek.dof(false);sfx('wissel');Toneel.pod.hik=.28;Toneel.pod.laser=S.gek>1?2.2:0}};
 // het woord valt: kruisje eroverheen, en aan het eind van de beurt een kreet als het rijm rond is
 const raak=(it,n)=>{const{g}=it.w[n],voor=it.w.slice(n&~3,n).some(x=>x.g===g);rij[0].classList.add('raak');if(voor&&S.schema!=='los'&&n===it.w.length-1)Toneel.roep(kies(KREET))};
 P.tik=(b)=>{if(b<0)return;while(i<0||b>=einde){P.volgende(b);if(!P.it)return}const it=P.it,t=b-begin,act=Toneel.pod.acteurs.find(a=>a.sp===it.wie);
  if(it.t==='aftel'){const r=Math.ceil(it.len-t);if(act)act.bek=0;if(r<=4&&r!==laatste){laatste=r;$('.aftel',Toneel.vel).innerHTML=`<b>${r}</b>`;sfx('tel',{hoog:r===1})}return}
  if(act)act.bek=S.lipsync&&Mic.an?Mic.bek():rapBek(b,act.seed);
  // vier blokjes per regel, het woord is het vierde; een blokje duurt bpl tellen (normaal precies één)
  const R=it.bpl*4,n=Math.floor(t/R),vak=Math.min(3,Math.floor((t-n*R)/it.bpl));if(n>=it.w.length)return;
  if(regel!==n){regel=n;bouw(n)}const el=rij[0];
  if(n*4+vak!==laatste){laatste=n*4+vak;if(vak===3)raak(it,n);[...el.children].forEach((v,m)=>{v.classList.toggle('aan',m===vak);v.classList.toggle('geweest',m<vak)});
   rij.forEach((e,j)=>e.classList.toggle('dicht',S.zicht!=='blok'&&!(j===0&&(S.zicht==='regel'||vak>=2))))}
  // de kop landt precies op de tel en veert daartussen op
  const v=el.children[vak],h=Math.sin((t%1)*Math.PI);bal.style.transform=`translate(${bak.offsetLeft+el.offsetLeft+v.offsetLeft+v.offsetWidth/2}px,${bak.offsetTop+el.offsetTop+v.offsetTop-h*el.offsetHeight*.22}px) translate(-50%,-80%) scale(${1+.14*(1-h)},${1-.18*(1-h)})`;
  if(it.hef&&n>=it.hef.r&&!it.hef.klaar){it.hef.klaar=true;Toneel.heffing(it.hef.t)}};
 return P}
function maakBeurt(molen,wie,o={}){const w=o.w||[];if(!o.w)while(w.length<S.regels)w.push(...molen.blok());const it={t:'vers',wie,w:w.slice(0,S.regels),bpl:S.bpl,len:S.regels*S.bpl*4,...o.x};if(S.heffing&&Math.random()<[0,.45,1][S.heffing])it.hef={r:Math.max(1,Math.floor(S.regels*(.25+Math.random()*.35))),t:kies(CHALLENGES)};return it}

// ---- battle ----
async function battle(a,b,{kop='',extra=0}={}){const molen=new Molen(),lijst=[],n=S.rondes+extra;let nr=0;
 for(let r=0;r<n;r++){const w=[];if(S.zelfde)while(w.length<S.regels)w.push(...molen.blok());for(const p of[a,b]){nr++;if(nr===1)lijst.push({t:'aftel',len:8,wie:p,onder:`Round 1 of ${n}`,zeg:`${a.n}, versus ${b.n}. ${p.n} starts.`});lijst.push(maakBeurt(molen,p,{w:S.zelfde?w:null,x:{nr,onder:`Round ${r+1} of ${n}`}}))}}
 lijst.duo=[a,b];if(!await Toneel.speel(couplet(lijst,{kop,namen:[a,b]})))return null;
 for(;;){const u=await jury(a,b);if(u==null)return null;if(u!=='gelijk')return u;const ex=[];nr=0;for(const p of[a,b]){if(!nr)ex.push({t:'aftel',len:4,wie:p,graf:'sudden'});ex.push(maakBeurt(molen,p,{x:{nr:++nr+90}}))}ex.duo=[a,b];if(!await Toneel.speel(couplet(ex,{kop,namen:[a,b]})))return null}}

async function jury(a,b){Muziek.dof(false);Muziek.zacht(true,.5);Toneel.heffing('');Toneel.kop();Toneel.namen();const ac=Toneel.pod.acteurs;ac.forEach(x=>{x.bek=0;x.actief=false;x.dans=.6;x.h=HOOG[x.pop]*.86});
 let soort=S.jury;if(soort==='applaus'&&!await Mic.aan()){soort='kies';melding('The microphone is off. Pick the winner yourself.')}let u;
 if(soort==='kies')u=await Toneel.speel({begin(){Toneel.paneel(`${graf('wie')}<div class="duel"><button data-a="0">${esc(a.n)}</button><button data-a="1">${esc(b.n)}</button></div><button class="wit" data-a="gelijk">Draw</button>`,'stem');spreek('Who won?',.6)},tik(){},actie(k){this.klaar(k==='gelijk'?k:+k)},prik(i){if(i===0||i===1)this.klaar(i)},toets(k){if(k==='ArrowLeft'){this.klaar(0);return true}if(k==='ArrowRight'){this.klaar(1);return true}}});
 else if(soort==='applaus')u=await Toneel.speel(applaus([a,b]));
 else u=await Toneel.speel({begin(){Toneel.paneel('<h1>The pigs are deciding</h1><p class="raad">Daddy Pig is looking for his glasses.</p>');this.win=Math.random()<.5?0:1},tik(t){const z=['Daddy Pig is looking for his glasses.','They were on his head.','George peed on the controller.','They are throwing mud to settle it.'],k=Math.min(3,Math.floor(Math.max(0,t)/4));if(k!==this.k){this.k=k;$('.raad',Toneel.vel).textContent=z[k];sfx('knor',{f:80+k*20});const x=ac[k%2];if(x)x.porre=1}if(t>=16)this.klaar(this.win)}});
 Muziek.zacht(false);return u}
function applaus(l){let f=0,t0=0,som=[],pk=[],stil=-60;const P={begin(){Muziek.zacht(true,.02)},tik(t,dt){const nu=performance.now()/1000;if(!t0){t0=nu;Toneel.paneel('<h1>Quiet please</h1><p>Measuring how loud the party already is.</p>');this.s=[]}const d=Mic.db(),e=nu-t0;
  if(f===0){this.s.push(d);if(e>1.8){this.s.sort((x,y)=>x-y);stil=this.s[this.s.length*.6|0];f=1;t0=nu;this.zet(0)}return}
  const k=(f-1)>>1,meet=(f-1)%2;if(!meet){$('.aftel',Toneel.vel).innerHTML=`<b>${Math.max(1,3-Math.floor(e))}</b>`;if(e>=3){f++;t0=nu;this.m=[];$('.aftel',Toneel.vel).innerHTML='<b>Noise!</b>';sfx('tel',{hoog:true})}return}
  if(e>.6){this.m.push(d);const v=klem((d-stil)/38);this.g=mix(this.g||0,v,.2);$('.meter i',Toneel.vel).style.width=this.g*100+'%'}if(e>=4.2){this.m.sort((x,y)=>y-x);som[k]=this.m.slice(0,Math.ceil(this.m.length*.6)).reduce((x,y)=>x+y,0)/Math.ceil(this.m.length*.6);if(k===0){f=3;t0=nu;this.zet(1)}else{Muziek.zacht(false);P.klaar(Math.abs(som[0]-som[1])<.25?'gelijk':som[0]>som[1]?0:1)}}},
  zet(k){this.g=0;Toneel.pod.acteurs.forEach((x,i)=>{x.actief=i===k;x.h=HOOG[x.pop]*(i===k?1:.7)});Toneel.paneel(`<h1 class="reus">${esc(l[k].n)}</h1><div class="meter"><i></i></div><div class="aftel"></div>`);spreek(`Make some noise for ${l[k].n}.`,.6)}};return P}

const boete=()=>S.boete==='geen'?'':kies(BOETES[S.boete]);
function noteer(win,verl){const d=opslag.lees('rijm-dossier',{});if(win){(d[win.n]??={w:0,v:0}).w++}if(verl)(d[verl.n]??={w:0,v:0}).v++;opslag.zet('rijm-dossier',d)}
function uitslag({win,verl,kop,tekst,knoppen,groot}){noteer(win,verl);const bo=verl?boete():'';return Toneel.speel({begin(){Toneel.kop();Toneel.namen([]);const m=Toneel.pod;m.acteurs=[kostuum(win,0,{sp:win,x:.17,y:.98,h:HOOG[win.p]*1.02,actief:true,dans:1,hoed:'kroon',spiegel:POPPEN[win.p].kant<0}),...(verl?[kostuum(verl,1,{sp:verl,x:.88,y:.97,h:HOOG[verl.p]*.6,dans:.2,hoed:null,ketting:0,bril:0,spiegel:POPPEN[verl.p].kant>0})]:[])];m.confetti(groot?420:180);m.laser=S.gek>1?6:0;sfx('klap');spreek(`${win.n} wins.`+(verl&&bo?` ${verl.n}, your turn: ${bo}.`:''),.6);
  Toneel.paneel(`${kop?graf(kop):''}<h1 class="reus">${esc(win.n)}</h1>${kop?'':graf('wint')}${bo?`<p class="straf">${esc(verl.n)}: <b>${esc(bo)}</b></p>`:''}${tekst?`<p>${esc(tekst)}</p>`:''}<div class="rij">${knoppen.map(([a,t],i)=>`<button class="${i?'wit':'knop'}" ${i?'':'data-hoofd'} data-a="${a}">${t}</button>`).join('')}</div>`,'uitslag');if(groot)this.x=0},
  tik(t){const a=Toneel.pod.acteurs[0];if(a)a.bek=Math.max(a.porre||0,rapBek(t,3)*.9);if(groot&&Math.floor(t/8)!==this.x&&t>0){this.x=Math.floor(t/8);Toneel.pod.confetti(120)}},actie(a){this.klaar(a)}})}

// ---- spelvormen ----
const grafRonde={'Final':'finale','Semi-final':'halve','Quarter-final':'kwart','Round of 16':'achtste'};
const Vormen={
async battle(){let[a,b,...rij]=S.spelers;for(;;){const u=await battle(a,b);if(u==null)return;const w=u?b:a,v=u?a:b;rij=[...rij,v];const nx=rij[0]===v?null:rij[0];const k=await uitslag({win:w,verl:v,knoppen:[...(nx?[['door',`${esc(w.n)} vs ${esc(nx.n)}`]]:[]),['weer','Rematch'],['stop','Quit']]});if(!k||k==='stop')return stopSpel();if(k==='door'){rij.shift();if(u){a=nx;b=w}else{a=w;b=nx}}else rij.pop();if(!await nieuweBeat())return}},
async toernooi(){const n=S.spelers.length,m=2**Math.ceil(Math.log2(n)),z=schud(S.spelers),R=[[]];for(let i=0;i<m/2;i++)R[0].push([z[i],z[m-1-i]??null,null]);R[0]=m>4?R[0].map((_,i)=>R[0][i%2?m/2-1-(i>>1):i>>1]):R[0];
 for(let k=m/2;k>1;k/=2)R.push(Array.from({length:k/2},()=>[undefined,undefined,null]));const schuif=(r,i,w)=>{R[r][i][2]=w;if(R[r+1])R[r+1][i>>1][i%2]=w};R[0].forEach((x,i)=>x[1]===null&&schuif(0,i,x[0]));
 const naam=r=>['Final','Semi-final','Quarter-final','Round of 16'][R.length-1-r];
 for(let r=0;r<R.length;r++)for(let i=0;i<R[r].length;i++){const x=R[r][i];if(x[2])continue;const[a,b]=x;const k=await Toneel.speel({begin(){Muziek.dof(false);Toneel.kop();Toneel.namen([]);Toneel.pod.acteurs=[a,b].map((p,j)=>kostuum(p,j,{x:j?.85:.15,y:.97,h:HOOG[p.p],dans:.8,spiegel:j?POPPEN[p.p].kant>0:POPPEN[p.p].kant<0}));this.vel()},vel(){Toneel.paneel((this.open?schemaHtml(R,naam,r,i):`${graf(grafRonde[naam(r)])}<h1 class="reus">${esc(a.n)}<small>versus</small>${esc(b.n)}</h1>`)+`<div class="rij"><button class="knop" data-hoofd data-a="ga">Start</button><button class="wit" data-a="schema">${this.open?'Back':'Bracket'}</button></div>`,this.open?'breed':'');if(!this.open)spreek(`${naam(r)}. ${a.n} versus ${b.n}.`,.6)},tik(){},actie(k){if(k==='schema'){this.open=!this.open;this.vel()}else this.klaar(k)}});if(!k)return;if(!await nieuweBeat())return;
  const fin=r===R.length-1,u=await battle(a,b,{kop:naam(r),extra:fin&&n>2?1:0});if(u==null)return;const w=u?b:a,v=u?a:b;schuif(r,i,w);const q=await uitslag({win:w,verl:v,groot:fin,kop:fin?'kampioen':'',knoppen:fin?[['weer','New tournament'],['stop','Quit']]:[['door','Next match'],['stop','Quit']]});if(!q||q==='stop')return stopSpel();if(q==='weer'){if(!await nieuweBeat())return;return Vormen.toernooi()}}},
async vrij(){const molen=new Molen(),P=S.spelers;let k=0;const een=()=>{const p=P[k%P.length],nr=Math.floor(k/P.length)+1;k++;return maakBeurt(molen,p,{x:{nr,onder:P.length>1?`Up next: ${P[k%P.length].n}`:''}})};
 const l=[{t:'aftel',len:8,wie:P[0]},...P.map(een)];l.meer=()=>[een()];await Toneel.speel(couplet(l,{namen:[]}))},
async keten(){for(;;){const r=await Toneel.speel(keten());if(!r)return;const k=await uitslag({win:r.win,verl:r.verl,tekst:`${r.win.n} lasted ${r.n} words.`,groot:true,knoppen:[['weer','Play again'],['stop','Quit']]});if(!k||k==='stop')return stopSpel();if(!await nieuweBeat())return}},
async plaatjes(){for(;;){const sc=[];for(const p of S.spelers){const n=await Toneel.speel(plaatjes(p));Muziek.tempo(1);if(n==null)return;sc.push([p,n]);const laatste=p===S.spelers.at(-1);if(!laatste){const k=await Toneel.speel({begin(){Toneel.paneel(`<h1 class="reus">${esc(p.n)}</h1><p>reached level ${n}</p><div class="rij"><button class="knop" data-hoofd data-a="ga">Next: ${esc(S.spelers[S.spelers.indexOf(p)+1].n)}</button></div>`)},tik(){},actie(k){this.klaar(k)}});if(!k)return}}
 sc.sort((a,b)=>b[1]-a[1]);const k=await uitslag({win:sc[0][0],verl:sc.length>1?sc.at(-1)[0]:null,groot:true,tekst:sc.map(([p,n])=>`${p.n}: level ${n}`).join(', ')+'.',knoppen:[['weer','Play again'],['stop','Quit']]});if(!k||k==='stop')return stopSpel();if(!await nieuweBeat())return}},
};
const nieuweBeat=async()=>{if(S.daarna==='zelfde'){Muziek.dof(false);return true}return Toneel.beat(volgendeBeat())};
const schemaHtml=(R,naam,nr,ni)=>`<div class="schema">${R.map((l,r)=>`<div><h2>${naam(r)}</h2>${l.map((x,i)=>`<p class="${r===nr&&i===ni?'nu':''}">${[0,1].map(k=>`<span class="${x[2]&&x[k]?(x[2]===x[k]?'w':'v'):''}">${x[k]?esc(x[k].n):x[k]===null?'bye':'…'}</span>`).join('')}</p>`).join('')}</div>`).join('')}</div>`;

// afvalrace: om de beurt een rijmwoord
function keten(){const L=S.spelers.map(p=>({p,l:3})),mo=new Molen(),basis=S.bpl===2?8:S.bpl===1?4:2;let beurt=0,tb=0,len=basis,groep,fase='start',tot=0,n=0,over,vorige=null,w=0,uitv=null;const leef=()=>L.filter(x=>x.l>0);
 const volg=(x,d=1)=>{let i=L.indexOf(x);do i=(i+d+L.length)%L.length;while(L[i].l<=0);return L[i]};let nu=L[0];
 const teken=()=>{const v=volg(nu);Toneel.pod.acteurs=[kostuum(nu.p,L.indexOf(nu),{sp:nu.p,x:.15,y:.97,h:HOOG[nu.p.p],actief:true,dans:1,spiegel:POPPEN[nu.p.p].kant<0}),kostuum(v.p,L.indexOf(v),{sp:v.p,x:.88,y:.97,h:HOOG[v.p.p]*.6,dans:.5,spiegel:POPPEN[v.p.p].kant>0})];Toneel.namen([nu.p,v.p],0);$$('.levens span',Toneel.vel).forEach((e,i)=>{e.className=(L[i]===nu?'nu ':'')+(L[i].l<=0?'dood':'');$('em',e).textContent='♥'.repeat(L[i].l)})};
 const woord=()=>{groep=mo.groep(4)||[mo.los()];w++;len=Math.max(2,basis-(w>4?basis/4:0)-(w>9?basis/4:0));Toneel.paneel(`<h1 class="reus geel">${esc(groep[0])}</h1><div class="meter"><i></i></div><div class="levens">${L.map(x=>`<span>${esc(x.p.n)} <em></em></span>`).join('')}</div>`);teken();spreek(groep[0],.6,S.taal)};
 return{begin(){Toneel.kop();Toneel.namen([]);Toneel.hint(`<button data-a="fout">Miss ${toets('space')}</button>`)},
 tik(b){if(b<0)return;if(fase==='start'){fase='loop';woord();tb=b<4?4:Math.ceil(b/4)*4;vorige=null}
  if(fase==='boete'){if(b>=tot){if(leef().length<2){this.klaar({win:leef()[0]?.p||uitv.p,verl:uitv.p,n});return}nu=uitv.l>0?uitv:volg(uitv);woord();tb=tot+4;vorige=null;fase='loop'}return}
  const t=b-tb;if(t<0){$('.meter i',Toneel.vel).style.width='0';return}if(t>=len){vorige=nu;nu=volg(nu);tb+=len;n++;sfx('tel');teken()}const u=(b-tb)/len;$('.meter i',Toneel.vel).style.width=klem(u)*100+'%';const a=Toneel.pod.acteurs[0];if(a)a.bek=rapBek(b,1)*(u>.1?1:0);over=b},
 fout(){if(fase!=='loop'||over==null||over<tb)return;const t=over-tb,x=vorige&&t<Math.min(1,len*.25)?vorige:nu;x.l--;uitv=x;fase='boete';tot=Math.ceil((over+5)/4)*4;sfx('fout');if(S.gek>1)Toneel.pod.schrik=.9;else sfx('knor');Toneel.pod.acteurs=[kostuum(x.p,0,{sp:x.p,x:.15,y:.98,h:HOOG[x.p.p]*.95,dans:.1,hoed:null,ketting:0,spiegel:POPPEN[x.p.p].kant<0})];const bo=boete();Toneel.namen();Toneel.paneel(`${x.l>0?'':graf('over')}<h1 class="reus">${esc(x.p.n)}</h1>${bo?`<p class="straf"><b>${esc(bo)}</b></p>`:''}<p>Could have been: ${groep.slice(1,6).map(esc).join(', ')||'nothing, this rhymes with nothing'}.</p>`)},
 toets(k){if(k===' '){this.fout();return true}},actie(k){if(k==='fout')this.fout()}}}

// plaatjes: zeg op elke tel wat je ziet
function plaatjes(p){let niv=0,tb=0,fase='',vakken=[],laatste=-1,b0=0,klaar=false;const eigen=Muziek.nu?.soort!=='yt';
 const nieuw=b=>{niv++;const u=Math.min(2+Math.floor((niv-1)/1.5),5),bron=schud(platen().filter(g=>g.length>=Math.min(u,4)))[0]||platen()[0],set=schud(bron).slice(0,u);let l=[...set];while(l.length<8)l.push(kies(set));vakken=schud(l).slice(0,8);for(let i=2;i<8;i++)if(vakken[i]===vakken[i-1]&&vakken[i]===vakken[i-2])vakken[i]=kies(set.filter(x=>x!==vakken[i]))||vakken[i];if(eigen&&niv>3)Muziek.tempo(Math.min(1.45,1+(niv-3)*.06));
  Toneel.kop(`${p.n}, level ${niv}`);Toneel.paneel(`<p class="rn">Look closely</p><div class="vakken">${vakken.map(v=>`<div><span>${pictogram(v.e)}</span><b>${niv<4?esc(v.w):''}</b></div>`).join('')}</div>`,'form plaat')};
 return{begin(){Toneel.namen([]);Toneel.hint(`<button data-a="fout">Miss ${toets('space')}</button>`);Toneel.pod.acteurs=[kostuum(p,0,{sp:p,x:.14,y:.97,h:HOOG[p.p],actief:true,dans:1,spiegel:POPPEN[p.p].kant<0}),{pop:p.p==='papa'?'peppa':'papa',x:.88,y:.97,h:.6,dans:.5,hoed:'pet',ketting:1,spiegel:p.p!=='papa'}];Toneel.kop();Toneel.paneel(`<h1 class="reus">${esc(p.n)}</h1><p>Say every picture on the beat</p><div class="aftel"></div>`);spreek(`${p.n}. Say what you see, on the beat.`,.6)},
 tik(b){this.b=b;if(b<8||klaar){if(b>=4&&b<8){const r=8-Math.floor(b);if(r!==laatste){laatste=r;$('.aftel',Toneel.vel).innerHTML=`<b>${r}</b>`;sfx('tel')}}return}const t=b-8,ron=Math.floor(t/12),q=t-ron*12;if(ron+1!==niv){nieuw(b);laatste=-1;sfx('wissel')}
  const k=q<4?-1:Math.floor(q-4);if(k!==laatste&&k>=0){laatste=k;$('.rn',Toneel.vel).textContent='';$$('.vakken div',Toneel.vel).forEach((e,i)=>{e.classList.toggle('nu',i===k);e.classList.toggle('af',i<k)})}const a=Toneel.pod.acteurs[0];if(a)a.bek=k>=0?Math.sin(Math.min(1,(q%1)*1.6)*Math.PI)*.9:0},
 fout(){if(klaar||!niv)return;klaar=true;sfx('fout');if(S.gek>1)Toneel.pod.schrik=.9;const u=this.b-8-(niv-1)*12<1&&niv>1?niv-2:niv-1;$('.rn',Toneel.vel).textContent='Miss';setTimeout(()=>this.klaar(u),900)},toets(k){if(k===' '){this.fout();return true}},actie(k){if(k==='fout')this.fout()}}}
