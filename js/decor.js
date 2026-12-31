// Plekken: elke spelvorm speelt zich ergens anders af. De boksring is getekend, de rest is echt beeld:
// korte videolussen uit de map beeld (makers in beeld/LICENTIE.md).
const zaad=n=>()=>{n=n+0x6D2B79F5|0;let t=Math.imul(n^n>>>15,1|n);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const gok=n=>{const x=Math.sin(n*127.1+3.7)*43758.5453;return x-Math.floor(x)};
const doek=(w,h,f)=>{const c=document.createElement('canvas');c.width=Math.max(1,Math.round(w));c.height=Math.max(1,Math.round(h));f(c.getContext('2d'),c.width,c.height);return c};
const verloop=(g,x0,y0,x1,y1,...s)=>{const q=g.createLinearGradient(x0,y0,x1,y1);for(const[p,k]of s)q.addColorStop(p,k);return q};
const vlak=(g,k,...p)=>{g.fillStyle=k;g.beginPath();for(let i=0;i<p.length;i+=2)g.lineTo(p[i],p[i+1]);g.closePath();g.fill()};
const letter=(g,m,x='center')=>{g.font=`800 ${m}px "Fira Sans",Calibri,sans-serif`;g.textAlign=x;g.textBaseline='middle'};

// licht als kant-en-klare plaatjes: veel sneller dan elk beeld verlopen uitrekenen
const licht={};
const bol=k=>licht['b'+k]??=doek(128,128,g=>{const q=g.createRadialGradient(64,64,0,64,64,64);for(const[p,a]of[[0,'ff'],[.12,'d8'],[.3,'70'],[.6,'20'],[1,'00']])q.addColorStop(p,k+a);g.fillStyle=q;g.fillRect(0,0,128,128)});
const kegelbeeld=k=>licht['k'+k]??=doek(160,320,(g,w,h)=>{g.globalCompositeOperation='lighter';for(let i=0;i<12;i++){const b=(1-i/12)*.5*w;g.fillStyle=verloop(g,0,0,0,h,[0,k+'30'],[.35,k+'18'],[1,k+'00']);g.beginPath();g.moveTo(w/2-b*.05,0);g.lineTo(w/2+b*.05,0);g.lineTo(w/2+b,h);g.lineTo(w/2-b,h);g.fill()}});
const vlambeeld=k=>licht['v'+k]??=doek(64,160,(g,w,h)=>{g.globalCompositeOperation='lighter';for(let i=0;i<7;i++){const b=(1-i/7)*w*.44,t=h*(.02+i*.05);g.fillStyle=verloop(g,0,h,0,t,[0,k+'00'],[.2,k+'3c'],[.7,k+'22'],[1,k+'00']);g.beginPath();g.moveTo(w/2,t);g.bezierCurveTo(w/2+b*.2,h*.4,w/2+b,h*.6,w/2+b*.7,h);g.lineTo(w/2-b*.7,h);g.bezierCurveTo(w/2-b,h*.6,w/2-b*.2,h*.4,w/2,t);g.fill()}});
const gloed=(g,x,y,r,k,a=1,ry=r)=>{g.globalAlpha=klem(a);g.drawImage(bol(k),x-r,y-ry,2*r,2*ry)};
const kegel=(g,x,y,hoek,len,br,k,a)=>{g.save();g.translate(x,y);g.rotate(hoek);g.globalAlpha=klem(a);g.drawImage(kegelbeeld(k),-br/2,0,br,len);g.restore()};
const optellen=(g,f)=>{g.save();g.globalCompositeOperation='lighter';f();g.restore()};
// neonletters: buis met gloed eromheen
function neon(g,t,x,y,m,k,r=0){g.save();g.translate(x,y);g.rotate(r);letter(g,m);g.lineJoin='round';g.shadowColor=k;for(const[b,l,a]of[[.9,.1,.5],[.45,.09,.8],[.16,.075,1]]){g.shadowBlur=m*b;g.lineWidth=m*l;g.globalAlpha=a;g.strokeStyle=k;g.strokeText(t,0,0)}g.shadowBlur=0;g.lineWidth=m*.028;g.strokeStyle='#fff';g.strokeText(t,0,0);g.restore()}
// zaal vol varkens, van achteren gezien
// (y van een rij is de hoogte van de koppen)
function publiek(w,h,n,kl,rand,s,armen=.35){const r=zaad(s),top=w/n*2.1;return doek(w,top+h*1.6,g=>{for(let i=0;i<n;i++){const x=(i+.5+(r()-.5)*.6)/n*w,m=w/n*(.46+r()*.16),y=top+(r()-.5)*h*.16,gir=r()<.09,arm=r()<armen,z=r();
  for(const[dx,dy,k]of[[0,-m*.09,rand],[0,0,kl]]){g.fillStyle=g.strokeStyle=k;g.save();g.translate(x+dx,y+dy);
   if(gir){g.beginPath();g.roundRect(-m*.28,-m*2.1,m*.56,m*4,m*.2);g.fill();g.beginPath();g.ellipse(m*.16,-m*2.1,m*.62,m*.36,.15,0,TAU);g.fill();g.lineWidth=m*.13;for(const o of[-.12,.2]){g.beginPath();g.moveTo(m*o,-m*2.3);g.lineTo(m*o,-m*2.75);g.stroke();g.beginPath();g.arc(m*o,-m*2.78,m*.11,0,TAU);g.fill()}}
   else{g.beginPath();g.ellipse(0,0,m*.62,m*.56,0,0,TAU);g.fill();for(const o of[-1,1]){g.beginPath();g.ellipse(o*m*.34,-m*.62,m*.15,m*.36,o*.24,0,TAU);g.fill()}}
   g.beginPath();g.ellipse(0,m*1.35,m*.95,m*1.05,0,0,TAU);g.fill();g.fillRect(-m*.95,m*1.3,m*1.9,h*2);
   if(arm){g.lineWidth=m*.3;g.lineCap='round';const o=z<.5?-1:1;g.beginPath();g.moveTo(o*m*.7,m*.9);g.lineTo(o*m*1.05,-m*.5);g.lineTo(o*m*(.8+z*.3),-m*1.5);g.stroke()}g.restore()}
  if(arm&&z>.62){g.fillStyle='#dff3ff';g.fillRect(x+m*(.7+z*.3),y-m*2,m*.42,m*.62)}}g.canvas.kop=top})}
const zaalrij=(g,p,w,y,tel,f,a)=>g.drawImage(p,-w*.01+golf(tel*Math.PI/2+f)*w*.004,y-p.kop-Math.abs(golf(tel*Math.PI/2+f))**2*a,w*1.02,p.height);
function snuit(g,x,y,b,k,gat){g.fillStyle=k;g.beginPath();g.ellipse(x,y,b/2,b*.36,0,0,TAU);g.fill();g.fillStyle=gat;for(const o of[-1,1]){g.beginPath();g.ellipse(x+o*b*.17,y,b*.085,b*.15,0,0,TAU);g.fill()}}
// aura om wie aan de beurt is
function aura(g,x,y,h,k,tel,pk){optellen(g,()=>{gloed(g,x,y-h*.5,h*(.62+pk*.08),k,.5+pk*.3,h*(.78+pk*.08));gloed(g,x,y-h*.03,h*.55,k,.55,h*.1);const v=vlambeeld(k);for(let i=0;i<13;i++){const u=i/6-1,n=gok(i*3.1+Math.floor(tel*4))*(1-tel*4%1)+gok(i*3.1+Math.floor(tel*4)+1)*(tel*4%1),l=h*(.42+.4*n+pk*.16),b=h*.2;g.save();g.translate(x+u*h*.36,y-h*.12-(1-u*u)*h*.44);g.rotate(u*.42);g.globalAlpha=.4+.45*n;g.drawImage(v,-b/2,-l,b,l*1.25);g.restore()}
  for(let i=0;i<8;i++){const f=(tel*.32+gok(i))%1,px=x+(gok(i+20)-.5)*h*.9,py=y-f*h*1.15;gloed(g,px+golf(tel*2+i)*h*.02,py,h*.022,k,(1-f)*1.2)}})}

const DECOR={
// ---- 1 tegen 1: de boksring ----
ring:{maak(w,h){const u=Math.min(w/14,h/10),r=zaad(7),vl=h*.73,L={u,vl};
 L.achter=doek(w,h,g=>{g.fillStyle=verloop(g,0,0,0,h,[0,'#08030f'],[.4,'#2b0b3a'],[.72,'#4a1238'],[1,'#12051c']);g.fillRect(0,0,w,h);
  optellen(g,()=>{gloed(g,w*.04,h*.5,w*.5,'#ff1238',.75,h*.75);gloed(g,w*.96,h*.5,w*.5,'#1258ff',.8,h*.75)});
  // lichtbrug met lampen
  g.strokeStyle='#4c4a62';g.lineWidth=u*.05;const y0=h*.085,y1=y0+u*.42;for(const y of[y0,y1]){g.beginPath();g.moveTo(0,y);g.lineTo(w,y);g.stroke()}g.lineWidth=u*.03;g.beginPath();for(let x=-u;x<w+u;x+=u*.5){g.moveTo(x,y0);g.lineTo(x+u*.25,y1);g.lineTo(x+u*.5,y0)}g.stroke();
  for(let i=0;i<8;i++){const x=w*(i+.5)/8;g.fillStyle='#0c0b14';g.beginPath();g.roundRect(x-u*.22,y1-u*.05,u*.44,u*.5,u*.08);g.fill();g.fillStyle='#fff6d8';g.beginPath();g.ellipse(x,y1+u*.45,u*.17,u*.07,0,0,TAU);g.fill()}});
 L.rijen=[publiek(w,h*.17,Math.round(26*Math.max(.55,w/h/1.7)),'#1d0b2b','#7a2b63',3,.3),publiek(w,h*.2,Math.round(19*Math.max(.55,w/h/1.7)),'#150721','#a03470',5,.35),publiek(w,h*.24,Math.round(14*Math.max(.55,w/h/1.7)),'#0c0415','#c94a86',9,.4)];
 // ringvloer in perspectief met het beeldmerk
 L.vloer=doek(w,h-vl,(g,W,H)=>{g.fillStyle=verloop(g,0,0,0,H,[0,'#8c7fb0'],[.12,'#c9bfe4'],[.6,'#8f83b8'],[1,'#3c3260']);g.fillRect(0,0,W,H);const q=verloop(g,0,0,W,0,[0,'#ff1238aa'],[.3,'#ff123800'],[.7,'#1258ff00'],[1,'#1258ffbb']);g.fillStyle=q;g.fillRect(0,0,W,H);
  g.save();g.translate(W/2,H*.52);g.scale(1,.34);g.lineWidth=u*.16;g.strokeStyle='#14150f';g.beginPath();g.arc(0,0,u*2.1,0,TAU);g.stroke();g.strokeStyle='#ffffffaa';g.lineWidth=u*.05;g.beginPath();g.arc(0,0,u*1.9,0,TAU);g.stroke();snuit(g,0,0,u*2.6,'#14150f','#c9bfe4');g.restore();
  g.fillStyle='#1b1030';g.fillRect(0,0,W,u*.07);for(let i=0;i<40;i++){g.globalAlpha=.08;g.fillStyle=i%2?'#fff':'#20103a';g.beginPath();g.ellipse(r()*W,r()*H,u*(.2+r()*.9),u*.06*(1+r()),0,0,TAU);g.fill()}});
 // hoekpalen
 const paal=(k,k2)=>doek(u*1.1,h*.42,(g,W,H)=>{g.fillStyle=verloop(g,0,0,W,0,[0,'#26262e'],[.4,'#b9bccb'],[1,'#30313b']);g.fillRect(W*.36,0,W*.28,H);for(const y of[.1,.31,.52]){g.fillStyle=verloop(g,0,0,W,0,[0,k2],[.45,k],[1,k2]);g.beginPath();g.roundRect(W*.12,H*y,W*.76,H*.16,W*.12);g.fill();g.fillStyle='#fff6';g.fillRect(W*.26,H*y+W*.12,W*.1,H*.16-W*.24)}g.fillStyle='#e6e8f2';g.beginPath();g.arc(W/2,W*.2,W*.2,0,TAU);g.fill()});
 L.links=paal('#ff2447','#7d0018');L.rechts=paal('#2b7bff','#052a80');
 const s=Math.min(u*1.05,w*.046);L.neon=doek(w,h*.42,g=>{neon(g,'RHYME',w*.085,h*.27,s,'#ff2447',-.07);neon(g,'OR RIP',w*.915,h*.27,s,'#3c8bff',.07)});
 L.voor=publiek(w,h*.13,Math.round(22*Math.max(.5,w/h/1.7)),'#07020d','#ff5a8a55',21,.42);return L},
teken(g,L,w,h,tel,pk,o){const{u,vl}=L;g.drawImage(L.achter,0,0);
 zaalrij(g,L.rijen[0],w,h*.465,tel,0,h*.012);zaalrij(g,L.rijen[1],w,h*.565,tel,1.2,h*.016);
 optellen(g,()=>{const y=h*.085+u*.8,k=['#ff2447','#ffffff','#ff7a2b','#ffd9a0','#a0c8ff','#3c8bff','#ffffff','#2b5bff'];for(let i=0;i<8;i++)kegel(g,w*(i+.5)/8,y,golf(tel*Math.PI/8+i*.9)*.3+(3.5-i)*.05,h*.98,w*.2,k[i],.5+.5*pk*((Math.floor(tel)+i)%2?1:.3));
  for(let i=0;i<8;i++)gloed(g,w*(i+.5)/8,y-u*.05,u*(.8+pk*.6),k[i],.75);
  // flitsers in de zaal
  if(o.gek)for(let i=0;i<5;i++){const b=Math.floor(tel*2+i*.37),f=tel*2+i*.37-b;if(gok(b*7+i)>.45)gloed(g,gok(b+i*11)*w,h*(.4+gok(b*3+i)*.2),u*(1.5-f),'#ffffff',(1-f)**3)}});
 zaalrij(g,L.rijen[2],w,h*.68,tel,2.4,h*.02);
 // touwen in rood, wit en blauw
 const x0=w*.035,x1=w*.965;g.lineCap='round';[['#ff2447','#8c0a20'],['#ffffff','#8d8aa6'],['#2b6bff','#0a2a80']].forEach(([k,d],i)=>{const y=h*(.475+i*.088),z=h*.016+golf(tel*Math.PI*4+i)*pk*h*.012;for(const[dy,b,c]of[[u*.05,u*.17,'#0006'],[0,u*.15,d],[-u*.025,u*.08,k]]){g.strokeStyle=c;g.lineWidth=b;g.beginPath();g.moveTo(x0,y+dy);g.quadraticCurveTo(w/2,y+dy+z*2,x1,y+dy);g.stroke()}});
 g.drawImage(L.vloer,0,vl);for(const[p,x]of[[L.links,x0],[L.rechts,x1]])g.drawImage(p,x-p.width/2,h*.42);
 optellen(g,()=>{gloed(g,w/2,vl+(h-vl)*.5,w*.36,'#fff2d8',.34+.3*pk,h*.16);g.globalAlpha=.72+.28*pk;if(o.gek&&gok(Math.floor(tel*8))>.965)g.globalAlpha=.25;g.drawImage(L.neon,0,0)})},
aura:1,voor(g,L,w,h,tel){zaalrij(g,L.voor,w,h*.972,tel,.6,h*.018)}},

// ---- de rest: video ----
start:film('start'),lan:film('lan',.34),skate:film('skate'),nacht:film('nacht'),dans:film('dans',.3)};
// een lus die alleen loopt zolang hij getekend wordt; zonder video blijft het stilstaande beeld staan
function film(n,donker=.12){let v,foto,stil=0,uit,begin=0;const haal=()=>{if(foto)return;foto=new Image();foto.src=`beeld/${n}.jpg`;if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  v=document.createElement('video');v.muted=v.loop=v.playsInline=true;v.setAttribute('muted','');v.setAttribute('playsinline','');v.preload='auto';for(const[e,t]of[['mp4','video/mp4'],['webm','video/webm']]){const s=document.createElement('source');s.src=`beeld/${n}.${e}`;s.type=t;v.append(s)}document.getElementById('films')?.append(v)};
 return{maak(w,h){haal();return{ruis:doek(w,h*.1,(g,W,H)=>{const r=zaad(4);for(let i=0;i<900;i++){g.fillStyle=`rgba(255,255,255,${r()*.8})`;g.fillRect(r()*W,r()*H,W*.004+r()*W*.03,Math.max(1,H*.02))}})}},
 teken(g,L,w,h,tel,pk,o){const nu=performance.now();if(v){if(v.paused&&nu-stil>1500){stil=nu;v.play()?.catch(()=>{})}clearTimeout(uit);uit=setTimeout(()=>v.pause(),1500)}
  const klaar=v&&v.readyState>1,b=klaar?v:foto,bw=klaar?v.videoWidth:foto.naturalWidth,bh=klaar?v.videoHeight:foto.naturalHeight;g.fillStyle='#0b0c09';g.fillRect(0,0,w,h);if(!bw)return;
  const k=Math.max(w/bw,h/bh)*(1+pk*.025),W=bw*k,H=bh*k,x=(w-W)/2,y=(h-H)/2;g.drawImage(b,x,y,W,H);
  // bandruis: af en toe een strook die verspringt, en altijd een beetje onderin
  const t=nu/1000,s=Math.floor(t*12),hik=o.hik>0||gok(Math.floor(t/2.6))>.72&&t%2.6<.22;if(hik)for(let i=0;i<5;i++){const yy=gok(s+i*3)*h,hh=h*(.02+gok(s+i)*.07),q=(gok(s*2+i)-.5)*w*.16;g.drawImage(g.canvas,0,yy,w,hh,q,yy,w,hh)}
  g.globalAlpha=hik?.8:.28;g.drawImage(L.ruis,-(gok(s)*w*.3),hik?gok(s+9)*h*.9:h*.955,w*1.3,h*.1);g.globalAlpha=1;
  g.fillStyle=verloop(g,0,h*.35,0,h,[0,'#0b0c0900'],[1,'#0b0c09cc']);g.fillRect(0,0,w,h);if(donker){g.fillStyle=`rgba(11,12,9,${donker})`;g.fillRect(0,0,w,h)}}}}
const DECORVOOR={battle:'ring',toernooi:'lan',vrij:'skate',keten:'nacht',plaatjes:'dans'};
