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
const BEATS=[
{id:'truepros',n:'True Pros',s:'C da 76er',bpm:95,maten:40},
{id:'beginning',n:'In The Beginning Pt. 2',s:'C da 76er',bpm:93,maten:40},
{id:'konami',n:'Konami Code',s:'C da 76er',bpm:95,maten:24},
{id:'underground',n:'Underground Address',s:'C da 76er',bpm:92,maten:32},
{id:'basement',n:'Basement Music',s:'C da 76er',bpm:94,maten:32},
{id:'rawashell',n:'Raw As Hell',s:'C da 76er',bpm:85,maten:32},
{id:'hustle',n:"Hustle Won't Stop",s:'C da 76er',bpm:92,maten:32},
{id:'creative',n:'Creative On The Mic',s:'C da 76er',bpm:88,maten:40},
{id:'retro',n:'Retro',s:'C da 76er',bpm:96,maten:40},
{id:'riotgear',n:'Riot Gear',s:'C da 76er',bpm:98,maten:24},
{id:'incredible',n:'Incredible Things',s:'C da 76er',bpm:93,maten:24},
{id:'fullclip',n:'Full Clip',s:'C da 76er',bpm:95,maten:16},
{id:'ohwell',n:'Oh Well',s:'C da 76er',bpm:92,maten:16},
{id:'dessert',n:'Dessert Brainstorm',s:'Abudtone',bpm:100,maten:32},
{id:'blackboom',n:'Black Boom',s:'Abudtone',bpm:95,maten:16},
];

// tempo en eerste tel schatten van een eigen mp3
async function meetTempo(buf){const sec=Math.min(75,buf.duration),van=Math.min(20,Math.max(0,buf.duration-sec)/2),sr=11025,c=new OfflineAudioContext(1,Math.floor(sec*sr),sr),s=c.createBufferSource();s.buffer=buf;const l=F(c,'lowpass',150,.7,c.destination);s.connect(l);s.start(0,van,sec);
 const c2=new OfflineAudioContext(1,Math.floor(sec*sr),sr),s2=c2.createBufferSource();s2.buffer=buf;s2.connect(F(c2,'highpass',900,.7,c2.destination));s2.start(0,van,sec);const[a,b]=await Promise.all([c.startRendering(),c2.startRendering()]);
 const H=50,fr=sr/H,flux=x=>{const n=Math.floor(x.length/H),e=new Float32Array(n);let p=-9;for(let i=0;i<n;i++){let q=1e-7;for(let j=0;j<H;j++)q+=x[i*H+j]**2;const v=Math.log(q/H+1e-6);e[i]=Math.max(0,v-p);p=v}let m=0;for(const v of e)m+=v;m/=n;for(let i=0;i<n;i++)e[i]=Math.min(6*m+1e-9,e[i]);return e};
 const lo=flux(a.getChannelData(0)),hi=flux(b.getChannelData(0)),n=lo.length,mix=lo.map((v,i)=>v+.7*hi[i]);
 const raak=(e,T,ph)=>{let q=0,k=0;for(let t=ph;t<n-1;t+=T){const i=Math.floor(t),f=t-i;q+=e[i]*(1-f)+e[i+1]*f;k++}return q/k};
 const ac1=T=>{let q=0;const i=Math.floor(T),f=T-i;for(let t=0;t<n-i-1;t++)q+=mix[t]*(mix[t+i]*(1-f)+mix[t+i+1]*f);return q/(n-i)};
 const kand=[];for(let bpm=62;bpm<=128;bpm+=.5){const T=fr*60/bpm,q=(.5*ac1(T)+.5*ac1(2*T)+ac1(4*T)+ac1(8*T))/ac1(0);kand.push([q*Math.exp(-(Math.log2(bpm/92)**2)/.7),bpm])}kand.sort((x,y)=>y[0]-x[0]);
 // de 1 zoeken met een boombap-sjabloon: kick op 1, klap op 2 en 4
 const fijn=b0=>{let best=[-1];for(let bpm=b0-1;bpm<=b0+1;bpm+=.05){const T=fr*60/bpm;for(let ph=0;ph<T;ph+=T/20){const q=raak(mix,T,ph);if(q>best[0])best=[q,bpm,ph]}}let q0=best[0],u=best;for(let d=-.05;d<=.05;d+=.005){const T=fr*60/(best[1]+d);for(let p=best[2]-3;p<=best[2]+3;p+=.5){const q=raak(mix,T,Math.max(0,p));if(q>q0){q0=q;u=[q,best[1]+d,Math.max(0,p)]}}}return u};
 const sjabloon=(bpm,ph)=>{const T=fr*60/bpm,o=[-1e9,0],m4=(e,k)=>raak(e,4*T,(ph+(k%8)*T/2)%(4*T));const l=[],h=[];for(let k=0;k<8;k++){l.push(m4(lo,k));h.push(m4(hi,k))}const gem=a=>a.reduce((x,y)=>x+y,0)/8,gl=gem(l)+1e-9,gh=gem(h)+1e-9;for(let k=0;k<8;k++){const L=j=>l[(k+j)%8]/gl,Q=j=>h[(k+j)%8]/gh,q=1.5*L(0)-.5*L(2)-.5*L(6)+Q(2)+Q(6)-.5*Q(0)-.5*Q(4)-.4*(Q(1)+Q(3)+Q(5)+Q(7))-.25*(L(1)+L(3)+L(5)+L(7));if(q>o[0]){o[0]=q;o[1]=k}}return o};
 const maat=b=>{const T=fr*60/b;let q=0;for(let d=-.6;d<=.6;d+=.3)q=Math.max(q,ac1(4*(T+d/4))+ac1(8*(T+d/8)));return q},basis=kand[0][1],keus=[basis,basis*3/4,basis*4/3].filter(b=>b>=62&&b<=128).map(b=>[maat(b)*(b===basis?1.04:1),b]).sort((x,y)=>y[0]-x[0])[0][1];
 const[,bpm,p0]=fijn(keus),ph=p0+sjabloon(bpm,p0)[1]*fr*30/bpm,T=fr*60/bpm;
 const r=Math.abs(bpm-Math.round(bpm))<.12?Math.round(bpm):Math.round(bpm*100)/100;return{bpm:r,off:van+(ph%(4*T))/fr}}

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
