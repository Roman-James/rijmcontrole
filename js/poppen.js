// Poppen en decor. Elke pop bestaat uit lijf, kaak en bovenkop, zodat de bek open kan.
const POPPEN={"papa":{"boven":[200,29,555,378],"onder":[220,378,519,143],"lijf":[38,433,887,683],"b":960,"h":1150,"mond":[[212,391],[233,392],[255,394],[276,395],[297,396],[319,397],[340,398],[361,398],[383,398],[404,398],[425,398],[447,397],[468,397],[489,397],[510,396],[532,396],[553,396],[574,397],[596,402],[617,406],[638,404],[660,399],[681,393],[702,389],[724,385],[745,382]],"n":"Daddy Pig","grond":1212,"mid":430,"draai":[215,392],"kant":1,"ogen":[[461,197]],"bril":[470,196,250],"hoed":[466,60,150,-3],"nek":[492,500,205],"benen":[330,520],"been":"#eab6b0","onderlijf":1090,"kop":[480,250],"kleur":"#4fc6b4","stem":0.55},"peppa":{"boven":[64,23,424,364],"onder":[72,340,413,122],"lijf":[28,451,490,333],"b":560,"h":870,"mond":[[76,353],[92,355],[108,357],[124,360],[140,362],[156,365],[172,368],[189,371],[205,375],[221,381],[237,385],[253,386],[269,382],[285,375],[301,368],[317,363],[333,361],[349,358],[365,356],[382,354],[398,352],[414,350],[430,348],[446,347],[462,346],[478,345]],"n":"Peppa","grond":880,"mid":278,"draai":[492,352],"kant":-1,"ogen":[[107,191],[386,167]],"bril":[246,184,330],"hoed":[226,72,130,-2],"nek":[282,456,140],"benen":[205,350],"been":"#f3b9c4","onderlijf":770,"kop":[250,190],"kleur":"#e3202b","stem":1.7},"george":{"boven":[126,23,277,244],"onder":[135,254,259,52],"lijf":[35,289,365,333],"b":430,"h":650,"mond":[[138,262],[148,263],[158,263],[169,264],[179,264],[189,265],[199,265],[209,265],[220,265],[230,265],[240,266],[250,266],[260,266],[271,266],[281,266],[291,266],[301,266],[311,266],[322,265],[332,265],[342,264],[352,263],[362,262],[373,261],[383,260],[393,259]],"n":"George","grond":640,"mid":268,"draai":[398,258],"kant":-1,"ogen":[[362,124]],"bril":[262,128,210],"hoed":[262,62,90,0],"nek":[268,300,95],"benen":[225,310],"been":"#f3b9c4","onderlijf":540,"kop":[262,130],"kleur":"#1f78c8","stem":2},"giraf":{"boven":[133,22,405,275],"lijf":[13,167,524,821],"b":570,"h":1116,"mond":[[145,174],[160,179],[176,183],[191,188],[206,193],[222,198],[237,203],[252,209],[268,216],[283,225],[298,234],[314,244],[329,254],[344,263],[359,272],[375,280],[390,286],[405,291],[421,294],[436,295],[451,296],[467,296],[482,295],[497,293],[513,291],[528,288]],"n":"De giraf","grond":1130,"mid":212,"draai":[140,170],"kant":1,"ogen":[[204,149]],"bril":[300,150,230],"hoed":[215,62,90,8],"nek":[222,716,112],"benen":[140,275],"been":"#f2c21c","onderlijf":965,"kop":[300,160],"kleur":"#e0a800","stem":0.9}};
const POPLIJST=Object.keys(POPPEN),plaat={};
const laadPlaat=(k,src)=>new Promise(r=>{const i=new Image();i.onload=i.onerror=()=>r(i);i.src=src;plaat[k]=i});
const platenKlaar=Promise.all([...POPLIJST.flatMap(p=>['lijf','onder','boven'].filter(d=>POPPEN[p][d]).map(d=>laadPlaat(p+'-'+d,`img/${p}-${d}.webp`))),laadPlaat('pluis','img/pluis.webp')]);
const klem=(x,a=0,b=1)=>x<a?a:x>b?b:x,mix=(a,b,t)=>a+(b-a)*t,golf=Math.sin,TAU=Math.PI*2;
const hap=t=>{const f=((t%1)+1)%1;return Math.exp(-f*5)};// piek op de tel

// s: {pop,bek 0..1,tel (in beats),dans 0..1,bril,ketting,hoed,laser,kop (schaal),seed}
function tekenPop(g,s,x,y,h){const p=POPPEN[s.pop];if(!p||!plaat[s.pop+'-lijf']?.naturalWidth)return;const sch=h/p.grond,t=s.tel||0,d=s.dans??.6,sd=s.seed||0,pk=hap(t)*d,bek=klem(s.bek||0),gr=p.grond;
 g.save();g.translate(x,y);
 // schaduw
 g.save();g.scale(1,.16);g.beginPath();g.arc(0,0,p.b*.42*sch,0,TAU);g.fillStyle='#0225';g.fill();g.restore();
 g.scale(sch,sch);if(s.spiegel)g.scale(-1,1);g.rotate(golf(t*Math.PI/2+sd)*.045*d);g.transform(1+pk*.05,0,golf(t*Math.PI+sd)*.03*d,1-pk*.055,0,0);g.translate(-p.mid,-gr);
 const deel=k=>{const m=p[k],i=plaat[s.pop+'-'+k];if(m&&i.naturalWidth)g.drawImage(i,m[0],m[1],m[2],m[3])};
 // benen
 const L=p.onderlijf;p.benen.forEach((bx,i)=>{const til=Math.max(0,golf(t*Math.PI+i*Math.PI))*26*d;g.strokeStyle=p.been;g.lineWidth=p.b*.045;g.lineCap='round';g.beginPath();g.moveTo(bx,L-20);g.lineTo(bx,gr-14-til);g.stroke();g.fillStyle='#17130f';g.beginPath();g.ellipse(bx+p.kant*10,gr-10-til,p.b*.058,p.b*.03,0,0,TAU);g.fill()});
 deel('lijf');
 const[nx,ny,nr]=p.nek;
 if(s.ketting)ketting(g,nx,ny+(s.pop==='giraf'?20:26),nr*1.02,t,d,p.b*.02,s.spiegel);
 // hoofd
 const wip=pk*16+golf(t*Math.PI/2+1+sd)*3*d;g.translate(0,wip);
 if(p.onder){g.fillStyle='#3a0a14';g.beginPath();g.ellipse(nx,ny-14-wip*.6,nr*.82,nr*.16,0,0,TAU);g.fill()}
 const[dx,dy]=p.draai,kk=s.kop||1;if(kk!==1){g.translate(nx,ny);g.scale(kk,kk);g.translate(-nx,-ny)}
 g.rotate(0);if(p.onder){g.save();g.translate(nx,ny);g.rotate(golf(t*Math.PI/2+sd)*.05*d);g.translate(-nx,-ny)}else g.save();
 const hoek=-p.kant*bek*.42,lift=-bek*p.kop[1]*.16,ca=Math.cos(hoek),sa=Math.sin(hoek),T=([a,b])=>[dx+(a-dx)*ca-(b-dy)*sa,dy+(a-dx)*sa+(b-dy)*ca+lift];
 deel('onder');
 if(bek>.02){const m=p.mond,bo=m.map(T);g.beginPath();m.forEach((q,i)=>g[i?'lineTo':'moveTo'](q[0],q[1]+3));bo.slice().reverse().forEach(q=>g.lineTo(q[0],q[1]-3));g.closePath();const gg=g.createLinearGradient(0,p.mond[13][1]-160,0,p.mond[13][1]+10);gg.addColorStop(0,'#2a0008');gg.addColorStop(1,'#a30f2d');g.fillStyle=gg;g.fill();g.save();g.clip();
  // tong en gebit
  const voor=p.kant>0?m[19]:m[8],br=(m.at(-1)[0]-m[0][0]);g.fillStyle='#f0607f';g.beginPath();g.ellipse(voor[0]-p.kant*br*.06,voor[1]+br*.02+golf(t*TAU)*5,br*.27,br*.1+bek*br*.05,p.kant*-.12,0,TAU);g.fill();g.strokeStyle='#c43a5c';g.lineWidth=4;g.beginPath();g.moveTo(voor[0]-p.kant*br*.24,voor[1]-2);g.lineTo(voor[0]+p.kant*br*.1,voor[1]-br*.03);g.stroke();
  const tand=(q,r,op,i)=>{const w=br/13.5;g.save();g.translate(q[0],q[1]);g.rotate(r);g.fillStyle=(s.goud&&i%3===1)?'#f4c430':i%5===2?'#e9dcae':'#fffdf2';g.strokeStyle='#8b7a5a66';g.lineWidth=1.5;g.beginPath();g.roundRect(-w/2,op?-4:-w*.95,w,w*(op?1.15:1),w*.28);g.fill();g.stroke();g.restore()};
  for(let i=1;i<25;i+=2){tand(bo[i],hoek,true,i>>1);tand(m[i],0,false,(i>>1)+1)}g.restore()}
 g.save();g.translate(dx,dy+lift);g.rotate(hoek);g.translate(-dx,-dy);deel('boven');
 if(s.uit){const M=g.getTransform();s.uit.length=0;for(const[ox,oy]of p.ogen){s.uit.push([M.a*ox+M.c*oy+M.e,M.b*ox+M.d*oy+M.f]);gloei(g,ox,oy,1)}}
 if(s.bril)zonnebril(g,...p.bril);
 if(s.hoed)hoed(g,s.hoed,...p.hoed,s.spiegel);
 g.restore();g.restore();g.restore()}

function gloei(g,x,y,v){g.save();g.globalCompositeOperation='lighter';const r=60+60*v,q=g.createRadialGradient(x,y,2,x,y,r);q.addColorStop(0,'#fff');q.addColorStop(.25,'#ff3b1f');q.addColorStop(1,'#f000');g.fillStyle=q;g.beginPath();g.arc(x,y,r,0,TAU);g.fill();g.restore()}
function zonnebril(g,x,y,b){const u=b/26;g.save();g.translate(x-b/2,y-u*3);g.fillStyle='#0a0a0c';for(const[a,c,w,h]of[[0,0,26,2],[1,2,11,1],[2,3,9,1],[3,4,7,1],[4,5,5,1],[14,2,11,1],[15,3,9,1],[16,4,7,1],[17,5,5,1]])g.fillRect(a*u,c*u,w*u+1,h*u+1);g.fillStyle='#fff';for(const[a,c]of[[3,2],[4,3],[5,2],[6,3],[16,2],[17,3],[18,2],[19,3]])g.fillRect(a*u,c*u,u,u);g.restore()}
function ketting(g,x,y,r,t,d,w,sp){const z=golf(t*Math.PI+.6)*r*.1*d,di=r*.95,N=17;g.save();for(let i=0;i<=N;i++){const u=i/N*2-1,px=x+u*r+z*(1-u*u),py=y+(1-u*u)*di;g.beginPath();g.ellipse(px,py,w,w*.74,i%2?.8:-.5,0,TAU);g.fillStyle='#8a5a00';g.fill();g.beginPath();g.ellipse(px-w*.12,py-w*.14,w*.74,w*.5,i%2?.8:-.5,0,TAU);g.fillStyle=i%2?'#ffd84a':'#f3b51c';g.fill()}
 const mx=x+z,my=y+di+r*.2,q=r*.36;g.translate(mx,my);g.rotate(golf(t*Math.PI)*.16*d);g.beginPath();g.arc(0,0,q,0,TAU);g.fillStyle='#8a5a00';g.fill();g.beginPath();g.arc(-2,-3,q*.93,0,TAU);const gg=g.createLinearGradient(-q,-q,q,q);gg.addColorStop(0,'#fff3a8');gg.addColorStop(.45,'#ffcf33');gg.addColorStop(1,'#c98500');g.fillStyle=gg;g.fill();g.fillStyle='#7a4c00';g.font=`800 ${q*1.45}px "Fira Sans",sans-serif`;g.textAlign='center';g.textBaseline='middle';if(sp)g.scale(-1,1);g.fillText('R',0,q*.08);g.restore()}
function hoed(g,soort,x,y,b,kant,sp){g.save();g.translate(x,y);g.rotate(kant*.03);if(soort==='punt'){const h=b*1.5;g.beginPath();g.moveTo(-b*.5,0);g.lineTo(0,-h);g.lineTo(b*.5,0);g.quadraticCurveTo(0,b*.16,-b*.5,0);g.closePath();g.save();g.clip();g.fillStyle='#ffd21f';g.fillRect(-b,-h,b*2,h*1.3);g.fillStyle='#14150f';for(let i=-1;i<6;i++){g.save();g.translate(0,-h+i*h*.3);g.rotate(-.35);g.fillRect(-b,0,b*2,h*.13);g.restore()}g.restore();g.fillStyle='#e3202b';g.beginPath();g.arc(0,-h,b*.13,0,TAU);g.fill()}
 else if(soort==='pet'){g.fillStyle='#1b1d18';g.beginPath();g.moveTo(-b*.62,b*.12);g.bezierCurveTo(-b*.62,-b*.75,b*.62,-b*.75,b*.62,b*.12);g.closePath();g.fill();g.fillStyle='#c8102e';g.beginPath();g.ellipse(-b*.55,b*.12,b*.62,b*.13,.08,0,TAU);g.fill();g.fillStyle='#fff';g.font=`800 ${b*.42}px "Fira Sans",sans-serif`;g.textAlign='center';if(sp)g.scale(-1,1);g.fillText('RC',b*(sp?-.05:.05),-b*.06)}
 else if(soort==='emmer'){g.fillStyle='#d9ff3c';g.strokeStyle='#14150f';g.lineWidth=b*.03;g.beginPath();g.moveTo(-b*.4,-b*.02);g.lineTo(-b*.32,-b*.5);g.quadraticCurveTo(0,-b*.6,b*.32,-b*.5);g.lineTo(b*.4,-b*.02);g.lineTo(b*.68,b*.2);g.quadraticCurveTo(0,b*.36,-b*.68,b*.2);g.closePath();g.fill();g.stroke();g.beginPath();g.moveTo(-b*.4,-b*.02);g.quadraticCurveTo(0,b*.1,b*.4,-b*.02);g.lineTo(b*.375,-b*.15);g.quadraticCurveTo(0,-b*.03,-b*.375,-b*.15);g.closePath();g.fillStyle='#14150f';g.fill()}
 else if(soort==='kroon'){const h=b*.62;g.beginPath();g.moveTo(-b*.6,0);g.lineTo(-b*.66,-h);g.lineTo(-b*.3,-h*.5);g.lineTo(0,-h*1.2);g.lineTo(b*.3,-h*.5);g.lineTo(b*.66,-h);g.lineTo(b*.6,0);g.closePath();const gg=g.createLinearGradient(0,-h,0,0);gg.addColorStop(0,'#ffe98a');gg.addColorStop(1,'#d79400');g.fillStyle=gg;g.fill();g.lineWidth=4;g.strokeStyle='#8a5a00';g.stroke();for(const[a,c,k]of[[-.66,-1,'#e3202b'],[0,-1.2,'#1f78c8'],[.66,-1,'#0a9d58']]){g.fillStyle=k;g.beginPath();g.arc(a*b,c*h,b*.09,0,TAU);g.fill()}}
 g.restore()}

class Podium{
 constructor(doek,plek='start',vast){this.plek=plek;this.vast=vast;this.c=doek;this.g=doek.getContext('2d');this.acteurs=[];this.gek=1;this.flits=0;this.hik=0;this.schrik=0;this.gluur=0;this.conf=[];this.maat();const op=()=>this.c.isConnected?this.maat():removeEventListener('resize',op);addEventListener('resize',op);document.fonts?.load('800 80px "Fira Sans"').then(()=>this.maat()).catch(()=>{})}
 maat(){const r=this.c.getBoundingClientRect(),k=Math.min(devicePixelRatio||1,1.5,1700/Math.max(1,r.width))*(this.scherp??=1);this.w=this.c.width=Math.max(2,Math.round(r.width*k));this.h=this.c.height=Math.max(2,Math.round(r.height*k));this.lagen={};this.laag=this.lagen[this.plek]=DECOR[this.plek].maak(this.w,this.h);this.f=this.vast?1:klem(this.w/this.h/1.45,.46,1);this.buf=document.createElement('canvas');this.buf.width=this.w>>1;this.buf.height=this.h>>1}
 // naar een andere plek, met een korte overvloeier
 zet(plek){if(plek===this.plek)return;const o=this.oud=doek(this.w,this.h,g=>this.decor(g,this.tel||0,0));o.a=1;this.plek=plek;this.laag=this.lagen[plek]??=DECOR[plek].maak(this.w,this.h)}
 decor(g,tel,pk,loopt){g.save();DECOR[this.plek].teken(g,this.laag,this.w,this.h,tel,pk,{gek:this.gek,loopt,hik:this.hik});g.restore();g.globalAlpha=1}
 confetti(n=160){for(let i=0;i<n;i++)this.conf.push({x:Math.random()*this.w,y:-Math.random()*this.h*.6,v:.15+Math.random()*.25,r:Math.random()*6,k:['#e3202b','#ffd21f','#ff7a00','#fff','#f7a8c4','#33d957'][i%6],s:6+Math.random()*10})}
 teken(tel,dt,loopt){const{g,w,h}=this,gek=this.gek,pk=loopt?hap(tel):0,rust=loopt?tel:performance.now()/2400;this.tel=rust;
  // hapert het beeld op een trage computer, dan tekenen we met minder beeldpunten
  if(dt>0&&dt<.1){this.traag=mix(this.traag??.016,dt,.02);if(this.traag>.031&&this.scherp>.6&&!document.hidden){this.scherp*=.75;this.traag=.016;this.maat()}}
  g.setTransform(1,0,0,1,0,0);g.globalCompositeOperation='source-over';g.globalAlpha=1;this.decor(g,rust,pk*(gek?1:.45),loopt);
  if(this.oud){this.oud.a-=dt*2.6;if(this.oud.a<=0)this.oud=null;else{g.globalAlpha=this.oud.a;g.drawImage(this.oud,0,0);g.globalAlpha=1}}
  // tunnel: vorige beeld uitvergroot terugtekenen
  if(gek>1&&loopt){g.save();g.globalAlpha=.62;g.translate(w/2,h*.46);const z=1.05+pk*.04;g.rotate(golf(tel*.4)*.03);g.scale(z,z);g.drawImage(this.buf,-w/2,-h*.46,w,h);g.restore()}
  if(gek>1&&loopt){// klonenleger achterin
   for(let i=0;i<9;i++)tekenPop(g,{pop:POPLIJST[(i*3+1)%POPLIJST.length],tel:tel+i*.12,dans:1,bek:hap(tel*2+i*.3),seed:i,spiegel:i%2},w*(i+.5)/9,h*.83,h*.2)}
  // gluurder achter de bomen
  if(this.gluur>0&&plaat.pluis.naturalWidth){this.gluur-=dt;const u=klem(Math.min(this.gluur,1.2)/1.2)*klem((4-this.gluur)*1.4),i=plaat.pluis,H=h*.62,W=H*i.naturalWidth/i.naturalHeight;g.save();g.translate(w-W*.62*u,h*.2);g.rotate(-.12*u);g.drawImage(i,0,0,W,H);g.restore()}
  const lijst=[...this.acteurs].sort((a,b)=>(a.y??.9)-(b.y??.9));for(const a of lijst){if(a.actief&&DECOR[this.plek].aura){const x=w*(a.cx??a.x),y=h*(a.y??.95);aura(g,x,y,h*(a.ch??a.h)*this.f,POPPEN[a.pop].kleur,rust,pk*(gek?1:.45))}a.cx=a.cx==null?a.x:mix(a.cx,a.x,1-Math.exp(-dt*5));a.ch=a.ch==null?a.h:mix(a.ch,a.h,1-Math.exp(-dt*5));a.cb=mix(a.cb||0,a.bek||0,1-Math.exp(-dt*28));const kop=(a.kop||1)+(gek>1&&a.actief?.22+pk*.16:0);tekenPop(g,{...a,bek:a.cb,tel:loopt?tel:performance.now()/1000,dans:(a.dans??.7)*(loopt?1:.3),kop,uit:a.uit=(a.actief&&this.laser>0&&gek?[]:null)},w*a.cx,h*(a.y??.95),h*a.ch*this.f)}
  if(this.hik>0)this.hik-=dt;
  if(DECOR[this.plek].voor)DECOR[this.plek].voor(g,this.laag,w,h,rust,pk);
  // lasers
  if(this.laser>0&&gek){this.laser-=dt;g.save();g.globalCompositeOperation='lighter';for(const a of lijst)for(const[x,y]of a.uit||[]){const r=POPPEN[a.pop].kant*(a.spiegel?-1:1),tx=x+r*w*1.2,ty=y+golf(tel*3)*h*.6;for(const[b,k]of[[22,'#ff1a1a55'],[8,'#ff5a3acc'],[3,'#fff']]){g.strokeStyle=k;g.lineWidth=b*h/900;g.beginPath();g.moveTo(x,y);g.lineTo(tx,ty);g.stroke()}}g.restore()}
  if(gek>1&&loopt){// beeld in repen verschuiven en bewaren voor de tunnel
   const n=this.buf.getContext('2d');n.drawImage(this.c,0,0,this.buf.width,this.buf.height);if(pk>.35){const N=18,rh=h/N;for(let i=0;i<N;i++){const o=golf(i*1.7+Math.floor(tel)*2.1)*pk*w*.014;g.drawImage(this.c,0,i*rh,w,rh,o,i*rh,w,rh)}}
   n.globalCompositeOperation='hue';n.fillStyle=`hsl(${tel*22%360} 90% 50%)`;n.globalAlpha=.35;n.fillRect(0,0,this.buf.width,this.buf.height);n.globalAlpha=1;n.globalCompositeOperation='source-over'}
  // schrikbeeld
  if(this.schrik>0){this.schrik-=dt;const u=1-this.schrik/.9,i=plaat.pluis,H=h*(1.1+u*1.7),W=H*i.naturalWidth/i.naturalHeight;g.save();g.globalAlpha=klem(this.schrik*4);g.translate(w*.5,h*.5);g.rotate(golf(u*30)*.03);g.drawImage(i,-W*.55,-H*.42,W,H);g.restore()}
  if(this.conf.length){for(const c of this.conf){c.y+=c.v*h*dt;c.r+=dt*4;g.save();g.translate(c.x+golf(c.r)*20,c.y);g.rotate(c.r);g.fillStyle=c.k;g.fillRect(-c.s/2,-c.s/4,c.s,c.s/2);g.restore()}this.conf=this.conf.filter(c=>c.y<h+20)}
 }
 raak(px,py){const r=this.c.getBoundingClientRect(),x=(px-r.left)/r.width,y=(py-r.top)/r.height;return this.acteurs.find(a=>{const p=POPPEN[a.pop],H=a.h*this.f,b=H*r.height/p.grond*p.b/r.width/2;return Math.abs(x-a.x)<b*.8&&y>(a.y??.95)-H&&y<(a.y??.95)})}
}
