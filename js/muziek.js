// Afspelen, beat-klok, effecten, stem en microfoon
const opslag={lees(k,d){try{return JSON.parse(localStorage.getItem(k))??d}catch{return d}},zet(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch{}}};
const wacht=ms=>new Promise(r=>setTimeout(r,ms));

// eigen mp3's bewaren we in de browser (IndexedDB)
const kluis={db:null,open(){return this.db??=new Promise((ok,nee)=>{const r=indexedDB.open('rijmcontrole',1);r.onupgradeneeded=()=>r.result.createObjectStore('mp3',{keyPath:'id'});r.onsuccess=()=>ok(r.result);r.onerror=()=>nee(r.error)})},
 async doe(m,f){const d=await this.open();return new Promise((ok,nee)=>{const t=d.transaction('mp3',m),q=f(t.objectStore('mp3'));t.oncomplete=()=>ok(q?.result);t.onerror=()=>nee(t.error)})},
 alles(){return this.doe('readonly',s=>s.getAll()).catch(()=>[])},zet(x){return this.doe('readwrite',s=>s.put(x))},weg(id){return this.doe('readwrite',s=>s.delete(id))},haal(id){return this.doe('readonly',s=>s.get(id))}};

const Muziek={ac:null,nu:null,bestanden:[],volume:.8,buffers:{},
 wek(){if(!this.ac){this.ac=new(window.AudioContext||webkitAudioContext)();const a=this.ac;this.uit=a.createGain();this.uit.gain.value=this.volume;const l=a.createDynamicsCompressor();l.threshold.value=-6;l.ratio.value=8;l.attack.value=.004;l.release.value=.12;this.uit.connect(l);l.connect(a.destination);this.bus=a.createGain();this.filter=a.createBiquadFilter();this.filter.type='lowpass';this.filter.frequency.value=20000;this.bus.connect(this.filter);this.filter.connect(this.uit);this.fx=a.createGain();this.fx.gain.value=.55;this.fx.connect(this.uit)}if(this.ac.state!=='running')this.ac.resume();return this.ac},
 zetVolume(v){this.volume=v;if(this.uit)this.uit.gain.value=v;this.speler?.setVolume?.(v*100)},
 info(sl){const[s,...r]=(sl||'').split(':'),id=r.join(':');if(s==='eigen'){const b=BEATS.find(x=>x.id===id);return b&&{soort:s,id,n:b.n,a:b.s,bpm:b.bpm,g:b.g}}if(s==='yt'){const b=BEKEND.find(x=>x.id===id)||opslag.lees('rijm-links',[]).find(x=>x.id===id);return b&&{soort:s,id,n:b.n,a:b.a,bpm:b.bpm,yt:b.yt}}if(s==='mp3'){const b=this.bestanden.find(x=>x.id===id);return b&&{soort:s,id,n:b.n,a:'Own file',bpm:b.bpm}}return null},
 // bewaar alleen de laatste zes uitgepakte beats, anders loopt het geheugen vol
 onthoud(id){const r=this.recent=(this.recent||[]).filter(x=>x!==id);r.push(id);while(r.length>6)delete this.buffers[r.shift()]},
 async eigenBuffer(b){this.onthoud(b.id);return this.buffers[b.id]??=(async()=>{const r=await fetch('beats/'+b.id+'.mp3');if(!r.ok)throw Error('beat');return{buf:await this.ac.decodeAudioData(await r.arrayBuffer()),ls:.2,le:.2+b.maten*240/b.bpm,van:.2}})().catch(e=>{delete this.buffers[b.id];throw e})},
 // alvast ophalen, zodat de vorige beat doorloopt tot de nieuwe er is
 async haal(sl){const b=BEATS.find(x=>'eigen:'+x.id===sl);if(b)try{this.wek();await this.eigenBuffer(b)}catch{}},
 // klaarzetten en starten; geeft {ijk:true} als de gebruiker nog mee moet tikken
 async start(sleutel){this.wek();this.stop();const i=this.info(sleutel)||this.info('eigen:truepros'),beurt=this.beurt=(this.beurt||0)+1;
  if(i.soort==='yt'){const ok=await this.youtube(i,beurt);if(beurt!==this.beurt)return{weg:true};if(ok)return ok;const r=BEATS[Math.random()*BEATS.length|0];this.melding?.(`YouTube won't play “${i.n}” here. You get “${r.n}” instead.`);return this.start('eigen:'+r.id)}
  let b;if(i.soort==='mp3'){const f=await kluis.haal(i.id);if(!f)return this.start('eigen:truepros');this.onthoud(i.id);const buf=this.buffers[i.id]??=await this.ac.decodeAudioData(await f.blob.arrayBuffer()),maat=240/f.bpm,o=((f.off%maat)+maat)%maat;b={buf,ls:o,le:o+Math.max(1,Math.floor((buf.duration-o)/maat))*maat,van:o}}else try{b=await this.eigenBuffer(BEATS.find(x=>x.id===i.id))}catch{if(beurt!==this.beurt)return{weg:true};this.melding?.('The beat cannot load. Play on the website or a web server, not from a loose file.');return{mis:true}}
  if(beurt!==this.beurt)return{weg:true};const s=this.ac.createBufferSource(),uit=this.ac.createGain();s.buffer=b.buf;s.loop=true;s.loopStart=b.ls;s.loopEnd=b.le;s.connect(uit);uit.connect(this.bus);const t=this.ac.currentTime+.08;s.start(t,b.van);this.nu={...i,sleutel,src:s,uit,t0:t,b0:0,r:1,lus:b};return{}},
 stop(){this.beurt=(this.beurt||0)+1;const n=this.nu;this.nu=null;if(n?.src){try{const t=this.ac.currentTime;n.uit.gain.setTargetAtTime(0,t,.035);n.src.stop(t+.25)}catch{}}if(n?.soort==='yt'||this.tv?.classList.contains('aan')){try{this.speler?.stopVideo?.()}catch{}this.tv?.classList.remove('aan')}if(this.filter)this.filter.frequency.value=20000;this.grond=1;if(this.bus){this.bus.gain.cancelScheduledValues(0);this.bus.gain.value=1}},
 pauze(){const n=this.nu;if(!n)return;n.stil=!n.stil;if(n.soort==='yt')n.stil?this.speler.pauseVideo():this.speler.playVideo();else n.stil?this.ac.suspend():this.ac.resume();return n.stil},
 // tijd in tellen sinds de eerste 1
 beat(){const n=this.nu;if(!n)return 0;if(n.soort==='yt'){return n.off==null?0:(this.ytTijd()-n.off)*n.bpm/60}const nu=this.ac.currentTime-(this.ac.outputLatency||this.ac.baseLatency||0);return n.b0+(nu-n.t0)*n.r*n.bpm/60},
 // plek in het nummer, en ergens anders verder spelen (f van 0 tot 1)
 tijd(){const n=this.nu;if(!n)return null;if(n.soort==='yt')return{t:this.speler?.getCurrentTime?.()||0,d:this.speler?.getDuration?.()||1};const d=n.lus.le-n.lus.ls,t=this.beat()*60/n.bpm;return{t:((t%d)+d)%d,d}},
 spoel(f){const n=this.nu;if(!n)return;if(n.soort==='yt'){n.klok=null;this.speler?.seekTo?.(f*(this.speler.getDuration?.()||0),true);return}const l=n.lus,d=l.le-l.ls,s=this.ac.createBufferSource(),t=this.ac.currentTime+.02;try{n.src.stop(t)}catch{}s.buffer=l.buf;s.loop=true;s.loopStart=l.ls;s.loopEnd=l.le;s.connect(n.uit);s.start(t,l.ls+f*d);n.src=s;n.t0=t;n.b0=f*d*n.bpm/60;n.r=1},
 tempo(r){const n=this.nu;if(!n||n.soort==='yt'){try{this.speler?.setPlaybackRate(r>1.2?1.25:1)}catch{}if(n)n.r=r>1.2?1.25:1;return}const t=this.ac.currentTime,b=n.b0+(t-n.t0)*n.r*n.bpm/60;n.b0=b;n.t0=t;n.r=r;n.src.playbackRate.setValueAtTime(r,t)},
 grond:1,zacht(aan,diep=.3){this.grond=aan?diep:1;this.demp(1)},demp(v){if(!this.ac)return;const x=Math.min(v,this.grond);this.bus.gain.setTargetAtTime(x,this.ac.currentTime,.08);if(this.nu?.soort==='yt')this.speler?.setVolume?.(this.volume*100*x)},
 dof(aan){if(this.ac)this.filter.frequency.setTargetAtTime(aan?380:20000,this.ac.currentTime,aan?.05:.02)},
 // ---- YouTube ----
 laadApi(){return this.api??=new Promise((ok,nee)=>{if(location.protocol==='file:')return nee();window.onYouTubeIframeAPIReady=ok;const s=document.createElement('script');s.src='https://www.youtube.com/iframe_api';s.onerror=nee;document.head.append(s);setTimeout(nee,8000)}).catch(()=>{this.api=null;return false}).then(x=>x===false?false:true)},
 async youtube(i,beurt){if(!await this.laadApi())return null;this.tv.classList.add('aan');
  if(!this.speler)await new Promise(ok=>{this.speler=new YT.Player('buis',{width:'100%',height:'100%',playerVars:{playsinline:1,rel:0,controls:1,disablekb:1},events:{onReady:ok,onStateChange:e=>this.opStand?.(e.data),onError:e=>this.opStand?.('fout'+e.data)}});setTimeout(ok,6000)});
  const goed=opslag.lees('rijm-yt-goed',{});const ids=[...i.yt].sort((a,b)=>(b===goed[i.id])-(a===goed[i.id]));
  for(const v of ids){if(beurt!==this.beurt)return{weg:true};const ok=await new Promise(r=>{const t=setTimeout(()=>r(false),8000);this.opStand=s=>{if(s===1){clearTimeout(t);r(true)}else if(String(s).startsWith('fout')){clearTimeout(t);r(false)}};try{this.speler.loadVideoById(v);this.speler.setVolume(this.volume*100)}catch{clearTimeout(t);r(false)}});
   this.opStand=s=>{if(s===0&&this.nu?.soort==='yt'){this.nu.klok=null;this.speler.seekTo(this.nu.begin||0,true);this.speler.playVideo();this.opHerstart?.()}};
   if(ok){goed[i.id]=v;opslag.zet('rijm-yt-goed',goed);const ij=opslag.lees('rijm-ijk',{})[v];this.nu={...i,sleutel:'yt:'+i.id,v,r:1,bpm:ij?.bpm||i.bpm,off:ij?ij.off:null};if(ij){this.nu.begin=Math.max(0,ij.off-240/ij.bpm);try{this.speler.seekTo(this.nu.begin,true)}catch{}}return ij?{}:{ijk:true}}}
  this.tv.classList.remove('aan');return null},
 ytTijd(){const n=this.nu,nu=performance.now()/1000,c=this.speler.getCurrentTime?.()||0;if(!n.klok)n.klok={c,t:nu,g:c,l:nu};const k=n.klok;if(c!==k.c){k.c=c;k.t=nu}const ruw=n.stil?k.c:k.c+Math.min(.6,nu-k.t)*n.r;k.g+=n.stil?0:(nu-k.l)*n.r;k.l=nu;const v=ruw-k.g;k.g+=Math.abs(v)>.35?v:v*.04;return k.g},
 // tikken: eerste tik is de 1
 ijkTijd(){return this.nu.soort==='yt'?this.ytTijd():this.beat()},
 zetIjk(tik){const n=this.nu,k=tik.length;let T=(tik[k-1]-tik[0])/(k-1);const idx=tik.map(t=>Math.round((t-tik[0])/T)),mi=idx.reduce((a,b)=>a+b)/k,mt=tik.reduce((a,b)=>a+b)/k;T=idx.reduce((a,x,i)=>a+(x-mi)*(tik[i]-mt),0)/idx.reduce((a,x)=>a+(x-mi)**2,0);let bpm=60/T;if(n.bpm){for(const f of[1,.5,2])if(Math.abs(bpm*f/n.bpm-1)<.06){bpm=n.bpm;break}}while(bpm>125)bpm/=2;while(bpm<58)bpm*=2;const Tb=60/bpm;n.bpm=Math.round(bpm*100)/100;n.off=tik.reduce((a,t)=>a+(t-tik[0]-Math.round((t-tik[0])/Tb*2)/2*Tb),0)/k+tik[0];n.begin=Math.max(0,n.off-240/n.bpm);if(n.v){const a=opslag.lees('rijm-ijk',{});a[n.v]={bpm:n.bpm,off:n.off};opslag.zet('rijm-ijk',a)}return n.bpm},
 // schuiven tijdens het spelen, d in tellen
 schuif(d){const n=this.nu;if(!n)return;if(n.soort==='yt'){n.off-=d*60/n.bpm;if(n.v){const a=opslag.lees('rijm-ijk',{});a[n.v]={bpm:n.bpm,off:n.off};opslag.zet('rijm-ijk',a)}}else{n.b0+=d;const f=n.soort==='mp3'&&this.bestanden.find(x=>x.id===n.id);if(f){f.off-=d*60/n.bpm;kluis.zet(f).catch(()=>{})}}},
 async voegToe(file){this.wek();const buf=await this.ac.decodeAudioData(await file.arrayBuffer()),m=await meetTempo(buf),id='m'+Date.now().toString(36)+Math.random().toString(36).slice(2,5),x={id,n:file.name.replace(/\.[^.]+$/,'').slice(0,60),blob:file,...m};this.buffers[id]=buf;try{await kluis.zet(x)}catch{}this.bestanden.push(x);return x},
};

// ---- effecten ----
const klanken={};function sfx(k,o={}){if(!Muziek.ac||window.S?.stilfx)return;const c=Muziek.ac,u=Muziek.fx,t=c.currentTime+.01;
 ({knor(){I.knor(c,u,t,1.2,{f:o.f||95,d:.3});if(!o.kort)I.knor(c,u,t+.32,.9,{f:(o.f||95)*1.1,d:.18})},gil(){I.gil(c,u,t,o.m||80,.7,1.1)},stempel(){I.kick(c,u,t,.7,{f:42,d:.25,p:140});I.snare(c,u,t,.25,{f:120,d:.08,h:900})},
 kassa(){I.bel(c,u,t,96,.5,1.3,2.76);I.bel(c,u,t+.09,100,.9,1.3,2.76)},wissel(){const g=G(c,0,F(c,'lowpass',1100,.7,u));env(g.gain,t,.03,.2,.1,.06);R(c,t,.3,g);I.rim(c,u,t+.12,.3)},fout(){I.lead(c,u,t,[40,41,46],.4,.7,{lp:1600})},tel(){I.rim(c,u,t,.8);I.bel(c,u,t,o.hoog?88:81,.18,.9)},hee(){I.hee(c,u,t,1.4)},
 brief(){I.bel(c,u,t+.2,72,.5,1.2,1.41);I.bel(c,u,t+.34,66,.9,1.2,1.41)},
 klap(){for(let i=0;i<70;i++)I.clap(c,u,t+Math.random()*1.9,.12+Math.random()*.13)}})[k]?.()}

// ---- omroepstem ----
// Engels voor de omroeper, Nederlands voor de rijmwoorden
const stemmen={};const zoekStem=()=>{const v=window.speechSynthesis?.getVoices()||[];for(const[t,l]of[['en','US'],['nl','NL']]){const r=RegExp(l+'$','i');stemmen[t]=v.filter(x=>x.lang.toLowerCase().startsWith(t)).sort((a,b)=>(b.localService-a.localService)||r.test(b.lang)-r.test(a.lang))[0]}};
if(window.speechSynthesis){zoekStem();speechSynthesis.addEventListener?.('voiceschanged',zoekStem)}
function spreek(tekst,hoog=1,taal='en'){const st=stemmen[taal];if(!window.S?.stem||!window.speechSynthesis||!st)return;speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(tekst);u.voice=st;u.lang=st.lang;u.pitch=hoog;u.rate=1.08;u.volume=Muziek.volume?Math.min(1,Muziek.volume+.2):0;Muziek.demp(.4);const los=()=>Muziek.demp(1);u.onend=u.onerror=los;setTimeout(los,5000);speechSynthesis.speak(u)}

// ---- microfoon ----
const Mic={an:null,async aan(){if(this.an)return true;try{Muziek.wek();const st=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:false,noiseSuppression:false,autoGainControl:false}});this.st=st;const s=Muziek.ac.createMediaStreamSource(st);this.an=Muziek.ac.createAnalyser();this.an.fftSize=1024;s.connect(this.an);this.b=new Float32Array(1024);return true}catch{return false}},
 uit(){this.st?.getTracks().forEach(t=>t.stop());this.an=this.st=null},
 db(){if(!this.an)return-90;this.an.getFloatTimeDomainData(this.b);let s=0;for(const v of this.b)s+=v*v;return Math.max(-90,10*Math.log10(s/this.b.length+1e-9))},
 bek(){const d=this.db();this.vl=this.vl==null?d-6:d<this.vl?d:this.vl+.02;this.pk=Math.max((this.pk??-20)-.03,d,this.vl+12);return klem((d-this.vl-(this.pk-this.vl)*.35)/((this.pk-this.vl)*.55))}};
