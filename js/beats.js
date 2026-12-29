// Eigen beats: worden in de browser gemaakt met Web Audio, dus geen samples en geen gedoe met rechten.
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

// partituur-hulp: s = tel in zestienden over 8 maten
function band(c,b,uit){const st=60/b.bpm/4,sw=b.swing||0;const galm=c.createConvolver();{const n=Math.floor(SR*1.7),ir=c.createBuffer(2,n,SR);for(let k=0;k<2;k++){const d=ir.getChannelData(k);for(let i=0;i<n;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/n,3.2)*.5}galm.buffer=ir}galm.connect(G(c,.55,uit));
 const dr=G(c,1.25,uit),mu=G(c,1,uit),ba=G(c,.6,uit),nat=G(c,1,galm);
 {const breed=F(c,'highpass',350,.6);mu.connect(breed);for(const[dt,p,v]of[[.013,-.9,.5],[.021,.9,.5]]){const d=c.createDelay(.1);d.delayTime.value=dt;breed.connect(d);d.connect(G(c,v,P(c,p,uit)))}mu.gain.value=1}
 const vol={hat:2.3,open:2.2,shake:2.4,snare:1.45,clap:1.5,rim:1.6,plop:1.5,knor:1.4,hee:1.5};const T=s=>{const h=Math.floor(s),f=s-h;return(h+(h%2?sw:0)+f)*st};
 const B={c,dr,mu,ba,nat,st,T,I,
 // d('kick','x...',opties): patroon over n maten, 8 maten lang herhaald; X hard, x gewoon, o zacht, r roffel
 d(ins,pat,{n=1,van=0,tot=8,v=1,o,pan=0,nat:w=0}={}){pat=pat.replace(/\s/g,'');const L=n*16/pat.length,doel=pan?P(c,pan,dr):dr;const w2=w?G(c,w,nat):null;for(let m=van;m<tot;m+=n)for(let i=0;i<pat.length;i++){const k=pat[i];if(k==='.')continue;const s=m*16+i*L,vv=v*(vol[ins]||1)*({X:1.15,x:.95,o:.5,r:.7}[k]||.8);if(k==='r')for(let q=0;q<4;q++){I[ins](c,doel,T(s)+q*L*st/4,vv*(.55+q*.13),o)}else{I[ins](c,doel,T(s),vv,o);if(w2)I[ins](c,w2,T(s),vv,o)}}},
 // m('piano',[[tel,noten,duur],...])
 m(ins,l,{v=1,o,nat:w=.25,pan=0,maat=0,her=1,stap=0,bus}={}){const g=G(c,1.7,pan?P(c,pan,bus||mu):bus||mu);if(w)g.connect(G(c,w,nat));for(let h=0;h<her;h++)for(const[s,n,d]of l)I[ins](c,g,T(maat*16+h*stap*16+s),n,d*st,v,o)},
 b(l,{v=1,o,maat=0,her=1,stap=0,ins='bas'}={}){for(let h=0;h<her;h++)for(const[s,n,d,gl]of l)I[ins](c,ba,T(maat*16+h*stap*16+s),n,d*st,v,{...o,glij:gl})},
 pomp(pat,diep=.45,n=1){pat=pat.replace(/\s/g,'');const L=n*16/pat.length;for(let m=0;m<8;m+=n)for(let i=0;i<pat.length;i++)if(pat[i]!=='.'){const t=T(m*16+i*L);mu.gain.setValueAtTime(diep,t);mu.gain.linearRampToValueAtTime(1,t+.2)}},
 kraak(v=.02){const g=G(c,v,uit),n=Math.floor(8*16*st*SR),bu=c.createBuffer(1,n,SR),d=bu.getChannelData(0);let y=0;for(let i=0;i<n;i++){y=y*.985+(Math.random()*2-1)*.03;d[i]=y+(Math.random()<.00022?(Math.random()*2-1)*8:0)}const s=c.createBufferSource();s.buffer=bu;s.connect(F(c,'highpass',500,.5,g));s.start(0)}};return B}

const BEATS=[
{id:'btw',n:'Nog Steeds B.T.W.',s:'West Coast, 2001-geluid',bpm:93,m(B){
 B.d('kick','x.....x...x.....',{v:1.05});B.d('kick','.............o..',{n:2,van:1});B.d('snare','....X.......X...',{v:.75});B.d('clap','....x.......x...',{v:.55,nat:.15});B.d('hat','x.x.x.x.x.x.x.x.',{v:.75,pan:.2});B.d('open','..............x.',{n:2,v:.6});B.d('shake','xoxoxoxoxoxoxoxo',{v:.8,pan:-.3});
 const k=[[61,64,68],[61,64,69],[61,66,69],[60,63,68]],r=[[0,2],[3,2],[6,1.6],[8,1.4],[11,2],[14,1.5]];k.forEach((a,i)=>{B.m('stab',r.map(([s,d])=>[s,a.map(x=>x+(s===11?12:0)),d+1]),{maat:i,her:2,stap:4,v:1.05});B.m('piano',r.map(([s,d])=>[s,[a[0]-12,a[2]],d]),{maat:i,her:2,stap:4,v:.55})});
 B.b([[0,37,4],[6,37,3],[10,37,2],[14,35,2],[16,33,4],[22,33,3],[26,33,3],[32,30,4],[38,30,3],[42,30,2],[46,32,2],[48,32,4],[54,32,3],[58,36,3],[62,36,2]],{her:2,stap:4,v:.8});
 B.I.fluit(B.c,B.mu,[[64,80],[67,85],[70,83],[76,80],[80,81],[86,80],[90,76],[96,78],[102,81],[106,80],[112,75],[118,78],[122,80]].map(([s,m],i,a)=>[B.T(s),m,((a[i+1]?.[0]??127)-s)*B.st]),1);B.pomp('x.....x...x.....',.7)}},
{id:'pt2',n:'Aangifte Pt. II',s:'Donker, New York jaren 90',bpm:94,swing:.12,m(B){
 B.d('kick','x..x......x.....',{v:1.1,o:{f:48,d:.3}});B.d('kick','.......o........',{n:1,van:4});B.d('snare','....X.......X..o',{v:1,o:{f:210,d:.2,h:1100},nat:.12});B.d('hat','xoxoxoxoxoxoxoxo',{v:.8});B.d('open','......x.........',{n:2,van:1,v:.5});
 const f=[[0,[50],3],[3,[57],3],[6,[56],4],[10,[53],3],[13,[52],3],[16,[50],3],[19,[58],3],[22,[57],4],[26,[56],6]];B.m('piano',f,{her:4,stap:2,v:1.1,o:{vals:14,lp:1500},nat:.4});B.m('piano',f.map(([s,n,d])=>[s,[n[0]+12],d]),{her:2,stap:2,maat:4,v:.4,o:{vals:20,lp:1900},nat:.7,pan:.3});
 B.b([[0,38,6],[10,38,4],[16,34,6],[26,33,5]],{her:4,stap:2,v:.95,o:{k:2,lp:400}});B.m('strijk',[[0,[74,77],14],[16,[73,76],15]],{maat:4,her:2,stap:2,v:.6,o:{lp:2400},nat:.6});B.kraak(.05)}},
{id:'envelop',n:'Blauwe Envelop',s:'Jazzy boombap, zolderkamer',bpm:88,swing:.28,m(B){
 B.d('kick','x......x..x.....',{v:1,o:{d:.28}});B.d('snare','....x.......x...',{v:.7,o:{d:.13},nat:.1});B.d('rim','.......o.x......',{n:1,v:.35,pan:.3});B.d('hat','x.xox.x.x.xox.xo',{v:.6,pan:-.15});
 const a=[[50,57,60,65,69,76],[43,59,65,69,76],[48,55,59,64,71,74],[45,55,60,64,71]];a.forEach((n,i)=>B.m('rhodes',[[0,n.slice(1),7],[10,n.slice(2),3]],{maat:i,her:2,stap:4,v:1.05}));
 B.b([[0,38,4],[6,41,2],[8,45,3],[12,44,3],[16,43,4],[22,47,2],[24,50,3],[28,49,3],[32,48,4],[38,43,2],[40,40,3],[44,44,3],[48,45,4],[54,43,2],[56,40,3],[60,37,3]],{her:2,stap:4,ins:'contra',v:1});
 B.m('bel',[[2,77,5],[5,76,5],[8,72,6],[14,74,8],[34,79,5],[37,76,5],[40,74,6],[45,71,9]],{maat:4,v:.6,nat:.7,o:4});B.kraak(.09)}},
{id:'dwang',n:'Dwangbevel',s:'Trap met heel veel laag',bpm:71,m(B){
 B.d('kick','x......x..x.....',{v:.9});B.d('snare','....X.......X...',{v:.7,o:{f:230}});B.d('clap','....x.......x...',{v:.6,nat:.2});B.d('hat','x.x.x.x.x.x.xxx.x.x.x.x.x.x.x.x.',{v:.75});B.d('hat','..........r...............r.....',{v:.7,n:2,pan:.25});B.d('hat','.............................rrr',{v:.7,n:4,van:0,pan:-.25});B.d('open','.....x..........',{n:2,v:.5});
 B.b([[0,29,6],[7,29,2.6],[10,32,5,29],[16,29,6],[23,27,2.6],[26,25,5,24],[32,25,6],[39,25,2.6],[42,29,5,32],[48,24,6],[55,24,2.6],[58,28,5,24]],{her:2,stap:4,v:1.1,o:{k:5,lp:1500}});
 const f=[[0,77,3],[1.5,80,3],[3,84,4],[6,83,3],[8,84,4],[11,80,3],[13,77,4],[16,77,3],[17.5,80,3],[19,85,4],[22,84,3],[24,80,4],[28,79,5]];B.m('bel',f,{her:4,stap:2,v:.75,nat:.6,o:2});B.m('koor',[[0,[53,60,65],15],[16,[49,56,65],15],[32,[49,53,61],15],[48,[48,55,64],15]],{her:2,stap:4,v:.4,nat:.7});B.pomp('x......x..x.....',.55)}},
{id:'eigen',n:'Eigen Risico',s:'Drill, glijdende bas',bpm:71,m(B){
 B.d('kick','x.....x.........x..x......x.....',{v:.95});B.d('snare','....X.........X.',{v:.85,o:{f:240,d:.13},nat:.12});B.d('rim','.......o..o.....',{v:.45,pan:-.3});B.d('hat','x..x..x.x..x..x.x..x..x.x..x.rx.',{v:.75,pan:.15});
 B.b([[0,31,3],[3,31,2,43],[6,34,3,31],[9.5,29,2],[13,30,3,42],[16,31,3],[19,31,2,38],[22,27,4,26],[28,26,3.5,38],[32,31,3],[35,31,2,43],[38,34,3,39],[42,36,3,31],[45,30,3],[48,27,4],[54,26,4,38],[60,30,3.5,18]],{her:2,stap:4,v:1.1,o:{k:6,lp:1700}});
 B.m('strijk',[[0,[55,62,70],7],[8,[55,62,69],7],[16,[55,63,70],7],[24,[54,62,69],7]],{her:4,stap:2,v:1,o:{lp:1500,a:.06},nat:.5});B.m('stab',[[0,[79],1.5],[1.5,[82],1.5],[3,[86],2],[6,[85],1.5],[8,[86],2],[11,[82],1.5],[12.5,[81],2],[16,[79],1.5],[17.5,[82],1.5],[19,[87],2],[22,[86],2],[26,[78],3]],{her:4,stap:2,v:.7,nat:.6,o:{lp:3000}});B.pomp('x.....x.........x..x......x.....',.65)}},
{id:'loket',n:'Loket Gesloten',s:'Crunk, meeschreeuwen verplicht',bpm:76,m(B){
 B.d('kick','x..x..x.x..x....',{v:1.05,o:{f:44,d:.5}});B.d('clap','....X.......X...',{v:.95,nat:.25});B.d('snare','....x.......x...',{v:.6});B.d('snare','........oooooxxX',{n:4,van:0,v:.45});B.d('hat','x.xxx.xxx.xxx.xx',{v:.7});B.d('hee','....X.......X...',{v:.75,nat:.3,van:0});B.d('hee','......x.......x.',{n:1,van:4,v:.5,pan:.4});
 const r=[[0,[64],1.5],[1.5,[64],1.5],[3,[65],2],[5,[64],1.5],[7,[71],2],[9,[70],1.5],[11,[67],2],[13,[65],2],[16,[64],1.5],[17.5,[64],1.5],[19,[65],2],[21,[64],1.5],[23,[74],2],[25,[72],1.5],[27,[71],4]];B.m('lead',r,{her:4,stap:2,v:1.25,nat:.2});B.m('lead',r.map(([s,n,d])=>[s,[n[0]-12],d]),{her:4,stap:2,v:.9,nat:0,o:{lp:1500}});
 B.b([[0,28,3],[3,28,2],[6,29,2],[8,28,3],[11,28,3],[16,28,3],[19,28,2],[22,31,2],[24,30,3],[27,29,4]],{her:4,stap:2,v:1.1,o:{k:4,lp:700}});B.I.sirene(B.c,B.mu,B.T(96),B.st*30,1)}},
{id:'kas',n:'Zwarte Kas',s:'Phonk met koebellen',bpm:66,m(B){
 B.d('kick','X.....x.X..x....X.....x.X..x..x.',{n:1,v:1.05,o:{f:46,d:.32,k:7}});B.d('clap','....X.......X...',{v:.9,nat:.2});B.d('hat','xoxoxoxoxoxoxoxoxoxoxoxoxoxoxoxo',{v:.75});B.d('open','..x...x...x...x.',{v:.4});
 const f=[[0,66],[1,66],[2,69],[3,66],[4,73],[5,72],[6,69],[7,66],[8,64],[9,64],[10,68],[11,64],[12,71],[13,69],[14,68],[15,64]],g=[[0,66],[1,66],[2,69],[3,66],[4,74],[5,73],[6,69],[7,66],[8,65],[9,65],[10,69],[11,65],[12,73],[13,71],[14,69],[15,65]];const u=G(B.c,1,B.mu);u.connect(G(B.c,.35,B.nat));for(let m=0;m<8;m++)for(const[s,n]of(m%2?g:f))B.I.koebel(B.c,u,B.T(m*16+s),n,m>3?.95:.8,.22);
 B.b([[0,30,3],[4,30,3],[8,28,3],[12,28,3],[16,30,3],[20,30,3],[24,29,3],[28,29,3]],{her:4,stap:2,v:1.2,o:{k:9,lp:1100}});B.m('koor',[[0,[54,61,66],15],[16,[53,61,65],15]],{maat:4,her:2,stap:2,v:.4,nat:.7});B.pomp('X.....x.X..x....X.....x.X..x..x.',.4)}},
{id:'tong',n:'Tongklikker',s:'Kaal, klikkend, Virginia',bpm:96,m(B){
 B.d('kick','x..x..x...x.....',{v:1.1,o:{f:50,d:.24}});B.d('snare','....x.......x...',{v:.65,o:{f:280,d:.09}});const pl=(p,f,pan)=>{const u=P(B.c,pan,B.dr);for(let m=0;m<8;m++)for(let i=0;i<16;i++)if(p[i]==='x')B.I.plop(B.c,u,B.T(m*16+i),.75,f)};pl('x..x..x.x...x.x.',900,-.3);pl('..x......x...x..',1450,.35);pl('.....x.....x....',620,0);B.d('shake','..x...x...x...x.',{v:1.3});B.d('clap','............x...',{n:1,v:.45,nat:.3});
 B.b([[0,36,2],[3,36,2],[6,39,3],[16,36,2],[19,36,2],[22,34,3],[27,31,3]],{her:4,stap:2,v:.95,o:{k:3,lp:900}});B.m('lead',[[10,[72,75,79],1.4],[13,[72,75,78],1.4],[26,[70,74,77],1.4],[29,[71,74,79],1.4]],{her:4,stap:2,v:.8,nat:.35});B.m('fluitje',[],{})}},
{id:'gabber',n:'Gabberaangifte',s:'170 per minuut, sterkte ermee',bpm:85,m(B){
 B.d('gabber','X.X.X.X.X.X.X.X.',{v:1});B.d('hat','.x.x.x.x.x.x.x.x',{v:.9});B.d('open','..x...x...x...x.'.replace(/x/g,'o'),{v:.4});B.d('clap','....x.......x...',{v:.7});B.d('snare','rrrrrrrr',{n:1,van:7,v:.35});
 const s=[[0,[57,64,69],1],[3,[57,64,69],1],[6,[60,67,72],1.4],[8,[57,64,69],1],[11,[55,62,67],1],[13,[56,63,68],2.4]];B.m('lead',s,{her:8,stap:1,v:1,nat:.35,o:{lp:5200}});B.m('koor',[[0,[45,57,60],15],[16,[41,53,60],15]],{maat:4,her:2,stap:2,v:.5,nat:.6});B.pomp('x.x.x.x.x.x.x.x.',.35)}},
{id:'bubbel',n:'Rijkswaterbubbling',s:'Bubbling, billen verplicht',bpm:99,m(B){
 B.d('kick','x...x...x...x...',{v:1.05,o:{d:.26}});B.d('snare','...x..x....x..x.',{v:.75,o:{f:260,d:.1}});B.d('rim','x..x..x.x..x..x.',{v:.4,pan:.3});B.d('hat','..x...x...x...x.',{v:.9});B.d('plop','.......x.....x..',{v:.6,pan:-.3});B.d('hee','..............x.',{n:4,v:.6,nat:.4});
 B.b([[0,33,3],[3,33,3],[6,33,2],[8,33,3],[11,36,3],[14,35,2],[16,29,3],[19,29,3],[22,29,2],[24,31,3],[27,31,3],[30,32,2]],{her:4,stap:2,v:.9,o:{k:3,lp:800}});
 B.m('stab',[[0,[69],2],[3,[72],2],[6,[76],1.5],[7,[74],1.5],[9,[72],2],[11,[69],2],[14,[71],2],[16,[69],2],[19,[72],2],[22,[77],1.5],[23,[76],1.5],[25,[74],2],[27,[71],2],[30,[68],2]],{her:4,stap:2,v:1.5,nat:.4,o:{type:'square',lp:3200}});B.m('lead',[[2,[57,60,64],1],[6,[57,60,64],1],[10,[57,60,64],1],[14,[57,60,64],1],[18,[53,57,60],1],[22,[53,57,60],1],[26,[55,59,62],1],[30,[56,59,62],1]],{her:4,stap:2,v:.8});B.I.sirene(B.c,B.mu,B.T(112),B.st*14,.9)}},
{id:'varken',n:'Het Varkensconcert',s:'Alle instrumenten zijn varkens',bpm:90,swing:.14,m(B){
 B.d('kick','x.....x..xx.....',{v:1.05});B.d('knor','....X.......X...',{v:1,nat:.12});B.d('snare','....x.......x...',{v:.45});B.d('knor','..o....o.o....o.',{v:.55,pan:.4,o:{f:150,d:.09}});B.d('hat','x.x.x.x.x.x.x.xo',{v:.7});
 const u=G(B.c,.75,B.mu);u.connect(G(B.c,.3,B.nat));[[0,72,3],[3,75,2],[6,79,3],[10,77,2],[12,75,3],[16,74,3],[19,71,2],[22,67,5],[28,71,3]].forEach(([s,m,d])=>[0,2,4,6].forEach(h=>B.I.gil(B.c,u,B.T(h*16+s),m,d*B.st,.75)));
 B.b([[0,36,4],[6,36,2],[9,39,3],[16,31,4],[22,31,2],[26,35,4]],{her:4,stap:2,v:1,o:{k:3,lp:700}});B.m('strijk',[[0,[60,63,67],15],[16,[59,62,67],15]],{her:4,stap:2,v:.75,nat:.4});B.m('stab',[[2,[60,63,67],1],[6,[60,63,67],1],[10,[60,63,67],1],[14,[60,63,67],1],[18,[59,62,67],1],[22,[59,62,67],1],[26,[59,62,65],1],[30,[59,62,65],1]],{maat:4,her:2,stap:2,v:.8})}},
{id:'polonaise',n:'Polonaise van Justitie',s:'Accordeon, tuba en 808',bpm:102,m(B){
 B.d('kick','x.......x.......',{v:1.05});B.d('clap','....x.......x...',{v:.8,nat:.15});B.d('hat','x.x.x.x.x.xxx.x.',{v:.7});B.d('hat','..............rr',{n:2,v:.6,pan:.3});B.d('hee','............x...',{n:4,van:3,v:.7,nat:.4});
 const k=[[41,[60,65,69]],[36,[60,64,70]],[41,[60,65,69]],[34,[62,65,70]]];[0,1,2,1,0,3,1,0].forEach((i,m)=>{const[b,a]=k[i];[0,8].forEach((s,j)=>B.I.tuba(B.c,B.ba,B.T(m*16+s),b+(j?-5:0)+(b===36&&j?12-5:0),2.6*B.st,.95));B.m('trek',[[4,a,1.6],[12,a,1.6]],{maat:m,v:.9,nat:.12,pan:-.2})});
 B.m('trek',[[0,[77],3],[4,[81],2],[6,[84],2],[8,[82],3],[12,[79],3],[16,[76],3],[20,[79],2],[22,[82],2],[24,[81],6],[32,[77],3],[36,[81],2],[38,[84],2],[40,[86],3],[44,[82],3],[48,[84],2],[50,[82],2],[52,[79],2],[54,[76],2],[56,[77],6],[64,[89],3],[68,[88],2],[70,[86],2],[72,[84],3],[76,[81],3],[80,[82],3],[84,[86],2],[86,[89],2],[88,[86],6],[96,[84],3],[100,[82],2],[102,[79],2],[104,[76],3],[108,[79],3],[112,[77],3],[116,[72],2],[118,[74],1.5],[120,[77],6]],{v:1.35,nat:.25,pan:.15});
 B.b([[96,29,6],[104,24,6],[112,29,6]],{v:.7,o:{k:3,lp:500}})}},
];
I.fluitje=()=>{};

// rendert 8 maten tot een naadloze lus
const lusCache={};
async function maakLus(b){return lusCache[b.id]??=(async()=>{const len=8*4*60/b.bpm,n=Math.round(len*SR),staart=SR*2,c=new OfflineAudioContext(2,n+staart,SR),uit=G(c,1,c.destination);b.m(band(c,b,uit));const r=await c.startRendering(),lus=new AudioBuffer({length:n,numberOfChannels:2,sampleRate:SR});let som=0;const K=[0,1].map(k=>{const s=r.getChannelData(k),d=lus.getChannelData(k);for(let i=0;i<n;i++)d[i]=s[i]+(i<staart?s[n+i]:0);for(let i=0;i<n;i+=7)som+=d[i]*d[i];return d});const g=.17/Math.sqrt(som/(2*n/7));for(const d of K)for(let i=0;i<n;i++){const x=d[i]*g;d[i]=Math.abs(x)<.6?x:Math.sign(x)*(.6+.36*Math.tanh((Math.abs(x)-.6)/.36))}return lus})()}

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
{id:'still',n:'Still D.R.E.',a:'Dr. Dre',bpm:93.4,yt:['3MufzuaKfZg','oSBfErY3qME','FKV6jFq9NoA']},
{id:'next',n:'The Next Episode',a:'Dr. Dre & Snoop Dogg',bpm:95.3,yt:['kSeRv9Afg_E','DsfP7mIue_g','RFH5lMtr6YQ']},
{id:'shook',n:'Shook Ones, Pt. II',a:'Mobb Deep',bpm:94,yt:['_0d_FF2009k','0ILYbKmQviQ','v9MILl7AMLo']},
{id:'cream',n:'C.R.E.A.M.',a:'Wu-Tang Clan',bpm:90.5,yt:['SyAy4tSLB4E','VY_99HUiVgA','e2oiFz0duUc']},
{id:'juicy',n:'Juicy',a:'The Notorious B.I.G.',bpm:96,yt:['p_4QVidbKkg','BY6dudIV79A','noKdTQA6cB0']},
{id:'club',n:'In Da Club',a:'50 Cent',bpm:90,yt:['csL6rMBRebE','bCrSrNO58tI','b5uLsEYq_SM']},
{id:'drop',n:"Drop It Like It's Hot",a:'Snoop Dogg & Pharrell',bpm:92,yt:['94ebDYiySwc','efFTja0sMJo','BPauudlGi90']},
{id:'ny',n:'N.Y. State of Mind',a:'Nas',bpm:84,yt:['9OelDoDB9Sw','5MXi1-zYIkc','mUWglPqGZl4']},
{id:'lose',n:'Lose Yourself',a:'Eminem',bpm:85.7,yt:['BETUM7WsWjE','W2IxYPzI4Kw','cC7mx2xTcMQ']},
{id:'cali',n:'California Love',a:'2Pac & Dr. Dre',bpm:92,yt:['dgm4HU3t9Ts','5PJkBHMaWvk','FFZwmjtTp54']},
{id:'paradise',n:"Gangsta's Paradise",a:'Coolio',bpm:80,yt:['MCOjdoLGBhY','TwYemLrIoxk','5YWRREgi8dA']},
{id:'grind',n:"Grindin'",a:'Clipse',bpm:92,yt:['ieLt1DgD-Qc','5spK2IeFSOE','7EMZ89rT_sw']},
{id:'humble',n:'HUMBLE.',a:'Kendrick Lamar',bpm:75,yt:['uuX_pZ--chg','vKPsiCBsoXI','OukH5g-8jAI']},
{id:'likeus',n:'Not Like Us',a:'Kendrick Lamar',bpm:101,yt:['hFN7w9Fcpn0','FmJZD4LeHrQ','zI9VfqCkapU']},
{id:'mask',n:'Mask Off',a:'Future',bpm:75,yt:['D7BZLOn7E-w','pk1YRxLu8n4','glD3ga-8nr4']},
{id:'getlow',n:'Get Low',a:'Lil Jon & The East Side Boyz',bpm:101,yt:['hGWGd3eKdTA','ab4ZARVQwcc']},
{id:'watskeburt',n:'Watskeburt?!',a:'De Jeugd van Tegenwoordig',bpm:null,yt:['xuZSI3-WV7I','lKvccDuOqvY']},
{id:'drank',n:'Drank & Drugs',a:'Lil Kleine & Ronnie Flex',bpm:null,yt:['tmpFeKMquLE']},
{id:'landvan',n:'Het land van',a:'Lange Frans & Baas B',bpm:null,yt:['uItpTYTzokA','k82_rX9ATNk']},
];
