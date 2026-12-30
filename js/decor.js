// Decors: elke spelvorm heeft een eigen plek. "maak" tekent één keer de stilstaande lagen,
// "teken" doet elk beeld alleen het licht en wat beweegt. tel = tijd in tellen, pk = klap op de tel (0..1).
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
// luidspreker, de kegel klapt mee
function conus(g,x,y,r,pk){const q=r*(1+pk*.07);g.fillStyle='#050507';g.beginPath();g.arc(x,y,r*1.12,0,TAU);g.fill();g.fillStyle='#2b2d36';g.beginPath();g.arc(x,y,q,0,TAU);g.fill();g.fillStyle='#14151b';g.beginPath();g.arc(x,y,q*.84,0,TAU);g.fill();g.fillStyle='#23252e';g.beginPath();g.arc(x,y,q*.62,0,TAU);g.fill();g.fillStyle='#4a4e5e';g.beginPath();g.arc(x-q*.06,y-q*.08,q*(.26+pk*.05),0,TAU);g.fill();g.fillStyle='#7d8396';g.beginPath();g.arc(x-q*.1,y-q*.13,q*.1,0,TAU);g.fill()}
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
  g.save();g.translate(W/2,H*.52);g.scale(1,.34);g.lineWidth=u*.16;g.strokeStyle='#154273';g.beginPath();g.arc(0,0,u*2.1,0,TAU);g.stroke();g.strokeStyle='#ffffffaa';g.lineWidth=u*.05;g.beginPath();g.arc(0,0,u*1.9,0,TAU);g.stroke();snuit(g,0,0,u*2.6,'#154273','#c9bfe4');g.restore();
  g.fillStyle='#1b1030';g.fillRect(0,0,W,u*.07);for(let i=0;i<40;i++){g.globalAlpha=.08;g.fillStyle=i%2?'#fff':'#20103a';g.beginPath();g.ellipse(r()*W,r()*H,u*(.2+r()*.9),u*.06*(1+r()),0,0,TAU);g.fill()}});
 // hoekpalen
 const paal=(k,k2)=>doek(u*1.1,h*.42,(g,W,H)=>{g.fillStyle=verloop(g,0,0,W,0,[0,'#26262e'],[.4,'#b9bccb'],[1,'#30313b']);g.fillRect(W*.36,0,W*.28,H);for(const y of[.1,.31,.52]){g.fillStyle=verloop(g,0,0,W,0,[0,k2],[.45,k],[1,k2]);g.beginPath();g.roundRect(W*.12,H*y,W*.76,H*.16,W*.12);g.fill();g.fillStyle='#fff6';g.fillRect(W*.26,H*y+W*.12,W*.1,H*.16-W*.24)}g.fillStyle='#e6e8f2';g.beginPath();g.arc(W/2,W*.2,W*.2,0,TAU);g.fill()});
 L.links=paal('#ff2447','#7d0018');L.rechts=paal('#2b7bff','#052a80');
 const s=Math.min(u*.8,w*.034);L.neon=doek(w,h*.42,g=>{neon(g,'BEZWAAR',w*.085,h*.27,s,'#ff2447',-.07);neon(g,'BEROEP',w*.915,h*.27,s,'#3c8bff',.07)});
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
voor(g,L,w,h,tel){zaalrij(g,L.voor,w,h*.972,tel,.6,h*.018)}},

// ---- toernooi: het stadion met de Gouden Snuit ----
stadion:{maak(w,h){const u=Math.min(w/14,h/10),r=zaad(12),L={u,vl:h*.74};
 L.achter=doek(w,h,g=>{g.fillStyle=verloop(g,0,0,0,h,[0,'#030618'],[.3,'#0b1450'],[.62,'#3a2a6a'],[.74,'#a86a1c'],[1,'#150a05']);g.fillRect(0,0,w,h);
  // tribunes: rijen stippen in een kom
  const kl=['#ffd24a','#e8f000','#ff8a3c','#ffffff','#6fb4ff','#ff5a7a','#8a7cff'];for(let k=0;k<30;k++){const f=k/30,y=h*(.15+f**1.25*.53),m=u*(.05+f*.13),st=m*2.15;if(k%9===8)continue;for(let x=(k%2)*st/2;x<w;x+=st){const d=(x/w-.5)*2,yy=y-d*d*h*.1*(1-f*.6);if(Math.abs((x/w*7+.5)%1-.5)>.46)continue;const v=r();if(v<.08)continue;g.globalAlpha=(.2+.55*f)*(1-.35*Math.abs(d))*(.6+.4*v);g.fillStyle=kl[v*97%7|0];g.beginPath();g.arc(x,yy+(v-.5)*m,m*.62,0,TAU);g.fill()}}g.globalAlpha=1;
  // lichtmasten
  for(const o of[-1,1]){const x=w*(.5+o*.42),y=h*.14;g.strokeStyle='#11183f';g.lineWidth=u*.14;g.beginPath();g.moveTo(x+o*u*.2,h*.62);g.lineTo(x,y);g.stroke();g.save();g.translate(x,y);g.rotate(o*.09);g.fillStyle='#0a0f2c';g.fillRect(-u*1.15,-u*.62,u*2.3,u*1.24);for(let i=0;i<15;i++){g.fillStyle='#fffbe6';g.beginPath();g.arc((i%5-2)*u*.43,((i/5|0)-1)*u*.38,u*.15,0,TAU);g.fill()}g.restore()}
  optellen(g,()=>gloed(g,w/2,h*.76,w*.6,'#ffb52e',.7,h*.3))});
 // glimmende vloer
 L.vloer=doek(w,h*.26,(g,W,H)=>{g.fillStyle=verloop(g,0,0,0,H,[0,'#ffcf5a'],[.03,'#7a4410'],[.4,'#2b1408'],[1,'#0a0402']);g.fillRect(0,0,W,H);g.strokeStyle='#ffc94a44';g.lineWidth=u*.03;for(let i=-14;i<=14;i++){g.beginPath();g.moveTo(W/2+i*W*.045,0);g.lineTo(W/2+i*W*.16,H);g.stroke()}for(const y of[.12,.3,.58]){g.beginPath();g.moveTo(0,H*y);g.lineTo(W,H*y);g.stroke()}optellen(g,()=>gloed(g,W/2,H*.35,W*.3,'#ffb52e',.7,H*.5))});
 // lichtkrant
 const t='RIJMKAMPIOENSCHAP   ●   BESCHONKENDIENST   ●   WIE NIET RIJMT BETAALT   ●   ',m=u*.42;let tb=1;doek(1,1,g=>{letter(g,m);tb=g.measureText(t).width});L.krant=doek(tb,u*.72,(g,W,H)=>{g.fillStyle='#e8f000';letter(g,m,'left');g.shadowColor='#e8f000';g.shadowBlur=u*.16;g.fillText(t,0,H*.54)});
 // de Gouden Snuit
 const goud=(g,x0,x1)=>verloop(g,x0,0,x1,0,[0,'#7a4400'],[.18,'#ffd75e'],[.34,'#fff6c2'],[.5,'#f0a91c'],[.78,'#a55f00'],[1,'#ffd75e']);
 L.beker=doek(Math.min(h*.4,w*.62),Math.min(h*.46,w*.713),(g,W,H)=>{const x=W/2;g.fillStyle=goud(g,W*.1,W*.9);g.lineJoin='round';for(const o of[-1,1]){g.beginPath();g.moveTo(x+o*W*.16,H*.13);g.lineTo(x+o*W*.42,H*.005);g.lineTo(x+o*W*.4,H*.27);g.closePath();g.fill();g.fillStyle='#a0560a';g.beginPath();g.moveTo(x+o*W*.23,H*.14);g.lineTo(x+o*W*.37,H*.06);g.lineTo(x+o*W*.35,H*.2);g.closePath();g.fill();g.fillStyle=goud(g,W*.1,W*.9)}
  g.beginPath();g.moveTo(W*.13,H*.14);g.bezierCurveTo(W*.13,H*.56,W*.38,H*.6,W*.44,H*.66);g.lineTo(W*.44,H*.8);g.lineTo(W*.56,H*.8);g.lineTo(W*.56,H*.66);g.bezierCurveTo(W*.62,H*.6,W*.87,H*.56,W*.87,H*.14);g.closePath();g.fill();g.beginPath();g.ellipse(x,H*.14,W*.37,H*.035,0,0,TAU);g.fillStyle='#6b3a00';g.fill();g.lineWidth=H*.012;g.strokeStyle='#ffe58a';g.stroke();
  snuit(g,x,H*.36,W*.34,'#ffdf77','#8a4b00');g.lineWidth=H*.008;g.strokeStyle='#a55f00';g.beginPath();g.ellipse(x,H*.36,W*.17,W*.122,0,0,TAU);g.stroke();for(const o of[-1,1]){g.fillStyle='#5a2f00';g.beginPath();g.arc(x+o*W*.15,H*.235,W*.024,0,TAU);g.fill()}
  g.fillStyle=goud(g,W*.3,W*.7);g.beginPath();g.ellipse(x,H*.8,W*.17,H*.03,0,0,TAU);g.fill();g.fillStyle='#154273';g.fillRect(W*.27,H*.82,W*.46,H*.18);g.fillStyle='#fff';letter(g,H*.055);g.fillText('GOUDEN SNUIT',x,H*.915,W*.4)});
 const s=u*1.05;L.vaan=doek(s*1.5,h*.44,(g,W,H)=>{g.fillStyle=verloop(g,0,0,W,0,[0,'#0c2a4f'],[.4,'#1f5a99'],[1,'#0f3560']);g.beginPath();g.moveTo(0,0);g.lineTo(W,0);g.lineTo(W,H*.9);g.lineTo(W/2,H);g.lineTo(0,H*.9);g.fill();g.strokeStyle='#ffd24a';g.lineWidth=W*.05;g.stroke();snuit(g,W/2,H*.14,W*.6,'#ffd24a','#154273');g.save();g.translate(W/2,H*.56);g.rotate(Math.PI/2);g.fillStyle='#fff';letter(g,W*.48);g.fillText('KAMPIOEN',0,0,H*.6);g.restore()});return L},
teken(g,L,w,h,tel,pk,o){const{u,vl}=L;g.drawImage(L.achter,0,0);
 optellen(g,()=>{// stralen achter de beker
  const cx=w/2,cy=h*.66,R=Math.hypot(w,h)*.7;for(let i=0;i<14;i++)kegel(g,cx,cy,i/14*TAU+tel*.05,R,R*.26,i%2?'#ffb52e':'#ffe58a',.42+.3*pk);
  for(const s of[-1,1]){gloed(g,w*(.5+s*.42),h*.14,u*(4+pk),'#fff3c4',.75);for(let i=0;i<3;i++)kegel(g,w*(.5+s*.42),h*.16,s*(.34+i*.3)+golf(tel*.4+i)*.06,h*1.05,w*.16,'#fff3c4',.3+.3*pk)}
  if(o.gek)for(let i=0;i<9;i++){const b=Math.floor(tel*2+i*.31),f=tel*2+i*.31-b;if(gok(b*5+i)>.4)gloed(g,gok(b+i*13)*w,h*(.16+gok(b*3+i)*.46),u*(.9-f*.6),'#ffffff',(1-f)**3)}});
 // lichtkrant loopt om de baan
 g.fillStyle='#0a0a12';g.fillRect(0,vl-u*.78,w,u*.78);const kb=L.krant.width;for(let x=-((tel*u*.9)%kb+kb)%kb;x<w;x+=kb)g.drawImage(L.krant,x,vl-u*.76);g.fillStyle='#ffd24a';g.fillRect(0,vl-u*.82,w,u*.05);
 g.drawImage(L.vloer,0,vl);
 for(const s of[-1,1]){const x=w*(.5+s*.455);g.save();g.translate(x,h*.05);g.transform(1,0,golf(tel*Math.PI/4+s)*.03,1,0,0);g.drawImage(L.vaan,-L.vaan.width/2,0);g.restore()}
 const b=L.beker,z=1+pk*.02;g.drawImage(b,w/2-b.width*z/2,h*.985-b.height*z,b.width*z,b.height*z);
 optellen(g,()=>{const t4=((tel%4)+4)%4,I=o.loopt?Math.exp(-t4*.95)*klem(t4*9):.12;// vlammen op elke 1
  for(const[x,m]of[[.02,1],[.2,.7],[.8,.7],[.98,1]]){const H=h*.62*m*I;for(let i=0;i<11;i++){const f=i/10,n=gok(i+Math.floor(tel*11)*3.3+x*9)-.5;gloed(g,w*x+n*u*(.3+f*1.1),h*.97-f*H,u*(1.15-.65*f)*m*(.3+I),f<.35?'#fff0a8':f<.7?'#ff9a1f':'#ff4a12',(.95-.6*f)*klem(I*2.2))}gloed(g,w*x,h*.97,u*(1+2.4*I),'#ff8a1f',.35+I*.6)}
  for(let i=0;i<34;i++){const f=(tel*.045*(1+gok(i))+gok(i*2.7))%1,x=gok(i*5.3)*w+golf(tel*.7+i)*u*.4;gloed(g,x,f*h,u*(.07+.1*Math.abs(golf(tel*2+i*2))),'#ffe58a',.95*(1-f*.5))}
  gloed(g,w/2-b.width*.17,h*.985-b.height*.72,u*(.3+pk*.9),'#ffffff',.35+pk*.6)})}},

// ---- freestyle: op het dak, boven de stad ----
dak:{maak(w,h){const u=Math.min(w/14,h/10),r=zaad(31),hz=h*.76,L={u,hz};
 const gevel=(g,x,b,y,k,s)=>{g.fillStyle=k;g.beginPath();g.moveTo(x,hz+2);g.lineTo(x,y);if(s===0){g.lineTo(x+b/2,y-b*.7);g.lineTo(x+b,y)}else if(s===1){for(let i=0;i<4;i++){g.lineTo(x+b*.12*i,y-b*.17*i);g.lineTo(x+b*.12*(i+1),y-b*.17*i)}g.lineTo(x+b*.5,y-b*.75);for(let i=3;i>=0;i--){g.lineTo(x+b*(1-.12*(i+1)),y-b*.17*i);g.lineTo(x+b*(1-.12*i),y-b*.17*i)}}else if(s===2){g.bezierCurveTo(x+b*.2,y,x+b*.1,y-b*.6,x+b*.35,y-b*.62);g.quadraticCurveTo(x+b*.5,y-b*.85,x+b*.65,y-b*.62);g.bezierCurveTo(x+b*.9,y-b*.6,x+b*.8,y,x+b,y)}else g.lineTo(x+b,y);g.lineTo(x+b,hz+2);g.fill()};
 L.achter=doek(w,h,g=>{g.fillStyle=verloop(g,0,0,0,hz,[0,'#080524'],[.32,'#2a1158'],[.6,'#8a1f78'],[.82,'#ff5b6e'],[1,'#ffb765']);g.fillRect(0,0,w,h);
  for(let i=0;i<150;i++){g.globalAlpha=.25+r()*.75;g.fillStyle='#fff';const m=u*(.012+r()*.026);g.beginPath();g.arc(r()*w,r()**1.6*hz*.7,m,0,TAU);g.fill()}g.globalAlpha=1;
  // maan met neus
  const mx=w*.9,my=h*.27,mr=Math.min(h*.13,w*.1);L.maan=[mx,my,mr];optellen(g,()=>{gloed(g,mx,my,mr*3.4,'#ff8fc8',.8);gloed(g,mx,my,mr*1.9,'#ffc9a0',.8)});g.fillStyle=verloop(g,mx-mr,my-mr,mx+mr,my+mr,[0,'#fff9e0'],[.6,'#ffd9c2'],[1,'#e79ac0']);g.beginPath();g.arc(mx,my,mr,0,TAU);g.fill();g.fillStyle='#e8a3b855';for(const[a,b,c]of[[-.5,-.45,.16],[.52,.42,.13],[-.3,.62,.1],[.45,-.55,.09]]){g.beginPath();g.arc(mx+a*mr,my+b*mr,c*mr,0,TAU);g.fill()}snuit(g,mx,my+mr*.08,mr*.86,'#f7a6c1','#b04f7c');
  // verre stad: grachtenpanden en torens
  let x=-u;while(x<w+u){const b=u*(.55+r()*.5);gevel(g,x,b,hz-h*(.1+r()*.09),'#7d2470',r()*4|0);x+=b*.98}
  const toren=(x,H,k)=>{g.fillStyle=k;const b=u*.5;g.fillRect(x-b/2,hz-H*.55,b,H*.55);g.fillRect(x-b*.36,hz-H*.78,b*.72,H*.25);vlak(g,k,x-b*.3,hz-H*.78,x,hz-H,x+b*.3,hz-H*.78)};toren(w*.3,h*.42,'#6b1d6a');toren(w*.17,h*.3,'#6b1d6a');
  const e=w*.7;g.fillStyle='#6b1d6a';g.fillRect(e-u*.09,hz-h*.42,u*.18,h*.42);g.beginPath();g.ellipse(e,hz-h*.33,u*.55,u*.17,0,0,TAU);g.fill();g.fillRect(e-u*.03,hz-h*.5,u*.06,h*.1)});
 // voorste rij flats, de ramen zijn een equalizer
 L.flats=[];let x=-u*.3,i=0;while(x<w+u){const b=u*(1+r()*.7),H=h*(.13+r()*.17);L.flats.push({x,b,H,i:i++});x+=b+u*.05}
 L.stad=doek(w,h*.46,g=>{const o=hz-h*.46;g.translate(0,-o);for(const f of L.flats){g.fillStyle=verloop(g,0,hz-f.H,0,hz,[0,'#2a0f4d'],[1,'#160730']);g.fillRect(f.x,hz-f.H,f.b,f.H);if(f.i%3===0){g.fillRect(f.x+f.b*.2,hz-f.H-u*.3,f.b*.3,u*.3)}if(f.i%4===1){g.strokeStyle='#2a0f4d';g.lineWidth=u*.05;g.beginPath();g.moveTo(f.x+f.b*.7,hz-f.H);g.lineTo(f.x+f.b*.7,hz-f.H-u*.8);g.stroke()}}});
 // dakrand met graffiti
 L.rand=doek(w,h-hz+u*.2,(g,W,H)=>{const m=H*.46;g.fillStyle='#3a1a3f';g.fillRect(0,0,W,H);const bh=m/5;for(let y=0;y<5;y++)for(let x=-(y%2)*u*.35;x<W;x+=u*.7){const v=r();g.fillStyle=`rgb(${100+v*36},${40+v*18},${66+v*20})`;g.fillRect(x+u*.02,u*.16+y*bh+u*.02,u*.66,bh-u*.04)}g.fillStyle=verloop(g,0,0,0,u*.2,[0,'#d08aa8'],[1,'#6a3a5c']);g.fillRect(0,0,W,u*.18);
  g.fillStyle=verloop(g,0,m,0,H,[0,'#150b26'],[.25,'#2f2145'],[1,'#120a20']);g.fillRect(0,m+u*.12,W,H);g.strokeStyle='#ffffff10';g.lineWidth=u*.03;for(let i=-9;i<=9;i++){g.beginPath();g.moveTo(W/2+i*W*.07,m+u*.12);g.lineTo(W/2+i*W*.17,H);g.stroke()}
  // graffiti
  const tag=(t,x,y,s,k1,k2,rot)=>{g.save();g.translate(x,y);g.rotate(rot);g.transform(1,0,-.22,1,0,0);letter(g,s);g.lineJoin='round';g.lineWidth=s*.34;g.strokeStyle='#0b0418';g.strokeText(t,s*.05,s*.06);g.lineWidth=s*.2;g.strokeStyle='#fff';g.strokeText(t,0,0);g.lineWidth=s*.09;g.strokeStyle='#1a0730';g.strokeText(t,0,0);g.fillStyle=verloop(g,0,-s*.4,0,s*.4,[0,k1],[1,k2]);g.fillText(t,0,0);g.fillStyle='#ffffffb0';const b=g.measureText(t).width;for(let i=0;i<5;i++){g.beginPath();g.ellipse(-b/2+b*(i+.4)/5,-s*.2,s*.09,s*.028,-.4,0,TAU);g.fill()}g.fillStyle=k2;for(let i=0;i<4;i++){const q=-b/2+b*(.13+i*.25);g.beginPath();g.roundRect(q,s*.28,s*.035,s*(.22+.2*gok(i)),s*.02);g.fill()}g.restore()};
  const s=Math.min(m*.72,W*.075);tag('RIJM',W*.31,m*.6,s*1.05,'#e8f000','#ff7a1f',-.05);tag('OF BETAAL',W*.705,m*.6,s*.8,'#4af0d0','#1f6bff',.03)});
 // gettoblaster
 const bw=Math.min(h*.36,w*.4),bh=bw*.46;L.blaster=doek(bw,bh*1.2,(g,W)=>{const y=bh*.2;g.strokeStyle='#c7ccda';g.lineWidth=bw*.03;g.beginPath();g.roundRect(W*.14,bw*.02,W*.72,bh*.4,bw*.05);g.stroke();g.fillStyle=verloop(g,0,y,0,y+bh,[0,'#4b5064'],[.12,'#23252f'],[1,'#0d0e14']);g.beginPath();g.roundRect(0,y,W,bh,bw*.04);g.fill();g.strokeStyle='#8f96ad';g.lineWidth=bw*.008;g.stroke();g.fillStyle='#0a0b10';g.fillRect(W*.36,y+bh*.4,W*.28,bh*.42);g.fillStyle='#8f96ad';for(let i=0;i<6;i++)g.fillRect(W*(.37+i*.045),y+bh*.86,W*.035,bh*.07);g.fillStyle='#e8f000';letter(g,bh*.1);g.fillText('BESCHONK-3000',W/2,y+bh*.12);g.fillStyle='#1d3a33';g.fillRect(W*.36,y+bh*.21,W*.28,bh*.13);for(const o of[.42,.58]){g.fillStyle='#c7ccda';g.beginPath();g.arc(W*o,y+bh*.61,bh*.11,0,TAU);g.fill()}});return L},
teken(g,L,w,h,tel,pk,o){const{u,hz}=L;g.drawImage(L.achter,0,0);
 // vuurwerk op elke maat
 optellen(g,()=>{const k=['#ffd24a','#ff4a7a','#4af0d0','#8fb4ff','#e8f000','#ff8a3c'];gloed(g,L.maan[0],L.maan[1],L.maan[2]*(2.2+pk*.6),'#ff6ab0',.1+.32*pk);for(let j=0;j<3;j++){const b=Math.floor((tel+j*1.34)/4),f=((tel+j*1.34)/4-b),x=w*(.04+.92*gok(b*3.3+j)),y=h*(.09+.26*gok(b*7.7+j)),c=k[(b*2+j*3)%6|0]||k[0],R=u*(1.7+1.7*gok(b+j*5));if(f<.13){gloed(g,x,hz-(hz-y)*(f/.13)**.7,u*.16,'#fff3c4',.9);continue}const q=(f-.13)/.87,e=1-(1-q)**3,a=(1-q)**1.4;gloed(g,x,y,R*(1.6-q),c,a*.55);for(let i=0;i<30;i++){const h1=i/30*TAU+j,v=.55+.45*gok(i*1.7+b),px=x+Math.cos(h1)*R*e*v,py=y+Math.sin(h1)*R*e*v+q*q*u*.9;gloed(g,px,py,u*.13*(1-q*.4),i%3?c:'#ffffff',a*(.6+.4*golf(tel*22+i)))}}});
 // draaiende molen
 const mo=(x,y,m,k)=>{g.fillStyle=k;vlak(g,k,x-m*.24,y,x-m*.13,y-m*.95,x+m*.13,y-m*.95,x+m*.24,y);g.save();g.translate(x,y-m*.92);g.rotate(tel*Math.PI/8);g.strokeStyle=k;g.lineWidth=m*.035;for(let i=0;i<4;i++){g.rotate(Math.PI/2);g.beginPath();g.moveTo(0,0);g.lineTo(0,-m*.85);g.stroke();g.fillRect(m*.02,-m*.85,m*.13,m*.6)}g.restore()};mo(w*.055,hz-h*.13,Math.min(h*.24,w*.2),'#4d1560');
 g.drawImage(L.stad,0,hz-h*.46);
 for(const f of L.flats){const rn=Math.max(2,f.H/(u*.3)|0),kn=Math.max(2,f.b/(u*.32)|0),v=(.25+.75*gok(f.i*3+Math.floor(tel*2)))*(.45+.55*pk);for(let r=0;r<rn;r++){const aan=r/rn<v;for(let k=0;k<kn;k++){g.fillStyle=aan?(r/rn>.7?'#ff4a7a':r/rn>.42?'#ffd24a':'#4af0d0'):gok(f.i*31+r*7+k)>.72?'#ffcf8a':'#3b1c63';g.fillRect(f.x+f.b*(k+.24)/kn,hz-u*.12-(r+.78)*(f.H-u*.12)/rn,f.b/kn*.52,f.H/rn*.5)}}}
 // lampjes
 g.strokeStyle='#12061f';g.lineWidth=u*.035;const n=5;for(let i=0;i<n;i++){const a=i/n*w,b=(i+1)/n*w,y=h*.085;g.beginPath();g.moveTo(a,y);g.quadraticCurveTo((a+b)/2,y+u*1.5,b,y);g.stroke();for(let j=1;j<8;j++){const t=j/8,x=a+(b-a)*t,yy=y+2*t*(1-t)*u*1.5,kl=['#ffd24a','#ff6a8a','#7fd3ff'][(i*7+j)%3];g.fillStyle=kl;g.beginPath();g.arc(x,yy+u*.1,u*.09,0,TAU);g.fill();optellen(g,()=>gloed(g,x,yy+u*.1,u*(.34+.3*pk*((j+Math.floor(tel))%2)),kl,.8))}}
 g.drawImage(L.rand,0,hz-u*.1);
 const b=L.blaster,x=w/2-b.width/2,sp=pk*u*.05,y=h*.975-b.height-sp,bh=b.height/1.2;optellen(g,()=>gloed(g,w/2,y+b.height*.6,b.width*(.75+.12*pk),'#ff4ab0',.45+.35*pk,b.height*(.9+.2*pk)));g.drawImage(b,x,y,b.width,b.height+sp);for(const q of[.18,.82])conus(g,x+b.width*q,y+bh*.76,bh*.29,pk);
 g.save();for(const q of[.42,.58]){g.save();g.translate(x+b.width*q,y+bh*.81);g.rotate(tel*Math.PI/2);g.fillStyle='#14151b';for(let i=0;i<3;i++){g.rotate(TAU/3);g.fillRect(-bh*.015,bh*.03,bh*.03,bh*.07)}g.restore()}g.restore();
 for(let i=0;i<12;i++){const v=gok(i+Math.floor(tel*4)*2.3)*(.35+.65*pk);g.fillStyle=v>.6?'#ff4a7a':'#4af0d0';g.fillRect(x+b.width*(.37+i*.0217),y+bh*(.53-.1*v),b.width*.016,bh*.1*v)}}},

// ---- afvalrace: nachtelijke snelweg met de FIOD erachteraan ----
snelweg:{maak(w,h){const u=Math.min(w/14,h/10),r=zaad(5),hz=h*.56,L={u,hz};
 L.achter=doek(w,h,g=>{g.fillStyle=verloop(g,0,0,0,hz,[0,'#08011c'],[.45,'#2c0752'],[.8,'#a31377'],[1,'#ff5a8c']);g.fillRect(0,0,w,h);for(let i=0;i<120;i++){g.globalAlpha=.3+r()*.7;g.fillStyle='#fff';g.beginPath();g.arc(r()*w,r()*hz*.75,u*(.012+r()*.022),0,TAU);g.fill()}g.globalAlpha=1;
  // zon met neusgaten
  const R=Math.min(h*.43,w*.4),y=hz-R*.42;optellen(g,()=>gloed(g,w/2,y,R*2.1,'#ff2f8f',.85));L.zon=[w/2,y,R];
  const z=doek(R*2,R*2,(q,W)=>{q.fillStyle=verloop(q,0,0,0,W,[0,'#fff27a'],[.4,'#ffa53a'],[.75,'#ff3d8a'],[1,'#c81e9a']);q.beginPath();q.arc(R,R,R,0,TAU);q.fill();q.globalCompositeOperation='destination-out';for(let i=0;i<9;i++)q.fillRect(0,R*(.98+i*.115),W,R*(.018+i*.0085));for(const o of[-1,1]){q.beginPath();q.ellipse(R+o*R*.27,R*.62,R*.11,R*.2,0,0,TAU);q.fill()}});g.drawImage(z,w/2-R,y-R);
  // bergen in draadvorm, polder erachter bestaat niet
  for(const[k,l,s,a]of[['#1a0640','#ff4ab0',.15,3],['#0d0328','#3df0ff',.1,8]]){const q=zaad(a),p=[];for(let i=0;i<=22;i++){const d=Math.abs(i/22-.5)*2;p.push([i/22*w,hz-h*s*(.12+d*(.5+q()*.8))*(i%2?1:.55)])}g.fillStyle=k;g.beginPath();g.moveTo(0,hz+2);p.forEach(c=>g.lineTo(...c));g.lineTo(w,hz+2);g.fill();g.strokeStyle=l;g.lineWidth=u*.025;g.globalAlpha=.8;g.beginPath();p.forEach((c,i)=>g[i?'lineTo':'moveTo'](...c));for(let i=1;i<p.length-1;i++){g.moveTo(...p[i]);g.lineTo(p[i][0]+(i%2?-1:1)*w*.02,hz)}g.stroke();g.globalAlpha=1}
  g.fillStyle=verloop(g,0,hz,0,h,[0,'#5a0f6e'],[.12,'#1c0540'],[1,'#07011a']);g.fillRect(0,hz,w,h-hz)});
 const bord=(a,b,k='#154273')=>doek(u*4.4,u*3.4,(g,W,H)=>{g.fillStyle='#8a90a5';g.fillRect(W*.16,H*.5,W*.04,H*.5);g.fillRect(W*.8,H*.5,W*.04,H*.5);g.fillStyle='#fff';g.beginPath();g.roundRect(0,0,W,H*.62,W*.04);g.fill();g.fillStyle=k;g.beginPath();g.roundRect(W*.018,W*.018,W*.964,H*.62-W*.036,W*.03);g.fill();g.fillStyle=k==='#ffd21f'?'#000':'#fff';letter(g,H*.19);g.fillText(a,W/2,H*.2,W*.88);letter(g,H*.15);g.fillText(b,W/2,H*.44,W*.88)});
 L.borden=[bord('Belastingdienst','500 m'),bord('Rijmvrije zone','einde'),bord('Faillissement','volgende afslag'),bord('FIOD','controle','#ffd21f'),bord('Wegrestaurant','De Oliebol'),bord('U rijdt','te langzaam','#ffd21f')];return L},
teken(g,L,w,h,tel,pk,o){const{u,hz}=L,cx=w/2;g.drawImage(L.achter,0,0);
 optellen(g,()=>{gloed(g,L.zon[0],L.zon[1],L.zon[2]*(1.25+pk*.12),'#ff4a9a',.25+.35*pk);
  // zwaailichten: links rood, rechts blauw, om de tel
  const s=Math.floor(tel)%2,f=pk;gloed(g,s?w*1.02:-w*.02,h*.45,w*.5,s?'#1f6bff':'#ff1f3d',.25+.75*f,h*.9)});
 // raster dat op je af komt, een vak per halve tel
 const D=h-hz,z=((tel*1.5)%1+1)%1,neonlijn=(b,k)=>{g.strokeStyle=k;g.lineWidth=b};optellen(g,()=>{for(const[b,k]of[[u*.13,'#ff2fa022'],[u*.035,'#ff6ac8cc']]){neonlijn(b,k);g.beginPath();for(let i=-16;i<=16;i++){g.moveTo(cx+i*w*.035,hz);g.lineTo(cx+i*w*.42,h*1.06)}for(let i=0;i<13;i++){const y=hz+D*.14/((i+1-z)*.14+.004)*.14;if(y<h*1.05){g.moveTo(0,y);g.lineTo(w,y)}}g.stroke()}});
 // het asfalt
 const b0=w*.018,b1=w*.36;g.fillStyle=verloop(g,0,hz,0,h,[0,'#2a0a4d'],[1,'#0c0320']);g.beginPath();g.moveTo(cx-b0,hz);g.lineTo(cx+b0,hz);g.lineTo(cx+b1,h);g.lineTo(cx-b1,h);g.fill();
 optellen(g,()=>{for(const s of[-1,1])for(const[b,k]of[[u*.3,'#3df0ff33'],[u*.07,'#b8fbff']]){neonlijn(b,k);g.beginPath();g.moveTo(cx+s*b0,hz);g.lineTo(cx+s*b1,h);g.stroke()}});
 const diep=p=>hz+D*(1/(1+(1-p)*9)-.1)/.9;g.fillStyle='#fff7c2';for(let i=0;i<7;i++){const p=((i+tel*.75)%7+7)%7/7,q=p+.055;if(q>1.02)continue;const y=diep(p),y2=diep(q),m=t=>b0*.09+(b1-b0)*.045*(t-hz)/D;vlak(g,'#fff7c2',cx-m(y),y,cx+m(y),y,cx+m(y2),y2,cx-m(y2),y2)}
 // borden langs de weg
 const l=[];for(let i=0;i<4;i++){const r=tel/7+i/4,p=((r%1)+1)%1;l.push([p,i,Math.floor(r)])}l.sort((a,b)=>a[0]-b[0]);for(const[p,i,n]of l){const y=diep(p),s=(y-hz)/D,k=i%2?1:-1,b=L.borden[((n*4+i)%6+6)%6],B=b.width*(.04+s*1.15),H=B*b.height/b.width;g.globalAlpha=klem(p*8);g.drawImage(b,cx+k*(b0+(w*.47-b0)*s+B*.1)-(k<0?B:0),y-H,B,H)}g.globalAlpha=1;
 // strepen van de snelheid
 if(o.loopt)optellen(g,()=>{for(let i=0;i<26;i++){const f=(tel*1.25+gok(i*3.1))%1,a=gok(i*7.7)*TAU,R=Math.hypot(w,h)*.62,r0=R*(.2+f*f*.9),r1=r0+R*(.03+.16*f);g.strokeStyle=['#ffffff','#3df0ff','#ff6ac8'][i%3];g.globalAlpha=f*(.22+.5*pk);g.lineWidth=u*.035*(.5+f*1.6);g.beginPath();g.moveTo(cx+Math.cos(a)*r0,hz+Math.sin(a)*r0*.8);g.lineTo(cx+Math.cos(a)*r1,hz+Math.sin(a)*r1*.8);g.stroke()}})}},

// ---- plaatjes: de spelshow ----
studio:{maak(w,h){const u=Math.min(w/14,h/10),vl=h*.72,L={u,vl};
 L.rand=doek(w,h,g=>{// lijst met lampen
  const b=u*.62,y0=h*.07;g.fillStyle=verloop(g,0,y0,w,h,[0,'#ff2f7d'],[.5,'#ffb52e'],[1,'#7a2bff']);g.beginPath();g.rect(0,y0,w,b);g.rect(0,y0,b,vl-y0);g.rect(w-b,y0,b,vl-y0);g.fill();g.fillStyle='#00000030';g.fillRect(0,y0+b,w,u*.12);
  // fluwelen gordijn
  for(const o of[0,1]){g.save();if(o){g.translate(w,0);g.scale(-1,1)}const W=Math.max(w*.055,u*.8);for(let i=0;i<4;i++){const x=b+W*i/4;g.fillStyle=verloop(g,x,0,x+W/4,0,[0,'#5a0018'],[.45,'#e3203f'],[1,'#6b001d']);g.beginPath();g.moveTo(x,y0+b);g.lineTo(x+W/4,y0+b);g.quadraticCurveTo(x+W/4-W*.06*(3-i),h*.45,x+W/4-W*.13*(i*.6),vl);g.lineTo(x-W*.1*(i*.6),vl);g.quadraticCurveTo(x,h*.45,x,y0+b);g.fill()}g.restore()}});
 L.lamp=[];const b=u*.62,y0=h*.07+b/2,st=u*.62;for(let y=vl-st/2;y>y0+st/2;y-=st)L.lamp.push([b/2,y]);const n=Math.round((w-b)/st);for(let i=0;i<=n;i++)L.lamp.push([b/2+(w-b)*i/n,y0]);for(let y=y0+st;y<vl;y+=st)L.lamp.push([w-b/2,y]);
 const R=u*1.05;L.R=R;L.bol=doek(R*2,R*2,g=>{g.beginPath();g.arc(R,R,R,0,TAU);g.clip();g.fillStyle='#2b2f45';g.fillRect(0,0,R*2,R*2);const N=11;for(let j=0;j<N;j++){const a0=-Math.PI/2+j/N*Math.PI,a1=a0+Math.PI/N*.86,y=R+Math.sin(a0)*R,H=(Math.sin(a1)-Math.sin(a0))*R,k=Math.cos((a0+a1)/2);for(let i=0;i<N;i++){const b0=-Math.PI/2+i/N*Math.PI,b1=b0+Math.PI/N*.86,x=R+Math.sin(b0)*R*k,W=(Math.sin(b1)-Math.sin(b0))*R*k,v=gok(i*7+j*13);g.fillStyle=v>.86?'#ffffff':v>.68?'#ffc2ea':v>.5?'#9ad8ff':`rgb(${110+v*130|0},${118+v*120|0},${150+v*110|0})`;g.fillRect(x,y,W,H)}}g.fillStyle=verloop(g,0,0,R*2,R*2,[0,'#fff5'],[.4,'#0000'],[1,'#0009']);g.fillRect(0,0,R*2,R*2)});return L},
teken(g,L,w,h,tel,pk,o){const{u,vl,R}=L,cx=w/2,cy=h*.42,N=20,rr=Math.hypot(w,h)*.62,kl=['#ff2f7d','#ffb52e','#7a2bff','#19b5ff'];
 for(let i=0;i<N;i++){const a=i/N*TAU+tel*.06,b=a+TAU/N+.01;g.fillStyle=kl[i%4];g.beginPath();g.moveTo(cx,cy);g.lineTo(cx+Math.cos(a)*rr,cy+Math.sin(a)*rr);g.lineTo(cx+Math.cos(b)*rr,cy+Math.sin(b)*rr);g.fill()}
 g.fillStyle=verloop(g,0,0,0,vl,[0,'#1a0436c0'],[.5,'#1a043640'],[1,'#1a0436a0']);g.fillRect(0,0,w,vl);
 optellen(g,()=>{gloed(g,cx,cy,h*(.55+.1*pk),'#ffd9f2',.35+.4*pk);// lichtstippen van de bollen
  for(let i=0;i<46;i++){const x=((gok(i*3.1)+tel*.018*(i%2?1:-1)*(1+gok(i)))%1+1)%1*w,y=gok(i*5.7)*vl*.95,m=u*(.13+.14*gok(i*9));g.globalAlpha=.35+.5*Math.abs(golf(tel*1.3+i));g.fillStyle=['#ffffff','#ffd9f2','#c2ecff','#fff3b0'][i%4];g.beginPath();g.ellipse(x,y,m*1.25,m*.8,-.4,0,TAU);g.fill()}});
 // dansvloer
 const D=h-vl,rij=5,kol=12,Y=j=>vl+D*((1/(1+(1-j/rij)*2.4)-1/3.4)/(1-1/3.4)),X=(i,j)=>{const t=(Y(j)-vl)/D;return cx+(i-kol/2)*w*(.085+.075*t)},bt=Math.floor(tel),fk=['#ff2f7d','#ffb52e','#e8f000','#22e0a0','#19b5ff','#9a4bff'];g.fillStyle='#0d0420';g.fillRect(0,vl,w,D);
 for(let j=0;j<rij;j++)for(let i=0;i<kol;i++){const v=gok(i*3+j*17+bt*5.1),aan=(i+j+bt)%2===0;g.globalAlpha=aan?.5+.5*pk:.2;const m=.05;vlak(g,fk[v*6|0],X(i+m,j+m),Y(j+m),X(i+1-m,j+m),Y(j+m),X(i+1-m,j+1-m),Y(j+1-m),X(i+m,j+1-m),Y(j+1-m))}g.globalAlpha=1;g.fillStyle=verloop(g,0,vl,0,vl+D*.3,[0,'#fff6'],[1,'#fff0']);g.fillRect(0,vl,w,D*.3);
 g.drawImage(L.rand,0,0);
 // looplicht
 const st=Math.floor(tel*2);L.lamp.forEach(([x,y],i)=>{const a=((i-st)%3+3)%3===0;g.fillStyle=a?'#fffbe0':'#c98a4a';g.beginPath();g.arc(x,y,u*.13,0,TAU);g.fill()});optellen(g,()=>L.lamp.forEach(([x,y],i)=>{if(((i-st)%3+3)%3===0)gloed(g,x,y,u*(.4+.16*pk),'#ffe9a0',.9)}));
 for(const s of[-1,1]){const x=w*(.5+s*.375),y=h*.1+u*1.7+golf(tel*Math.PI/4+s)*u*.08;g.strokeStyle='#dcdff0';g.lineWidth=u*.03;g.beginPath();g.moveTo(x,h*.1);g.lineTo(x,y);g.stroke();optellen(g,()=>{gloed(g,x,y,R*(2.6+pk*.5),'#e6d4ff',.5+.3*pk);for(let i=0;i<9;i++)kegel(g,x,y,i/9*TAU+tel*.22*s,h*.9,u*1.1,['#ff9ad8','#9ad8ff','#fff3b0'][i%3],.55)});g.drawImage(L.bol,x-R,y-R);optellen(g,()=>{for(let i=0;i<4;i++){const f=gok(i+Math.floor(tel*3+i*.3)*2.2),a=f*TAU;gloed(g,x+Math.cos(a)*R*.6,y+Math.sin(a)*R*.6,R*.34*(1-((tel*3+i*.3)%1)),'#ffffff',1)}})}}}};
const DECORVOOR={battle:'ring',toernooi:'stadion',vrij:'dak',keten:'snelweg',plaatjes:'studio'};
