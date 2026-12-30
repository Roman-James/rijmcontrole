// Effecten met Web Audio, de lijst met beats en de tempometer voor eigen mp3's.
const SR=44100,mf=m=>440*2**((m-69)/12);
const ruisBuf={};const ruis=(c,s=2)=>{const k=c.sampleRate+'-'+s;if(!ruisBuf[k]){const n=Math.floor(c.sampleRate*s),d=new Float32Array(n);for(let i=0;i<n;i++)d[i]=Math.random()*2-1;ruisBuf[k]=d}const b=c.createBuffer(1,ruisBuf[k].length,c.sampleRate);b.copyToChannel(ruisBuf[k],0);return b};
const vorm=(k)=>{const n=1024,a=new Float32Array(n);for(let i=0;i<n;i++){const x=i/(n-1)*2-1;a[i]=Math.tanh(k*x)/Math.tanh(k)}return a};
const G=(c,v,naar)=>{const g=c.createGain();g.gain.value=v;if(naar)g.connect(naar);return g};
const F=(c,t,f,q,naar)=>{const b=c.createBiquadFilter();b.type=t;b.frequency.value=f;b.Q.value=q||.7;if(naar)b.connect(naar);return b};
const D=(c,k,naar)=>{const w=c.createWaveShaper();w.curve=vorm(k);w.oversample='2x';w.connect(naar);return w};
const P=(c,p,naar)=>{const n=c.createStereoPanner();n.pan.value=p;n.connect(naar);return n};
const env=(p,t,a,v,d,r)=>{p.setValueAtTime(0,t);p.linearRampToValueAtTime(v,t+a);p.setValueAtTime(v,t+Math.max(a,d));p.setTargetAtTime(0,t+Math.max(a,d),r)};
const pluk=(p,t,v,d)=>{p.setValueAtTime(0,t);p.linearRampToValueAtTime(v,t+.003);p.exponentialRampToValueAtTime(.0008*v+1e-6,t+d)};
const O=(c,type,f,t,d,naar,det=0)=>{const o=c.createOscillator();o.type=type;o.frequency.value=f;o.detune.value=det;o.connect(naar);o.start(t);o.stop(t+d);return o};
const R=(c,t,d,naar,rate=1)=>{const s=c.createBufferSource();s.buffer=ruis(c);s.loop=true;s.playbackRate.value=rate;s.connect(naar);s.start(t,Math.random());s.stop(t+d);return s};

const I={ // instrumenten: (context, uitgang, tijd, ...)
kick(c,u,t,v=1,{f=52,d=.38,k=2.2,p=170}={}){const s=D(c,k,u),g=G(c,0,s);pluk(g.gain,t,v,d);const o=O(c,'sine',p,t,d+.05,g);o.frequency.setValueAtTime(p,t);o.frequency.exponentialRampToValueAtTime(f,t+.07);const n=G(c,0,u);pluk(n.gain,t,v*.35,.018);R(c,t,.03,F(c,'highpass',1800,.7,n))},
gabber(c,u,t,v=1){const h=F(c,'lowpass',5200,.7,u),g2=G(c,.62*v,h),s=D(c,18,g2),g=G(c,0,s);pluk(g.gain,t,1,.33);const o=O(c,'sine',420,t,.36,g);o.frequency.setValueAtTime(520,t);o.frequency.exponentialRampToValueAtTime(56,t+.09)},
snare(c,u,t,v=1,{f=190,d=.17,h=1500}={}){const g=G(c,0,u);pluk(g.gain,t,v*.75,d);R(c,t,d+.02,F(c,'highpass',h,.6,g));const b=G(c,0,u);pluk(b.gain,t,v*.7,.11);const o=O(c,'triangle',f*1.6,t,.14,b);o.frequency.setValueAtTime(f*1.7,t);o.frequency.exponentialRampToValueAtTime(f,t+.03)},
clap(c,u,t,v=1){const b=F(c,'bandpass',1500,.9,u);for(const[o,l,w]of[[0,.02,.7],[.011,.02,.6],[.023,.16,1]]){const g=G(c,0,b);pluk(g.gain,t+o,v*1.5*w,l);R(c,t+o,l+.02,g)}},
hat(c,u,t,v=1,d=.045){const g=G(c,0,u);pluk(g.gain,t,v*.32,d);R(c,t,d+.01,F(c,'highpass',8200,.8,g));const m=G(c,0,F(c,'highpass',7000,.7,u));pluk(m.gain,t,v*.07,d*.8);for(const f of[3140,4210,5530])O(c,'square',f,t,d,m)},
open(c,u,t,v=1){I.hat(c,u,t,v*.85,.28)},
rim(c,u,t,v=1){const g=G(c,0,u);pluk(g.gain,t,v*.6,.04);O(c,'triangle',1720,t,.05,g);O(c,'square',460,t,.05,G(c,.3,g))},
plop(c,u,t,v=1,f=900){const g=G(c,0,F(c,'bandpass',f,3,u));pluk(g.gain,t,v*2.6,.07);const o=O(c,'sine',f*.5,t,.08,g);o.frequency.setValueAtTime(f*.45,t);o.frequency.exponentialRampToValueAtTime(f*1.8,t+.035);R(c,t,.012,g)},
shake(c,u,t,v=1){const g=G(c,0,u);env(g.gain,t,.02,v*.13,.02,.015);R(c,t,.12,F(c,'bandpass',6200,1.2,g))},
bas(c,u,t,m,d,v=1,{glij,k=3,lp=900}={}){const l=F(c,'lowpass',lp,.7,u),s=D(c,k,l),g=G(c,0,s);env(g.gain,t,.006,v*.8,d,.05);const o=O(c,'sine',mf(m),t,d+.35,g);o.frequency.setValueAtTime(mf(m)*1.6,t);o.frequency.exponentialRampToValueAtTime(mf(m),t+.03);if(glij!=null){o.frequency.setValueAtTime(mf(m),t+d*.55);o.frequency.exponentialRampToValueAtTime(mf(glij),t+d*.8)}},
contra(c,u,t,m,d,v=1){const l=F(c,'lowpass',700,1,u),g=G(c,0,l);pluk(g.gain,t,v*.95,Math.max(.25,d*1.3));O(c,'triangle',mf(m),t,d*1.4+.3,g);O(c,'sine',mf(m),t,d*1.4+.3,G(c,.8,g));const n=G(c,0,l);pluk(n.gain,t,v*.3,.03);R(c,t,.04,n)},
stab(c,u,t,ms,d,v=1,{lp=2600,type='sawtooth'}={}){const l=F(c,'lowpass',lp,1.2,u),g=G(c,0,l);l.frequency.setValueAtTime(lp*1.6,t);l.frequency.exponentialRampToValueAtTime(lp*.35,t+d);pluk(g.gain,t,v*.2,d*1.25);for(const m of ms)for(const e of[-9,8])O(c,type,mf(m),t,d*1.3,g,e)},
piano(c,u,t,ms,d,v=1,{vals=0,lp=2600}={}){const l=F(c,'lowpass',lp,.5,u);for(const m of ms){const g=G(c,0,l),L=Math.max(.5,d*1.7);pluk(g.gain,t,v*.3,L);for(const[r,a]of[[1,1],[2.003,.45],[3.01,.22],[4.03,.12],[5.06,.06]])O(c,'sine',mf(m)*r,t,L,G(c,a,g),vals*(Math.random()*2-1));O(c,'triangle',mf(m),t,L,G(c,.35,g),7+vals)}},
rhodes(c,u,t,ms,d,v=1){for(const m of ms){const g=G(c,0,u);env(g.gain,t,.006,v*.13,d*.5,d*.45);const f=mf(m),o=O(c,'sine',f,t,d*2.6,g),mg=G(c,0);mg.connect(o.frequency);pluk(mg.gain,t,f*1.1,.9);O(c,'sine',f,t,d*2.6,mg);const b=G(c,0,g);pluk(b.gain,t,.22,.12);O(c,'sine',f*7,t,.15,b)}},
bel(c,u,t,m,d,v=1,r=3.5){const f=mf(m),g=G(c,0,u);pluk(g.gain,t,v*.22,d);const o=O(c,'sine',f,t,d,g),mg=G(c,0);mg.connect(o.frequency);pluk(mg.gain,t,f*2.4,d*.5);O(c,'sine',f*r,t,d,mg)},
strijk(c,u,t,ms,d,v=1,{lp=1700,a=.18}={}){const l=F(c,'lowpass',lp,.5,u),g=G(c,0,l);env(g.gain,t,a,v*.07,d*.9,.18);for(const m of ms)for(const e of[-11,0,12])O(c,'sawtooth',mf(m),t,d+1,g,e)},
koor(c,u,t,ms,d,v=1){const g=G(c,0,u);env(g.gain,t,.16,v*.42,d*.85,.2);for(const[f,q,a]of[[680,7,1],[1120,9,.55],[2600,10,.22]]){const b=F(c,'bandpass',f,q,G(c,a,g));for(const m of ms)for(const e of[-14,3,13])O(c,'sawtooth',mf(m),t,d+1.1,G(c,.28,b),e)}},
fluit(c,u,noten,v=1){const t0=noten[0][0],e=noten.at(-1),t1=e[0]+e[2],l=F(c,'lowpass',3400,.8,u),g=G(c,0,l);env(g.gain,t0,.04,v*.085,t1-t0,.08);const vib=G(c,0);vib.gain.value=9;O(c,'sine',5.6,t0,t1-t0+.6,vib);for(const[ty,de,a]of[['sawtooth',-6,.7],['sine',4,1]]){const o=O(c,ty,mf(noten[0][1]),t0,t1-t0+.6,G(c,a,g),de);vib.connect(o.detune);for(const[t,m]of noten)o.frequency.setTargetAtTime(mf(m),t,.028)}},
koebel(c,u,t,m,v=1,d=.32){const f=mf(m),g=G(c,0,F(c,'bandpass',f*1.9,.8,u));pluk(g.gain,t,v*.42,d);O(c,'square',f,t,d,g);O(c,'square',f*1.481,t,d,g)},
lead(c,u,t,ms,d,v=1,{lp=3800}={}){const l=F(c,'lowpass',lp,2,u),g=G(c,0,l);env(g.gain,t,.008,v*.1,d*.85,.03);for(const m of ms)for(const e of[-17,-5,6,18])O(c,'sawtooth',mf(m),t,d+.25,g,e)},
trek(c,u,t,ms,d,v=1){const l=F(c,'bandpass',1500,.5,u),g=G(c,0,l);env(g.gain,t,.02,v*.13,d*.8,.04);for(const m of ms)for(const e of[-13,0,14])O(c,'sawtooth',mf(m),t,d+.3,g,e);O(c,'square',mf(ms[0])*2,t,d+.3,G(c,.3,g))},
tuba(c,u,t,m,d,v=1){const l=F(c,'lowpass',420,2,u),g=G(c,0,l);env(g.gain,t,.02,v*.6,d*.7,.05);O(c,'sawtooth',mf(m),t,d+.3,g);O(c,'sine',mf(m),t,d+.3,g)},
knor(c,u,t,v=1,{f=95,d=.24}={}){const g=G(c,0,u);env(g.gain,t,.015,v*1.5,d*.75,.03);const am=G(c,.5);const lf=O(c,'sawtooth',31,t,d+.2,G(c,.5,am.gain));lf.frequency.linearRampToValueAtTime(23,t+d);for(const[h,q,a]of[[420,5,1],[980,6,.8],[2300,5,.4]])am.connect(F(c,'bandpass',h,q,G(c,a,g)));const o=O(c,'sawtooth',f*1.2,t,d+.2,am);o.frequency.setValueAtTime(f*1.3,t);o.frequency.exponentialRampToValueAtTime(f*.8,t+d);R(c,t,d+.2,G(c,.55,am))},
gil(c,u,t,m,d,v=1){const f=mf(m),g=G(c,0,u);env(g.gain,t,.02,v*.55,d*.8,.03);const am=G(c,.7);O(c,'sawtooth',46,t,d+.2,G(c,.4,am.gain));for(const[h,q,a]of[[1500,4,1],[2900,6,.8]])am.connect(F(c,'bandpass',h,q,G(c,a,g)));for(const e of[-10,9]){const o=O(c,'sawtooth',f,t,d+.2,am,e);o.frequency.setValueAtTime(f*.86,t);o.frequency.exponentialRampToValueAtTime(f*1.05,t+d*.35);o.frequency.exponentialRampToValueAtTime(f*.94,t+d)}},
hee(c,u,t,v=1){const g=G(c,0,u);env(g.gain,t,.012,v*.55,.13,.045);for(const[h,q,a]of[[520,6,1],[1850,9,.8],[2600,9,.4]]){const b=F(c,'bandpass',h,q,G(c,a,g));for(const[f,e]of[[118,0],[131,9],[146,-12],[176,5]]){const o=O(c,'sawtooth',f,t,.35,G(c,.5,b),e);o.frequency.setValueAtTime(f*1.15,t);o.frequency.exponentialRampToValueAtTime(f*.86,t+.25)}R(c,t,.3,G(c,.25,b))}},
kras(c,u,t,d=.24,v=1){const b=F(c,'bandpass',1200,3,u),g=G(c,0,b);env(g.gain,t,.01,v*1.1,d*.8,.02);b.frequency.setValueAtTime(700,t);b.frequency.linearRampToValueAtTime(3200,t+d*.3);b.frequency.linearRampToValueAtTime(600,t+d*.6);b.frequency.linearRampToValueAtTime(2600,t+d);R(c,t,d+.1,g);const o=O(c,'sawtooth',160,t,d+.1,G(c,.5,g));o.frequency.linearRampToValueAtTime(520,t+d*.3);o.frequency.linearRampToValueAtTime(120,t+d*.6);o.frequency.linearRampToValueAtTime(420,t+d)},
hoorn(c,u,t,d=.5,v=1){const g=G(c,0,F(c,'bandpass',1300,.5,u));env(g.gain,t,.012,v*.3,d,.05);for(const[r,e]of[[1,0],[1.0,14],[1.26,-6],[1.498,5]]){const o=O(c,'sawtooth',466*r,t,d+.35,g,e);o.frequency.setValueAtTime(420*r,t);o.frequency.exponentialRampToValueAtTime(466*r,t+.05);o.frequency.setValueAtTime(466*r,t+d);o.frequency.exponentialRampToValueAtTime(400*r,t+d+.3)}},
sirene(c,u,t,d,v=1){const g=G(c,0,F(c,'lowpass',2600,1,u));env(g.gain,t,.1,v*.08,d*.9,.1);const o=O(c,'square',500,t,d+.4,g);for(let i=0;i<d*2;i++){o.frequency.linearRampToValueAtTime(i%2?500:1050,t+(i+1)*.5)}},
};

// Echte beats van producers, vrij te delen (zie beats/LICENTIE.md). Elke mp3 is een lus van "maten" maten.
// Tel 1 ligt op 0,2 seconde: daarvoor en daarna zit een stukje overloop, zodat de lus nergens hapert.
const STIJLEN={boombap:'Boom bap',trap:'Trap',funk:'Funk',donker:'Donker',relaxed:'Relaxed'};
const BEATS=[
{id:'truepros',n:'True Pros',s:'C da 76er',bpm:95,maten:40,g:'boombap'},
{id:'littlebirds',n:'The Little Birds',s:'podnebo prod.',bpm:85,maten:24,g:'relaxed'},
{id:'chedda',n:'Sharp Chedda Thangaz',s:'Tha Silent Partner',bpm:83,maten:24,g:'boombap'},
{id:'lift',n:'Lift',s:'SOEKIakaDRC',bpm:103.41,maten:24,g:'funk'},
{id:'beginning',n:'In The Beginning Pt. 2',s:'C da 76er',bpm:93,maten:40,g:'boombap'},
{id:'hatred',n:'Hatred',s:'podnebo prod.',bpm:80,maten:24,g:'donker'},
{id:'static',n:'Static',s:'Freehand',bpm:94,maten:24,g:'boombap'},
{id:'sunny',n:'Sunny',s:'SOEKIakaDRC',bpm:105.39,maten:16,g:'funk'},
{id:'konami',n:'Konami Code',s:'C da 76er',bpm:95,maten:24,g:'boombap'},
{id:'asl',n:'ASL',s:'podnebo prod.',bpm:100,maten:24,g:'trap'},
{id:'parmesan',n:'Parmesan Skinz',s:'Tha Silent Partner',bpm:86,maten:24,g:'boombap'},
{id:'maple',n:'Maple',s:'David Sanya',bpm:91,maten:16,g:'relaxed'},
{id:'underground',n:'Underground Address',s:'C da 76er',bpm:92,maten:32,g:'boombap'},
{id:'orbital',n:'Orbital Flux',s:'Spash Da Klark',bpm:95,maten:16,g:'funk'},
{id:'vibes',n:'Vibes',s:'Freehand',bpm:87.3,maten:24,g:'boombap'},
{id:'favorites',n:'Favorites',s:'podnebo prod.',bpm:92,maten:24,g:'trap'},
{id:'basement',n:'Basement Music',s:'C da 76er',bpm:94,maten:32,g:'boombap'},
{id:'pray',n:'Pray',s:'David Sanya',bpm:92,maten:16,g:'relaxed'},
{id:'havarti',n:'Havarti On Toast',s:'Tha Silent Partner',bpm:86,maten:24,g:'boombap'},
{id:'pressure',n:'Pressure',s:'Johnny 5',bpm:83.74,maten:16,g:'funk'},
{id:'rawashell',n:'Raw As Hell',s:'C da 76er',bpm:85,maten:32,g:'boombap'},
{id:'girlz',n:'Girlz',s:'SOEKIakaDRC',bpm:102.39,maten:16,g:'funk'},
{id:'backspeen',n:'Back Speen',s:'Freehand',bpm:94.5,maten:24,g:'boombap'},
{id:'storm',n:'Heroes Of The Storm',s:'Mic Checka',bpm:95,maten:24,g:'donker'},
{id:'hustle',n:"Hustle Won't Stop",s:'C da 76er',bpm:92,maten:32,g:'boombap'},
{id:'oldskool',n:'Old Skool',s:'Noah Allen',bpm:96.5,maten:24,g:'funk'},
{id:'camembert',n:'Camembert Pums',s:'Tha Silent Partner',bpm:90,maten:24,g:'boombap'},
{id:'volcano',n:'Volcano',s:'podnebo prod.',bpm:95,maten:24,g:'trap'},
{id:'creative',n:'Creative On The Mic',s:'C da 76er',bpm:88,maten:40,g:'boombap'},
{id:'zippy',n:'Zippy Swift',s:'Spash Da Klark',bpm:91,maten:24,g:'funk'},
{id:'pava',n:'Pava',s:'SOEKIakaDRC',bpm:89.9,maten:16,g:'boombap'},
{id:'guitor',n:'Guitor Secundo',s:'Zegua',bpm:85,maten:16,g:'relaxed'},
{id:'retro',n:'Retro',s:'C da 76er',bpm:96,maten:40,g:'boombap'},
{id:'dessert',n:'Dessert Brainstorm',s:'Abudtone',bpm:100,maten:32,g:'donker'},
{id:'virginia',n:'Virginia',s:'Tha Silent Partner',bpm:90,maten:24,g:'boombap'},
{id:'fable',n:'Fable 2',s:'David Sanya',bpm:95,maten:16,g:'trap'},
{id:'riotgear',n:'Riot Gear',s:'C da 76er',bpm:98,maten:24,g:'boombap'},
{id:'wagner',n:'Wagner',s:'Freehand',bpm:93,maten:16,g:'donker'},
{id:'oldschool',n:'Old School Type Beat',s:'JBlanked',bpm:80,maten:24,g:'boombap'},
{id:'lights',n:'Lights',s:'Johnny 5',bpm:99.84,maten:16,g:'funk'},
{id:'incredible',n:'Incredible Things',s:'C da 76er',bpm:93,maten:24,g:'boombap'},
{id:'guitarbeat',n:'Guitar Beat',s:'Mic Checka',bpm:80,maten:24,g:'relaxed'},
{id:'barker',n:'Barker',s:'SOEKIakaDRC',bpm:88.41,maten:24,g:'boombap'},
{id:'dreamcatch',n:'Dreamcatcher',s:'podnebo prod.',bpm:80,maten:24,g:'trap'},
{id:'fullclip',n:'Full Clip',s:'C da 76er',bpm:95,maten:16,g:'boombap'},
{id:'iwantyou',n:'I Want You',s:'NYGObeats',bpm:90,maten:24,g:'relaxed'},
{id:'beatnight',n:'Beat Night',s:'Mascarado',bpm:86,maten:24,g:'boombap'},
{id:'funkjazz',n:'80s Funk Jazz',s:'Noah Allen',bpm:96,maten:16,g:'funk'},
{id:'ohwell',n:'Oh Well',s:'C da 76er',bpm:92,maten:16,g:'boombap'},
{id:'smoker',n:'Smoker',s:'Spash Da Klark',bpm:94,maten:24,g:'funk'},
{id:'boston',n:'Boston',s:'Zegua',bpm:74.75,maten:24,g:'relaxed'},
{id:'blackboom',n:'Black Boom',s:'Abudtone',bpm:95,maten:16,g:'donker'},
{id:'beginning1',n:'In The Beginning Pt. 1',s:'C da 76er',bpm:95,maten:24,g:'boombap'},
{id:'robin',n:'Robin',s:'David Sanya',bpm:77,maten:16,g:'trap'},
{id:'smalltear',n:'A Small Tear',s:'Dirty Terrain',bpm:84,maten:16,g:'donker'},
{id:'yaknewme',n:'If Ya Knew Me',s:'Mported Flows',bpm:92.5,maten:16,g:'boombap'},
{id:'inthehouse',n:'We In The House',s:'C da 76er',bpm:93,maten:24,g:'funk'},
{id:'twostars',n:'Two Stars',s:'podnebo prod.',bpm:100,maten:24,g:'trap'},
{id:'choir',n:'Emotional Choir Guitar',s:'Adi Rambo',bpm:80,maten:16,g:'relaxed'},
{id:'perturba',n:'Perturbaciones',s:'Freehand',bpm:90,maten:16,g:'donker'},
{id:'catchabreak',n:'Catch A Break',s:'C da 76er',bpm:91,maten:24,g:'boombap'},
{id:'thegym',n:'The Gym',s:'Johnny 5',bpm:109.15,maten:32,g:'funk'},
{id:'quitter',n:'Quitter',s:'MAGGRAT',bpm:74,maten:24,g:'donker'},
{id:'reggae',n:'Reggae',s:'Mic Checka',bpm:80,maten:24,g:'relaxed'},
{id:'showem',n:"Show 'Em",s:'C da 76er',bpm:98,maten:24,g:'boombap'},
{id:'renegade',n:'Renegade 2',s:'David Sanya',bpm:110,maten:32,g:'trap'},
{id:'blackcloak',n:'Black Cloak',s:'NYGObeats',bpm:100.24,maten:24,g:'donker'},
{id:'groovyjazz',n:'Groovy Jazz',s:'Noah Allen',bpm:100,maten:16,g:'funk'},
{id:'bang',n:'Bang',s:'C da 76er',bpm:92,maten:24,g:'boombap'},
{id:'pear',n:'Healthy Pear',s:'Tha Silent Partner',bpm:70.36,maten:16,g:'relaxed'},
{id:'anthem',n:'Anthem Banger Two',s:'Mister Abe',bpm:94.21,maten:24,g:'trap'},
{id:'liberty',n:'Sound Of Liberty',s:'Parrinello-beats',bpm:90,maten:24,g:'boombap'},
{id:'electric',n:'Electric Storm',s:'PoerMusic',bpm:100,maten:24,g:'donker'},
{id:'futurback',n:'Futur Back',s:'Spash Da Klark',bpm:92,maten:24,g:'funk'},
{id:'bei4',n:'Bei4',s:'Zegua',bpm:78,maten:24,g:'relaxed'},
{id:'honderd1',n:'101',s:'podnebo prod.',bpm:75,maten:24,g:'trap'},
{id:'thecup',n:'Walking The Cup',s:'Conclussion Beats',bpm:90,maten:24,g:'boombap'},
{id:'newman',n:"Newman's Own",s:'Cheese',bpm:108,maten:32,g:'funk'},
{id:'joker',n:'It Was The Joker',s:'Crise2nerf',bpm:90,maten:24,g:'donker'},
{id:'socool',n:'So Cool',s:'C da 76er',bpm:85,maten:24,g:'relaxed'},
];

// tempo en tel 1 meten van een eigen mp3: aanslagen in drie banden, dan een raster van tellen erop passen
async function meetTempo(buf){const sr=22050,H=128,fr=sr/H,sec=Math.min(150,buf.duration),n=Math.floor(sec*fr);
 const band=async(...fs)=>{const c=new OfflineAudioContext(1,Math.floor(sec*sr),sr),s=c.createBufferSource();s.buffer=buf;let u=c.destination;for(const[t,f]of fs)u=F(c,t,f,.7,u);s.connect(u);s.start(0,0,sec);const x=(await c.startRendering()).getChannelData(0),A=new Float32Array(n);let m=0;for(let i=0;i<n;i++){let q=0;for(let j=0;j<H;j++)q+=x[i*H+j]**2;A[i]=Math.sqrt(q/H);m+=A[i]}m/=n;const e=new Float32Array(n);for(let i=2;i<n;i++)e[i]=Math.max(0,Math.log1p(4*A[i]/m)-Math.log1p(4*A[i-2]/m));let g=0;for(const v of e)g+=v;g/=n;return e.map(v=>v/g)};
 const[lo,mi,hi]=await Promise.all([band(['lowpass',120],['lowpass',120]),band(['highpass',180],['lowpass',1500]),band(['highpass',1800],['highpass',1800])]);
 const mix=lo.map((v,i)=>1.3*v+.5*mi[i]+hi[i]),glad=mix.map((v,i)=>.25*(mix[i-1]||0)+.5*v+.25*(mix[i+1]||0));let gem=0;for(const v of glad)gem+=v;gem/=n;const z=glad.map(v=>v-gem);
 const op=(e,t)=>{const i=Math.floor(t),f=t-i;return i<0||i>=n-1?0:e[i]*(1-f)+e[i+1]*f},maxLag=Math.min(n-1,Math.ceil(33*fr)),ac=new Float32Array(maxLag+1);for(let l=0;l<=maxLag;l++){let q=0;for(let i=0;i<n-l;i++)q+=z[i]*z[i+l];ac[l]=q/(n-l)}
 const A=t=>{const i=Math.floor(t),f=t-i;return i>=maxLag?0:ac[i]*(1-f)+ac[i+1]*f};let top=[-1e9,90];
 for(let b=66;b<=136;b+=.02){const T=fr*60/b,q=(A(T)+A(2*T)+2*A(4*T)+2*A(8*T)+2*A(16*T)+(sec>60?A(32*T):0))*Math.exp(-(Math.log2(b/92)**2)/.9);if(q>top[0])top=[q,b]}
 const kam=(e,T,p)=>{let q=0,k=0;for(let t=p;t<n-1;t+=T){q+=op(e,t);k++}return q/k};
 let best=[-1];for(let b=top[1]-.3;b<=top[1]+.3;b+=.02){const T=fr*60/b;for(let p=0;p<T;p+=1){const q=kam(glad,T,p);if(q>best[0])best=[q,b,p]}}
 let bpm=best[1];if(Math.abs(bpm-Math.round(bpm))<.07)bpm=Math.round(bpm);else{let q0=-1;const c=bpm;for(let b=c-.03;b<=c+.03;b+=.004){const T=fr*60/b;for(let p=0;p<T;p+=1){const q=kam(glad,T,p);if(q>q0){q0=q;bpm=b}}}}
 const T=fr*60/bpm;
 // eerste echte geluid: nummers beginnen bijna altijd op tel 1
 let piek=0;const ruw=buf.getChannelData(0);for(let i=0;i<Math.min(ruw.length,30*buf.sampleRate);i+=5)piek=Math.max(piek,Math.abs(ruw[i]));let t0=0;while(t0<ruw.length&&Math.abs(ruw[t0])<piek*.03)t0++;t0=t0/buf.sampleRate*fr;let kop=0;for(let i=0;i<400;i++)kop=Math.max(kop,Math.abs(ruw[i]||0));const heel=t0>.05*fr||kop<piek*.5; // heel: het begin is niet weggeknipt
 let win=[-1e9];const fijn=[];for(let p=0;p<T;p+=.5)fijn.push([kam(glad,T,p),p]);const mf0=fijn.reduce((a,x)=>a+x[0],0)/fijn.length;
 for(const[q,p]of fijn)for(let k=0;k<4;k++){const ph=p+k*T,g=(e,o)=>kam(e,4*T,(ph+o*T)%(4*T));const s=q/mf0+.25*(g(lo,0)-.5*g(lo,1)-.5*g(lo,3))/3+.35*(g(hi,1)+g(hi,3)-g(hi,0)-g(hi,2))/3;let d=((ph-t0)%(4*T)+4*T)%(4*T);d=Math.min(d,4*T-d)/fr;const st=s+(heel?2.2*Math.exp(-((d/.035)**2)):0);if(st>win[0])win=[st,ph]}
 return{bpm:Math.round(bpm*100)/100,off:win[1]/fr}}

// Bekende instrumentals. Ze spelen via de officiële YouTube-speler. Eerste id die het doet wint.
// bpm:null = tempo nog niet bekend, dan tik je acht keer mee.
const BEKEND=[
{id:'still',n:'Still D.R.E.',a:'Dr. Dre',bpm:93.4,yt:['3MufzuaKfZg','FKV6jFq9NoA']},
{id:'next',n:'The Next Episode',a:'Dr. Dre & Snoop Dogg',bpm:95.3,yt:['kSeRv9Afg_E','RFH5lMtr6YQ']},
{id:'shook',n:'Shook Ones, Pt. II',a:'Mobb Deep',bpm:94,yt:['_0d_FF2009k','0ILYbKmQviQ','v9MILl7AMLo']},
{id:'cream',n:'C.R.E.A.M.',a:'Wu-Tang Clan',bpm:90.5,yt:['SyAy4tSLB4E','e2oiFz0duUc']},
{id:'juicy',n:'Juicy',a:'The Notorious B.I.G.',bpm:96,yt:['p_4QVidbKkg','BY6dudIV79A','noKdTQA6cB0']},
{id:'club',n:'In Da Club',a:'50 Cent',bpm:90,yt:['csL6rMBRebE','bCrSrNO58tI']},
{id:'drop',n:"Drop It Like It's Hot",a:'Snoop Dogg & Pharrell',bpm:92,yt:['94ebDYiySwc','efFTja0sMJo','BPauudlGi90']},
{id:'ny',n:'N.Y. State of Mind',a:'Nas',bpm:84,yt:['9OelDoDB9Sw','5MXi1-zYIkc','mUWglPqGZl4']},
{id:'lose',n:'Lose Yourself',a:'Eminem',bpm:85.7,yt:['BETUM7WsWjE','W2IxYPzI4Kw','cC7mx2xTcMQ']},
{id:'cali',n:'California Love',a:'2Pac & Dr. Dre',bpm:92,yt:['dgm4HU3t9Ts','5PJkBHMaWvk','FFZwmjtTp54']},
{id:'paradise',n:"Gangsta's Paradise",a:'Coolio',bpm:80,yt:['MCOjdoLGBhY','TwYemLrIoxk','5YWRREgi8dA']},
{id:'grind',n:"Grindin'",a:'Clipse',bpm:92,yt:['ieLt1DgD-Qc','5spK2IeFSOE','7EMZ89rT_sw']},
{id:'humble',n:'HUMBLE.',a:'Kendrick Lamar',bpm:75,yt:['uuX_pZ--chg','vKPsiCBsoXI','OukH5g-8jAI']},
{id:'likeus',n:'Not Like Us',a:'Kendrick Lamar',bpm:101,yt:['hFN7w9Fcpn0','FmJZD4LeHrQ']},
{id:'mask',n:'Mask Off',a:'Future',bpm:75,yt:['D7BZLOn7E-w','pk1YRxLu8n4','glD3ga-8nr4']},
{id:'getlow',n:'Get Low',a:'Lil Jon & The East Side Boyz',bpm:101,yt:['hGWGd3eKdTA','ab4ZARVQwcc']},
{id:'watskeburt',n:'Watskeburt?!',a:'De Jeugd van Tegenwoordig',bpm:null,yt:['xuZSI3-WV7I','lKvccDuOqvY']},
{id:'drank',n:'Drank & Drugs',a:'Lil Kleine & Ronnie Flex',bpm:null,yt:['tmpFeKMquLE']},
{id:'landvan',n:'Het land van',a:'Lange Frans & Baas B',bpm:null,yt:['uItpTYTzokA','k82_rX9ATNk']},
];
