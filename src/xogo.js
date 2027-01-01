/*CORE — física, campos e máquina (sen pantalla, para poder probalo á parte)*/
const WW=760,WH=1120,DT=1/120,G=420,VB=740,HS=152,JV=165;
const FAT=12,MH=26,TH=15; // altura da ponte: o burato pasa por debaixo en calquera dirección
const clamp=(v,a,b)=>v<a?a:v>b?b:v,hyp=Math.hypot,TAU=Math.PI*2;
function rng(a){return()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
function smooth(p,k=6){const o=[],n=p.length;for(let i=0;i<n;i++){const a=p[(i+n-1)%n],b=p[i],c=p[(i+1)%n],d=p[(i+2)%n];for(let j=0;j<k;j++){const t=j/k,t2=t*t,t3=t2*t;o.push([0,1].map(q=>.5*(2*b[q]+(c[q]-a[q])*t+(2*a[q]-5*b[q]+4*c[q]-d[q])*t2+(3*b[q]-a[q]-3*c[q]+d[q])*t3)))}}return o}
function blob(x,y,rx,ry,sd=1,n=9){const R=rng(sd*97+x),p=[];for(let i=0;i<n;i++){const a=i/n*TAU,k=.84+.3*R();p.push([x+Math.cos(a)*rx*k,y+Math.sin(a)*ry*k])}return smooth(p,5)}
function inP(p,x,y){let c=false;for(let i=0,j=p.length-1;i<p.length;j=i++){const a=p[i],b=p[j];if(a[1]>y!==b[1]>y&&x<(b[0]-a[0])*(y-a[1])/(b[1]-a[1])+a[0])c=!c}return c}
const box=p=>{let a=1e9,b=1e9,c=-1e9,d=-1e9;for(const q of p){a=Math.min(a,q[0]);b=Math.min(b,q[1]);c=Math.max(c,q[0]);d=Math.max(d,q[1])}return[a,b,c,d]};
const inB=(o,x,y)=>x>o.b[0]&&x<o.b[2]&&y>o.b[1]&&y<o.b[3]&&inP(o.p,x,y);
function sd(x,y,c){const ux=c.bx-c.ax,uy=c.by-c.ay,l=ux*ux+uy*uy,t=l?clamp(((x-c.ax)*ux+(y-c.ay)*uy)/l,0,1):0;return[x-c.ax-ux*t,y-c.ay-uy*t]}
const CS=40,GX=Math.ceil(WW/CS),GY=Math.ceil(WH/CS);
/* Campo: out=contorno; lakes/sand/ice=[x,y,rx,ry,semente]; slopes=[...,dx,dy]; hedges/walls/grates=liñas; rocks/trees/bumps=[x,y,r]; crates; blades=[x,y,longo,período]; tubes=[x1,y1,x2,y2]; gems */
/* ---- RELEVO ----  M.hills=[x,y,rx,ry,altura,xiro]. Mapa de alturas en cuadrícula de 8; aplánase xunto a muros e pezas para que todo asente ben. */
const RZ=8,RW=WW/RZ+2|0,RH=WH/RZ+2|0;
function relevo(M){M.Z=null;if(!M.hills||!M.hills.length)return;const Z=new Float32Array(RW*RH),pt=[...M.tramps.map(q=>[q[0],q[1],20]),...M.gards.map(q=>[q[0],q[1],q[4]+16]),...M.discs.map(q=>[q[0],q[1],q[2]]),...M.ports.map(q=>[(q[0]+q[2])/2,(q[1]+q[3])/2,hyp(q[0]-q[2],q[1]-q[3])/2+8]),...M.planks.flatMap(q=>[[...q.a,26],[...q.b,26]]),...M.blades.map(q=>[q[0],q[1],q[2]]),...M.tubes.flatMap(q=>[[q[0],q[1],17],[q[2],q[3],17]]),[M.tee[0]-36,M.tee[1],24],[M.tee[0]+36,M.tee[1],24]],bx=[...M.lakes,...M.sand,...M.slopes].map(q=>q.b);
  for(let j=0;j<RH;j++)for(let i=0;i<RW;i++){const x=i*RZ,y=j*RZ;let z=0;for(const[a,b,rx,ry,H,w]of M.hills){const c=Math.cos(w||0),s=Math.sin(w||0),u=((x-a)*c+(y-b)*s)/rx,v=(-(x-a)*s+(y-b)*c)/ry,t=u*u+v*v;if(t<1)z+=H*(1-t)*(1-t)}if(!z||!inP(M.out,x,y))continue;
    let d=1e9;for(const c of M.C)d=Math.min(d,hyp(...sd(x,y,c))-c.r-(c.k==='h'?8:0));for(const q of pt)d=Math.min(d,hyp(q[0]-x,q[1]-y)-q[2]);for(const q of bx)d=Math.min(d,Math.max(q[0]-x,x-q[2],q[1]-y,y-q[3]));
    const f=clamp((d-5)/52,0,1);Z[j*RW+i]=z*f*f*(3-2*f)}
  M.Z=Z}
const alt=(M,x,y)=>{if(!M.Z)return 0;x=clamp(x/RZ,0,RW-1.01);y=clamp(y/RZ,0,RH-1.01);const i=x|0,j=y|0,u=x-i,v=y-j,k=j*RW+i,Z=M.Z;return(Z[k]*(1-u)+Z[k+1]*u)*(1-v)+(Z[k+RW]*(1-u)+Z[k+RW+1]*u)*v};
const cos0=[0,0],costa=(M,x,y)=>M.Z?[(alt(M,x+5,y)-alt(M,x-5,y))/10,(alt(M,x,y+5)-alt(M,x,y-5))/10]:cos0,PEN=.75;
function prep(M){
  if(M.ready)return M;M.ready=true;M.g=M.g||G;M.fl=M.fl||1;M.rg=M.rg||400;
  for(const k of['lakes','sand','ice','slopes','hedges','walls','grates','rocks','trees','bumps','springs','crates','blades','tubes','tramps','gems','gards','planks','moles','discs','ports'])M[k]=M[k]||[];
  const B=o=>o.p?{p:o.p}:({p:blob(...o.slice(0,5)),d:o.slice(5)});
  M.slopes=M.slopes.map(([x,y,hw,hh,dx,dy])=>{const p=[[x-hw,y-hh],[x+hw,y-hh],[x+hw,y+hh],[x-hw,y+hh]];return{p,b:box(p),d:[dx,dy]}});for(const k of['lakes','sand','ice'])M[k]=M[k].map(o=>{const q=B(o);q.b=box(q.p);return q});
  const C=[];let area=0;const O=M.out,n=O.length;for(let i=0;i<n;i++){const a=O[i],b=O[(i+1)%n];area+=a[0]*b[1]-b[0]*a[1]}
  const sg=area>0?1:-1;for(let i=0;i<n;i++){const a=O[i],b=O[(i+1)%n],l=hyp(b[0]-a[0],b[1]-a[1])||1;C.push({k:'o',ax:a[0],ay:a[1],bx:b[0],by:b[1],r:0,nx:-(b[1]-a[1])/l*sg,ny:(b[0]-a[0])/l*sg})}
  const line=(L,k,r)=>L.forEach(q=>{for(let i=0;i<q.length-1;i++)C.push({k,ax:q[i][0],ay:q[i][1],bx:q[i+1][0],by:q[i+1][1],r})});
  line(M.walls,'w',9);M.springs.forEach((q,i)=>C.push({k:'b',i,ax:q[0][0],ay:q[0][1],bx:q[1][0],by:q[1][1],r:9}));M.wh=15;line(M.hedges,'h',14);line(M.grates,'g',12);
  M.rocks.forEach(q=>C.push({k:'w',ax:q[0],ay:q[1],bx:q[0],by:q[1],r:q[2]}));M.moles.forEach(q=>C.push({k:'w',H:40,ax:q[0],ay:q[1],bx:q[0],by:q[1],r:q[2]}));M.trees.forEach(q=>C.push({k:'t',ax:q[0],ay:q[1],bx:q[0],by:q[1],r:9}));
  M.planks.forEach(q=>{const l=hyp(q.b[0]-q.a[0],q.b[1]-q.a[1]);q.l=l;q.u=[(q.b[0]-q.a[0])/l,(q.b[1]-q.a[1])/l]});M.bumps.forEach((q,i)=>C.push({k:'b',i:100+i,ax:q[0],ay:q[1],bx:q[0],by:q[1],r:q[2]}));
  M.C=C;M.grid=Array.from({length:GX*GY},(_,i)=>{const x=(i%GX+.5)*CS,y=((i/GX|0)+.5)*CS;return C.filter(c=>hyp(...sd(x,y,c))<c.r+13+29+8)});
  // cuadrícula de paso para a máquina
  M.nx=WW/20|0;M.ny=WH/20|0;M.free=new Uint8Array(M.nx*M.ny);for(let i=0;i<M.free.length;i++){const x=(i%M.nx+.5)*20,y=((i/M.nx|0)+.5)*20;M.free[i]=inP(O,x,y)&&!C.some(c=>c.k!=='g'&&hyp(...sd(x,y,c))<c.r+5)?1:0;M.lakes.forEach((l,k)=>{if(M.free[i]&&inB(l,x,y))M.free[i]=2+k})}
  relevo(M);return M}
const mkB=(x,y,r)=>({x,y,vx:0,vy:0,h:0,vz:0,r,z:true,q:0,lx:x,ly:y,tc:0});
function fresh(M,n){prep(M);const[tx,ty]=M.tee;return{M,t:0,mt:0,own:-1,shut:0,fat:FAT,fx:'',wind:[0,0],gm:M.gems.map(()=>1),ins:[],balls:Array.from({length:n},(_,i)=>Object.assign(mkB(tx+(i-(n-1)/2)*24,ty,5),{cd:0,sl:0,tx:0,ty:0})),hole:mkB(M.hole[0],M.hole[1],12),cr:M.crates.map(()=>1),wa:M.lakes.map(()=>1)}}
function push(b,nx,ny,pen,e,wx=0,wy=0,boost=0){b.x+=nx*pen;b.y+=ny*pen;const vn=(b.vx-wx)*nx+(b.vy-wy)*ny;if(vn<0){b.vx-=(1+e)*vn*nx-boost*nx;b.vy-=(1+e)*vn*ny-boost*ny;b.z=false}return-vn}
const bladeA=(o,t)=>TAU*t/o[3];
// pasarela: dentro dela non hai auga. Devolve 0-1: canto sobe a rampla
const naPas=(M,x,y)=>{let m=0;for(const q of M.planks){const X=x-q.a[0],Y=y-q.a[1],s=X*q.u[0]+Y*q.u[1],v=Math.abs(X*q.u[1]-Y*q.u[0]);if(s>-2&&s<q.l+2&&v<q.w)m=Math.max(m,.02+Math.min(1,s/16,(q.l-s)/16))}return Math.max(0,m)};
// porta: [ax,ay,bx,by,período,fase]; portO = canto está aberta (0-1). Pechada, é un muro
const portO=(q,t)=>clamp(.5+Math.sin(TAU*(t/q[4]+q[5]))*3.2,0,1);
// garda: [x,y,dx,dy,percorrido,período,fase]; vai e vén mentres se move todo
const gardP=(q,t)=>{const a=TAU*(t/q[5]+q[6]),k=Math.sin(a)*q[4];return[q[0]+q[2]*k,q[1]+q[3]*k,Math.cos(a)*q[4]*TAU/q[5]]},GR=14,GH=24;
function moveB(s,b,ball,ev){
  const M=s.M,air=b.h>9;if(b.tc>0)b.tc-=DT;
  if(!ball){if(!b.z){const v=hyp(b.vx,b.vy),ice=M.ice.some(q=>inB(q,b.x,b.y)),nv=Math.max(0,v-(ice?25+.2*v:115+.8*v)*DT);if(v>0){b.vx*=nv/v;b.vy*=nv/v}if(M.Z&&v>30){const co=costa(M,b.x,b.y);b.vx-=co[0]*M.g*.45*DT;b.vy-=co[1]*M.g*.45*DT}b.x+=b.vx*DT;b.y+=b.vy*DT;if(nv<60&&s.mt<9&&inside(M,b,30)){const q=v||1;b.vx=b.vx/(nv||1)*60;b.vy=b.vy/(nv||1)*60}else if(nv<8){b.z=true;b.vx=b.vy=0}}}
  else if(!b.z){
    if(b.h>0||b.vz>0){const h0=b.h;b.vz-=M.g*DT;b.h+=b.vz*DT;if(VEN(s.fx)){b.vx+=s.wind[0]*DT;b.vy+=s.wind[1]*DT}const z0=alt(M,b.x,b.y);b.x+=b.vx*DT;b.y+=b.vy*DT;if(M.Z)b.h+=z0-alt(M,b.x,b.y);
      const gm=s.fx==='goma';
      // cae enriba dun muro, dun rebote ou do teito dun túnel: bota alí e esvara cara a un lado
      if(b.vz<0)for(const c of M.grid[clamp(b.x/CS|0,0,GX-1)+clamp(b.y/CS|0,0,GY-1)*GX]){const H=c.H?c.H:c.k==='w'?M.wh:c.k==='h'?TH:c.k==='b'?14:0;if(!H||h0<H||b.h>=H)continue;const[dx,dy]=sd(b.x,b.y,c),d=hyp(dx,dy);if(d>c.r+2)continue;const v=-b.vz;b.h=H;b.vz=Math.max(M.g*.14,v*(c.k==='b'?.85:.5));const n=d>.5?[dx/d,dy/d]:[c.by-c.ay||1,c.ax-c.bx].map((q,i,z)=>q/hyp(...z)),f=v<M.g*.35?55:12;b.vx=b.vx*.8+n[0]*f;b.vy=b.vy*.8+n[1]*f;ev&&ev('land',b,v);break}
      // bote: perde altura en cada un (coeficiente ~0,5) e frea en horizontal polo rozamento
      if(b.h<=0){b.h=0;const co=costa(M,b.x,b.y),sb=b.vx*co[0]+b.vy*co[1],v=Math.max(0,sb-b.vz),snd=M.sand.some(q=>inB(q,b.x,b.y)),e=gm?.76:Math.max(.36,.56-v/2600);b.vz=snd||v*e<M.g*.11?0:v*e+sb*.6;b.vx-=co[0]*v*.9;b.vy-=co[1]*v*.9;if(b.vz<0)b.vz=0;const k=snd?.22:gm?.92:b.rk||.8;b.rk=.8;b.vx*=k;b.vy*=k;ev&&ev('land',b,v)}}
    else{const gr=M.g/420;let v=hyp(b.vx,b.vy),c=112*gr*(M.fr||1),k=.14*(M.fr||1),ax=0,ay=0;if(s.fx==='goma'){c*=.5;k=.08}if(s.fx==='vendaval'&&v>14){const f=c*.62/hyp(s.wind[0],s.wind[1]);ax+=s.wind[0]*f;ay+=s.wind[1]*f}if(s.fx==='iman'){const X=s.hole.x-b.x,Y=s.hole.y-b.y,D=hyp(X,Y);if(D<150&&D>1&&v>12){const f=460*(1-D/150);ax+=X/D*f;ay+=Y/D*f}}
      if(M.sand.some(q=>inB(q,b.x,b.y))){c=430*gr;k=.6}
      for(const q of M.slopes)if(inB(q,b.x,b.y)){c=0;k=0;ax+=(q.d[0]*210-b.vx)*4;ay+=(q.d[1]*210-b.vy)*4}
      // disco que xira: arrastra a bóla arredor e acaba botándoa fóra
      for(const q of M.discs){const X=b.x-q[0],Y=b.y-q[1];if(X*X+Y*Y<q[2]*q[2]){c*=.3;k=.1;ax+=(-Y*q[3]-b.vx)*2.6;ay+=(X*q[3]-b.vy)*2.6}}
      // costa: a gravidade tira cara abaixo; se é suave, o rozamento aguanta a bóla parada
      if(M.Z){const co=costa(M,b.x,b.y),a=M.g*PEN,X=-co[0]*a,Y=-co[1]*a;if(v>=9||hyp(X,Y)>c*1.05){ax+=X;ay+=Y}}
      // rodar: deceleración case constante, coma no céspede de verdade
      const nv=Math.max(0,v-(c+k*v)*DT);if(v>0){b.vx*=nv/v;b.vy*=nv/v}b.vx+=ax*DT;b.vy+=ay*DT;b.x+=b.vx*DT;b.y+=b.vy*DT;
      v=hyp(b.vx,b.vy);if(v<7){b.q+=DT;if(b.q>.1&&!(ax||ay)||b.q>.5){b.z=true;b.vx=b.vy=0;b.q=0}}else b.q=0}}
  const e=(ball?.72:.6)*(s.fx==='goma'?1.3:1)*(M.bo||1);let hit=0;
  if(!b.z)for(const c of M.grid[clamp(b.x/CS|0,0,GX-1)+clamp(b.y/CS|0,0,GY-1)*GX]){
    if(ball?(c.k==='w'?b.h>=(c.H||M.wh):c.k==='h'?b.h>=TH-2:c.k==='b'?b.h>=14:air&&c.k!=='o'):c.k==='h')continue;
    let[dx,dy]=sd(b.x,b.y,c),d=hyp(dx,dy);
    if(c.k==='o'){const o=dx*c.nx+dy*c.ny;if(o<0&&d<22){hit=Math.max(hit,push(b,c.nx,c.ny,b.r-o,e));continue}}
    const pen=b.r+c.r-d;if(pen<=0)continue;if(d<1e-5){dx=c.nx||1;dy=c.ny||0;d=1}
    const v=push(b,dx/d,dy/d,pen,c.k==='h'?.6:c.k==='b'?1.12:c.k==='g'?.1:e,0,0,c.k==='b'?ball?70:60:0);if(ball&&v>20){b.vx*=.97;b.vy*=.97}
    if(ev&&v>12){if(c.k==='h')ev('leaf',b,v);else if(c.k==='b')ev('bump',c.i);else if(c.k==='g')ev('clang',b,v);else if(c.k==='t')ev('leaf',b,v)}
    if(c.k==='o'||c.k==='w')hit=Math.max(hit,v)}
  if(!b.z&&!inP(M.out,b.x,b.y)&&!inP(M.out,b.x+b.vx*.02,b.y+b.vy*.02)){const c=M.C.reduce((m,c)=>{if(c.k!=='o')return m;const d=hyp(...sd(b.x,b.y,c));return d<m.d?{d,c}:m},{d:1e9}).c;if((b.x-c.ax)*c.nx+(b.y-c.ay)*c.ny<0){const[dx,dy]=sd(b.x,b.y,c);b.x+=-dx+c.nx*b.r;b.y+=-dy+c.ny*b.r}}
  if(ball){
    if(b.h<MH)for(const o of M.blades){const a=bladeA(o,s.t),c=Math.cos(a),n=Math.sin(a),k=clamp((b.x-o[0])*c+(b.y-o[1])*n,-o[2],o[2]),dx=b.x-o[0]-c*k,dy=b.y-o[1]-n*k,d=hyp(dx,dy)||1e-6,w=TAU/o[3];if(d<b.r+5)hit=Math.max(hit,push(b,dx/d,dy/d,b.r+5-d,.8,-n*k*w,c*k*w))}
    if(b.h<GH)for(const q of M.ports){if(portO(q,s.t)>=.5)continue;const[dx,dy]=sd(b.x,b.y,{ax:q[0],ay:q[1],bx:q[2],by:q[3]}),d=hyp(dx,dy)||1e-6;if(d<b.r+4)hit=Math.max(hit,push(b,dx/d,dy/d,b.r+4-d,.6))}
    if(b.h<GH)for(const q of M.gards){const p=gardP(q,s.t),dx=b.x-p[0],dy=b.y-p[1],d=hyp(dx,dy)||1e-6;if(d<b.r+GR){hit=Math.max(hit,push(b,dx/d,dy/d,b.r+GR-d,.75,q[2]*p[2],q[3]*p[2]));if(ev&&hit>20)ev('garda',b,q)}}
    if(!air){
      if(!b.z)M.crates.forEach((q,i)=>{if(!s.cr[i])return;const cx=clamp(b.x,q[0]-12,q[0]+12),cy=clamp(b.y,q[1]-12,q[1]+12);let dx=b.x-cx,dy=b.y-cy,d=hyp(dx,dy);if(d<b.r){if(d<1e-5){dx=b.x-q[0];dy=b.y-q[1];d=hyp(dx,dy)||1}hit=Math.max(hit,push(b,dx/d,dy/d,b.r-hyp(b.x-cx,b.y-cy),.55))}});
      if(!b.z&&b.tc<=0&&b.h<=1)M.tramps.forEach((q,i)=>{if(hyp(b.x-q[0],b.y-q[1])<17){const v=hyp(b.vx,b.vy)||1,n=clamp(v,120,230);b.vx*=n/v;b.vy*=n/v;b.h=1;b.vz=M.g*.5*M.fl;b.tc=.35;b.fly=0;ev&&ev('tramp',b,i)}});
      if(!b.z&&b.tc<=0)for(const q of M.tubes)for(const j of[0,2])if(hyp(b.x-q[j],b.y-q[j+1])<13&&b.h<3){const v=Math.max(150,Math.min(340,hyp(b.vx,b.vy))),a=hyp(b.vx,b.vy)?Math.atan2(b.vy,b.vx):0;ev&&ev('tube',b,q[2-j],q[3-j]);b.x=q[2-j];b.y=q[3-j];b.vx=Math.cos(a)*v;b.vy=Math.sin(a)*v;b.tc=.7;break}}
    if(!b.z&&b.h<=0)for(let i=0;i<M.lakes.length;i++)if(s.wa[i]&&inB(M.lakes[i],b.x,b.y)&&!naPas(M,b.x,b.y)){ev&&ev('splash',b,b.x,b.y);b.x=b.lx;b.y=b.ly;b.cd=.9;b.vx=b.vy=b.h=b.vz=0;b.z=true;break}
  }else if(!b.z){
    M.crates.forEach((q,i)=>{if(s.cr[i]&&hyp(b.x-q[0],b.y-q[1])<b.r+7){s.cr[i]=0;ev&&ev('eat',i)}});
    M.lakes.forEach((q,i)=>{if(s.wa[i]&&inB(q,b.x,b.y)){s.wa[i]=0;ev&&ev('drain',i)}})}
  if(hit>14&&ev)ev('hit',b,hit)}
/* Regra: cada rolda todos planean en segredo UNHA cousa: tirar a bóla ou gastar un comodín de burato.
   Todo sae á vez: as bólas e o burato (suma de todos os empurróns). O burato traga o que pille polo camiño.
   Cada rolda pode ter unha carta (s.fx): vento, fame, iman, goma, balde, ouro. */
// vento = brisa (só no aire); vendaval = empurra tamén as que rodan. Só saen nos campos difíciles
const CARDS=['vento','fame','iman','goma','balde','ouro','vendaval'],VEN=k=>k==='vento'||k==='vendaval';
function deal(s,k,R){s.fx=k;s.fat=k==='fame'?24:FAT;const a=R()*TAU,m=s.M.g*(k==='vento'?.42:.58);s.wind=VEN(k)?[Math.cos(a)*m,Math.sin(a)*m]:[0,0]}
const VH=390,COMO=1,ROLDAS=10;
const still=s=>s.hole.z&&s.balls.every(b=>b.z||b.in);
function step(s,ev){
  s.t+=DT;s.mt+=DT;const B=s.balls,h=s.hole;
  for(const b of B)if(!b.in)moveB(s,b,true,ev);
  if(!h.z)moveB(s,h,false,ev);
  s.M.gems.forEach((q,i)=>{if(s.gm[i])B.forEach((b,j)=>{if(s.gm[i]&&!b.in&&b.h<14&&!b.z&&hyp(b.x-q[0],b.y-q[1])<20){s.gm[i]=0;ev&&ev('gem',i,j)}})});
  if(s.mt>10)for(const b of[...B,h])if(b.h<=0){b.z=true;b.vx=b.vy=0}
  for(let i=0;i<B.length;i++)for(let j=i+1;j<B.length;j++){const a=B[i],b=B[j];if(a.in||b.in||a.z&&b.z||Math.abs(a.h-b.h)>9)continue;const dx=b.x-a.x,dy=b.y-a.y,d=hyp(dx,dy);if(d<a.r+b.r&&d>1e-6){const nx=dx/d,ny=dy/d,p=(a.r+b.r-d)/2;a.x-=nx*p;a.y-=ny*p;b.x+=nx*p;b.y+=ny*p;const v=(a.vx-b.vx)*nx+(a.vy-b.vy)*ny;if(v>0){const k=v*.97;a.vx-=k*nx;a.vy-=k*ny;b.vx+=k*nx;b.vy+=k*ny;for(const q of[a,b])if(q.z){q.lx=q.x;q.ly=q.y;q.z=false}ev&&ev('ball',a,v)}}}
  for(let i=0;i<B.length;i++){const b=B[i];if(!b.in&&!(b.z&&h.z)&&drop(s,b)){b.in=true;b.z=true;s.ins.push(i);ev&&ev('in',i)}}}
// entra se pasa por riba sen ir demasiado rápido; se non, o bordo desvíaa
function drop(s,b){if(b.h>5)return false;const h=s.hole,dx=h.x-b.x,dy=h.y-b.y,d=hyp(dx,dy);if(d<s.fat*.84&&hyp(b.vx-h.vx,b.vy-h.vy)<(b.vz<-60?270:215))return true;if(d<s.fat*1.08&&d>.1){b.vx+=dx/d*300*DT;b.vy+=dy/d*300*DT;b.z=false}return false}
// Paos: m = madeira (longa, baixa e roda moito) · f = ferro (media, alta e case para onde cae) · p = putt (polo chan)
const air=(M,p,k='f')=>k==='m'?{T:(.6+.38*p)*M.fl,D:80+M.rg*.82*p}:{T:(.62+.52*p)*M.fl,D:35+M.rg*.55*p};
function lob(s,b,a,p,k='f'){b.sl=0;b.q=0;b.z=false;b.rk=k==='m'?.66:.48;if(k==='p'){const v=(40+275*p)*Math.sqrt(s.M.g/420)*(s.M.fr||1)**.3*(s.M.sand.some(q=>inB(q,b.x,b.y))?.7:1);b.vx=Math.cos(a)*v;b.vy=Math.sin(a)*v;b.h=b.vz=0;return}
  const{T,D}=air(s.M,p,k),v=D/T*(s.M.sand.some(q=>inB(q,b.x,b.y))?.7:1);b.vx=Math.cos(a)*v;b.vy=Math.sin(a)*v;b.h=.1;b.vz=s.M.g*T/2}
function predict(s,b,path){const o=Object.create(s);o.balls=[];const n={...b,tc:0},g=n.h<=0;for(let k=0;k<900;k++){o.t+=DT;moveB(o,n,true);if(g?n.z:n.h<=0||n.vz>0&&n.h<2&&k>9)break;if(path&&k%6===0)path.push([n.x,n.y,n.h])}return[n.x,n.y]}
function shoot(s,i,a,p,k='f'){const b=s.balls[i];b.lx=b.x;b.ly=b.y;lob(s,b,a,p,k);b.fly=k!=='p';[b.tx,b.ty]=predict(s,b)}
const solo=s=>{const o=Object.create(s);o.balls=[];o.cr=s.cr.slice();o.wa=s.wa.slice();return o};
// empurróns: súmanse como vectores
// Mover o burato: cada empurrón vale o mesmo; elíxese a dirección, calquera. Súmanse como vectores: iguais suman, contrarios anúlanse.
const PUSH=150;
const sum=P=>{let x=0,y=0;for(const q of P){x+=Math.cos(q.a);y+=Math.sin(q.a)}return hyp(x,y)<.12?[0,0]:[x,y]};
const vFor=D=>{let a=0,b=2400;for(let i=0;i<30;i++){const v=(a+b)/2,d=v/.8-179.7*Math.log(1+v/143.75);d<D?a=v:b=v}return a};
function kick(s,v){const h=s.hole,m=hyp(...v);s.mt=0;if(m<.05)return;const q=vFor(Math.min(m,3.4)*PUSH);h.vx=v[0]/m*q;h.vy=v[1]/m*q;h.z=false}
function holePath(s,a,path,v){const o=solo(s);o.hole={...s.hole};kick(o,v||sum([{a}]));let n=0;while(!o.hole.z&&n++<900){moveB(o,o.hole,false);if(path&&n%7===0)path.push([o.hole.x,o.hole.y,0])}return[o.hole.x,o.hole.y]}
// o burato nunca queda parado debaixo dunha ponte
const inside=(M,b,d=13)=>M.hedges.find(q=>hyp(...sd(b.x,b.y,{ax:q[0][0],ay:q[0][1],bx:q[1][0],by:q[1][1]}))<d);
/* burato fuxidío (modos dun xogador): cada golpe escapa cara a un lado. Sábese a dirección (a) pero nunca a distancia; eg = onde pararía de media, para a máquina */
function escapa(s,g,R){let b=0,m=-1;for(let i=0;i<4;i++){const a=R()*TAU,e=holePath(s,0,null,[Math.cos(a)*g,Math.sin(a)*g]),d=hyp(e[0]-s.hole.x,e[1]-s.hole.y);if(d>m){m=d;b=a}}
  const f=g*(.3+R()*1.2),v=[Math.cos(b)*f,Math.sin(b)*f];const n=f<.5?1:f<1?2:3,z=[.3,.75,1.25][n-1];return{v,a:b,n,eg:holePath(s,0,null,[Math.cos(b)*z,Math.sin(b)*z])}}
// copia da partida para simular sen tocar a de verdade
const copia=s=>Object.assign(Object.create(s),{t:s.t,mt:0,balls:s.balls.map(b=>({...b})),hole:{...s.hole},ins:s.ins.slice(),gm:s.gm.slice(),cr:s.cr.slice(),wa:s.wa.slice()});
// corre ata que todo para; devolve [quen entrou, momento da primeira entrada, velocidade ao entrar]
function corre(s){let n=0,t0=0,v=0;while(!still(s)&&n++<1500){step(s);if(!t0&&s.ins.length){t0=s.mt;const b=s.balls[s.ins[0]];v=Math.max(hyp(b.vx,b.vy),hyp(s.hole.vx,s.hole.vy))}}return[s.ins,t0,v]}
const escR=(sd,n)=>rng(sd*13+n*101);
function eject(s){const h=s.hole,q=inside(s.M,h,30);if(!q)return;const l=hyp(q[1][0]-q[0][0],q[1][1]-q[0][1]),n=[-(q[1][1]-q[0][1])/l,(q[1][0]-q[0][0])/l],k=(h.x-q[0][0])*n[0]+(h.y-q[0][1])*n[1];for(const j of k<0?[-1,1]:[1,-1]){const x=h.x+n[0]*(j*32-k),y=h.y+n[1]*(j*32-k);if(inP(s.M.out,x,y)){h.x=x;h.y=y;return}}}
// distancia andando ata o burato, rodeando o contorno (para campos en curva)
function field(s){const M=s.M,n=M.nx,F=new Float32Array(M.free.length).fill(1e4),g=clamp(s.hole.x/20|0,0,n-1)+clamp(s.hole.y/20|0,0,M.ny-1)*n,Q=[g];F[g]=0;for(let q=0;q<Q.length;q++){const i=Q[q],x=i%n,y=i/n|0;for(let a=-1;a<2;a++)for(let b=-1;b<2;b++){const X=x+a,Y=y+b;if(!(a||b)||X<0||Y<0||X>=n||Y>=M.ny)continue;const j=X+Y*n,w=M.free[j]||inP(M.out,(X+.5)*20,(Y+.5)*20)?1:0;if(!w)continue;const d=F[i]+(a&&b?28:20);if(d<F[j]-1){F[j]=d;Q.push(j)}}}return F}
const nav=(s,F,x,y)=>{const d=hyp(x-s.hole.x,y-s.hole.y),v=F[clamp(x/20|0,0,s.M.nx-1)+clamp(y/20|0,0,s.M.ny-1)*s.M.nx];return v<9e3&&d>70?Math.max(d,v*.94):d};
// simula só a miña bóla cara a un burato en (x,y): distancia final, ou -1 se entra
function sim1(s,i,a,p,k,F){const o=solo(s);const b={...s.balls[i]};b.lx=b.x;b.ly=b.y;const n0=o.wa.length;let wet=0;lob(o,b,a,p,k);for(let n=0;n<1000&&!b.z;n++){const lx=b.x;o.t+=DT;moveB(o,b,true,q=>{if(q==='splash')wet=1});if(!b.z&&drop(o,b))return-1}return nav(s,F,b.x,b.y)+wet*90}
function* think(s,i,com,R){const b=s.balls[i],h=s.hole,M=s.M,F=field(s),d=nav(s,F,b.x,b.y),e0=hyp(h.x-b.x,h.y-b.y),bend=d>e0*1.25,dir=Math.atan2(h.y-b.y,h.x-b.x),nz=()=>R()+R()-1;let best={v:1e9};
  for(let n=0;n<(bend?70:44);n++){const k=d<190?['p','p','p','f'][n%4]:d<330?['f','f','p','m'][n%4]:['m','f'][n%2],a=bend&&n%4?R()*TAU:dir+nz()*(d<230?.12:.45);let p;if(k==='p')p=clamp((Math.sqrt(2*118*d*(1+R()*1.1))-40)/275,.03,1);else{const A=air(M,0,k).D,Z=air(M,1,k).D;p=clamp((d*(.6+R()*.5)-A)/(Z-A),.02,1)}
    let v=sim1(s,i,a,p,k,F);yield;if(v<0){let w=0;for(let j=0;j<4;j++){if(sim1(s,i,a+(j-1.5)*.03,clamp(p*(1+(j%2?.06:-.06)),0,1),k,F)<0)w++;yield}v=60-w*80}if(v<best.v)best={v,k,a,p,win:v<-90}}
  best.a+=nz()*.075*RUI;best.p=clamp(best.p*(1+nz()*.12*RUI),.03,1);
  if(com>0){let near=1e9;s.balls.forEach((q,j)=>{if(j!==i)near=Math.min(near,hyp(q.x-h.x,q.y-h.y))});if(s.fx==='balde')com=1;const danger=near<240&&(!best.win||near<d),want=danger?.55:!best.win&&d<230?.4:!best.win&&d>380?.16:0;
    if(R()<want){let B={v:-1e9};for(let n=0;n<12;n++){const a=(n+R())*TAU/12,pt=[],[x,y]=holePath(s,a,pt);yield;let o=1e9;s.balls.forEach((q,j)=>{if(j!==i)o=Math.min(o,hyp(q.x-x,q.y-y))});let v=Math.min(o,420)-hyp(b.x-x,b.y-y)*.8;s.balls.forEach((q,j)=>{if(pt.some(z=>hyp(z[0]-q.x,z[1]-q.y)<s.fat*.8))v+=j===i?500:-350});if(v>B.v)B={v,k:'h',a,p:1}}return B}}
  return best}

let RUI=1; // torpeza da máquina: 1 nas partidas, menos ao calcular o par
const MAPS=[
 {th:0,g:230,fl:1.55,rg:470,tee:[380,980],hole:[330,190],out:[[380,1080],[200,1040],[80,900],[110,720],[50,540],[90,330],[70,170],[220,60],[420,80],[600,50],[700,190],[660,380],[715,560],[670,740],[700,920],[570,1050]],
  lakes:[[545,430,92,66,3]],sand:[[200,330,84,52,4],[565,870,74,48,6]],walls:[[[240,650],[400,600]],[[490,260],[570,200]]],rocks:[[205,830,34]],springs:[[[590,700],[640,610]],[[130,215],[185,150]]],hedges:[[[230,480],[380,450]]],gems:[[120,570],[620,320],[430,780]]},
 {th:1,tee:[380,1000],hole:[190,160],out:[[60,90],[110,50],[380,44],[650,50],[700,90],[712,560],[700,1030],[650,1074],[380,1080],[110,1074],[60,1030],[48,560]],
  lakes:[[540,320,108,80,4]],sand:[[185,630,92,60,6],[420,130,70,42,3]],walls:[[[330,770],[480,725]],[[310,240],[300,350]]],rocks:[[615,650,40],[180,870,36]],springs:[[[90,440],[185,415]],[[560,930],[645,895]]],hedges:[[[350,560],[510,540]]],gems:[[115,270],[640,170],[430,880]]},
 {th:2,tee:[215,1000],hole:[610,160],out:[[90,1040],[58,880],[84,700],[60,520],[100,350],[78,200],[150,85],[330,58],[520,82],[660,66],[716,190],[688,360],[706,520],[640,640],[490,672],[404,760],[424,900],[380,1030],[230,1078]],
  lakes:[[395,390,112,72,3]],sand:[[610,440,62,42,5],[165,440,60,46,2]],walls:[[[210,800],[330,770]],[[500,140],[500,260]]],rocks:[[200,240,30]],springs:[[[95,650],[150,580]],[[580,610],[645,560]]],hedges:[[[440,660],[420,530]]],gems:[[130,140],[330,900],[600,300]]},
 {th:3,tee:[380,1000],hole:[380,180],out:[[380,1078],[190,1030],[80,890],[50,700],[80,520],[46,330],[120,140],[280,60],[480,52],[640,130],[710,310],[680,500],[716,690],[680,890],[570,1030]],
  lakes:[[380,570,112,82,2],[145,360,56,62,5]],sand:[[590,480,64,44,3],[250,940,64,40,7]],walls:[[[180,780],[310,820]],[[470,320],[590,350]]],rocks:[[580,650,36]],springs:[[[560,870],[630,800]],[[215,210],[285,155]]],hedges:[[[240,410],[370,390]]],gems:[[120,640],[620,230],[430,750]]},
];
/* ---------- máis campos: contornos feitos á man e pezas colocadas con semente. MAPS leva 4 deseñados + 16 fixos; 'sorpresa' xera infinitos ---------- */
const FL=(p,x=0)=>p.map(q=>[WW-q[0],q[1]]);
// une rectángulos [x0,y0,x1,y1] en casas de 40 e recorta as esquinas en diagonal
function shape(Q,cv=80,cr=40){const U=40,on=(x,y)=>Q.some(q=>x>=q[0]&&x<q[2]&&y>=q[1]&&y<q[3]),E=new Map;for(let y=0;y<28;y++)for(let x=0;x<19;x++)if(on(x,y)){if(!on(x,y-1))E.set(x+','+y,[x+1,y]);if(!on(x+1,y))E.set((x+1)+','+y,[x+1,y+1]);if(!on(x,y+1))E.set((x+1)+','+(y+1),[x,y+1]);if(!on(x-1,y))E.set(x+','+(y+1),[x,y])}
  const P=[];let k=[...E.keys()][0],p=k.split(',').map(Number),s0=k;do{P.push(p);p=E.get(p.join())}while(p.join()!==s0&&P.length<400);
  const V=P.filter((q,i)=>{const a=P[(i+P.length-1)%P.length],b=P[(i+1)%P.length];return(q[0]-a[0])*(b[1]-q[1])!==(q[1]-a[1])*(b[0]-q[0])}),o=[];
  V.forEach((q,i)=>{const a=V[(i+V.length-1)%V.length],b=V[(i+1)%V.length],la=hyp(q[0]-a[0],q[1]-a[1]),lb=hyp(b[0]-q[0],b[1]-q[1]),X=(q[0]-a[0])*(b[1]-q[1])-(q[1]-a[1])*(b[0]-q[0])>0,c=Math.min((X?cv:cr)/U,la/2,lb/2);o.push([q[0]*U-(q[0]-a[0])/la*c*U,q[1]*U-(q[1]-a[1])/la*c*U],[q[0]*U+(b[0]-q[0])/lb*c*U,q[1]*U+(b[1]-q[1])/lb*c*U])});return o.filter((q,i)=>{const b=o[(i+1)%o.length];return hyp(q[0]-b[0],q[1]-b[1])>1})}
const OUT=[
 {o:shape([[1,1,18,27]],120),t:[380,980],h:[[380,160],[180,200],[580,200]]},
 {o:shape([[1,1,9,27],[1,17,18,27]],80,80),t:[600,940],h:[[200,170]]},
 {o:shape([[10,1,18,27],[1,1,18,11]],80,80),t:[560,980],h:[[170,230]]},
 {o:shape([[1,1,18,10],[5,1,14,27]],80,80),t:[380,980],h:[[170,200],[590,200]]},
 {o:shape([[1,1,18,10],[1,1,9,27],[1,18,18,27]],80,40),t:[600,940],h:[[600,200]]},
 {o:shape([[1,1,8,27],[11,1,18,27],[1,1,18,10]],80,40),t:[180,980],h:[[580,980]]},
 {o:shape([[5,1,14,27],[1,8,18,19]],80,80),t:[380,980],h:[[380,160],[150,520],[610,520]]},
 {o:shape([[1,1,18,8],[1,1,8,17],[1,10,18,17],[11,10,18,27],[1,19,18,27]],80,40),t:[180,940],h:[[600,180]]},
 {o:shape([[1,1,18,10],[5,8,14,20],[1,18,18,27]],80,80),t:[380,980],h:[[180,190],[580,190]]},
 {o:shape([[1,1,18,14],[1,1,9,27]],80,120),t:[200,980],h:[[580,200],[200,170]]},
 {o:shape([[1,1,11,16],[8,11,18,27]],80,80),t:[560,980],h:[[190,180]]},
 {o:shape([[5,1,14,27],[1,15,18,27]],80,80),t:[380,980],h:[[380,160]]},
 {o:shape([[1,1,9,12],[4,8,14,20],[10,16,18,27]],80,80),t:[580,980],h:[[190,180]]},
 {o:shape([[1,1,18,27]],280),t:[380,980],h:[[380,170]]}];
const PLANO=new Set([1220000, 1220061, 1220122]);
const WG=[{g:230,fl:1.55,rg:470},{},{},{},{fr:.5},{g:290,fl:1.25,rg:450},{},{},{fr:1.3},{},{},{bo:1.24}],NW=WG.length,MEST=99; // NW: cantos mundos hai; MEST: partida mesturada
/* Cada campo leva POUCAS pezas e distintas: unha peza estrela (SIG) e unha mestura curta (MIX), escollidas pola semente */
const SIG=['muino','cinta','tramp','tobos'],MIX=[['lake','wall','rock'],['sand','ele','spring'],['lake','sand','bridge'],['arco','spring','rock'],['lake','bridge','wall'],['sand','arco','rock'],['lake','spring','ele'],['sand','bridge','rock'],['lake','arco'],['sand','wall','bridge','spring']];
function gen(seed,th,o,sg,mx){if(sg===9)return trazo(seed,th,o,mx);const R=rng(seed*7919+13),z=R()*OUT.length|0,T=OUT[o??z],hole=T.h[R()*T.h.length|0],s1=SIG[sg??(R()*4|0)],mix=MIX[mx??(R()*MIX.length|0)],M={th,sd:seed,...WG[th],tee:T.t,hole,out:T.o,lakes:[],sand:[],walls:[],rocks:[],springs:[],hedges:[],gems:[],blades:[],slopes:[],tramps:[],tubes:[]},O=T.o,occ=[[...T.t,90],[...hole,62]];
  const edge=(x,y)=>{let m=1e9;for(let i=0;i<O.length;i++){const a=O[i],b=O[(i+1)%O.length];m=Math.min(m,hyp(...sd(x,y,{ax:a[0],ay:a[1],bx:b[0],by:b[1]})))}return m};
  const ok=(P,g)=>P.every(([x,y,r])=>inP(O,x,y)&&edge(x,y)>r+g&&occ.every(o=>hyp(o[0]-x,o[1]-y)>o[2]+r+26));
  const W=38,H2=56,grd=(x0,y0)=>{const F=new Float32Array(W*H2).fill(1e4),Q=[clamp(x0/20|0,0,W-1)+clamp(y0/20|0,0,H2-1)*W];F[Q[0]]=0;for(let q=0;q<Q.length;q++){const i=Q[q],x=i%W,y=i/W|0;for(let a=-1;a<2;a++)for(let b=-1;b<2;b++){const X=x+a,Y=y+b,j=X+Y*W;if(!(a||b)||X<0||Y<0||X>=W||Y>=H2||!inP(O,X*20+10,Y*20+10))continue;const d=F[i]+(a&&b?28:20);if(d<F[j]-1){F[j]=d;Q.push(j)}}}return(x,y)=>F[clamp(x/20|0,0,W-1)+clamp(y/20|0,0,H2-1)*W]},dT=grd(...T.t),dH=grd(...hole),LT0=dT(...hole),via=(x,y,k=1.04)=>dT(x,y)+dH(x,y)<LT0*k+20;
  const add=(n,f)=>{for(let i=0,k=0;k<n&&i<300;i++){const x=70+R()*620,y=110+R()*880;if(f(Math.round(x/2)*2,Math.round(y/2)*2))k++}};
  const line=(x,y,l,a)=>[[x-Math.cos(a)*l/2,y-Math.sin(a)*l/2],[x+Math.cos(a)*l/2,y+Math.sin(a)*l/2]],seg=(q,r)=>{const P=[];for(let j=0;j<q.length-1;j++)for(const u of[0,.33,.66,1])P.push([q[j][0]+(q[j+1][0]-q[j][0])*u,q[j][1]+(q[j+1][1]-q[j][1])*u,r]);return P},I=q=>{const e=o=>Math.round(o/2)*2,A=[e(q[0][0]),e(q[0][1])];return q.map(o=>[A[0]+e(o[0]-q[0][0]),A[1]+e(o[1]-q[0][1])])};
  const put=(L,q,P,g)=>{if(!ok(P,g))return 0;M[L].push(q);occ.push(...P);return 1};
  const F={muino:()=>add(1,(x,y)=>{const l=50+R()*14|0;if(!via(x,y,1.02)||dH(x,y)>330)return 0;return put('blades',[x,y,l,(R()<.5?-1:1)*(2.6+R()*1.2)],[[x,y,l]],16)}),
   cinta:()=>add(1+(R()<.4),(x,y)=>{const v=R()<.65,j=R()<.6?-1:1,w=v?26:52+R()*18|0,h=v?52+R()*18|0:26;if(!via(x,y))return 0;return put('slopes',[x,y,w,h,v?0:(R()<.5?-1:1),v?j:0],v?[[x,y-h+24,28],[x,y,28],[x,y+h-24,28]]:[[x-w+24,y,28],[x,y,28],[x+w-24,y,28]],12)}),
   tramp:()=>add(2,(x,y)=>via(x,y,1.06)&&dH(x,y)>150&&put('tramps',[x,y],[[x,y,20]],26)),
   tobos:()=>{const c=[];for(let i=0;i<400&&c.length<2;i++){const x=80+R()*600|0,y=110+R()*860|0;if((c.length||via(x,y)&&dT(x,y)<LT0*.6)&&ok([[x,y,20]],24)&&(!c.length||hyp(c[0][0]-x,c[0][1]-y)>330)){c.push([x,y])}}if(c.length>1){M.tubes.push([...c[0],...c[1]]);occ.push([...c[0],20],[...c[1],20])}},
   lake:()=>add(1,(x,y)=>{const rx=66+R()*52|0,ry=50+R()*34|0;return put('lakes',[x,y,rx,ry,R()*9|0],[[x,y,rx*1.05]],14)}),
   sand:()=>add(1,(x,y)=>{const rx=58+R()*34|0,ry=42+R()*20|0;return put('sand',[x,y,rx,ry,R()*9|0],[[x,y,rx]],8)}),
   wall:()=>add(1,(x,y)=>{const q=line(x,y,110+R()*60,(R()*4|0)*Math.PI/4);return put('walls',I(q),seg(q,12),34)}),
   ele:()=>add(1,(x,y)=>{const a=(R()*8|0)*Math.PI/4,l=62+R()*26,q=[[x+Math.cos(a)*l,y+Math.sin(a)*l],[x,y],[x-Math.sin(a)*l,y+Math.cos(a)*l]];return put('walls',I(q),seg(q,12),34)}),
   arco:()=>add(1,(x,y)=>{const a=(R()*4|0)*Math.PI/2,C=Math.cos(a),D=Math.sin(a),q=[[-64,-30],[-64,10],[-30,44],[30,44],[64,10],[64,-30]].map(([u,v])=>[x+u*C-v*D,y+u*D+v*C]);return put('walls',I(q),[...seg(q,12),[x,y,20]],30)}),
   spring:()=>add(1,(x,y)=>{const q=line(x,y,84+R()*30,(R()*4|0)*Math.PI/4);return put('springs',I(q),seg(q,12),30)}),
   rock:()=>add(1+(R()<.4),(x,y)=>{const r=24+R()*14|0;return put('rocks',[x,y,r],[[x,y,r]],32)}),
   bridge:()=>add(1,(x,y)=>{const q=line(x,y,120+R()*30,(R()*4|0)*Math.PI/4),d=[q[1][0]-q[0][0],q[1][1]-q[0][1]].map(v=>v/hyp(q[1][0]-q[0][0],q[1][1]-q[0][1])*50);return put('hedges',I(q),[...seg(q,30),[q[0][0]-d[0],q[0][1]-d[1],18],[q[1][0]+d[0],q[1][1]+d[1],18]],6)})};
  F[s1]();for(const k of mix)F[k]();add(2,(x,y)=>hyp(x-T.t[0],y-T.t[1])<170?0:put('gems',[x,y],[[x,y,14]],16));
  /* relevo: lombas, pozas e cristas; a primeira, sempre no camiño. A miúdo o burato está enriba dunha lomba ou no fondo dunha poza */
  M.hills=[];if(!PLANO.has(seed)){const libre=(x,y)=>occ.slice(2).reduce((m,o)=>Math.min(m,hyp(o[0]-x,o[1]-y)-o[2]),1e9),sg=R();if(sg<.3)M.hills.push([...hole,96,84,20+R()*8|0,0]);else if(sg<.5)M.hills.push([...hole,104,90,-(20+R()*8)|0,0]);
   const n=2+(R()<.65)+(R()<.3);let k=0;for(let i=0;i<500&&k<n;i++){const x=80+R()*600|0,y=100+R()*880|0,q=R(),lim=i<220?52:i<380?34:20;if(!inP(O,x,y)||edge(x,y)<62||libre(x,y)<lim||hyp(x-T.t[0],y-T.t[1])<120||hyp(x-hole[0],y-hole[1])<(sg<.5?150:95)||M.hills.some(h=>hyp(h[0]-x,h[1]-y)<(h[2]+h[3])*.5+58)||!k&&!via(x,y,1.08))continue;
    M.hills.push(q<.48?[x,y,88+R()*38|0,80+R()*32|0,34+R()*16|0,0]:q<.76?[x,y,88+R()*36|0,78+R()*28|0,-(30+R()*12)|0,0]:[x,y,150+R()*40|0,58+R()*14|0,30+R()*12|0,(R()*4|0)*Math.PI/4]);k++}}
  return M}
/*CAMPOS*/
const FIX=/*DATOS:mapas*/[];
MAPS.length=0;for(const q of FIX)MAPS.push(gen(...q));

/*END*/
/* ---------- textos: gl, ca, eu, es ---------- */
const LG=['gl','ca','eu','es'];
const T={
goal:['Todos planeades en segredo e todo sae á vez: as bólas e o burato. Tiras… ou gastas un comodín para mover o burato?','Tots planegeu en secret i tot surt alhora: les boles i el forat. Tires… o gastes un comodí per moure el forat?','Denok ezkutuan planifikatu eta dena batera ateratzen da: bolak eta zuloa. Bota… ala komodin bat gastatu zuloa mugitzeko?','Todos planeáis en secreto y todo sale a la vez: las bolas y el hoyo. ¿Tiras… o gastas un comodín para mover el hoyo?'],
 elt:['Que hai no campo','Què hi ha al camp','Zer dago zelaian','Qué hay en el campo'],
 el:[{muro:['Muro','Detén o que vai polo chan. Polo aire pásase por riba.'],mole:['','Non se pode pasar por riba nin polo aire: hai que rodealo.'],garda:['','Vai e vén mentres se move todo. Espéralle ou pásalle moi por riba.'],pino:['','A bóla que o toca sae rebotada con forza.'],disco:['','Leva a bóla arredor e bótaa fóra. Apunta contando co xiro.'],porta:['','Abre e pecha mentres se move todo. Pechada, non se pasa.'],pasa:['Pasarela','O único paso seco. Se te saes dela, á auga!'],rebote:['Rebote','Devolve a bóla con máis forza.'],bunker:['Búnker','Frea a bóla, e tirar desde dentro quita forza.'],charco:['Charco','A bóla volve onde estaba. O burato baléirao ao pasar.'],paso:['Ponte','O burato pasa por debaixo, por onde queira. A bóla, por riba.'],muino:['Muíño','Xira cando sae todo e dálles unha labazada ás bólas que pasan rodando ou baixas.'],cinta:['Cinta','Leva a bóla que roda cara a onde apuntan as frechas.'],tramp:['Trampolín','A bóla que o pisa rodando sae polo aire.'],tobos:['Tobos','A bóla entra por un e sae polo outro.'],relevo:['Relevo','Lombas e pozas: a bóla e o burato tiran sempre cara abaixo. Os puntiños sinalan a costa.'],extra:['Comodín','Cólleo coa bóla: un movemento de burato máis.']},
 {muro:['Mur','Atura el que va per terra. Per l’aire s’hi passa per sobre.'],mole:['','No s’hi pot passar ni per l’aire: cal envoltar-lo.'],garda:['','Va i ve mentre tot es mou. Espera’l o passa-hi molt per sobre.'],pino:['','La bola que el toca surt rebotada amb força.'],disco:['','Fa girar la bola i la llança fora. Apunta comptant amb el gir.'],porta:['','S’obre i es tanca mentre tot es mou. Tancada, no s’hi passa.'],pasa:['Passarel·la','L’únic pas sec. Si te’n surts, a l’aigua!'],rebote:['Rebot','Torna la bola amb més força.'],bunker:['Búnquer','Frena la bola, i tirar des de dins treu força.'],charco:['Toll','La bola torna on era. El forat el buida en passar.'],paso:['Pont','El forat passa per sota, per on vulgui. La bola, per sobre.'],muino:['Molí','Gira quan tot surt i clava una bufetada a les boles que passen rodant o baixes.'],cinta:['Cinta','Porta la bola que roda cap on apunten les fletxes.'],tramp:['Trampolí','La bola que el trepitja rodant surt per l’aire.'],tobos:['Caus','La bola entra per un i surt per l’altre.'],relevo:['Relleu','Turons i clots: la bola i el forat sempre tiren cap avall. Els puntets assenyalen el pendent.'],extra:['Comodí','Agafa’l amb la bola: un moviment de forat més.']},
 {muro:['Horma','Lurretik doana gelditzen du. Airetik gainetik pasatzen da.'],mole:['','Ezin da gainetik pasatu, ezta airetik ere: inguratu egin behar da.'],garda:['','Dena mugitzen den bitartean joan-etorrian dabil. Itxaron edo oso goitik pasatu.'],pino:['','Ukitzen duen bola indarrez errebotatzen da.'],disco:['','Bola biraka eraman eta kanpora botatzen du. Kontuan hartu bira.'],porta:['','Dena mugitzen den bitartean ireki eta itxi egiten da. Itxita, ezin da pasatu.'],pasa:['Pasabidea','Pasabide lehor bakarra. Ateratzen bazara, uretara!'],rebote:['Errebotea','Bola indar handiagoz itzultzen du.'],bunker:['Bunkerra','Bola balaztatzen du, eta barrutik botatzean indarra galtzen da.'],charco:['Putzua','Bola lehengo tokira itzultzen da. Zuloak hustu egiten du.'],paso:['Zubia','Zuloa azpitik pasatzen da, nahi duen lekutik. Bola, gainetik.'],muino:['Errota','Dena mugitzean biratzen du, eta lurretik edo baxu doazen bolak jotzen ditu.'],cinta:['Zinta','Lurretik doan bola gezien norabidean eramaten du.'],tramp:['Tranpolina','Lurretik zapaltzen duen bola airera doa.'],tobos:['Gordelekuak','Bola batetik sartu eta bestetik ateratzen da.'],relevo:['Erliebea','Muinoak eta zuloguneak: bolak eta zuloak beti beherantz egiten dute. Puntutxoek malda erakusten dute.'],extra:['Komodina','Hartu bolarekin: zuloa beste behin mugitzeko.']},
 {muro:['Muro','Detiene lo que va por el suelo. Por el aire se pasa por encima.'],mole:['','No se puede pasar por encima ni por el aire: hay que rodearlo.'],garda:['','Va y viene mientras se mueve todo. Espérale o pásale muy por encima.'],pino:['','La bola que lo toca sale rebotada con fuerza.'],disco:['','Lleva la bola alrededor y la echa fuera. Apunta contando con el giro.'],porta:['','Se abre y se cierra mientras se mueve todo. Cerrada, no se pasa.'],pasa:['Pasarela','El único paso seco. Si te sales, ¡al agua!'],rebote:['Rebote','Devuelve la bola con más fuerza.'],bunker:['Búnker','Frena la bola, y tirar desde dentro quita fuerza.'],charco:['Charco','La bola vuelve donde estaba. El hoyo lo vacía al pasar.'],paso:['Puente','El hoyo pasa por debajo, por donde quiera. La bola, por encima.'],muino:['Molino','Gira cuando sale todo y da un manotazo a las bolas que pasan rodando o bajas.'],cinta:['Cinta','Lleva la bola que rueda hacia donde apuntan las flechas.'],tramp:['Trampolín','La bola que lo pisa rodando sale por el aire.'],tobos:['Madrigueras','La bola entra por una y sale por la otra.'],relevo:['Relieve','Lomas y hoyas: la bola y el hoyo tiran siempre cuesta abajo. Los puntitos señalan la pendiente.'],extra:['Comodín','Cógelo con la bola: un movimiento de hoyo más.']}],
 cards:[{vento:['Brisa','Só empurra as bólas que van polo aire'],vendaval:['Vendaval','Empurra todas as bólas, tamén as que rodan'],fame:['Burato famento','Esta rolda ten a boca enorme'],iman:['Burato imán','Atrae as bólas que rodan preto'],goma:['Todo de goma','Rebota e roda moito máis'],balde:['Comodín de balde','Mover o burato non gasta nada'],ouro:['Rolda de ouro','Meter a bóla vale o dobre']},
 {vento:['Brisa','Només empeny les boles que van per l’aire'],vendaval:['Vendaval','Empeny totes les boles, també les que roden'],fame:['Forat famolenc','Aquesta ronda té la boca enorme'],iman:['Forat imant','Atrau les boles que roden a prop'],goma:['Tot de goma','Rebota i roda molt més'],balde:['Comodí de franc','Moure el forat no gasta res'],ouro:['Ronda d’or','Ficar la bola val el doble']},
 {vento:['Haize arina','Airean doazen bolak bakarrik bultzatzen ditu'],vendaval:['Haizete','Bola guztiak bultzatzen ditu, baita biraka doazenak ere'],fame:['Zulo gosetia','Txanda honetan aho izugarria du'],iman:['Zulo imana','Gertu dabiltzan bolak erakartzen ditu'],goma:['Dena gomazkoa','Askoz gehiago errebotatzen eta biratzen du'],balde:['Komodina doan','Zuloa mugitzeak ez du ezer gastatzen'],ouro:['Urrezko txanda','Bola sartzeak bikoitza balio du']},
 {vento:['Brisa','Solo empuja las bolas que van por el aire'],vendaval:['Vendaval','Empuja todas las bolas, también las que ruedan'],fame:['Hoyo hambriento','Esta ronda tiene la boca enorme'],iman:['Hoyo imán','Atrae las bolas que ruedan cerca'],goma:['Todo de goma','Rebota y rueda mucho más'],balde:['Comodín gratis','Mover el hoyo no gasta nada'],ouro:['Ronda de oro','Meter la bola vale el doble']}],
 plus:['+1 comodín','+1 comodí','+1 komodin','+1 comodín'],
 play:['Xogar','Jugar','Jolastu','Jugar'],how:['Como vai','Com va','Nola doa','Cómo va'],who:['Quen xoga?','Qui juga?','Nork jokatuko du?','¿Quién juega?'],back:['Volver','Tornar','Itzuli','Volver'],go:['Imos!','Som-hi!','Goazen!','¡Vamos!'],
 kinds:[['Persoa','Máquina','Ninguén'],['Persona','Màquina','Ningú'],['Pertsona','Makina','Inor ez'],['Persona','Máquina','Nadie']],pl:['Xogador','Jugador','Jokalari','Jugador'],fields:['Campos','Camps','Zelaiak','Campos'],
 bots:[['Toupa','Raposo','Curuxa','Lontra'],['Talp','Guineu','Òliba','Llúdriga'],['Sator','Azeri','Hontza','Igaraba'],['Topo','Zorro','Lechuza','Nutria']],
 maps:[['Lúa','Merenda','Illa','Volcán','Xeo','Mar','Concerto','Ánimas','Deserto','Verbena','Castelo','Recreativa'],['Lluna','Berenar','Illa','Volcà','Gel','Mar','Concert','Ànimes','Desert','Revetlla','Castell','Recreativa'],['Ilargia','Askaria','Uhartea','Sumendia','Izotza','Itsasoa','Kontzertua','Arimak','Basamortua','Berbena','Gaztelua','Jokoak'],['Luna','Merienda','Isla','Volcán','Hielo','Mar','Concierto','Ánimas','Desierto','Verbena','Castillo','Recreativa']],tra:[['A bóla voa máis','','','','A bóla esvara máis','A bóla cae amodo','','','A bóla roda menos','','','A bóla rebota máis'],['La bola vola més','','','','La bola rellisca més','La bola cau a poc a poc','','','La bola roda menys','','','La bola rebota més'],['Bola gehiago hegan','','','','Bola gehiago irristatzen da','Bola astiro erortzen da','','','Bolak gutxiago biratzen du','','','Bolak gehiago errebotatzen du'],['La bola vuela más','','','','La bola resbala más','La bola cae despacio','','','La bola rueda menos','','','La bola rebota más']],
 clubs:[['Madeira','Ferro','Putt','Burato'],['Fusta','Ferro','Putt','Forat'],['Zura','Burdina','Putt','Zuloa'],['Madera','Hierro','Putt','Hoyo']],
 ready:['Listo!','Llest!','Prest!','¡Listo!'],round:['Rolda','Ronda','Txanda','Ronda'],field:['Campo','Camp','Zelaia','Campo'],
 pass:[n=>'Pásalle o móbil a '+n,n=>'Passa el mòbil a '+n,n=>'Eman mugikorra: '+n,n=>'Pásale el móvil a '+n],passP:['Que ninguén mire o que planea!','Que ningú miri què planeja!','Inork ez begiratu zer planifikatzen duen!','¡Que nadie mire lo que planea!'],me:['Son eu!','Soc jo!','Ni naiz!','¡Soy yo!'],
 tip1:['Arrastra cara atrás para apuntar. Podes repetilo ata premer «Listo!»','Arrossega enrere per apuntar. Pots repetir-ho fins a prémer «Llest!»','Arrastatu atzera apuntatzeko. Errepika dezakezu «Prest!» sakatu arte','Arrastra hacia atrás para apuntar. Puedes repetirlo hasta pulsar «¡Listo!»'],
 tipH:['Desliza cara a onde queres empurralo. Esta rolda a túa bóla queda quieta','Llisca cap on vols empènyer-lo. Aquesta ronda la teva bola es queda quieta','Irristatu bultzatu nahi duzun aldera. Txanda honetan zure bola geldi','Desliza hacia donde quieres empujarlo. Esta ronda tu bola se queda quieta'],
 noC:['Xa non che quedan comodíns neste campo','Ja no et queden comodins en aquest camp','Ez zaizu komodinik geratzen zelai honetan','Ya no te quedan comodines en este campo'],
 think:['Agardando os demais…','Esperant els altres…','Besteen zain…','Esperando a los demás…'],
 moves:['Móvese o burato!','Es mou el forat!','Zuloa mugitu da!','¡Se mueve el hoyo!'],sums:[n=>'Suman! Vai ×'+n,n=>'Sumen! Va ×'+n,n=>'Batu dira! ×'+n,n=>'¡Suman! Va ×'+n],nul:['Anúlanse!','S’anul·len!','Deuseztatu dira!','¡Se anulan!'],mix:['Tiran cada un para un lado!','Cadascú estira cap a un costat!','Bakoitzak alde batera!','¡Cada uno tira para un lado!'],mixW:['Mestura','Barreja','Nahasia','Mezcla'],hole8:['Escolle dirección','Tria direcció','Aukeratu norabidea','Elige dirección'],fire:['Fóra bólas!','Boles fora!','Bolak kanpora!','¡Bolas fuera!'],rk:['Clasificación','Classificació','Sailkapena','Clasificación'],final:['Ver o podio','Veure el podi','Podiuma ikusi','Ver el podio'],wins:['Vitorias','Victòries','Garaipenak','Victorias'],cells:['Puntos de cada campo. En amarelo, cando a meteu','Punts de cada camp. En groc, quan l’ha ficada','Zelai bakoitzeko puntuak. Horiz, sartu duenean','Puntos de cada campo. En amarillo, cuando la metió'],water:['Chof!','Xof!','Plaust!','¡Chof!'],
 inn:[n=>'Dentro'+(n?', '+n:'')+'!',n=>'A dins'+(n?', '+n:'')+'!',n=>'Barrura'+(n?', '+n:'')+'!',n=>'¡Dentro'+(n?', '+n:'')+'!'],many:['Entran varias!','N’entren unes quantes!','Bat baino gehiago sartu dira!','¡Entran varias!'],near:[n=>'Non entrou ningunha. A de '+n+', a máis preto',n=>'No n’ha entrat cap. La de '+n+', la més a prop',n=>'Ez da bat ere sartu. Gertuena: '+n,n=>'No ha entrado ninguna. La de '+n+', la más cerca'],
 tb0:[n=>`Empate total a ${n}: tamén en bólas metidas`,n=>`Empat total a ${n}: també en boles ficades`,n=>`Erabateko berdinketa (${n}): sartutako boletan ere bai`,n=>`Empate total a ${n}: también en bolas metidas`],tb:[(a,n,k,x,y)=>`Empate a ${n}: ${a} vai diante por ${k>1?'entrar máis veces a primeira':'meter máis bólas'} (${x} a ${y})`,(a,n,k,x,y)=>`Empat a ${n}: ${a} va davant per ${k>1?'entrar més cops la primera':'ficar més boles'} (${x} a ${y})`,(a,n,k,x,y)=>`Berdinketa (${n}): ${a} aurretik, ${k>1?'gehiagotan sartu delako lehena':'bola gehiago sartu dituelako'} (${x}-${y})`,(a,n,k,x,y)=>`Empate a ${n}: ${a} va delante por ${k>1?'entrar más veces la primera':'meter más bolas'} (${x} a ${y})`],
 champ:[n=>'Gaña '+n+'!',n=>'Guanya '+n+'!',n=>n+' irabazle!',n=>'¡Gana '+n+'!'],tie:['Empate!','Empat!','Berdinketa!','¡Empate!'],next:['Seguinte campo','Camp següent','Hurrengo zelaia','Siguiente campo'],again:['Revancha','Revenja','Errebantxa','Revancha'],menu:['Menú','Menú','Menua','Menú'],
 cancel:['Cancelar','Cancel·lar','Utzi','Cancelar'],
 nerv:['O burato está nervioso… Alguén vaino mover, ou é unha falsa alarma?','El forat està nerviós… Algú el mourà, o és una falsa alarma?','Zuloa urduri dago… Norbaitek mugituko du, ala alarma faltsua da?','El hoyo está nervioso… ¿Alguien lo va a mover o es una falsa alarma?'],
 rob:['Roubo! +','Robatori! +','Lapurreta! +','¡Robo! +'],robT:[(a,b)=>a+' quitoulle o burato a '+b,(a,b)=>a+' ha pres el forat a '+b,(a,b)=>a+' → '+b+': zuloa lapurtuta',(a,b)=>a+' le ha quitado el hoyo a '+b],y:['e','i','eta','y'],len:['Cámara lenta','Càmera lenta','Kamera geldoa','Cámara lenta'],rep:['Repetición','Repetició','Errepikapena','Repetición'],repS:['Toca para saltar','Toca per saltar','Ukitu saltatzeko','Toca para saltar'],
 help:[['Cada rolda todos planeades en segredo unha soa cousa: tirar a bóla ou gastar un comodín para mover o burato.','Ao rematar, todo sae á vez. O burato traga as bólas que pille polo camiño, tamén as que están quietas!','Mover o burato: só escolles a dirección, e todos os empurróns valen igual. Na mesma dirección suman; en sentido contrario, anúlanse.','Quen move o burato non tira nesa rolda. Tedes 1 comodín por campo; hai máis polo chan.','Roubo: se unha bóla ía entrar e o teu empurrón llo impide, levas 1 punto.','Burato nervioso: treme cando alguén que xa planeou o vai mover… pero ás veces é unha falsa alarma.','Desde a segunda rolda sae unha carta que cambia as regras para todos: vento, imán, goma…','Madeira: lonxe e roda máis. Ferro: máis alto e preciso. Putt: polo chan, para preto.','A primeira bóla en entrar vale 3 puntos; as seguintes da mesma rolda, 2. Se só entra unha, ou ningunha, a máis preta leva 1.','Se hai empate, gaña quen metese máis bólas; despois, quen entrase máis veces a primeira.'],
 ['Cada ronda tots planegeu en secret una sola cosa: tirar la bola o gastar un comodí per moure el forat.','En acabar, tot surt alhora. El forat s’empassa les boles que trobi pel camí, també les que estan quietes!','Moure el forat: només tries la direcció, i totes les empentes valen igual. En la mateixa direcció sumen; en sentit contrari, s’anul·len.','Qui mou el forat no tira aquella ronda. Teniu 1 comodí per camp; n’hi ha més per terra.','Robatori: si una bola anava a entrar i la teva empenta ho impedeix, guanyes 1 punt.','Forat nerviós: tremola quan algú que ja ha planejat el mourà… però de vegades és una falsa alarma.','Des de la segona ronda surt una carta que canvia les regles per a tothom: vent, imant, goma…','Fusta: lluny i roda més. Ferro: més alt i precís. Putt: per terra, de prop.','La primera bola que entra val 3 punts; les següents de la mateixa ronda, 2. Si només n’entra una, o cap, la més propera en guanya 1.','Si hi ha empat, guanya qui hagi ficat més boles; després, qui hagi entrat més cops la primera.'],
 ['Txanda bakoitzean denok ezkutuan gauza bakarra planifikatzen duzue: bola bota edo komodin bat gastatu zuloa mugitzeko.','Amaitzean, dena batera ateratzen da. Zuloak bidean harrapatzen dituen bolak irensten ditu, geldi daudenak ere bai!','Zuloa mugitzea: norabidea bakarrik aukeratzen duzu, eta bultzada guztiek berdin balio dute. Norabide berean batu; kontrakoan, deuseztatu.','Zuloa mugitzen duenak ez du botatzen txanda horretan. Komodin 1 duzue zelaiko; lurrean gehiago daude.','Lapurreta: bola bat sartzera bazihoan eta zure bultzadak eragozten badu, puntu 1 irabazten duzu.','Zulo urduria: dar-dar egiten du planifikatu duen norbaitek mugituko duenean… baina batzuetan alarma faltsua da.','Bigarren txandatik aurrera karta batek denontzat arauak aldatzen ditu: haizea, imana, goma…','Zura: urrun eta gehiago biratzen du. Burdina: altuago eta zehatzago. Putt: lurretik, hurbiletik.','Sartzen den lehen bolak 3 puntu balio du; txanda bereko hurrengoek, 2. Bakarra edo bat ere ez bada sartzen, gertuenak 1.','Berdinketan, bola gehien sartu dituenak irabazten du; gero, gehiagotan lehena sartu denak.'],
 ['Cada ronda todos planeáis en secreto una sola cosa: tirar la bola o gastar un comodín para mover el hoyo.','Al terminar, todo sale a la vez. El hoyo traga las bolas que pille por el camino, ¡también las que están quietas!','Mover el hoyo: solo eliges la dirección, y todos los empujones valen igual. En la misma dirección suman; en sentido contrario, se anulan.','Quien mueve el hoyo no tira en esa ronda. Tenéis 1 comodín por campo; hay más por el suelo.','Robo: si una bola iba a entrar y tu empujón lo impide, te llevas 1 punto.','Hoyo nervioso: tiembla cuando alguien que ya ha planeado lo va a mover… pero a veces es una falsa alarma.','Desde la segunda ronda sale una carta que cambia las reglas para todos: viento, imán, goma…','Madera: lejos y rueda más. Hierro: más alto y preciso. Putt: por el suelo, para cerca.','La primera bola en entrar vale 3 puntos; las siguientes de la misma ronda, 2. Si solo entra una, o ninguna, la más cercana se lleva 1.','Si hay empate, gana quien haya metido más bolas; después, quien haya entrado más veces la primera.']]
};
const FLAGS=['<path fill="#fff" d="M0 0h34v23H0z"/><path stroke="#5aa9e0" stroke-width="6" d="M-2-1.400l38 25.800"/>','<path fill="#fcdd09" d="M0 0h34v23H0z"/><path stroke="#da121a" stroke-width="2.600" d="M0 3.900h34M0 9h34M0 14h34M0 19.100h34"/>','<path fill="#d52b1e" d="M0 0h34v23H0z"/><path stroke="#009b48" stroke-width="3.600" d="M0 0l34 23M34 0L0 23"/><path stroke="#fff" stroke-width="3.600" d="M17 0v23M0 11.500h34"/>','<path fill="#c60b1e" d="M0 0h34v23H0z"/><path fill="#ffc400" d="M0 5.750h34v11.500H0z"/>'].map(x=>`<svg viewBox="0 0 34 23" shape-rendering="crispEdges">${x}</svg>`);
/* ---------- partida ---------- */
const COL=['#ff5d47','#3b86f7','#ffc928','#c65cf0'],COLD=['#b8301f','#1e4fae','#b98400','#7e2ba5'];
const $=i=>document.getElementById(i);
let sv={lg:0,snd:1,set:[{k:0,n:''},{k:1,n:''},{k:1,n:''},{k:2,n:''}],nf:6,mp:99};try{Object.assign(sv,JSON.parse(localStorage.getItem('minigolfo')||'{}'))}catch(e){}
if(!sv.v2){if(sv.mp===4)sv.mp=8;sv.v2=1}
if(!sv.v3){if(sv.mp===8)sv.mp=MEST;sv.v3=1}
const save=()=>{try{localStorage.setItem('minigolfo',JSON.stringify(sv))}catch(e){}},t=k=>T[k][sv.lg];
let push0W=1.7,demo=true,S=null,ph='idle',pls=[],hum=[],nf=3,fi=0,m0=0,rol=1,plans=[],gens=[],hi=0,me=-1,cur=null,drag=null,wait=0,push0=null,card=null,tm=0,eatT=0,blink=2,flagA=0,shake=0,hs=0,msg=null,parts=[],trail=[],tails=[],lk=[],bs=[],fx=[],seen={},ts=[],pv=null;
const cam={x:380,y:900,s:.8};
/* ---------- son ---------- */
let AC=null;const ac=()=>{if(!sv.snd||demo)return null;try{AC=AC||new(window.AudioContext||window.webkitAudioContext)();if(AC.state==='suspended')AC.resume()}catch(e){}return AC};
function tone(f,d,type='sine',v=.2,to=f,at=0){const a=ac();if(!a)return;const o=a.createOscillator(),g=a.createGain(),n=a.currentTime+at;o.type=type;o.frequency.setValueAtTime(f,n);o.frequency.exponentialRampToValueAtTime(Math.max(20,to),n+d);g.gain.setValueAtTime(0,n);g.gain.linearRampToValueAtTime(v,n+.006);g.gain.exponentialRampToValueAtTime(.0006,n+d);o.connect(g).connect(a.destination);o.start(n);o.stop(n+d+.02)}
let NB;function noise(d,f,v=.2,q=1,to=f){const a=ac();if(!a)return;if(!NB){NB=a.createBuffer(1,a.sampleRate,a.sampleRate);const c=NB.getChannelData(0);for(let i=0;i<c.length;i++)c[i]=Math.random()*2-1}const s=a.createBufferSource(),b=a.createBiquadFilter(),g=a.createGain(),n=a.currentTime;s.buffer=NB;s.loop=true;b.type='bandpass';b.Q.value=q;b.frequency.setValueAtTime(f,n);b.frequency.exponentialRampToValueAtTime(to,n+d);g.gain.setValueAtTime(v,n);g.gain.exponentialRampToValueAtTime(.0006,n+d);s.connect(b).connect(g).connect(a.destination);s.start(n);s.stop(n+d)}
const FX={lenta:()=>{tone(420,.5,'sine',.3,70);noise(.45,1400,.2,.7,160)},volve:()=>{tone(90,.16,'sine',.22,420);noise(.14,300,.14,.7,1800)},repe:()=>{tone(300,.22,'triangle',.18,900);noise(.2,1800,.12)},roubo:()=>{[523,415,349].forEach((f,i)=>tone(f,.13,'square',.08,f,i*.1));tone(988,.35,'triangle',.22,1319,.34)},nerv:()=>{for(let i=0;i<5;i++)tone(210+i%2*50,.05,'triangle',.16,190,i*.06)},gem:()=>{tone(880,.09,'triangle',.22);tone(1319,.2,'triangle',.22,1319,.1)},push:()=>{tone(170,.3,'sine',.4,90);tone(260,.25,'sine',.25,140,.15)},slam:()=>{tone(1200,.16,'triangle',.25,220)},cancel:()=>tone(420,.1,'sine',.18,260),shut:()=>{tone(300,.07,'square',.1,140);noise(.06,900,.25)},go:()=>{tone(784,.35,'triangle',.25);tone(1047,.35,'triangle',.18)},caught:()=>{tone(640,.13,'sine',.35,130);tone(120,.25,'sawtooth',.13,64,.16);[659,784,988].forEach((f,i)=>tone(f,.12,'triangle',.2,f,.05+i*.07))},tiro:p=>{tone(900+500*p,.07,'triangle',.25+.2*p,500);noise(.04,3000,.2*p+.05)},alto:p=>{tone(1000,.06,'triangle',.4,500);noise(.45,900,.12,1,2600)},asubio:()=>{for(let i=0;i<3;i++)tone(1900,.09,'sine',.16,2500,i*.1);tone(2300,.3,'sine',.16,1500,.32);noise(.8,420,.25,1.2,200)},boca:()=>{tone(90,.5,'sawtooth',.14,260);tone(260,.3,'sine',.25,520,.2)},
 hit:h=>tone(420+Math.random()*120,.07,'triangle',clamp(h/900,.04,.3),260),ball:h=>{tone(1500,.05,'sine',clamp(h/500,.08,.35),1200);tone(760,.06,'triangle',.12,600)},leaf:h=>noise(.16,2600,clamp(h/900,.05,.25),.7,1200),clang:()=>{tone(620,.3,'square',.05,600);tone(931,.25,'sine',.08,920)},bump:()=>tone(300,.18,'sine',.3,760),land:v=>tone(200,.08,'sine',clamp(v/500,.05,.35),90),
 splash:()=>{noise(.5,900,.4,.6,300);tone(500,.25,'sine',.15,120)},drain:()=>{for(let i=0;i<7;i++)tone(240-i*14,.1,'sine',.22,420-i*20,i*.13)},eat:()=>{tone(320,.13,'sine',.3,110);noise(.08,1500,.2)},tube:()=>{tone(260,.22,'sine',.3,900)},gem:()=>{tone(880,.09,'triangle',.22);tone(1175,.09,'triangle',.22,1175,.08);tone(1319,.2,'triangle',.22,1319,.16)},boo:()=>{tone(520,.12,'square',.09,1400);tone(1400,.3,'square',.07,500,.12)},turn:()=>{tone(587,.09,'triangle',.18);tone(784,.16,'triangle',.18,784,.1)},tick:()=>tone(1000,.04,'square',.06),
 win:()=>{tone(640,.16,'sine',.35,130);tone(105,.32,'sawtooth',.13,62,.34);[523,587,659,784,880,1047].forEach((f,i)=>tone(f,i>4?.45:.13,'triangle',.18,f,.72+i*.09))}};

/* ---------- PIXEL ART ----------
   ESTILO: 16 bits. 1 píxel de arte = 2 unidades do mundo. Todo se debuxa nun lenzo pequeno e amplíase sen suavizar.
   Paleta pechada por mundo (TEMAS), contorno escuro OL de 1 px nos obxectos, luz arriba-esquerda, sombra plana abaixo-dereita, sen tramas nin degradados.
   LINGUAXE FIXA: muro = material do mundo · rebote = raias branco/vermello · trampolín = azul con frecha amarela · cinta = gris con frechas brancas ·
   muíño = aspa branca e laranxa · tobo = boca violeta (por parellas) · búnker = area rastrillada · charco = líquido · ponte = teito sobre patas · comodín = moeda con ollos. */
const PX=2,PD=150,BW=(WW+2*PD)/PX,BH=(WH+2*PD)/PX,OL='#21152f',A=v=>(v+PD)/PX,Ai=v=>Math.round((v+PD)/PX);
const TEMAS=[ // lúa, merenda, illa, volcán
 {g1:'#b3b5d1',g2:'#a7a9c8',gd:'#8d8fb3',gl:'#ccceE2',sh:'#8385aa',gr:'#c9cbe0',gr2:'#bec0d8',top:'#f0a050',lt:'#ffd08c',dk:'#c8743a',sd:'#8a4630',out:'#14132f',soil:'#4a4a70',soil2:'#7476a0',lk:'#38c98f',lkl:'#b8ffd8',lkd:'#1f8f72',roof:'#3f78e0',roofl:'#8fc0ff',roofd:'#2a4fa8',bits:['#38c98f','#b8ffd8','#ffffff']},
 {g1:'#fff0dc',g2:'#f9c4b0',gd:'#ec9484',gl:'#ffffff',sh:'#d8a797',gr:'#ffffff',gr2:'#f3ece4',top:'#8f5632',lt:'#c08250',dk:'#6b3c20',sd:'#48240f',out:'#b27e4b',soil:'#6e3c20',soil2:'#b87c4c',lk:'#f59a2c',lkl:'#ffe39a',lkd:'#c8701c',roof:'#e2a052',roofl:'#ffd896',roofd:'#a8662a',bits:['#f59a2c','#ffe39a','#ffffff']},
 {g1:'#7ed05e',g2:'#6fc254',gd:'#4c9f48',gl:'#b0ea86',sh:'#4f9a4c',gr:'#a6e57e',gr2:'#98da72',top:'#efe2c0',lt:'#fffaea',dk:'#c8b68c',sd:'#94805a',out:'#2196c8',soil:'#5a3622',soil2:'#96623a',lk:'#2f9ee0',lkl:'#d8f6ff',lkd:'#1f6fb4',roof:'#4cae4c',roofl:'#98e070',roofd:'#2c7440',bits:['#2f9ee0','#d8f6ff','#ffffff']},
 {g1:'#93878f',g2:'#877b85',gd:'#6c616e',gl:'#aea2a8',sh:'#63586a',gr:'#a89ca0',gr2:'#9d9196',top:'#665e74',lt:'#9890aa',dk:'#4a4358',sd:'#2f293c',out:'#c8381c',soil:'#33262c',soil2:'#5a474c',lk:'#ff7a1c',lkl:'#ffe05a',lkd:'#c8381c',roof:'#58b04c',roofl:'#b0e878',roofd:'#2f7a40',bits:['#ff7a1c','#ffe05a','#c8381c']}];
const K32={},K=h=>K32[h]??(K32[h]=(255<<24|parseInt(h.slice(5,7),16)<<16|parseInt(h.slice(3,5),16)<<8|parseInt(h.slice(1,3),16))>>>0);
// lenzo de píxeles con orixe propia (ox,oy en píxeles de arte do mundo)
class Buf{constructor(w,h,ox=0,oy=0){this.w=w;this.h=h;this.ox=ox;this.oy=oy;this.d=new Uint32Array(w*h)}
 set(x,y,c){x-=this.ox;y-=this.oy;if(x>=0&&y>=0&&x<this.w&&y<this.h)this.d[y*this.w+x]=K(c)}
 get(x,y){x-=this.ox;y-=this.oy;return x>=0&&y>=0&&x<this.w&&y<this.h?this.d[y*this.w+x]:0}
 r(x,y,w,h,c){for(let j=0;j<h;j++)for(let i=0;i<w;i++)this.set(x+i,y+j,c)}
 cv(){const e=document.createElement('canvas');e.width=this.w;e.height=this.h;e.getContext('2d').putImageData(new ImageData(new Uint8ClampedArray(this.d.buffer),this.w,this.h),0,0);return e}
 // contorno de 1 px arredor de todo o debuxado
 edge(c=OL){const s=this.d.slice(),k=K(c),w=this.w;for(let y=0;y<this.h;y++)for(let x=0;x<w;x++){const i=y*w+x;if(s[i])continue;if(x&&s[i-1]||x<w-1&&s[i+1]||y&&s[i-w]||y<this.h-1&&s[i+w])this.d[i]=k}return this}
 on(b){for(let y=0;y<this.h;y++)for(let x=0;x<this.w;x++){const v=this.d[y*this.w+x];if(v){const X=x+this.ox-b.ox,Y=y+this.oy-b.oy;if(X>=0&&Y>=0&&X<b.w&&Y<b.h)b.d[Y*b.w+X]=v}}}}
const h2=(x,y,s=0)=>{let n=Math.imul(x|0,374761393)+Math.imul(y|0,668265263)+Math.imul(s,1274126177);n=Math.imul(n^n>>>13,1274126177);return((n^n>>>16)>>>0)/4294967296};
const vn=(x,y,s)=>{const X=Math.floor(x),Y=Math.floor(y),q=t=>t*t*(3-2*t),u=q(x-X),v=q(y-Y),a=h2(X,Y,s),b=h2(X+1,Y,s),c=h2(X,Y+1,s),d=h2(X+1,Y+1,s);return(a+(b-a)*u)*(1-v)+(c+(d-c)*u)*v},fb=(x,y,s)=>vn(x,y,s)*.65+vn(x*2.1,y*2.1,s+7)*.35;
/* primitivas sen suavizado: valen para Buf e para o lenzo dinámico (calquera cousa con .r) */
const pDisc=(g,cx,cy,rx,ry,c)=>{for(let y=Math.ceil(cy-ry);y<=cy+ry;y++){const w=rx*Math.sqrt(Math.max(0,1-((y-cy)/(ry+.01))**2)),a=Math.round(cx-w),b=Math.round(cx+w);g.r(a,y,b-a+1,1,c)}};
const pLine=(g,x,y,X,Y,w,c)=>{const n=Math.max(1,Math.ceil(Math.max(Math.abs(X-x),Math.abs(Y-y)))),o=(w-1)/2;for(let i=0;i<=n;i++)g.r(Math.round(x+(X-x)*i/n-o),Math.round(y+(Y-y)*i/n-o),w,w,c)};
const pRing=(g,cx,cy,rx,ry,w,c,ds=0,ph=0)=>{cx=Math.round(cx);cy=Math.round(cy);rx+=.2;ry+=.2;const n=Math.ceil(TAU*Math.max(rx,ry)*1.3),S=new Set();for(let i=0;i<n;i++){if(ds&&(i/n*ds+ph)%1<.4)continue;const a=i/n*TAU,x=Math.round(cx+Math.cos(a)*rx),y=Math.round(cy+Math.sin(a)*ry),k=x*4096+y;if(!S.has(k)){S.add(k);g.r(x,y,w,w,c)}}};
const pPoly=(g,P,c)=>{let a=1e9,b=-1e9;for(const p of P){a=Math.min(a,p[1]);b=Math.max(b,p[1])}for(let y=Math.floor(a);y<=b;y++){const X=[],Y=y+.5;for(let i=0,j=P.length-1;i<P.length;j=i++){const p=P[i],q=P[j];if(p[1]>Y!==q[1]>Y)X.push((q[0]-p[0])*(Y-p[1])/(q[1]-p[1])+p[0])}X.sort((m,n)=>m-n);for(let i=0;i+1<X.length;i+=2){const m=Math.round(X[i]),n=Math.round(X[i+1]);if(n>m)g.r(m,y,n-m,1,c)}}};
const pSpr=(g,x,y,rows,pal)=>rows.forEach((r,j)=>[...r].forEach((k,i)=>pal[k]&&g.r(x+i,y+j,1,1,pal[k])));
// zona = máscara de píxeles dunha forma do mundo
function area(b,f){const x=Math.floor(A(b[0]))-1,y=Math.floor(A(b[1]))-1,w=Math.ceil(A(b[2]))+2-x,h=Math.ceil(A(b[3]))+2-y,m=new Uint8Array(w*h);for(let j=0;j<h;j++)for(let i=0;i<w;i++)m[j*w+i]=f((x+i+.5)*PX-PD,(y+j+.5)*PX-PD)?1:0;return{x,y,w,h,m,at:(X,Y)=>X>=x&&Y>=y&&X<x+w&&Y<y+h?m[(Y-y)*w+X-x]:0,each(F){for(let j=0;j<h;j++)for(let i=0;i<w;i++)if(m[j*w+i])F(x+i,y+j)}}}
const segs=q=>q.slice(1).map((b,i)=>({ax:q[i][0],ay:q[i][1],bx:b[0],by:b[1]})),near=(S,x,y)=>{let m=1e9;for(const c of S)m=Math.min(m,hyp(...sd(x,y,c)));return m};
const caps=(q,r)=>{const S=segs(q),b=box(q);return area([b[0]-r,b[1]-r,b[2]+r,b[3]+r],(x,y)=>near(S,x,y)<r)},polyA=p=>area(box(p),(x,y)=>inP(p,x,y));
// volume: contorno, fronte e cara de arriba con canto iluminado
function vol(g,a,h,C,top){a.each((x,y)=>{for(let k=0;k<=h;k++)for(const[i,j]of[[0,0],[1,0],[-1,0],[0,1],[0,-1]])g.set(x+i,y+j-k,OL)});a.each((x,y)=>{for(let k=0;k<h;k++)g.set(x,y-k,C.sd)});a.each((x,y)=>{if(!a.at(x,y+1))for(let k=1;k<h;k++)g.set(x,y-k,k>h/2?C.dk:C.sd)});a.each((x,y)=>g.set(x,y-h,top&&top(x,y)||(!a.at(x,y-1)||!a.at(x-1,y)&&!a.at(x,y-2)?C.lt:!a.at(x,y+1)||!a.at(x+1,y)?C.dk:C.top)))}
const small=(b,m,f)=>{const x=Math.floor(A(b[0]))-m,y=Math.floor(A(b[1]))-m,g=new Buf(Math.ceil(A(b[2]))+m-x,Math.ceil(A(b[3]))+m-y,x,y);f(g);return{c:g.cv(),x,y}};

/* ---- pezas ---- */
const REB={top:'#ffffff',lt:'#ffffff',dk:'#c9c2d4',sd:'#8e1f38'};
function springP(q){const a=caps(q,9.5),s=segs(q)[0],l=hyp(s.bx-s.ax,s.by-s.ay);return small([...box(q)].map((v,i)=>v+(i<2?-12:12)),9,g=>vol(g,a,5,REB,(x,y)=>{const u=(((x+.5)*PX-PD-s.ax)*(s.bx-s.ax)+((y+.5)*PX-PD-s.ay)*(s.by-s.ay))/l,red=(Math.floor((u+40)/11))%2,e=!a.at(x,y-1);return red?(e?'#ff8a80':!a.at(x,y+1)?'#b32a40':'#ea4455'):(e?'#ffffff':!a.at(x,y+1)?'#c9c2d4':'#f6f2fa')}))}
function sandP(g,q,th=2){const Z=SAN[th]||['#a87838','#c89850','#dcb468','#fff0b8','#f2d48c','#fff6d0'];const a=polyA(q.p),D=new Map,k=(x,y)=>x*4096+y;let f=[];a.each((x,y)=>{if(!a.at(x-1,y)||!a.at(x+1,y)||!a.at(x,y-1)||!a.at(x,y+1)){D.set(k(x,y),0);f.push([x,y])}});while(f.length){const n=[];for(const[x,y]of f)for(const[i,j]of[[1,0],[-1,0],[0,1],[0,-1]])if(a.at(x+i,y+j)&&!D.has(k(x+i,y+j))){D.set(k(x+i,y+j),D.get(k(x,y))+1);n.push([x+i,y+j])}f=n}
 a.each((x,y)=>{const d=D.get(k(x,y));g.set(x,y,!d?Z[0]:!a.at(x,y-2)||!a.at(x,y-3)?Z[1]:d%5===4?Z[2]:!a.at(x,y+2)?Z[3]:Z[4])});const X=(q.b[0]+q.b[2])/2,Y=(q.b[1]+q.b[3])/2;for(let i=0;i<9;i++){const x=Ai(X+(h2(i,3)-.5)*(q.b[2]-q.b[0])*.7),y=Ai(Y+(h2(i,5)-.5)*(q.b[3]-q.b[1])*.6);if(a.at(x,y))g.set(x,y,Z[5])}}
let OC=null;const augaA=p=>area(box(p),(x,y)=>inP(p,x,y)&&(!OC||inP(OC,x,y))); // a auga nunca asoma por fóra do campo
function bedP(g,q,P){const a=augaA(q.p);a.each((x,y)=>{for(let i=-2;i<3;i++)for(let j=-2;j<3;j++)if(i*i+j*j<6&&!a.at(x+i,y+j))g.set(x+i,y+j,i*i+j*j>3?P.gd:P.soil2)});a.each((x,y)=>g.set(x,y,!a.at(x,y-3)?P.soil:h2(x>>1,y>>1,4)<.08?P.soil:P.soil2))}
// charco: 4 fotogramas con ondas que se moven
function lakeP(q,P){const a=augaA(q.p),F=[];for(let f=0;f<4;f++)F.push(small(q.b,3,g=>a.each((x,y)=>{let c=P.lk;if(!a.at(x,y-1)||!a.at(x,y-2)||!a.at(x-2,y))c=P.lkd;else if(!a.at(x,y+1))c=P.lkl;else{const m=y%7,o=(h2(0,y/7|0,9)*31|0),z=((x+o+f*2+(y/7|0)*13)%26+26)%26;if(m===3&&(z===1||z===2||z===5||z===6)||m===4&&(z===0||z===3||z===4||z===7))c=P.lkl;else if(fb(x/14,y/9,5)>.62)c=mixH(P.lk,P.lkl,.28)}g.set(x,y,c)})));return F}
const mixH=(a,b,t)=>'#'+[1,3,5].map(i=>Math.round(parseInt(a.slice(i,i+2),16)*(1-t)+parseInt(b.slice(i,i+2),16)*t).toString(16).padStart(2,'0')).join('');
function bridgeP(g,q,P,th){arco(q,20,8,Math.abs(q[1][1]-q[0][1])>Math.abs(q[1][0]-q[0][0])?9:6,th,1,P).on(g)}
function palmP(g,x,y,sd0){const X=Ai(x),Y=Ai(y),t=new Buf(48,48,X-24,Y-34),o=h2(X,Y,sd0)*.8;for(let k=0;k<13;k++)t.r(X-1+Math.round(Math.sin(k*.16)*2),Y-k,2,1,k%3?'#a8703c':'#7c4c26');const cx=X+1,cy=Y-13;for(const[r,c,c2,dy]of[[13,'#2a7a48','#1f5f3c',2],[12,'#4cb050','#8fdc68',0]])for(let i=0;i<7;i++){const a=i/7*TAU+o+(dy?.4:0);for(let k=1;k<=r;k++){const px=cx+Math.cos(a)*k,py=cy+Math.sin(a)*k*.62-Math.sin(k/r*2.4)*3+dy+k*k*.018,w=k<3?1:k<r-3?3:k<r-1?2:1;t.r(Math.round(px),Math.round(py),w>1?2:1,w,c);if(w>2||k<r-2)t.set(Math.round(px),Math.round(py),c2)}}t.r(cx-1,cy,2,2,'#7c4c26');t.edge();t.on(g)}
/* ---- MUNDO, debuxado como pixel art desde cero ----
   Contorno do campo: só rectas e diagonais de 45º en píxeles enteiros. O muro nace xusto na liña do campo: nada do chan asoma por fóra.
   Cada tramo leva un número enteiro de bloques. Dúas liñas escuras (fóra e dentro) pechan sempre o muro. */
const WWD=7,WHT=6;
const DECO={
 amorodo:[['...gg...','.gggggg.','.rrggrr.','rrwrrrrr','rrrrrwrr','rwrrrrrd','.rrrwrd.','..rrrd..','...rd...'],{g:'#4cae4c',r:'#ea4455',w:'#ffd0c0',d:'#b32a40'}],
 cereixa:[['......g.','....gg..','...g.g..','..g...g.','.rrr..g.','rwrrrrrr','rrrdrwrr','.rdd.rrd'],{g:'#4c8a3c',r:'#d8304c',w:'#ffc0c8',d:'#981c38'}],
 estrela:[['....o....','....oo...','...ooo...','ooooolooo','.ooloooo.','..ooooo..','..oloooo.','.ooo.ooo.','.oo...oo.'],{o:'#ff8a5c',l:'#ffd0a0'}],
 cuncha:[['..wpwpw..','.wpwpwpw.','wpwpwpwpw','wpwpwpwpw','.wpwpwpw.','..wwpww..','...www...'],{w:'#fff4e8',p:'#f0a8b0'}],
 cohete:[['....r....','...rrr...','..wwwww..','..wwwwd..','..wbbwd..','..wbbwd..','..wwwwd..','..wwwwd..','.rwwwwdr.','rrwwwwdrr','rr.ddd.rr','...yyy...','....y....'],{r:'#ea4455',w:'#ffffff',d:'#b8bcd8',b:'#3f8cf0',y:'#ffd040'}],
 satelite:[['bbb.....bbb','blb.www.blb','bbbwwwwwbbb','blb.wdw.blb','bbb..y..bbb'],{b:'#3f78e0',l:'#8fc0ff',w:'#e8e8f8',d:'#9094b8',y:'#ffd040'}],
 formiga:[['k.k.k','kkkkk','k.k.k'],{k:'#3a1c18'}],
 galleta:[['..ooooo..','.obbbbbo.','obbkbbbbo','obbbbbkbo','obkbbbbbo','obbbbkbdo','obbkbbbdo','.obbbddo.','..ooooo..'],{o:'#8a5026',b:'#dc9c50',d:'#b87434',k:'#4a2614'}]};
/*MUNDOS*/
/*MUNDOS2*/
/* ---- relevo á vista: o chan érguese ou afúndese de verdade (vista desde arriba e un pouco de fronte), luz arriba-esquerda e curvas de nivel ---- */
/*PEZAS*/
/*PEZAS2*/
const EL=1.1,ARC=6,pasZ=(x,y)=>{for(const q of S.M.planks){const X=x-q.a[0],Y=y-q.a[1],s=X*q.u[0]+Y*q.u[1];if(s>0&&s<q.l&&Math.abs(X*q.u[1]-Y*q.u[0])<q.w)return 4+ARC*PX*Math.sin(Math.PI*s/q.l)}return 0},lf=(x,y)=>(S.M.Z?alt(S.M,x,y)*EL:0)+(S.M.planks.length?pasZ(x,y):0),alz=o=>({...o,y:o.y-(S.M.Z?alt(S.M,o.x,o.y)*EL:0)});let plS=[];
function erguer(g,M,ins){if(!M.Z)return;const src=g.d.slice(),LV=[...({1:[[.86,.66,.64],[.94,.83,.81]],4:[[.62,.77,.92],[.8,.89,.97]],6:[[.76,.64,.6],[.89,.82,.79]]}[M.th]||[[.64,.7,.8],[.82,.86,.92]]),0,[1.07,1.06,1.02],[1.15,1.13,1.05]],C=[new Map,new Map,0,new Map,new Map],tin=(v,k)=>{if(k===2)return v;let w=C[k].get(v);if(w===undefined){const q=LV[k],m=(n,f,p)=>{const o=(v>>n&255)*f+p;return(o>255?255:o)|0},p=k>2?(k-2)*7:0;w=(255<<24|m(16,q[2],p)<<16|m(8,q[1],p)<<8|m(0,q[0],p))>>>0;C[k].set(v,w)}return w};
 const W=x=>(x+.5)*PX-PD;for(let x=0;x<BW;x++){const X=W(x);if(X<0||X>=WW)continue;let top=BH;for(let y=BH-1;y>=0;y--){const i=y*BW+x;if(!ins[i]){top=y;continue}const Y=W(y),z=alt(M,X,Y);let v=src[i],ys=y;if(z){const co=costa(M,X,Y),s=(co[0]*.62+co[1]*.78);let k=s>.36?4:s>.12?3:s<-.36?0:s<-.12?1:2;const n=Math.floor(z/9+.5);if(Math.floor(alt(M,X,Y+PX)/9+.5)!==n||Math.floor(alt(M,X+PX,Y)/9+.5)!==n)k=Math.max(0,k-1);v=tin(v,k);ys=Math.round(y-z*EL/PX)}
   if(ys<top){for(let q=ys;q<top;q++)if(q>=0&&ins[q*BW+x])g.d[q*BW+x]=v;top=ys}}}}
// ao planear, puntiños que esvaran cara abaixo: por onde vai tirar a costa
function costaD(){const M=S.M;if(!M.Z||ph!=='plan')return;for(let y=40;y<WH;y+=30)for(let x=40+(y/30&1)*15;x<WW;x+=30){const co=costa(M,x,y),m=hyp(co[0],co[1]);if(m<.17)continue;const u=(tm*(.5+m*.6)+(x*7+y*3)%10/10)%1,X=x-co[0]/m*(u*24-12),Y=y-co[1]/m*(u*24-12);al(Math.sin(u*3.14)*clamp(m*1.7,.35,.9));const px=Ai(X),py=Ai(Y-lf(X,Y));g.r(px,py,2,2,'#ffffff');al(Math.sin(u*3.14)*.35);g.r(Math.round(px+co[0]/m*3),Math.round(py+co[1]/m*3),1,1,'#ffffff')}al(1)}
function build(M){OC=M.out;const th=M.th,P=TEMAS[th],g=new Buf(BW,BH),R=rng(11+th+(M.sd||0)),N=BW*BH,ins=new Uint8Array(N),D=new Float32Array(N).fill(99),SG=new Uint8Array(N),SU=new Float32Array(N),O=M.out.map(p=>[A(p[0]),A(p[1])]);
  pPoly({r:(x,y,w)=>{for(let i=x;i<x+w;i++)ins[y*BW+i]=1}},O);
  // fóra do campo: distancia á liña, tramo e avance no tramo
  O.forEach((p,i)=>{const q=O[(i+1)%O.length],l=hyp(q[0]-p[0],q[1]-p[1]),ux=(q[0]-p[0])/l,uy=(q[1]-p[1])/l,m=WWD+2;for(let y=Math.floor(Math.min(p[1],q[1])-m);y<=Math.max(p[1],q[1])+m;y++)for(let x=Math.floor(Math.min(p[0],q[0])-m);x<=Math.max(p[0],q[0])+m;x++){const X=x+.5-p[0],Y=y+.5-p[1],u=X*ux+Y*uy,t=clamp(u,0,l),d=hyp(X-ux*t,Y-uy*t),j=y*BW+x;if(d<D[j]-.01){D[j]=d;SG[j]=i;SU[j]=clamp(u,0,l-.01)}}});
  const LN=O.map((p,i)=>{const q=O[(i+1)%O.length];return hyp(q[0]-p[0],q[1]-p[1])}),I=(x,y)=>x>=0&&y>=0&&x<BW&&y<BH?ins[y*BW+x]:0,band=(x,y)=>{if(x<0||y<0||x>=BW||y>=BH)return 0;const j=y*BW+x;return!ins[j]&&D[j]<WWD?1:0};
  // distancia longa (para auga, praia, adornos)
  const F=new Int16Array(N).fill(9999);for(let i=0;i<N;i++)if(ins[i]||D[i]<WWD)F[i]=0;
  for(let y=1;y<BH;y++)for(let x=1;x<BW-1;x++){const i=y*BW+x;F[i]=Math.min(F[i],F[i-1]+3,F[i-BW]+3,F[i-BW-1]+4,F[i-BW+1]+4)}for(let y=BH-2;y>=0;y--)for(let x=BW-2;x>0;x--){const i=y*BW+x;F[i]=Math.min(F[i],F[i+1]+3,F[i+BW]+3,F[i+BW+1]+4,F[i+BW-1]+4)}
  for(let i=0;i<N;i++)F[i]=F[i]/3;const far=(x,y)=>x<0||y<0||x>=BW||y>=BH?0:F[y*BW+x];
  /* fóra */
  for(let y=0;y<BH;y++)for(let x=0;x<BW;x++){if(ins[y*BW+x])continue;let c;const e=far(x,y);
    if(th===0){const n=fb(x/60,y/60,3),s=h2(x,y,1);c=n>.62?'#2a2664':n>.5?'#1d1b4a':'#14132f';if(s>.9975)c='#ffffff';else if(s>.995)c='#8f9ae0';else if(s>.9935)c='#ffd890'}
    if(th===1){const p=x%40,i=x/40|0,b=((y+i*73)%150+150)%150;c=p===0||b===0?'#7a4c28':p===1||b===1?'#d8a870':i%2?'#c39058':'#b98450';if(p>5&&p<36&&b>8&&b<142){const w=Math.abs(p-20)*1.0+Math.abs(b-75)*.16+h2(i,0,4)*6;if((w|0)%6===0&&w<18)c='#a8743e'}}
    if(th===2){const q=e+vn(x/26,y/20,8)*5;c=q<11?'#f6dfa0':q<14?'#e2c486':q<16?'#ffffff':q<26?'#6fd4e8':q<28?'#b8f0f8':'#2ba4d8';if(q>=28){if(vn(x/44,y/30,12)>.66)c='#2294c8';const w=y%12,z=(x+(y/12|0)*17)%36;if(w===4&&(z<2||z>4&&z<7)||w===5&&z>1&&z<5)c='#8ce0f4'}else if(q<11&&h2(x,y,2)<.03)c='#d8b878'}
    if(th===3){const n=vn(x/34,y/20,5)*.85+vn(x/14,y/9,6)*.15,r=vn(x/30,y/22,21),r2=vn(x/30,(y-3)/22,21);c=n>.8?'#ffc23a':n>.72?'#f8842a':n>.4?'#d84a20':'#c03c1e';if(e>9&&r>.76)c=r>.8?'#6a4450':'#8a5a60';else if(e>9&&r2>.76)c='#2c1620'}
    if(th>3)c=MU[th].out(x,y,e);
    g.d[y*BW+x]=K(c)}
  if(th===0){const pl=(X,Y,r,a,b,s,an)=>{if(far(X,Y)<r+12)return;if(an)for(let i=0;i<160;i++){const t=i/160*TAU,x=Math.cos(t)*r*1.7,y=Math.sin(t)*r*.36-x*.25;if(Math.sin(t)<0)g.r(Math.round(X+x),Math.round(Y+y),2,2,'#d8a878')}pDisc(g,X,Y,r+1,r+1,OL);for(let y=-r;y<=r;y++)for(let x=-r;x<=r;x++)if(x*x+y*y<=r*r+r*.4)g.set(X+x,Y+y,x+y>r*.8?s:(y+(x>>2)+40)%9<3?b:a);if(an)for(let i=0;i<160;i++){const t=i/160*TAU,x=Math.cos(t)*r*1.7,y=Math.sin(t)*r*.36-x*.25;if(Math.sin(t)>=0)g.r(Math.round(X+x),Math.round(Y+y),2,2,'#ffe8b8')}};pl(44,56,15,'#e08850','#f8b878','#94465a',1);pl(BW-48,BH-56,20,'#4890d8','#8cc8f8','#284c98');pl(BW-44,74,10,'#c868c0','#f0a0e0','#703878');pl(BW/2|0,BH/2|0,12,'#c868c0','#f0a0e0','#703878')}
  // sombra do taboleiro sobre a mesa / canto de rocha
  const body=(x,y)=>I(x,y)||band(x,y);
  if(th===1)for(let y=BH-1;y>0;y--)for(let x=BW-1;x>0;x--)if(!body(x,y)&&(body(x-5,y-7)||body(x-3,y-4)||body(x-1,y-2)))g.set(x,y,x%40===0?'#5c3618':'#8f6034');
  if(SLB[th])for(let x=0;x<BW;x++)for(let y=0;y<BH-30;y++)if(body(x,y)&&!body(x,y+1)){const h=SLB[th][0]+Math.round((vn(x/7,y/40,9)-.4)*SLB[th][1]);for(let k=1;k<=h&&!body(x,y+k);k++)g.set(x,y+k,k===h?OL:k<2?P.sd:k>h-3?mixH(P.soil,OL,.45):vn(x/6,(y+k)/4,3)>.6?P.soil2:P.soil);if(th===3&&!body(x,y+h+1))g.set(x,y+h+1,'#ffe05a')}
  // adornos de fóra, só onde hai sitio
  {const L=DEC[th],used=[];if(th===1)for(let i=0;i<300&&used.length<2;i++){const x=R()*BW|0,y=R()*BH|0,k=used.length;if(far(x,y)<32||x<30||x>BW-30||y<30||y>BH-30||used.some(q=>hyp(q[0]-x,q[1]-y)<70))continue;used.push([x,y,26]);pDisc(g,x+3,y+5,k?14:22,k?14:22,'#8f6034');if(k){pDisc(g,x,y,16,16,OL);pDisc(g,x,y,15,15,'#f4f0fa');pDisc(g,x-1,y-1,13,13,'#ffffff');pRing(g,x,y,13,13,1,'#7cb0e8');g.r(x+9,y-3,7,7,OL);g.r(x+9,y-2,6,5,'#f0503c');g.r(x+9,y-1,4,3,'#ffffff');pDisc(g,x,y,10,10,OL);pDisc(g,x,y,9,9,'#f0503c');pDisc(g,x-1,y-1,8,8,'#ff8a70');pDisc(g,x,y,7,7,'#5c2f18');pDisc(g,x,y+1,6,5.5,'#8a5026');g.r(x-3,y-1,4,1,'#c08a58');g.r(x-2,y+1,5,1,'#c08a58')}else{pDisc(g,x,y,23,23,OL);pDisc(g,x,y,22,22,'#e4e8f4');pDisc(g,x-1,y-1,21,21,'#ffffff');pRing(g,x,y,18,18,1,'#7cb0e8');pDisc(g,x,y,13,13,'#e8ecf6');for(const[a,b,n]of[[-9,-8,'galleta'],[1,-3,'galleta'],[-8,2,'amorodo']])pSpr(g,x+a,y+b,...DECO[n])}}
   if(L.length)for(let i=0,k=0;i<500&&k<DEN[th];i++){const n=L[k%L.length],w=DECO[n][0][0].length,h=DECO[n][0].length,x=8+R()*(BW-30)|0,y=8+R()*(BH-30)|0,e=far(x+w/2|0,y+h/2|0);if(th===2?e<5||e>8:e<16)continue;if(used.some(q=>hyp(q[0]-x,q[1]-y)<q[2]+16))continue;used.push([x,y,th===2?40:14]);const s=new Buf(w+2,h+2,x-1,y-1);pSpr(s,x,y,...DECO[n]);s.edge(th===2?'#b88850':OL);if(th===1||th===2)for(let j=0;j<h;j++)for(let q=0;q<w;q++)if(DECO[n][0][j][q]!=='.')g.set(x+q+2,y+j+2,th===1?'#8f6034':'#dcb878');s.on(g);k++}}
  /* dentro */
  const hx=Ai(M.hole[0]),hy=Ai(M.hole[1]),pts=[];if(th===3)for(let y=0;y<BH+30;y+=30)for(let x=0;x<BW+30;x+=30)pts.push([x+(h2(x,y,5)-.5)*22,y+(h2(x,y,6)-.5)*22]);
  for(let y=0;y<BH;y++)for(let x=0;x<BW;x++){if(!ins[y*BW+x])continue;let c;
    if(th===0){const n=vn(x/30,y/22,3);c=n>.7?P.gd2||'#9c9ec0':n>.42?P.g2:P.g1}
    if(th===1){const a=(x/10|0)%2,b=(y/10|0)%2;c=a&&b?P.gd:a||b?P.g2:P.g1}
    if(th===2)c=((x/20|0)+(y/20|0))%2?P.g1:P.g2;
    if(th===3){let m=1e9,m2=1e9,id=0;const gx=x/30|0,gy=y/30|0,W=Math.floor((BW+29)/30)+1;for(let j=-1;j<3;j++)for(let i=-1;i<3;i++){const k=(gy+j)*W+gx+i,p=pts[k];if(!p)continue;const d=hyp(p[0]-x,p[1]-y);if(d<m){m2=m;m=d;id=k}else if(d<m2)m2=d}c=m2-m<1.3?(h2(id,1,2)<.16?'#e8602c':P.gd):m2-m<2.6?P.gl:h2(id,3,7)<.5?P.g1:P.g2}
    if(th>3)c=MU[th].gr(x,y,P);
    g.set(x,y,c)}
  const put=(rows,x,y,pal)=>{for(let j=-3;j<rows.length+3;j+=2)for(let i=-3;i<rows[0].length+3;i+=2)if(!I(x+i,y+j))return 0;pSpr(g,x,y,rows,pal);return 1};
  for(let i=0;i<([150,14,230,60,46,60,9,150][th]??MU[th].ca);i++){const x=R()*BW|0,y=R()*BH|0;if(!I(x,y))continue;
    if(th===0){if(i<16)put([['..ddddd..','.dmmmmmd.','dmmmmmmml','dmmmmmmml','.lmmmmml.','..lllll..'],['.ddd.','dmmml','dmmml','.lll.'],['...ddddddd...','..dmmmmmmmd..','.dmmmmmmmmml.','dmmmmddmmmmml','dmmmmmmmmmmml','.lmmmmmmmmml.','..lmmmmmmml..','...lllllll...']][i%3],x,y,{d:P.gd,m:'#9a9cc0',l:P.gl});else put([['dl'],['d'],['l']][i%3],x,y,{d:P.gd,l:P.gl})}
    if(th===1)i<4?[0,1,2,3].forEach(k=>put(DECO.formiga[0],x+k*8,y+(k%2),DECO.formiga[1])):put([['bb.','.b.'],['b'],['.b','b.']][i%3],x,y,{b:'#c07c3c'});
    if(th===2)i%8?put([['d...d','.d.d.','.d.d.'],['l.l','.l.'],['..d','d.d','d.d']][i%3],x,y,{d:P.gd,l:P.gl}):put([['.w.','wyw','.w.','.g.'],['.p.','pyp','.p.','.g.']][i>>3&1],x,y,{w:'#ffffff',p:'#ff9cc0',y:'#ffd040',g:P.gd});
    if(th>3)MU[th].sc(i,x,y,put,P);
    if(th===3)i%4?put([['dd','.l'],['d'],['l']][i%3],x,y,{d:P.gd,l:P.gl}):put([['.g.g.','gGgGg','.gGg.'],['g.g','.G.']][i>>2&1],x,y,{g:'#7a9a4c',G:'#56783c'})}
  // pegadas de astronauta
  if(th===0){let x=Ai(M.tee[0])-20,y=Ai(M.tee[1])-22,a=-1.9+R()*.6;for(let i=0;i<16;i++){const s=i%2?3:-3,X=Math.round(x-Math.sin(a)*s),Y=Math.round(y+Math.cos(a)*s);put(['dd','dd','ll','dd'],X,Y,{d:P.gd,l:P.g1});x+=Math.cos(a)*7;y+=Math.sin(a)*7;a+=(R()-.5)*.35}}
  // green e saída
  const G=polyA(blob(M.hole[0],M.hole[1],58,46,5)),GE=th===1?'#e0a890':P.gd;G.each((x,y)=>{if(!I(x,y))return;for(const[i,j]of[[1,0],[-1,0],[0,1],[0,-1]])if(!G.at(x+i,y+j)&&I(x+i,y+j))g.set(x+i,y+j,GE)});G.each((x,y)=>I(x,y)&&g.set(x,y,th===1?(!G.at(x,y+2)?P.gr2:P.gr):((x-hx+80)/6|0)%2?P.gr:P.gr2));
  {const x=Ai(M.tee[0]),y=Ai(M.tee[1]);for(const[d,c]of[[1,GE],[0,P.gr]]){g.r(x-28-d,y-10-d,56+2*d,20+2*d,c);g.r(x-30-d,y-8-d,60+2*d,16+2*d,c)}g.r(x-28,y+8,56,2,P.gr2);for(const s of[-25,23]){g.r(x+s-1,y-3,4,6,OL);g.r(x+s,y-2,2,4,'#ff5d47');g.r(x+s,y-2,2,1,'#ffb0a0')}}
  M.sand.forEach(q=>sandP(g,q,th));M.lakes.forEach(q=>bedP(g,q,P));M.blades.forEach(o=>{const n=o[2]/PX|0;pRing(g,A(o[0]),A(o[1]),n+1,n+1,1,P.gd,24)});
  /* sombras planas abaixo-dereita */
  const sh=new Uint8Array(N),S=(a,h)=>a.each((x,y)=>{for(let k=1;k<=h;k++){const X=x+k,Y=y+(k*.6|0);if(X<BW&&Y<BH)sh[Y*BW+X]=1}});
  M.walls.forEach(q=>S(caps(q,9.5),7));M.rocks.forEach(q=>S(polyA(blob(q[0],q[1],q[2],q[2]*.92,q[2]|0,8)),8));M.springs.forEach(q=>S(caps(q,9.5),4));M.hedges.forEach(q=>S(caps(q,17),12));M.moles.forEach(q=>S(circ(q[0],q[1],q[2]),13));M.gards.forEach(q=>carrilP(g,q,P));
  for(let y=0;y<BH;y++)for(let x=0;x<BW;x++)if(I(x,y))for(let k=1;k<=5;k++)if(band(x-k,y-k)){sh[y*BW+x]=1;break}
  const dk=new Map;for(let i=0;i<N;i++)if(sh[i]&&ins[i]){const v=g.d[i];let w=dk.get(v);if(w===undefined){w=(255<<24|((v>>16&255)*.8|0)<<16|((v>>8&255)*.7|0)<<8|((v&255)*.68|0))>>>0;dk.set(v,w)}g.d[i]=w}
  erguer(g,M,ins);gCan=g.cv();
  /* muro: cara de arriba (desprazada WHT) e fronte; logo as liñas escuras */
  const u=new Buf(BW,BH),it=[],per=PER[th],cls=new Uint8Array(N);
  for(let y=0;y<BH-WHT;y++)for(let x=0;x<BW;x++){if(band(x,y+WHT)){cls[y*BW+x]=1;continue}for(let k=0;k<WHT;k++)if(band(x,y+k)){cls[y*BW+x]=2;break}}
  const cl=(x,y)=>x>=0&&y>=0&&x<BW&&y<BH?cls[y*BW+x]:0;
  const at=(x,y)=>{const j=y*BW+x,i=SG[j],l=LN[i],n=Math.max(1,Math.round(l/per)),w=l/n,b=Math.floor(SU[j]/w);return{q:SU[j]-b*w,w,b,id:h2(i,b,th+20),v:D[j]}};
  for(let y=0;y<BH;y++)for(let x=0;x<BW;x++){const k=cls[y*BW+x];if(!k)continue;let c;
    if(k===1){const a=at(x,y+WHT),e0=a.q<1,e1=a.q<2,e9=a.q>a.w-1.5,up=cl(x,y-1)!==1,dn=cl(x,y+1)!==1;
      if(th>3)c=MU[th].cap(a,P,e0,e1,e9,up,dn);
      if(th===0)c=e0?P.sd:up?P.lt:dn?P.dk:(a.v>2.5&&a.v<4.2&&(a.q>2.5&&a.q<4.2||a.q>a.w-3.7&&a.q<a.w-2))?P.lt:P.top;
      if(th===1)c=e0?P.sd:up||e1?P.lt:dn||e9?P.dk:a.v>2&&a.v<5&&a.q>3.5&&a.q<a.w-3?'#a2683e':P.top;
      if(th===2)c=e0?P.sd:up||e1?P.lt:dn||e9?P.dk:a.id<.3?'#e2d2ac':a.id>.88?'#c8d49c':P.top;
      if(th===3)c=e0?(a.id<.3?'#ff7a1c':P.sd):up?P.lt:dn||e9?P.dk:a.id<.22&&Math.abs(a.v-3.5-Math.sin(a.q)*1.2)<.8?'#ff9a2c':a.id>.7?'#5a5268':P.top}
    else{let z=0;while(z<WHT&&!band(x,y+z))z++;const a=at(x,y+z);c=a.q<1?mixH(P.sd,OL,.6):cl(x,y-1)===1?mixH(P.sd,P.dk,.6):cl(x,y+1)!==2?mixH(P.sd,OL,.35):P.sd}
    u.set(x,y,c)}
  // liñas: silueta por fóra e canto interior
  for(let y=1;y<BH-1;y++)for(let x=1;x<BW-1;x++)if(!cls[y*BW+x]&&(cls[y*BW+x-1]||cls[y*BW+x+1]||cls[(y-1)*BW+x]||cls[(y+1)*BW+x]))u.set(x,y,OL);
  // DEP: fila do chan onde pisa cada píxel do que ten altura; unha bóla máis abaixo ca iso está diante e debúxase por riba
  DEP=new Uint16Array(N);for(let y=0;y<BH;y++)for(let x=0;x<BW;x++)if(cls[y*BW+x]){let k=WHT;while(k>0&&!band(x,y+k))k--;DEP[y*BW+x]=y+k}
  const pisa=(a,h)=>a.each((x,y)=>{for(let k=0;k<=h;k++){const j=(y-k)*BW+x;if(y-k>=0&&DEP[j]<y)DEP[j]=y}});
  M.walls.forEach(q=>pisa(caps(q,9.5),8));M.rocks.forEach(q=>pisa(polyA(blob(q[0],q[1],q[2],q[2]*.92,q[2]|0,8)),10));M.hedges.forEach(q=>pisa(caps(q,19),13));M.moles.forEach(q=>pisa(circ(q[0],q[1],q[2]),16));
  {const o=DEP.slice();for(let i=BW+1;i<N-BW-1;i++)if(!o[i])DEP[i]=Math.max(o[i-1],o[i+1],o[i-BW],o[i+BW])}
  M.moles.forEach(q=>it.push([q[1]+q[2],()=>moleP(q[0],q[1],q[2],th).on(u)]));plS=M.planks.map(q=>{const b=arco([q.a,q.b],q.w+4,2,ARC,th,0,P);return{c:b.cv(),x:b.ox,y:b.oy}});M.hedges.forEach(q=>it.push([Math.max(q[0][1],q[1][1]),()=>bridgeP(u,q,P,th)]));M.rocks.forEach(q=>it.push([q[1]+q[2],()=>rockP(u,q,P,th)]));M.walls.forEach(q=>it.push([Math.max(...q.map(o=>o[1])),()=>wallP(u,q,P,th)]));
  const TR=[0,0,[18,6,10,38],0,0,[22,9,40,26],0,[20,12,60,30]][th]||ARB[th];if(TR){const T=[];for(let i=0;i<1200&&T.length<TR[0];i++){const x=R()*BW|0,y=R()*BH|0,e=far(x,y);if(e<TR[1]||e>TR[2]||T.some(q=>hyp(q[0]-x,q[1]-y)<TR[3]))continue;if(th!==2&&[-14,0,14].some(k=>I(x+k,y-10)||I(x+k,y-34)||I(x+k,y-22)))continue;T.push([x,y]);it.push([y*PX-PD,()=>th>7?MU[th].arb(u,x,y,i):th===2?palmP(u,x*PX-PD,y*PX-PD,i):th===5?algaP(u,x,y,i):treeP(u,x,y,i)])}}
  it.sort((a,b)=>a[0]-b[0]).forEach(i=>i[1]());uCan=u.cv();lkS=M.lakes.map(q=>lakeP(q,P));spS=M.springs.map(springP);beS=M.slopes.map(q=>beltP(q,th));trail=[]}
/* bloques soltos: o mesmo material ca o muro, tamén con pezas enteiras */
function wallP(g,q,P,th=2){const S=segs(q),per=PER[th],a=caps(q,9.5);vol(g,a,8,P,(x,y)=>{let m=1e9,u=0,l=1;S.forEach(s=>{const X=(x+.5)*PX-PD,Y=(y+.5)*PX-PD,[dx,dy]=sd(X,Y,s),d=hyp(dx,dy);if(d<m){m=d;u=hyp(X-dx-s.ax,Y-dy-s.ay)/PX;l=hyp(s.bx-s.ax,s.by-s.ay)/PX}});const n=Math.max(1,Math.round(l/per)),w=l/n,r=u%w;if(th===6&&u>3&&u<l-3&&(r<2||r>w-2)&&[1,2,4,5,6].includes(Math.round(u/w)%7)&&a.at(x,y+4)&&a.at(x+3,y+3))return'#2a2434';return u>1&&u<l-1&&r<1?(th===6?'#a89cac':P.sd):u>1&&r<2&&u<l-2&&th?P.lt:0})}
/* pedra de cada mundo: meteorito, maxdalena, rocha con musgo, basalto con brasas */
function rockP(g,q,P,th=2){const[x,y,r]=q,a=polyA(blob(x,y,r,r*.92,r|0,8)),X=A(x),Y=A(y),R=r/PX,C=th===0?{top:'#8c7cb0',lt:'#c0b0e0',dk:'#665890',sd:'#443868'}:th===1?{top:'#f0b860',lt:'#ffe0a0',dk:'#d08c3c',sd:'#e0607c'}:th>3?MU[th].rk:P;
  vol(g,a,th===1?10:9,C,(i,j)=>{const u=(i-X)/R,v=(j-Y)/R,s=u*.7+v*.8;if(th>3){const c=MU[th].rf(u,v);if(c)return c}if(th===1&&h2(i>>1,j>>1,r)<.1&&u*u+v*v<.6)return'#6b3c20';if(th===0)for(const[p,k,w]of[[-.3,-.3,.26],[.35,.1,.2],[-.1,.45,.17]]){const d=hyp(u-p,v-k);if(d<w)return s<(p*.7+k*.8)?'#544878':'#786aa0'}if(th===2&&v<-.1+Math.sin(i*.9)*.12)return v<-.45?'#98da72':'#6fc254';if(th===3&&(Math.abs(u-v*.5+Math.sin(j*.7)*.1)<.07||Math.abs(v-.2+u*.3)<.06&&u>0))return'#ff8a2c';return s<-.62?C.lt:s>.62?C.dk:0});
  if(th>3&&MU[th].lado)a.each((i,j)=>{if(!a.at(i,j+1))for(let k=1;k<9;k++)g.set(i,j-k,MU[th].lado(i,k))});
  if(th===1)a.each((i,j)=>{if(!a.at(i,j+1))for(let k=1;k<9;k++)g.set(i,j-k,i%3===0?'#b04060':k>6?'#f090a0':'#e0607c')})}
/* marcos da interface: 15×15 píxeles, esquina en diagonal, cantos sempre pechados */
function marco(b,hi,lo,o=OL,dn=0){const n=15,z=9,f=new Buf(n,n);for(let y=0;y<n;y++)for(let x=0;x<n;x++){const X=Math.min(x,n-1-x),Y=Math.min(y,n-1-y);if(X+Y<3)continue;f.set(x,y,X+Y===3||!X||!Y?o:dn?(y<3||X+Y===4&&y<5?lo:b):y===1||X+Y===4&&y<4?hi:y>n-4||X+Y<6&&y>n-5?lo:b)}const s=f.cv(),e=document.createElement('canvas');e.width=e.height=n*z;const x=e.getContext('2d');x.imageSmoothingEnabled=false;x.drawImage(s,0,0,n*z,n*z);return e}
const FRC={};function frU(b,hi,lo,o,dn){const k=[b,hi,lo,o,dn].join();return FRC[k]??(FRC[k]=`url(${marco(b,hi,lo,o,dn).toDataURL()})`)}
function frames(){const r=document.documentElement.style,S=(k,...a)=>{r.setProperty('--'+k,frU(...a));r.setProperty('--'+k+'p',frU(a[0],a[1],a[2],a[3]||OL,1))};S('fb','#fff2d0','#ffffff','#dcb878');S('fa','#f0503c','#ff9a80','#a02a34');S('fn','#2f2558','#54458c','#1c1540');S('fo','#443a70','#6c5ea4','#30285a');S('fy','#ffd040','#fff0a0','#d89820');S('fv','#6a34a8','#a06ae0','#44206e');S('fd','#1c1438','#3c3068','#1c1438');S('fs','#fff2d0','#ffffff','#fff2d0');S('fl','#f0d8a0','#fff0c8','#f0d8a0','#b08850');S('fsel','#fff2d0','#ffffff','#ffe090','#ffb020')}
const plF=(i,on)=>frU(COLD[i],mixH(COL[i],'#ffffff',.25),mixH(COLD[i],OL,.45),on?'#ffffff':OL);
function nine(f,x,y,w,h){const s=45,d=15,X=[0,s,90],W=[d,w-2*d,d],H=[d,h-2*d,d];let a=x;for(let i=0;i<3;i++){let b=y;for(let j=0;j<3;j++){c.drawImage(f,X[i],X[j],s,s,a,b,W[i],H[j]);b+=H[j]}a+=W[i]}}
let gCan,uCan,DEP,lkS=[],spS=[],beS=[];
// cinta: 8 fotogramas
function beltP(q,th=0){const Z=BEL[th],F=[],v=q.d[1]!==0,s=v?q.d[1]:q.d[0];for(let f=0;f<8;f++)F.push(small(q.b,3,g=>{const x0=Ai(q.b[0]),y0=Ai(q.b[1]),w=Ai(q.b[2])-x0,h=Ai(q.b[3])-y0;g.r(x0-1,y0-1,w+2,h+3,OL);for(let y=0;y<h;y++)for(let x=0;x<w;x++){const a=v?y:x,c=v?x:y,W=v?w:h,e=c<2||c>=W-2;let u=s*a+Math.abs(c-(W-1)/2)-f*1.5;u=((u%12)+12)%12;g.set(x0+x,y0+y,e?(((a-s*f*1.5+120)%6)<3?Z[0]:Z[1]):u<3.2?Z[3]:u<4.2?Z[4]:Z[2])}g.r(x0,y0+h,w,1,mixH(Z[2],OL,.5))}));return F}

/* ---- pezas con movemento (g = lenzo dinámico) ---- */
let bx=null;const bcv=document.createElement('canvas');bcv.width=BW;bcv.height=BH;bx=bcv.getContext('2d');
const DG=x=>({r:(a,b,w,h,c)=>{x.fillStyle=c;x.fillRect(a,b,w,h)}});let g=DG(bx);
const al=v=>bx.globalAlpha=v;
function tubeD(x,y,k=0){const X=Ai(x),Y=Ai(y),Z=TUB[S.M.th];al(.3);pDisc(g,X+2,Y+3,8,5.5,'#000000');al(1);pDisc(g,X,Y,8.5,7.5,OL);pDisc(g,X,Y,7.5,6.5,Z[0]);pDisc(g,X,Y-2,8.5,6.5,OL);pDisc(g,X,Y-2,7.5,5.5,Z[1]);pDisc(g,X-1,Y-3,6.5,4.4,Z[2]);pDisc(g,X,Y-2,5.4,3.6,OL);pDisc(g,X,Y-1,4.4,2.4,Z[3]);for(let i=0;i<3;i++){const a=tm*4+i*TAU/3;g.r(Math.round(X+Math.cos(a)*3),Math.round(Y-2+Math.sin(a)*1.6),1,1,Z[4])}}
function trampD(x,y,k=0){const X=Ai(x),Y=Ai(y),o=k>0?Math.round(Math.sin(k*20)*2*k):0,z=k>.75?1:0,Z=TRA[S.M.th];al(.3);pDisc(g,X+2,Y+4,9,6,'#000000');al(1);pDisc(g,X,Y+1,9.5,7.5,OL);pDisc(g,X,Y+1,8.5,6.5,Z[0]);pDisc(g,X,Y-2,9.5,7,OL);pDisc(g,X,Y-2,8.5,6,Z[1]);pDisc(g,X-1,Y-3,7,4.6,Z[2]);pDisc(g,X,Y-2+z,6.6,4.2,Z[3]);const b=Math.round(Math.abs(Math.sin(tm*3))*1.4)+o;pSpr(g,X-3,Y-5-b,['...y...','..yyy..','.yyyyy.','yy.y.yy','...y...'],{y:'#ffdc48'})}
function springD(i,k){const s=spS[i],o=k>0?Math.round(Math.sin(k*24)*2*k):0;bx.drawImage(s.c,s.x+o,s.y-o)}
function coinD(q,i,big){const X=Ai(q[0]),Y=Ai(q[1])-3+Math.round(Math.sin(tm*3+i)*1.2);al(.3);pDisc(g,X+1,Ai(q[1])+3,4.4,2,'#000000');al(1);pSpr(g,X-5,Y-5,['...ooooo...','..oyyyyyo..','.oylllyyyo.','oylyyyyyydo','oyykkkkkydo','oykwwkwwkdo','oykwkkwkkdo','oyykkkkkddo','.oyyyyyddo.','..odddddo..','...ooooo...'],{o:'#7c4a10',y:'#ffd040',l:'#fff4b0',d:'#d89820',k:OL,w:'#ffffff'});const f=(tm*1.3+i*.37)%2;if(f<.3)pSpr(g,X+2,Y-6,f<.1||f>.2?['.w.','w.w','.w.']:['..w..','..w..','ww.ww','..w..','..w..'],{w:'#ffffff'})}
function bladeD(o,t){const Z=ASP[S.M.th],a=bladeA(o,t),X=A(o[0]),Y=A(o[1]),L=(o[2]+4)/PX,c=Math.cos(a),s=Math.sin(a),bar=(dx,dy,l,w,cl)=>pPoly(g,[[-l,-w],[l,-w],[l,w],[-l,w]].map(([u,v])=>[X+dx+u*c-v*s,Y+dy+u*s+v*c]),cl);al(.28);bar(4,4,L,2.4,'#000000');al(1);bar(0,0,L+1,3.6,OL);bar(0,-3,L+1,3.6,OL);bar(0,-1,L,2.5,Z[0]);bar(0,-3,L,2.5,Z[1]);for(const k of[-1,1])for(const[u,v]of[[.95,.72],[.48,.26]])pPoly(g,[[k*L*v,-2.5],[k*L*u,-2.5],[k*L*u,2.5],[k*L*v,2.5]].map(([p,q])=>[X+p*c-q*s,Y-3+p*s+q*c]),Z[2]);pDisc(g,X,Y-3,5,4.4,OL);pDisc(g,X,Y-4,4,3.6,Z[3]);pDisc(g,X-1,Y-5,1.5,1,'#fff4b0')}
const BSP={};function ballS(i,r){const k=i+'_'+r;if(BSP[k])return BSP[k];const n=2*r+3|0,b=new Buf(n,n),m=n/2,lim=((r+.25)/r)**2,C=COL[i],D2=mixH(COLD[i],C,.25),H=mixH(C,'#ffffff',.42);for(let y=0;y<n;y++)for(let x=0;x<n;x++){const u=(x+.5-m)/r,v=(y+.5-m)/r,q=u*u+v*v;if(q>lim)continue;const l=-u*.55-v*.65+Math.sqrt(Math.max(0,1-q))*.5;b.set(x,y,l>.82?H:l<-.02?D2:C)}b.edge(mixH(COLD[i],OL,.6));return BSP[k]={c:b.cv(),m}}
// bóla de golf: mate e con covas que xiran ao rodar
const COV=[];for(let i=0;i<12;i++){const y=1-2*(i+.5)/12,q=Math.sqrt(1-y*y),a=i*2.39996;COV.push([Math.cos(a)*q,y,Math.sin(a)*q])}
function ballD(x,y,i,h=0,R=[1,0,0,0,1,0,0,0,1]){const id=pls[i].i,r=h>70?5:h>26?4:3,s=ballS(id,r),X=Math.round(A(x)-s.m),Y=Math.round(A(y)-s.m);bx.drawImage(s.c,X,Y);const c1=mixH(COL[id],COLD[id],.95),c2=mixH(COL[id],'#ffffff',.5);for(const p of COV){const z=R[6]*p[0]+R[7]*p[1]+R[8]*p[2];if(z<.4)continue;const u=R[0]*p[0]+R[1]*p[1]+R[2]*p[2],v=R[3]*p[0]+R[4]*p[1]+R[5]*p[2];g.r(Math.floor(X+s.m+u*r),Math.floor(Y+s.m+v*r),1,1,c1);if(r>3)g.r(Math.floor(X+s.m+u*r)+1,Math.floor(Y+s.m+v*r)+1,1,1,c2)}g.r(Math.floor(X+s.m-r*.5),Math.floor(Y+s.m-r*.55),1,1,'#ffffff')}
// burato: discreto, a ras do chan; por dentro vese a terra e, no fondo, uns ollos
function holeD(h,ghost){const Q=TEMAS[S.M.th];holeD.k=(holeD.k||FAT)+(S.fat-(holeD.k||FAT))*.15;const f=holeD.k*(1+(eatT>0?Math.sin(eatT*22)*.2*eatT:0)),X=Ai(h.x),Y=Ai(h.y),rx=f/PX+.4,ry=rx*.74;
  if(!ghost){pDisc(g,X,Y,rx+1,ry+1,Q.soil2);pDisc(g,X,Y,rx,ry,Q.soil);for(let y=Math.ceil(Y-ry);y<=Y+ry;y++){const w=rx*Math.sqrt(Math.max(0,1-((y-Y)/(ry+.01))**2)),a=Math.round(X-w),b=Math.round(X+w);for(let x=a;x<=b;x++){const top=Y-ry*Math.sqrt(Math.max(0,1-((x-X)/(rx+.3))**2));if(y-top>=(rx>9?3:2))g.r(x,y,1,1,'#120b1a')}}}
  let b=null,m=1e9;S.balls.forEach(x=>{if(x.in)return;const d=hyp(x.x-h.x,x.y-h.y)-(x.z?0:150);if(d<m){m=d;b=x}});const d=b?hyp(b.x-h.x,b.y-h.y)||1:1,nn=nerv(),lx=nn?(tm*3.2%2<1?-1:1):b?(b.x-h.x)/d:0,ly=b?(b.y-h.y)/d:0,big=rx>9,sh=blink<.12,n=big?3:2;
  for(const s of[-1,1]){const ex=X+(s<0?-n:1)+(big?s:0),ey=Y+(big?0:0);if(sh){g.r(ex,ey+1,n,1,'#ffffff');continue}g.r(ex,ey,n,n,'#ffffff');g.r(ex+(lx>.1?n-1:lx<-.1?0:s<0?n-1:0),ey+(ly>.2?n-1:ly<-.4?0:n>>1),1,1,'#120b1a')}
  if(big&&!ghost)for(let i=-6;i<=6;i+=3)g.r(X+i,Y+Math.round(ry*Math.sqrt(1-(i/rx)**2))-2,2,2,'#ffffff')}
// bandeira: sen vento colga quieta; con vento apunta cara a onde sopra e o vendaval dobra o pao
function flagD(h){const X=Ai(h.x)+Math.round(S.fat/PX*.55),Y=Ai(h.y)-Math.round(S.fat/PX*.5),H=19,W=VEN(S.fx),V=S.fx==='vendaval',m=W?hyp(...S.wind):1,wx=W?S.wind[0]/m:0,wy=W?S.wind[1]/m:0,sx=k=>X+Math.round(Math.sin(flagA)*k+(V?wx*4*(k/H)**2:0)),Q=[];
  if(!W)for(let i=0;i<6;i++)Q.push([1+i,[0,1,1,2,4,6][i],[10,10,9,8,5,2][i]]);
  else{const L=V?13:10,d=wx<0?-1:1;for(let i=0;i<L;i++){const w=Math.sin(tm*(V?17:7)-i*(V?1:.8))*Math.min(1,i/3)*(V?1.5:1);Q.push([Math.round(d*(1+i*Math.max(.34,Math.abs(wx)))),Math.round(i*wy*.6+w)+(i*3/L|0),8-(i*3/L|0)*2])}}
  const T=sx(H);for(let k=0;k<=H;k++)g.r(sx(k)-1,Y-k,3,1,OL);for(const[x,y,n]of Q)g.r(T+x-(x<0?1:0),Y-H-1+y,2,n+2,OL);for(let k=0;k<=H;k++)g.r(sx(k),Y-k,1,1,'#ffffff');
  Q.forEach(([x,y,n],i)=>{g.r(T+x,Y-H+y,1,n,i%4<2?'#ffd040':'#f0b428');g.r(T+x,Y-H+y,1,1,'#fff0a0')})}
// suco: terra removida que se vai pechando
function furrow(){const Q=TEMAS[S.M.th],L=2.1;for(const[m,cl,o]of[[1.25,Q.gd,0],[1,Q.soil2,0],[.62,Q.soil,-1]])for(const p of trail){if(!p)continue;p.Y??=p.y-lf(p.x,p.y);const u=(tm-p.t)/L;if(u>=1)continue;const r=p.r/PX*m*(1-u**1.7);if(r>.4)pDisc(g,Ai(p.x)+(m>1?Math.round(p.j/2):0),Ai(p.Y)+o,r,r*.8,cl)}for(const p of trail){if(!p)continue;const u=(tm-p.t)/L;if(p.c&&u<.8)g.r(Ai(p.x+p.cx),Ai(p.Y+p.cy),p.c,p.c,p.c>1?Q.soil2:Q.soil);if(u>.5&&p.g)g.r(Ai(p.x+p.cx*.3),Ai(p.Y)-1,1,2,Q.gl)}while(trail.length&&(!trail[0]||tm-trail[0].t>L))trail.shift()}
function tailD(i){const cl=COL[pls[i].i];for(const n of tails[i]){if(!n)continue;const u=1-(tm-n.t)/.42;if(u<=0)continue;n.Y??=n.y-lf(n.x,n.y);al(u*.6*n.v);const r=Math.max(1,Math.round(4*u));g.r(Ai(n.x)-(r>>1),Ai(n.Y)-(r>>1),r,r,cl)}al(1)}
function dropD(i){const b=S.balls[i];if(b.h<9||!b.fly)return;const cl=COL[pls[i].i],r=5+clamp(b.h/90,0,1)*7;pRing(g,A(b.tx),A(b.ty-lf(b.tx,b.ty)),r+1,r*.8+1,1,OL,8,tm);pRing(g,A(b.tx),A(b.ty-lf(b.tx,b.ty)),r,r*.8,1,cl,8,tm)}
function arrow(x,y,X,Y,w,cl){const a=Math.atan2(Y-y,X-x),l=hyp(X-x,Y-y)/PX;if(l<8)return;x=A(x);y=A(y);w/=PX;const c=Math.cos(a),s=Math.sin(a),n=Math.max(9,l-w*1.5),o=S.fat/PX+3,D=(d,k)=>pPoly(g,[[o-d,-w/2-d],[n,-w/2-d],[n,-w*1.2-d*1.6],[l+d*1.7,0],[n,w*1.2+d*1.6],[n,w/2+d],[o-d,w/2+d]].map(([u,v])=>[x+u*c-v*s,y+u*s+v*c]),k);D(1.3,OL);D(0,cl)}
/* fichas da lenda: as mesmas pezas en pequeno */
function elIcon(k){OC=null;const e=document.createElement('canvas');e.width=e.height=34;const x=e.getContext('2d'),P=TEMAS[S.M.th],b=new Buf(34,34),W=v=>v*PX-PD;b.r(0,0,34,34,P.g1);for(let y=0;y<34;y++)for(let i=0;i<34;i++)if(((i+(y>>1))/9|0)&1)b.set(i,y,P.g2);
  const L=(a,c)=>[[W(a[0]),W(a[1])],[W(c[0]),W(c[1])]];if(k==='muro')wallP(b,L([8,22],[27,22]),P,S.M.th);if(k==='bunker'){const p=blob(W(17),W(17),25,19,4);sandP(b,{p,b:box(p)},S.M.th)}if(k==='paso')bridgeP(b,L([11,19],[23,19]),P,S.M.th);let q;if(k==='charco'){const p=blob(W(17),W(17),25,19,3);q={p,b:box(p)};bedP(b,q,P)}
  x.drawImage(b.cv(),0,0);const g0=g,b0=bx,put=s=>x.drawImage(s.c,s.x,s.y);bx=x;g=DG(x);if(q)put(lakeP(q,P)[0]);if(k==='relevo'){for(let y=0;y<34;y++)for(let i=0;i<34;i++){const u=(i-17)/15,v=(y-19)/11,q=u*u+v*v;if(q<1){const z=(1-q)*(1-q),Y=Math.round(y-z*13),l=u*.6+v*.8,n=Math.floor(z*4.5),m=(1-(u*u+(v+.09)**2))**2*4.5;x.fillStyle=n!==Math.floor(m)?P.gd:l<-.3?P.gl:l>.3?mixH(P.g2,P.gd,.7):P.g1;x.fillRect(i,Y,1,3)}}}if(k==='rebote')put(springP(L([9,19],[25,19])));if(k==='extra')coinD([W(17),W(20)],0);if(k==='tobos')tubeD(W(17),W(18));if(k==='tramp')trampD(W(17),W(18));if(k==='cinta')put(beltP({b:[W(8),W(3),W(26),W(31)],d:[0,-1]},S.M.th)[0]);if(k==='mole'){const b=moleP(W(17),W(23),22,S.M.th);put({c:b.cv(),x:b.ox,y:b.oy})}if(k==='garda')gardD([W(17),W(19),0,0,0,1,0],0,S.M.th);if(k==='pino')pinoD([W(17),W(19)],0,S.M.th);if(k==='pasa'){const b=arco([[W(3),W(21)],[W(31),W(21)]],14,2,ARC,S.M.th,0,P);put({c:b.cv(),x:b.ox,y:b.oy})}if(k==='disco')discoD([W(17),W(17),27,1.5],0,S.M.th);if(k==='porta')portaD([W(8),W(24),W(26),W(24),4,-.25],0,S.M.th);if(k==='muino')bladeD([W(17),W(18),22,3],.25);g=g0;bx=b0;return e}
/* rótulo debuxado letra a letra: todas co mesmo volume. As dúas «O» son a mesma letra; na última, o oco é o burato */
function logo(){const W=160,H=100,b=new Buf(W,H),sq=(x,y,a,c,n=2.7)=>Math.abs(x/a)**n+Math.abs(y/c)**n<=1,
  ring=(w,h,t)=>(x,y)=>{const X=x-w/2+.5,Y=y-h/2+.5;return sq(X,Y,w/2,h/2)&&!sq(X,Y,w/2-t,h/2-t+1)},rr=(x,y,a,c,w,h,r=2)=>{if(x<a||y<c||x>=a+w||y>=c+h)return false;const X=Math.min(x-a,a+w-1-x),Y=Math.min(y-c,c+h-1-y);return X+Y>=r},
  // cor por bandas, brillo no canto de arriba, sombra no de abaixo; grosor cara a abaixo
  letra=(x0,y0,w,h,f,C,dp)=>{const at=(x,y)=>x>=0&&y>=0&&x<w&&y<h&&f(x,y);for(let y=0;y<h;y++)for(let x=0;x<w;x++)if(at(x,y))for(let k=0;k<=dp;k++)for(let j=-1;j<2;j++)for(let i=-1;i<2;i++)b.set(x0+x+i,y0+y+k+j,OL);
   for(let k=dp;k>0;k--)for(let y=0;y<h;y++)for(let x=0;x<w;x++)if(at(x,y))b.set(x0+x,y0+y+k,k>dp-2?C.d2:C.d1);
   for(let y=0;y<h;y++)for(let x=0;x<w;x++)if(at(x,y)){const u=y/h;b.set(x0+x,y0+y,!at(x,y-1)||!at(x,y-2)?C.hi:!at(x,y+1)?C.lo:!at(x-1,y)&&u<.8?C.hi2:u<.36?C.a:u<.68?C.b:C.c)}},
  AU={hi:'#fffbd8',hi2:'#fff0a0',a:'#ffdf58',b:'#ffc234',c:'#ff9c2c',lo:'#e8741c',d1:'#b83c24',d2:'#7c2028'},CR={hi:'#ffffff',hi2:'#ffffff',a:'#fff8e4',b:'#ffeccc',c:'#ffd8a4',lo:'#e8ac70',d1:'#a8502c',d2:'#74302a'};
  const O=ring(32,38,8),y1=48;
  // MINI
  const sy=7;letra(14,sy+2,34,28,(x,y)=>rr(x,y,0,0,9,28)||rr(x,y,25,0,9,28)||y<22&&y>=0&&Math.abs(x-16.5)<=(y<4?-1:15.5)&&(x<17?x>=y*.62-1&&x<=y*.62+9.5:33-x>=y*.62-1&&33-x<=y*.62+9.5),CR,4);
  letra(52,sy,9,28,(x,y)=>rr(x,y,0,0,9,28),CR,4);letra(65,sy+2,29,28,(x,y)=>rr(x,y,0,0,9,28)||rr(x,y,20,0,9,28)||x>=y*.72-1&&x<=y*.72+9.5&&y>=0&&x<28,CR,4);
  letra(98,sy+13,9,17,(x,y)=>rr(x,y,0,0,9,17),CR,4);
  // punto do i: unha bóla de golf
  {const X=102,Y=sy+3;pDisc(b,X,Y,7.4,7.4,OL);for(let v=-6;v<=6;v++)for(let u=-6;u<=6;u++)if(u*u+v*v<=39){const l=-u*.5-v*.7;b.set(X+u,Y+v,l>4?'#ffffff':l<-3.4?'#a8b0d0':(v+u*2+60)%5===0&&(v+40)%2===0?'#b8c0dc':'#eef0fa')}}
  // GOLFO
  letra(4,y1,32,38,(x,y)=>{if(rr(x,y,17,18,15,8,1)||rr(x,y,24,18,8,14,1))return true;return O(x,y)&&!(x>19&&y>10&&y<19)},AU,6);
  letra(38,y1+1,32,38,O,AU,6);letra(72,y1,24,38,(x,y)=>rr(x,y,0,0,9,38)||rr(x,y,0,28,24,10,3),AU,6);
  letra(98,y1+1,24,38,(x,y)=>rr(x,y,0,0,9,38)||rr(x,y,0,0,24,9)||rr(x,y,0,15,20,8),AU,6);
  const X0=124,Y0=y1;letra(X0,Y0,32,38,O,AU,6);
  // o oco da O, para dentro: parede de terra arriba e escuridade
  for(let y=0;y<38;y++)for(let x=0;x<32;x++){const X=x-15.5,Y=y-18.5;if(!sq(X,Y,8,12))continue;let t=0;while(sq(X,Y-t-1,8,12)&&t<12)t++;b.set(X0+x,Y0+y,t<1?OL:t<3?'#8a5230':t<5?'#5c3420':t<6?'#341c1c':'#0e0814')}
  for(const e of[-7,-1]){b.r(X0+16+e,Y0+19,4,6,'#ffffff');b.r(X0+16+e+1,Y0+21,2,3,'#0e0814')}
  // bandeira: o pao sae do fondo do burato, por diante do bordo de arriba da letra
  {const X=X0+21,Y=15,B=Y0+27;b.r(X-1,Y-1,4,B-Y-9,OL);b.r(X,Y,2,B-Y-6,'#ffffff');b.r(X+1,Y,1,B-Y-6,'#c0c0d8');b.r(X,B-6,2,3,'#7c7894');b.r(X,B-3,2,2,'#3c3450');pPoly(b,[[X-20,Y+8],[X,Y-2],[X,Y+18]],OL);pPoly(b,[[X-17,Y+8],[X-1,Y],[X-1,Y+16]],'#f0503c');pPoly(b,[[X-17,Y+8],[X-1,Y],[X-1,Y+6]],'#ff8a70')}
  return b.cv()}
/* iconas da interface */
const pxI=(rows,pal,w=24)=>{const W=rows[0].length;let o='';rows.forEach((r,y)=>{for(let x=0;x<W;){const k=r[x];let n=1;while(r[x+n]===k)n++;if(k!=='.'&&k!==undefined)o+=`<path fill="${pal[k]||'currentColor'}" d="M${x} ${y}h${n}v1h-${n}z"/>`;x+=n}});return`<svg viewBox="0 0 ${W} ${rows.length}" width="${w}" height="${w*rows.length/W}" shape-rendering="crispEdges">${o}</svg>`};
const IC={m:['...........o','..........o.','..........o.','.........o..','.........o..','........o...','.ooooo.o....','ohhhhooo....','ohhoooo.....','ooooooo.....','.ooooo......'],f:['...........o','..........o.','..........o.','.........o..','.........o..','........o...','.......o....','..oo..oo....','.ohhoooo....','.ohooooo....','..ooooo.....'],p:['.......oo...','.......oo...','.......oo...','.......oo...','.......oo...','.......oo...','.......oo...','oooooooooo..','ohhhhhhhoo..','oooooooooo..','oooooooooo..'],
 h:['...kkkkkkk...','.kkkkkkkkkkk.','kkkwwkkkwwkkk','kkwwwkkwwwkkk','kkwwbkkwwbkkk','kkkwwkkkwwkkk','.kkkkkkkkkkk.','...kkkkkkk...'],bk:['....o...','...oo...','..oooooo','.ooooooo','..oooooo','...oo...','....o...'],
 s1:['....o.......','...oo..o....','ooooo...o.o.','ooooo.o..o.o','ooooo.o..o.o','ooooo...o.o.','...oo..o....','....o.......'],s0:['....o.......','...oo.......','ooooo.o...o.','ooooo..o.o..','ooooo...o...','ooooo..o.o..','...oo.o...o.','....o.......'],
 vento:['.....ooo....','....o...o...','.......oo...','oooooooo....','............','ooooooooooo.','...........o','ooooo....oo.','.....o......','...oo.......'],vendaval:['....ooo..ooo','...o...oo..o','......oo..oo','oooooooooo..','oooooooooooo','..........oo','oooooooo..oo','.......oo...','oooo...oo...','...oo.o.....'],fame:['..oooooooo..','.o........o.','o..o....o..o','o..o....o..o','o..........o','o.wwwwwwww.o','o.o.o..o.o.o','.o.oooooo.o.','..oooooooo..'],iman:['ooo......ooo','www......www','ooo......ooo','ooo......ooo','ooo......ooo','oooo....oooo','.oooooooooo.','..oooooooo..'],goma:['.....oo.....','...oooooo...','..oooooooo..','............','....oooo....','...o....o...','..o......o..','oooooooooooo'],balde:['...oo..oo...','..o..oo..o..','oooooooooooo','oooooooooooo','.....oo.....','.oooo..oooo.','.oooo..oooo.','.oooo..oooo.','.oooooooooo.'],ouro:['.....oo.....','....oooo....','....oooo....','oooooooooooo','.oooooooooo.','..oooooooo..','..oooooooo..','.oooo..oooo.','.oo......oo.'],wd:['.......o....','.......oo...','oooooooooo..','ooooooooooo.','oooooooooo..','.......oo...','.......o....']};
function show(...a){for(const i of['menu','setup','help','end','rank','cen','dia','rkg','hud','btns'])$(i).hidden=!a.includes(i);$('tip').hidden=true}
const topB=()=>demo?0:58,botB=()=>demo?0:92;
function resize(){dpr=Math.min(3,devicePixelRatio||1);VW=innerWidth;VH2=innerHeight;cv.width=VW*dpr;cv.height=VH2*dpr}
const baseS=()=>clamp(Math.min(VW,VH2)/400,.8,1.5),HH=()=>VH2-topB()-botB(),allS=()=>Math.min(VW/(WW+20),HH()/(WH+30));
let tipT=0;function tip(s,d=4){$('tip').hidden=false;$('tip').firstChild.textContent=s;tipT=d}
// w: 0-3 un universo, 4 mestura. Primeiro os campos fixos barallados; se fan falta máis, xéranse novos
let seq=[];function mkSeq(w,n){const L=MAPS.filter(m=>w===MEST||m.th===w);for(let i=L.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[L[i],L[j]]=[L[j],L[i]]}const o=[];while(o.length<n){let m=L.shift();const q=o[o.length-1];if(w===MEST&&q&&L.length&&m.th===q.th){const j=L.findIndex(z=>z.th!==q.th);if(j>=0){L.push(m);m=L.splice(j,1)[0]}}o.push(m||gen(1e3+Math.random()*1e6|0,w===MEST?Math.random()*NW|0:w,Math.random()*14|0,9,1+Math.random()*3|0))}return o}
function newGame(list,n,dm){demo=dm;pls=list.map(p=>({...p,pts:0,gain:0,ins:0,fst:0,h:[],com:COMO}));nf=n;fi=0;seq=mkSeq(dm?MEST:sv.mp,n);startField()}
function startField(){const M=prep(seq[fi]);S=fresh(M,pls.length);ts=[];hum=demo?[]:pls.map((p,i)=>i).filter(i=>!pls[i].k);pls.forEach(p=>{p.com=COMO;p.rob=0});rob=repo=null;asT=0;nerF=0;rol=SOL?SOL.base+1:1;trail=[];parts=[];fx=[];bs=[];tails=pls.map(()=>[]);lk=M.lakes.map(()=>({k:1,x:0,y:0}));msg=null;plans=[];push0=null;cur=null;build(M);cam.x=S.hole.x;cam.y=S.hole.y;cam.s=baseS()*.9;
  if(demo)startRound();else{ph='intro';wait=2.4;lastC='';card={a:SOL?solT()+' · '+u('par')+' '+SOL.par:t('field')+' '+(fi+1)+'/'+nf,b:t('maps')[M.th],t:0};show('hud','btns');hud();btns()}}
let lastC='';
function startRound(){card=null;let k='';if(SOL){k=SOL.def[6]<0?'':CARDS[SOL.def[6]];deal(S,k,rng(SOL.def[0]+5));fxUi();const L=pezas().filter(k=>!seen[k]);if(L.length){ph='leg';hud();btns();legend(L);return}return solAft()}if(rol>1){do k=CARDS[Math.random()*CARDS.length|0];while(k===lastC||k==='vento'&&(fi+1)/nf<.5||k==='vendaval'&&(fi+1)/nf<.75)}lastC=k;deal(S,k,Math.random);fxUi();if(!demo&&hum.length&&rol===1){const L=pezas().filter(k=>!seen[k]);if(L.length){ph='leg';hud();btns();legend(L);return}}if(k&&!demo){ph='carta';wait=2.3;hud();btns();FX.gem();return}go1()}
// en solitario a carta é fixa: ensínase unha vez ao empezar o campo
function solAft(){if(S.fx&&!SOL.c){SOL.c=1;ph='carta';wait=2.3;hud();btns();FX.gem();return}go1()}
let nerF=0,rob=null,tIn=0,lnt=0,lnA=0,rec=[],repo=null;
// treme se alguén que xa planeou o vai mover; ás veces, de mentira. A orde de planear rota para que a pista non toque sempre ao mesmo
const nerv=()=>!SOL&&!demo&&(ph==='plan'||ph==='pass'||ph==='wait')&&(plans.some(p=>p&&p.k==='h')||nerF>0&&plans.filter(Boolean).length>=nerF);
function go1(){if(SOL)solEsc();rob=null;{const H=pls.map((p,i)=>i).filter(i=>!pls[i].k);if(!demo&&H.length){const k=(rol-1+fi)%H.length;hum=[...H.slice(k),...H.slice(0,k)]}}nerF=pls.length>1&&Math.random()<.28?1+(Math.random()*(pls.length-1)|0):0;plans=pls.map(()=>null);gens=pls.map((p,i)=>p.k?think(S,i,p.com,Math.random):null);hi=0;push0=null;hud();nextHuman()}
function nextHuman(){me=-1;cur=null;pv=null;if(hi>=hum.length){ph='wait';wait=demo?.5:.7;btns();if(!demo&&plans.some(p=>!p))tip(t('think'),9);return}
  if(hum.length>1){ph='pass';btns();const n=pls[hum[hi]];sheet(t('pass')(n.n),t('passP'),[[t('me'),()=>{show('hud','btns');begin()},1]],COL[n.i])}else begin()}
let bend=false;function begin(){me=hum[hi];ph='plan';{const b=S.balls[me],F=field(S);bend=nav(S,F,b.x,b.y)>1.3*hyp(b.x-S.hole.x,b.y-S.hole.y)}const d=hyp(S.balls[me].x-S.hole.x,S.balls[me].y-S.hole.y);cur={k:d<170?'p':d>360?'m':'f',a:0,p:0};btns();hud();FX.turn();if(!seen.a){seen.a=1;tip(t('tip1'),6)}}
function setK(k){if(ph!=='plan')return;if(k==='h'&&pls[me].com<1&&S.fx!=='balde'){tip(t('noC'));return}const was=cur.k==='h';if((k==='h')!==was)cur.p=0;cur.k=k;pv=null;FX.tick();if(k==='h'){tip(t('tipH'),4)}btns()}
function done(){if(ph!=='plan'||cur.p<=0)return;plans[me]={...cur};FX.go();hi++;hud();nextHuman()}
function resolve(){if(SOL)solPre();$('tip').hidden=true;const H=plans.map((p,i)=>({...p,i})).filter(p=>p.k==='h');if(S.fx!=='balde')H.forEach(p=>pls[p.i].com--);cur=null;hud();btns();
  if(H.length){ph='push';wait=H.length>1?2.1:1.1;push0W=wait;push0={H,v:SOL?solV(H[0].a):sum(H)};const pm=hyp(...push0.v);say(H.length<2?t('moves'):pm<.3?t('nul'):pm>1.35?t('sums')(pm.toFixed(1).replace('.0','').replace('.',',')):t('mix'),S.hole.x,S.hole.y-62,1.9);FX.push()}else{if(SOL&&SOL.e)push0={H:[],v:SOL.e.v};swing()}}
function launch(){S.mt=0;ph='balls';swT=tm;rec=[];tIn=0;const TH_=!SOL&&!demo&&push0&&hyp(...push0.v)>.05?push0.H.map(p=>p.i):[];let ia=[];if(TH_.length){const q=copia(S);plans.forEach((p,i)=>p.k!=='h'&&shoot(q,i,p.a,p.p,p.k));ia=corre(q)[0]}if(push0){trail.push(null);kick(S,push0.v)}push0=null;wait=.6;let n=0;plans.forEach((p,i)=>{if(p.k==='h')return;n++;shoot(S,i,p.a,p.p,p.k);const b=S.balls[i];puff(b.x,b.y,6,['#fff',COL[pls[i].i]],60,{s:1.7})});if(n){hs=.05;shake=Math.max(shake,.22);let j=0;plans.forEach(p=>{if(p.k!=='h')FX.pau(p.k,p.p,j++*.035)})};if(!demo){const[q,t0,v]=corre(copia(S));tIn=t0>.3?t0:0;lnt=tIn&&v>85?1:0;lnA=0;const V=ia.filter(i=>!q.includes(i));rob=V.length?{V,L:TH_}:null}}
// tras parar todo: repetición da entrada, aviso de roubo e, por fin, a clasificación
function parou(){if(!demo&&!SOL&&S.ins.length&&tIn&&rec.length>20){const f=rec.at(-1);repo={t:rec[0].mt,end:f.mt,fin:{b:S.balls.map(b=>({...b})),h:{...S.hole},t:S.t},i:S.ins[0],eat:0};ph='rep';tails=pls.map(()=>[]);msg=null;repS();cam.x=S.hole.x;cam.y=S.hole.y;btns();FX.repe();return}roubo()}
function repS(){let k=0;while(k<rec.length-1&&rec[k+1].mt<=repo.t)k++;const q=rec[k];S.balls.forEach((b,i)=>{[b.x,b.y,b.h,b.in,b.R]=q.b[i]});S.hole.x=q.h[0];S.hole.y=q.h[1];S.t=q.t}
function repF(){if(!repo)return;const f=repo.fin;S.balls=f.b;S.hole=f.h;S.t=f.t;repo=null;tails=pls.map(()=>[]);roubo()}
function roubo(){if(!rob)return endRound();const{V,L}=rob,n=1;rob=null;ph='rob';wait=2.6;L.forEach(i=>{pls[i].pts+=n;pls[i].rob+=n});hud();const J=a=>a.map(i=>pls[i].n).join(' '+t('y')+' ');say(t('rob')+n,S.hole.x,S.hole.y-40,2.5,'#ffd040');tip(t('robT')(J(L),J(V)),2.5);FX.roubo();puff(S.hole.x,S.hole.y,16,['#ffd040',...L.map(i=>COL[pls[i].i])],110,{up:120,l:.6})}
function endRound(){eject(S);if(S.ins.length||rol>=ROLDAS)return finish();rol++;startRound()}
function finish(){ph='end';if(SOL)return solFin();const W=S.ins,D=S.balls.map(b=>hyp(b.x-S.hole.x,b.y-S.hole.y));pls.forEach(p=>p.gain=0);const rest=pls.map((_,i)=>i).filter(i=>!W.includes(i)).sort((a,b)=>D[a]-D[b]);let ti;
  if(W.length){W.forEach((i,n)=>pls[i].gain=(n?2:3)*(S.fx==='ouro'?2:1));if(pls.length>2&&W.length===1)pls[rest[0]].gain=1;ti=W.length>1?t('many'):t('inn')(pls[W[0]].n)}else{pls[rest[0]].gain=1;ti=t('near')(pls[rest[0]].n)}
  pls.forEach((p,i)=>{p.pts+=p.gain;p.gain+=p.rob;const m=W.includes(i);p.ins+=m;p.fst+=W[0]===i;p.h.push([p.gain,m])});fi++;if(demo){seq=mkSeq(8,1);fi=0;wait=1.6;ph='dend';return}
  const last=fi>=nf,rk=orde();hud();sheet(ti,t('rk')+' · '+t('field')+' '+fi+'/'+nf,[[last?t('final'):t('next'),last?final:startField,1]],null,rk)}
function sheet(ti,p,bt,cl,rk){$('eT').textContent=ti;$('eT').style.color=cl||'';$('eS').replaceChildren(...(rk||[]).map(p=>{const d=document.createElement('div');d.style.setProperty('--c',COL[p.i]);const o=document.createElement('u');o.textContent=p.pos+'º';const s=document.createElement('span');s.textContent=p.n;const e=document.createElement('em');e.textContent=p.gain?'+'+p.gain:'';const b=document.createElement('b');b.textContent=p.pts;d.append(o,document.createElement('i'),s,e,b);return d}));if(p){const q=document.createElement('p');q.textContent=p;$('eS').prepend(q)}
  $('eB').replaceChildren(...bt.map(([x,f,a])=>{const b=document.createElement('button');b.textContent=x;if(a)b.className='a';b.onclick=()=>{ac();f()};return b}));show('hud','end')}
const HI=pxI(IC.h,{k:'#120b1a',w:'#ffffff',b:'#120b1a'},19);
// ancho e posición en píxeles enteiros, para que o marco non deixe raias
const ctr=e=>{e.style.width='';const w=Math.ceil(e.getBoundingClientRect().width/2)*2,p=$('hud').getBoundingClientRect();e.style.width=w+'px';e.style.left=Math.floor(p.left+p.width/2-w/2)-p.left+'px'};
function hud(){if(demo)return;if(SOL)return solHud();$('ps').replaceChildren(...pls.map((p,i)=>{const d=document.createElement('div');d.className='p'+(pls.length>3?' n4':'')+(i===me&&ph==='plan'?' on':'');d.style.setProperty('--c',COL[p.i]);d.innerHTML=`<b><i></i><span></span></b><u>${p.pts}${plans[i]&&ph!=='end'?'<em></em>':''}<s>${HI.repeat(p.com)}</s></u>`;d.querySelector('span').textContent=p.n;return d}));$('tim').hidden=false;$('tim').textContent=t('round')+' '+rol+'/'+ROLDAS;ctr($('tim'));if(!$('fx').hidden)ctr($('fx'))}
function btns(){if(ph!=='plan'){$('btns').replaceChildren();return}const d=document.createElement('div');d.className='clubs';d.style.setProperty('--g',plF(pls[me].i,1));d.style.setProperty('--gb',COLD[pls[me].i]);['m','f','p','h'].forEach((k,j)=>{const b=document.createElement('button');b.dataset.k=k;b.innerHTML=pxI(IC[k],k==='h'?{k:'#120b1a',w:'#ffffff',b:'#120b1a'}:{h:'#ffffff',o:'#e8def8'},k==='h'?36:30)+`<span>${t('clubs')[j]}${k==='h'?' ×'+(S.fx==='balde'?'∞':pls[me].com):''}</span>`;b.className=(k==='h'?'com ':'')+(cur.k===k?'on ':'')+(k==='h'&&pls[me].com<1&&S.fx!=='balde'?'no':'');b.onclick=()=>{ac();setK(k)};d.append(b)});
  const g=document.createElement('button');g.className='act';g.id='ok';g.style.setProperty('--f',plF(pls[me].i));g.style.setProperty('--b',COLD[pls[me].i]);g.textContent=t('ready');g.disabled=cur.p<=0;g.onclick=done;$('btns').replaceChildren(d,g);const q=document.createElement('button');q.className='i q';q.textContent='?';q.setAttribute('aria-label',t('elt'));q.onclick=()=>legend();$('btns').append(q)}


/* ---------- efectos ---------- */
function puff(x,y,n,cs,sp,o={}){for(let i=0;i<n&&parts.length<300;i++){const a=Math.random()*TAU,v=sp*(.3+.7*Math.random());parts.push({x,y,z:o.z||2,vx:Math.cos(a)*v,vy:Math.sin(a)*v,vz:(o.up||70)*(.4+Math.random()*.6),l:.4+Math.random()*(o.l||.5),s:(o.s||2)*(.6+Math.random()*.7),c:cs[Math.random()*cs.length|0],a:Math.random()*6,w:(Math.random()-.5)*14,q:o.q})}}
const say=(s,x,y,d=1.5,cl='#ffc94a')=>msg={s,x,y,t:0,d,cl};
function ev(k,a,b,d){const Q=TEMAS[S.M.th];
  if(k==='hit'){FX.hit(b);if(b>200){shake=Math.max(shake,b/1500);puff(a.x,a.y,5,['#ffffff'],50,{s:1.4})}}
  if(k==='ball'){FX.ball(b);puff(a.x,a.y,8,['#ffffff','#ffe08a'],80,{s:1.6});if(b>160)hs=.04}
  if(k==='leaf'){FX.leaf(b);puff(a.x,a.y-6,9,[Q.roofl,Q.roof],65,{q:1,s:2.3,up:90})}
  if(k==='bump'){bs[a]=1;FX.bump()}
  if(k==='tramp'){ts[b]=1;FX.bump();puff(a.x,a.y,8,['#7cc0ff','#ffdc48'],80,{up:120})}
  if(k==='land'){a.fly=0;FX.land(b,S.M.sand.some(q=>inB(q,a.x,a.y)));puff(a.x,a.y,7,[Q.g2,'#ffffff'],60,{s:1.8})}
  if(k==='tube'){FX.tube();puff(b,d,10,['#d8a8ff','#ffffff'],70);tails.forEach(q=>q.push(null))}
  if(k==='splash'){FX.splash();puff(b,d,28,Q.bits,80,{up:170,l:.5,s:2.5});tails[S.balls.indexOf(a)]=[];say(t('water'),b,d-10,1)}
  if(k==='drain'){Object.assign(lk[a],{k:.999,x:S.hole.x,y:S.hole.y});FX.drain()}
  if(k==='eat'){FX.eat();const r=S.M.crates[a];fx.push({x:r[0],y:r[1],t:0,d:.28});puff(r[0],r[1],7,['#ffffff',Q.g2],70,{q:1});eatT=.5}
  if(k==='gem'){const g=S.M.gems[a],p=pls[b];p.com=Math.min(2,p.com+1);FX.gem();puff(g[0],g[1],18,['#ffc94a','#ffffff'],100,{up:140});say(t('plus'),g[0],g[1]-18,1.3,COL[p.i]);hud()}
  if(k==='in'){const h=S.hole,p=pls[a];hs=.08;eatT=.7;shake=.35;tails[a]=[];FX.win();puff(h.x,h.y,50,['#ffffff',COL[p.i],COL[p.i],'#ffc94a'],150,{q:1,up:210,l:1,s:2.7});wait=1.5;const un=!demo&&rol===1&&plans[a]&&plans[a].k!=='h';if(un)asFesta(p);else if(!demo&&asT<=0)say(t('inn')(p.n),h.x,h.y-44,1.7,COL[p.i])}}

/* ---------- escena ---------- */
const cv=$('c'),c=cv.getContext('2d');let dpr=1,VW=0,VH2=0;
const DIM=[];function roll(b,dx,dy){const d=hyp(dx,dy);b.R=b.R||[1,0,0,0,1,0,0,0,1];if(d<1e-4||d>50)return;const a=d/6,ux=-dy/d,uy=dx/d,C=Math.cos(a),n=Math.sin(a),k=1-C,m=[C+ux*ux*k,ux*uy*k,uy*n,ux*uy*k,C+uy*uy*k,-ux*n,-uy*n,ux*n,C],r=b.R,o=[];for(let i=0;i<3;i++)for(let j=0;j<3;j++)o.push(m[i*3]*r[j]+m[i*3+1]*r[3+j]+m[i*3+2]*r[6+j]);b.R=o}
// que pezas hai neste campo
const lenda=k=>{const q=t('el')[k],n=NOM[k];return n?[n[sv.lg][S.M.th],q[1]]:q};
const HAS={relevo:M=>M.Z?1:0,muro:M=>M.walls.length+M.rocks.length,mole:M=>M.moles.length,garda:M=>M.gards.length,pino:M=>M.bumps.length,pasa:M=>M.planks.length,disco:M=>M.discs.length,porta:M=>M.ports.length,rebote:M=>M.springs.length,bunker:M=>M.sand.length,charco:M=>M.lakes.length,paso:M=>M.hedges.length,muino:M=>M.blades.length,cinta:M=>M.slopes.length,tramp:M=>M.tramps.length,tobos:M=>M.tubes.length,extra:M=>M.gems.length},pezas=()=>Object.keys(HAS).filter(k=>HAS[k](S.M));
// por páxinas: tantas pezas como caiban na pantalla, sen desprazar
function legend(L=pezas(),back=ph==='plan'){const N=Math.max(2,Math.floor((innerHeight-150)/86));L.forEach(k=>seen[k]=1);if(SOL){L.forEach(k=>sv.se[k]=1);save()}const D=t('el'),R=L.slice(N);L=L.slice(0,N);$('eT').textContent=t('elt');$('eT').style.color='';$('eS').replaceChildren(...L.map(k=>{const d=document.createElement('div');d.className='lg';const p=document.createElement('p');const b=document.createElement('strong');const q=lenda(k);b.textContent=q[0]+'. ';p.append(b,q[1]);d.append(elIcon(k),p);return d}));const b=document.createElement('button');b.className='a';b.textContent=R.length?u('sg'):t('go');b.onclick=()=>{ac();if(R.length)return legend(R,back);show('hud','btns');if(!back)SOL?solAft():go1()};$('eB').replaceChildren(b);show('hud','end')}
function what(X,Y){const M=S.M,h=k=>lenda(k).join(': '),N=(x,y,r)=>hyp(x-X,y-Y)<r;for(const q of M.gems)if(N(q[0],q[1],24))return h('extra');for(const q of M.tramps)if(N(q[0],q[1],28))return h('tramp');for(const q of M.gards){const p=gardP(q,S.t);if(N(p[0],p[1]-6,24))return h('garda')}for(const q of M.bumps)if(N(q[0],q[1]-5,20))return h('pino');for(const q of M.moles)if(N(q[0],q[1]-12,q[2]+6))return h('mole');for(const q of M.discs)if(N(q[0],q[1],q[2]))return h('disco');for(const q of M.ports)if(hyp(...sd(X,Y+6,{ax:q[0],ay:q[1],bx:q[2],by:q[3]}))<16)return h('porta');for(const q of M.planks)if(hyp(...sd(X,Y,{ax:q.a[0],ay:q.a[1],bx:q.b[0],by:q.b[1]}))<q.w+6)return h('pasa');for(const q of M.tubes)if(N(q[0],q[1],26)||N(q[2],q[3],26))return h('tobos');for(const q of M.blades)if(N(q[0],q[1],q[2]))return h('muino');for(const q of M.slopes)if(inB(q,X,Y))return h('cinta');let m=null,md=24;for(const q of M.C){const d=hyp(...sd(X,Y+8,q))-q.r;if(d<md){md=d;m=q.k}}if(m&&m!=='o'&&md<16||m==='o'&&md<14)return h(m==='b'?'rebote':m==='h'?'paso':'muro');if(M.sand.some(q=>inB(q,X,Y)))return h('bunker');if(M.lakes.some((q,i)=>S.wa[i]&&inB(q,X,Y)))return h('charco');if(Math.abs(alt(M,X,Y))>5)return h('relevo');return''}
const IP={h:'#ffffff',w:'#ffffff',k:'#21152f',b:'#21152f'};
function fxUi(){const e=$('fx');if(!S.fx||demo){e.hidden=true;return}e.hidden=false;const r=VEN(S.fx)?Math.atan2(S.wind[1],S.wind[0])*57.3:0;e.innerHTML=pxI(IC[S.fx],IP,22)+`<span></span>`+(VEN(S.fx)?`<div style="rotate:${r}deg;display:grid">${pxI(IC.wd,IP,22)}</div>`:'');e.querySelector('span').textContent=t('cards')[S.fx][0]}
// panel de esquinas a escaleira (en píxeles de pantalla)
const FP={};function panel(x,y,w,h,cl,o=OL){const k=cl+o;nine(FP[k]||(FP[k]=marco(cl,mixH(cl,'#ffffff',.45),mixH(cl,OL,.2),o)),Math.round(x),Math.round(y),Math.round(w),Math.round(h))}
const IM={};function icoC(k){if(IM[k])return IM[k];const r=IC[k],b=new Buf(r[0].length,r.length);pSpr(b,0,0,r,{o:'#ffffff',h:'#ffffff',w:'#ffd040'});return IM[k]=b.cv()}
const F=n=>`400 ${n}px J10,monospace`;
function cartaD(cy){const k=clamp((2.3-wait)*5,0,1)*clamp(wait*5,0,1),[a,b]=t('cards')[S.fx],w=Math.min(300,VW-40),ch=VEN(S.fx)?178:142,x=VW/2-w/2,y=cy-90+Math.round((1-k)*6)*8;c.save();c.globalAlpha=k;panel(x,y,w,ch,'#fff2d0');c.fillStyle=S.fx==='ouro'?'#d89820':'#6a34a8';c.fillRect(x+3,y+9,w-6,47);c.fillStyle=OL;c.fillRect(x+3,y+56,w-6,3);c.imageSmoothingEnabled=false;const I=icoC(S.fx);c.drawImage(I,x+18,y+18,I.width*2.5|0,I.height*2.5|0);c.fillStyle='#fff';c.textAlign='center';c.font=F(32);c.fillText(a,VW/2+18,y+43,w-90);c.fillStyle=OL;c.font=F(24);let l='',yy=y+88;for(const q of b.split(' ')){if(c.measureText(l+q).width>w-40){c.fillText(l,VW/2,yy);yy+=24;l=''}l+=q+' '}c.fillText(l,VW/2,yy);if(VEN(S.fx)){c.translate(VW/2,yy+30);c.rotate(Math.atan2(S.wind[1],S.wind[0]));c.fillStyle='#6a34a8';c.fillRect(-28,-4,40,8);for(let i=0;i<4;i++)c.fillRect(8+i*5,-16+i*4,5,32-i*8)}c.restore()}
function windD(){if(!VEN(S.fx))return;const V=S.fx==='vendaval';const a=Math.atan2(S.wind[1],S.wind[0]),C=Math.cos(a),s=Math.sin(a);for(let i=0;i<(V?40:14);i++){const u=(tm*(V?.95:.35)+i*.37)%1,X=(i*197)%WW+C*(u*260-130),Y=(i*331)%WH+s*(u*260-130);al(Math.sin(u*3.14)*.75);pLine(g,A(X),A(Y),A(X+C*(V?62:34)),A(Y+s*(V?62:34)),1,'#ffffff')}al(1)}
// vista previa do plan: só a ve quen planea
let ro=[];
function preview(){if(pv&&pv.k===cur.k&&pv.a===cur.a&&pv.p===cur.p)return pv;const pt=[];let e;ro=[];if(cur.k==='h')e=holePath(S,cur.a,pt,SOL?solV(cur.a):0);else{const b={...S.balls[me],h:0,vz:0};lob(S,b,cur.a,cur.p,cur.k);e=predict(S,b,pt);if(cur.k!=='p'){const o=solo(S),n={...b,tc:0};let L=0,on=false;for(let k=0;k<900&&L<130;k++){const x=n.x,y=n.y;o.t+=DT;moveB(o,n,true);if(!on){if(n.h<=0||n.vz>0&&n.h<2&&k>9)on=true;continue}if(n.z)break;const d=hyp(n.x-x,n.y-y);L+=d>40?0:d;if(k%5===0)ro.push([n.x,n.y,n.h])}}}if(S.M.Z){const L=q=>{q[1]-=lf(q[0],q[1])};pt.forEach(L);ro.forEach(L);e=[...e];L(e)}return pv={k:cur.k,a:cur.a,p:cur.p,pt,e}}
function planD(){if(ph!=='plan')return;const cl=COL[pls[me].i],b=alz(cur.k==='h'?S.hole:S.balls[me]),r=(cur.k==='h'?S.fat+9:15)/PX+(Math.sin(tm*5)>0?1:0);pRing(g,A(b.x),A(b.y),r+1,r+1,1,OL);pRing(g,A(b.x),A(b.y),r,r,1,'#ffffff');
  if(cur.p<=0){if(cur.k!=='h'){const y=Ai(b.y)-15-Math.round(Math.abs(Math.sin(tm*4))*3);pSpr(g,Ai(b.x)-5,y,['ooooooooooo','okkkkkkkkko','.okkkkkkko.','..okkkkko..','...okkko...','....oko....','.....o.....'],{o:OL,k:cl})}return}
  // co burato fuxindo só se ve o teu empurrón: onde parará é cousa de arriscar
  if(cur.k==='h'&&SOL&&SOL.e){arrow(b.x,b.y,b.x+Math.cos(cur.a)*78,b.y+Math.sin(cur.a)*78,14,cl);return}
  const{pt,e:[X,Y]}=preview();let lp=[b.x,b.y];const ds=[];pt.forEach(p=>{if(hyp(p[0]-lp[0],p[1]-p[2]-lp[1])<13)return;lp=[p[0],p[1]-p[2]];ds.push(p)});
  al(.3);ds.forEach(p=>{if(p[2]>4)g.r(Ai(p[0]),Ai(p[1]),2,2,'#000000')});al(1);const dot=(p,s,k)=>{const x=Ai(p[0])-(s>>1),y=Ai(p[1]-p[2])-(s>>1);g.r(x-1,y,s+2,s,OL);g.r(x,y-1,s,s+2,OL);g.r(x,y,s,s,k)};ds.forEach(p=>dot(p,2,'#ffffff'));
  let lq=[X,Y];ro.forEach(p=>{if(hyp(p[0]-lq[0],p[1]-p[2]-lq[1])<15)return;lq=[p[0],p[1]-p[2]];dot(p,1,cl)});
  if(cur.k==='h'){arrow(b.x,b.y,b.x+Math.cos(cur.a)*78,b.y+Math.sin(cur.a)*78,14,cl);const x=Ai(X),y=Ai(Y),q=S.fat/PX;al(.7);pDisc(g,x,y,q,q*.74,'#120b1a');al(1);pRing(g,x,y,q+2,q*.74+2,1,cl);g.r(x-2,y,2,2,'#fff');g.r(x+1,y,2,2,'#fff')}
  else{const r=(cur.k==='p'?4:cur.k==='m'?9:7)+(Math.sin(tm*6)>0?1:0),x=A(X),y=A(Y);al(.35);pDisc(g,x,y,r,r*.8,cl);al(1);pRing(g,x,y,r+1,r*.8+1,1,OL);pRing(g,x,y,r,r*.8,1,'#ffffff');g.r(Math.round(x)-1,Math.round(y)-1,2,2,cl)}}
function pushD(){if(!push0||ph!=='push')return;const h=alz(S.hole),e=1-(1-clamp((push0W-wait)*2.2,0,1))**3,n={},G=50;push0.H.forEach(p=>{const k=Math.round(((p.a+7)%(Math.PI*2))/.35),i=n[k]=(n[k]||0)+1,ox=Math.cos(p.a)*G*(i-1)*e,oy=Math.sin(p.a)*G*(i-1)*e;arrow(h.x+ox,h.y+oy,h.x+ox+Math.cos(p.a)*(22+G)*e,h.y+oy+Math.sin(p.a)*(22+G)*e,12,COL[pls[p.i].i])});
  if(push0.H.length>1&&wait<1.15){const v=push0.v,m=hyp(...v),q=clamp((1.15-wait)*3,0,1);if(m>.05)arrow(h.x,h.y,h.x+v[0]/m*(30+G*m)*q,h.y+v[1]/m*(30+G*m)*q,20,'#ffffff');else if(q>.4){const x=Ai(h.x),y=Ai(h.y);for(const j of[-7,3]){g.r(x-10,y+j-1,20,6,OL);g.r(x-9,y+j,18,4,'#ffffff')}}}}
function cancelD(){const q=drag;if(!q||!q.mv)return;const z=q.p<=0,s=z?62:50;panel(q.x-s/2,q.y-s/2,s,s,z?'#f0503c':'#2a2148','#ffffff');c.fillStyle='#ffffff';const u=z?5:4;for(let i=-3;i<=3;i++){c.fillRect(Math.round(q.x+i*u-u/2),Math.round(q.y+i*u-u/2),u+1,u+1);c.fillRect(Math.round(q.x+i*u-u/2),Math.round(q.y-i*u-u/2),u+1,u+1)}}
const W2S=(x,y)=>[(x-cam.x)*cam.s+VW/2,(y-cam.y)*cam.s+topB()+HH()/2];
function txt(s,x,y,n,cl,mx){c.font=F(n);c.lineJoin='miter';c.miterLimit=2;c.lineWidth=n>24?7:5;c.strokeStyle=OL;c.strokeText(s,x,y,mx);if(n>24){c.fillStyle='#00000066';c.fillText(s,x+2,y+3,mx)}c.fillStyle=cl;c.fillText(s,x,y,mx)}
// volve pintar unha bóla baixa que está diante dun muro, dunha pedra, dun rebote ou da bandeira (e devolve o que teña ela diante)
function diante(i,forza){const b=S.balls[i],M=S.M;if(b.h>9||inside(M,b))return;const X=Ai(b.x),Y=Ai(b.y-1-b.h-lf(b.x,b.y)),y0=A(b.y),F=[],P=[];let si=!!forza;
  for(let y=Y-6;y<=Y+6;y++)for(let x=X-6;x<=X+6;x++){const d=DEP[y*BW+x];if(!d)continue;if(d>y0){const q=F[F.length-1];q&&q[1]===y&&q[0]+q[2]===x?q[2]++:F.push([x,y,1])}else si=true}
  M.springs.forEach((q,j)=>{for(let k=0;k<q.length-1;k++){const[dx,dy]=sd(b.x,b.y,{ax:q[k][0],ay:q[k][1],bx:q[k+1][0],by:q[k+1][1]});if(hyp(dx,dy)<30){if(dy>0)si=true;else P.push(j)}}});
  if(!si)return;ballD(b.x,b.y-1-b.h-lf(b.x,b.y),i,b.h,b.R);for(const[x,y,n]of F)bx.drawImage(uCan,x,y,n,1,x,y,n,1);P.forEach(j=>springD(j,bs[j]||0))}
function draw(){const M=S.M,Q=TEMAS[M.th],h=S.hole;bx.drawImage(gCan,0,0);
  M.lakes.forEach((q,i)=>{const o=lk[i],s=lkS[i][(tm*3|0)%4];if(o.k<=0)return;if(o.k>=1)bx.drawImage(s.c,s.x,s.y);else{bx.imageSmoothingEnabled=false;const X=A(o.x),Y=A(o.y);bx.drawImage(s.c,Math.round(X+(s.x-X)*o.k),Math.round(Y+(s.y-Y)*o.k),Math.ceil(s.c.width*o.k),Math.ceil(s.c.height*o.k))}});
  beS.forEach(s=>{const f=s[(tm*14|0)%8];bx.drawImage(f.c,f.x,f.y)});M.discs.forEach(q=>discoD(q,S.t,M.th));plS.forEach(s=>bx.drawImage(s.c,s.x,s.y));furrow();for(const q of M.tubes){tubeD(q[0],q[1]);tubeD(q[2],q[3])}M.tramps.forEach((q,i)=>trampD(q[0],q[1],ts[i]||0));M.gems.forEach((q,i)=>S.gm[i]&&coinD([q[0],q[1]-lf(q[0],q[1])],i));
  const ord=S.balls.map((b,i)=>i).filter(i=>!S.balls[i].in).sort((a,b)=>S.balls[a].y-S.balls[b].y),hiB=[],hu=alz(h),nv=nerv()&&tm%1.3<.85;if(nv){hu.x+=Math.round(Math.sin(tm*41))*2;hu.y+=Math.round(Math.sin(tm*33+1)*.6)*2}costaD();asRaios(hu);holeD(hu);if(ph==='balls')ord.forEach(dropD);ord.forEach(tailD);
  for(const i of ord){const b=S.balls[i],k=b.h>40?2.4:3.4;l=lf(b.x,b.y);al(.32);pDisc(g,Ai(b.x)+1,Ai(b.y-l)+1,k,k*.7,'#000000');al(1);b.h>9?hiB.push(i):ballD(b.x,b.y-1-b.h-l,i,b.h,b.R)}
  bx.drawImage(uCan,0,0);M.springs.forEach((q,i)=>springD(i,bs[i]||0));ord.forEach(i=>diante(i));M.ports.forEach(q=>portaD(q,S.t,M.th));M.bumps.forEach((q,i)=>pinoD(q,bs[100+i]||0,M.th));M.gards.forEach(q=>gardD(q,S.t,M.th));M.blades.forEach(o=>bladeD(o,S.t));
  if(inside(M,h))holeD(hu,true);ord.forEach(i=>{const b=S.balls[i];if(b.h<TH&&inside(M,b)){al(.8);ballD(b.x,b.y-6,i,0,b.R);al(1)}});const pao=h.y-S.fat*.5,alta=i=>{const b=S.balls[i];ballD(b.x,b.y-1-b.h-lf(b.x,b.y),i,b.h,b.R)};hiB.forEach(i=>S.balls[i].y<pao&&alta(i));flagD(hu);ord.forEach(i=>{const b=S.balls[i];if(b.y>=pao&&b.y<h.y+60&&Math.abs(b.x-h.x)<50)diante(i,1)});if(nerv())for(const[o,k]of[[0,-1],[.45,1],[.75,-1]]){const u=(tm*1.4+o)%1,X=Ai(hu.x)+Math.round(k*(8+u*7)),Y=Ai(hu.y)-Math.round(6+Math.sin(u*3.14)*8);if(u<.8){g.r(X-1,Y-1,4,5,OL);g.r(X,Y,2,3,'#7cd4ff');g.r(X,Y,1,1,'#ffffff')}}for(const i of hiB)if(S.balls[i].y>=pao)alta(i);
  swingD();windD();escD();planD();pushD();for(const p of parts){const s=Math.max(1,Math.round(p.s/1.4));g.r(Ai(p.x),Ai(p.y-p.z-lf(p.x,p.y)),s,s,p.c)}
  // á pantalla: ampliación enteira cando a cámara para
  const z=cam.s*PX*dpr,cy=topB()+HH()/2,sx=shake*shake,W=cv.width,H=cv.height;c.setTransform(1,0,0,1,0,0);c.fillStyle=Q.out;c.fillRect(0,0,W,H);c.imageSmoothingEnabled=false;c.drawImage(bcv,Math.round(VW*dpr/2-A(cam.x)*z+Math.sin(tm*61)*sx*9*dpr),Math.round(cy*dpr-A(cam.y)*z+Math.sin(tm*47+1)*sx*9*dpr),Math.round(BW*z),Math.round(BH*z));c.setTransform(dpr,0,0,dpr,0,0);
  if(demo){c.fillStyle='#18103070';c.fillRect(0,0,VW,VH2);return}
  c.textAlign='center';if(!(ph==='plan'&&cur.p>0)&&ph!=='swing'&&tm-swT>.35){const pos=[];ord.forEach(i=>{const b=S.balls[i];let[x,y]=W2S(b.x,b.y-b.h-lf(b.x,b.y));if(i===me&&ph==='plan')return;y-=ph==='rep'?9*Math.max(1,cam.s):9;for(const q of pos)if(Math.abs(q[0]-x)<46&&Math.abs(q[1]-y)<14)y=q[1]-14;pos.push([x,y]);pls[i].n&&txt(pls[i].n,Math.round(x),Math.round(y),17,'#ffffff')})}
  // foco sobre o burato en aneis graduados de píxel, franxa e rótulo
  if(lnA>0){const[X,Y]=W2S(h.x,h.y-lf(h.x,h.y)),Z=PX*cam.s,q=Math.max(2,Math.round(Z)),R=(150-70*lnA)*cam.s;c.save();for(const[e,o]of[[1,.34],[1.5,.4]]){c.globalAlpha=o*lnA;c.fillStyle='#120b1a';const L=R*e;for(let y=0;y<VH2;y+=q*2){const d=y+q-Y,w=Math.abs(d)<L?Math.round(Math.sqrt(L*L-d*d)/q/2)*q*2:0;if(!w)c.fillRect(0,y,VW,q*2);else{const a=Math.round(X)-w,b=Math.round(X)+w;if(a>0)c.fillRect(0,y,a,q*2);if(b<VW)c.fillRect(b,y,VW-b,q*2)}}}c.globalAlpha=1;const B=Math.round(58*lnA),y=VH2-B;c.fillStyle=OL;c.fillRect(0,y,VW,B);c.fillStyle='#ffd040';c.fillRect(0,y-3,VW,3);if(lnA>.6)txt(t('len'),VW/2,y+38,30,'#ffffff',VW-40);c.restore()}
  if(ph==='rep'){const y=VH2-92;c.fillStyle=OL;c.fillRect(0,y,VW,92);c.fillStyle='#ffd040';c.fillRect(0,y-3,VW,3);txt(t('rep'),VW/2+10,y+40,34,'#ffffff',VW-90);if(tm%1<.6){c.font=F(34);c.fillStyle='#f0503c';c.fillRect(Math.round(VW/2-c.measureText(t('rep')).width/2-20),y+20,14,14)}txt(t('repS'),VW/2,y+68,20,'#cfc6ee',VW-40)}
  if(ph==='carta')cartaD(cy);cancelD();asPan(cy);
  if(card){const k=clamp((2.4-wait)*4,0,1)*clamp(wait*3,0,1),y=Math.round(cy-10);c.save();c.globalAlpha=k;c.fillStyle='#181030e8';c.fillRect(0,y-46,VW,92);c.fillStyle='#ffd040';c.fillRect(0,y-46,VW,4);c.fillRect(0,y+42,VW,4);c.font=F(22);c.fillText(card.a,VW/2,y-16);c.fillStyle='#fff2d0';c.font=F(46);c.fillText(card.b,VW/2,y+24,VW-24);const tr=t('tra')[S.M.th];if(tr){c.font=F(22);txt(tr,VW/2,y+68,24,'#ffffff',VW-20)}c.restore()}
  if(msg){const u=clamp(msg.t*6,0,1),e=clamp((msg.d-msg.t)*4,0,1),[x,y]=W2S(msg.x,msg.y-lf(msg.x,msg.y));c.save();c.font=F(36);const w=Math.min(VW-16,c.measureText(msg.s).width)/2+8;c.globalAlpha=e;c.translate(Math.round(clamp(x,w,Math.max(w,VW-w))),Math.round(clamp(y-26*msg.t,topB()+80,VH2-60)));if(u<1)c.scale(.6+.4*u,.6+.4*u);txt(msg.s,0,0,36,msg.cl,VW-20);c.restore()}}
// miniatura de cada mundo
function mapI(i){const b=new Buf(20,16);for(let y=0;y<16;y++)for(let x=0;x<20;x++){const k=i<NW?i:[0,1,2,4,5,6,8,9,11][Math.min(8,x/2.2|0)],P=TEMAS[k],q=(x<2||x>17)&&(y<2||y>13)&&!((x===1||x===18)&&(y===1||y===14));if(q)continue;const e=x<2||x>17||y<2||y>13;b.set(x,y,x<1||x>18||y<1||y>14?OL:e?(y<2?P.lt:P.top):y===2?P.gd:k===1?(((x>>2)+(y>>2))%2?P.g2:P.g1):((x+(y>>1))>>2)%2?P.g1:P.g2)}pDisc(b,10,9,3.5,2.4,'#120b1a');b.r(7,8,2,2,'#ffffff');b.r(11,8,2,2,'#ffffff');return b.cv()}
/* ---------- son de golf: transitorio de ruído + modos que se apagan axiña (como madeira, metal ou plástico de verdade) ---------- */
function modal(L,v=1,at=0){const a=ac();if(!a)return;const n=a.currentTime+at;for(const[f,g0,d]of L){const o=a.createOscillator(),g=a.createGain();o.frequency.value=f*(1+(Math.random()-.5)*.04);g.gain.setValueAtTime(g0*v,n);g.gain.exponentialRampToValueAtTime(.0004,n+d);o.connect(g).connect(a.destination);o.start(n);o.stop(n+d+.02)}}
function ruido(at,d,type,f,v,to=f,q=.8,att=0){const a=ac();if(!a)return;if(!NB){NB=a.createBuffer(1,a.sampleRate,a.sampleRate);const c=NB.getChannelData(0);for(let i=0;i<c.length;i++)c[i]=Math.random()*2-1}const s=a.createBufferSource(),b=a.createBiquadFilter(),g=a.createGain(),n=a.currentTime+at;s.buffer=NB;s.loop=true;b.type=type;b.Q.value=q;b.frequency.setValueAtTime(f,n);b.frequency.exponentialRampToValueAtTime(to,n+d);if(att){g.gain.setValueAtTime(.0004,n);g.gain.exponentialRampToValueAtTime(v,n+att)}else g.gain.setValueAtTime(v,n);g.gain.exponentialRampToValueAtTime(.0004,n+d);s.connect(b).connect(g).connect(a.destination);s.start(n,Math.random()*.8);s.stop(n+d+.02)}
Object.assign(FX,{
 aire:()=>ruido(0,.2,'bandpass',420,.16,1900,1.4,.15),
 pau:(k,p,at)=>{const v=(.45+.55*p)*(k==='m'?.72:1);if(k==='m'){ruido(at,.014,'highpass',2200,.55*v);modal([[1150,.3,.075],[2380,.24,.05],[3850,.15,.032],[480,.26,.1]],v,at);ruido(at+.02,.3,'bandpass',1500,.07*v,480,1.2)}
  else if(k==='f'){ruido(at,.01,'highpass',3600,.45*v);modal([[2150,.2,.055],[3400,.17,.042],[5300,.09,.03]],v,at);ruido(at+.006,.1,'lowpass',520,.5*v,180)}
  else{ruido(at,.006,'highpass',2800,.16*v);modal([[860,.3,.06],[1730,.12,.035],[2900,.06,.02]],.7+.3*v,at)}},
 hit:h=>{const v=clamp(h/520,.06,.8),t=S.M.th;if(t===0)modal([[880,.2,.16],[2240,.12,.13],[3700,.06,.09]],v);else if(t===4)modal([[1850,.2,.09],[3150,.12,.07],[4700,.05,.04]],v);else if(t===5){modal([[260,.4,.08],[520,.14,.05]],v);ruido(0,.05,'lowpass',500,.25*v)}else if(t===6){const f=NOTAS[Math.random()*NOTAS.length|0];modal([[f,.34,.6],[f*2,.13,.4],[f*3,.06,.25],[f*4.02,.03,.15]],.35+.65*v)}else if(t===1){modal([[310,.4,.06],[700,.16,.04]],v);ruido(0,.02,'lowpass',1300,.25*v)}else{modal([[620,.28,.05],[1520,.2,.035],[2700,.1,.022]],v);ruido(0,.014,'highpass',1800,.3*v)}},
 ball:h=>{const v=clamp(h/300,.2,1);modal([[2650,.26,.032],[4150,.15,.022],[1400,.12,.03]],v);ruido(0,.005,'highpass',4000,.3*v)},
 land:(v,area)=>{const k=clamp(v/420,.08,.8);if(area)ruido(0,.16,'highpass',2600,.22*k+.04,1500);else{tone(130,.09,'sine',.45*k,58);ruido(0,.06,'lowpass',620,.4*k,200)}},
 win:()=>{[0,.1,.18,.24,.285,.32].forEach((q,i)=>modal([[540-i*12,.34,.055],[1210,.16,.04],[2300,.07,.02]],1-i*.14,q));[659,784,988,1319].forEach((f,i)=>tone(f,i>2?.4:.11,'triangle',.16,f,.46+i*.085))}});
/* ---------- golpe: cada quen fai o seu swing á vez e, xusto ao impactar, sae todo ---------- */
const SW=.66;let swT=-9;
function swing(){if(!plans.some(p=>p.k!=='h'))return launch();ph='swing';wait=SW;swA=0}
let swA=0;
function swingD(){const on=ph==='swing',a=tm-swT;if(!on&&a>.3)return;plans.forEach((p,i)=>{if(!p||p.k==='h')return;const b=S.balls[i],x0=A(on?b.x:b.lx),y0=A(on?b.y-lf(b.x,b.y):b.ly-lf(b.lx,b.ly)),w=p.k==='p'?.75:(p.k==='m'?2.2:1.8)*(.65+.35*p.p),L=p.k==='m'?19:p.k==='f'?17:14,q=SW-wait;let f;if(on)f=q<.36?-w*(1-(1-q/.36)**2):q<.48?-w:-w*(1-((q-.48)/(SW-.48))**2);else f=w*.85*(1-(1-Math.min(1,a/.2))**2);
  const c=Math.cos(p.a),s=Math.sin(p.a),hx=x0-c*4+c*Math.sin(f)*L,hy=y0+1-s*3+s*Math.sin(f)*L*.6-(1-Math.cos(f))*L*.9,px=x0-c*4-s*3,py=y0-L-1,id=pls[i].i;al(on?1:clamp((.3-a)*8,0,1));
  pLine(g,px,py,hx,hy,3,OL);const HD=(o,k)=>{if(p.k==='m')pDisc(g,hx,hy,3+o,2.4+o,k);else g.r(Math.round(hx-(p.k==='p'?3:2)-o),Math.round(hy-1-o),(p.k==='p'?6:4)+2*o,3+2*o,k)};HD(1,OL);pLine(g,px,py,hx,hy,1,'#e8ecf8');pLine(g,px,py,px+(hx-px)*.36,py+(hy-py)*.36,2,COL[id]);HD(0,p.k==='m'?'#a85c28':'#b8bed4');g.r(Math.round(hx)-1,Math.round(hy)-1,2,1,p.k==='m'?'#e0a060':'#ffffff');al(1)})}
/* ---------- clasificación ---------- */
const NUM=[['.#.','##.','.#.','.#.','###'],['##.','..#','.#.','#..','###'],['##.','..#','.#.','..#','##.'],['#.#','#.#','###','..#','..#']];
/* desempate: puntos → máis bólas metidas → máis veces a primeira en entrar → comparten posto */
const ORD=[p=>p.pts,p=>p.ins,p=>p.fst],crit=(a,b)=>ORD.findIndex(f=>f(a)!==f(b));
const orde=()=>{const o=[...pls].sort((a,b)=>{const k=crit(a,b);return k<0?0:ORD[k](b)-ORD[k](a)});o.forEach((p,i)=>p.pos=i&&crit(p,o[i-1])<0?o[i-1].pos:i+1);return o};
const desemp=o=>{for(let i=0;i+1<o.length;i++){const a=o[i],b=o[i+1];if(a.pts!==b.pts)continue;const k=crit(a,b);return k<0?t('tb0')(a.pts):t('tb')(a.n,a.pts,k,ORD[k](a),ORD[k](b))}return''};
function podio(o){const W=148,H=82,b=new Buf(W,H),R=rng(o[0].pts*31+7),n=o.length,sl=(n===2?[1,0]:n===3?[1,0,2]:[1,0,2,3]),w=30,x0=Math.round((W-sl.length*(w+3))/2),hh=[40,30,21,12];for(let i=0;i<46;i++)b.r(R()*W|0,R()*60|0,2,1+(R()*2|0),[...COL,'#ffffff'][R()*5|0]);
  sl.forEach((k,j)=>{const p=o[k],h=hh[p.pos-1],x=x0+j*(w+3),y=H-h,C=COL[p.i],D=COLD[p.i];b.r(x-1,y-1,w+2,h+1,OL);b.r(x,y,w,h,C);b.r(x,y,w,2,mixH(C,'#ffffff',.5));b.r(x+w-3,y+2,3,h,D);b.r(x,H-2,w,2,D);{const z=h>25?3:2,f=h>14?z:2;NUM[p.pos-1].forEach((r,v)=>[...r].forEach((q,u)=>{if(q==='#')b.r(Math.round(x+w/2-1.5*z)+u*z,y+(h>25?7:h>14?6:2)+v*(h>14?f:2)-(h>14?0:1),z,h>14?f:2,'#ffffff')}))}
   const s=8,X=x+w/2,Y=y-s-1;pDisc(b,X,Y,s+1.2,s+1.2,OL);for(let v=-s;v<=s;v++)for(let u=-s;u<=s;u++)if(u*u+v*v<=s*s+3){const l=-u*.55-v*.65;b.set(X+u,Y+v,l>5.6?mixH(C,'#ffffff',.55):l<-5?D:((u+v*3+60)%5===0&&(v+40)%2===0)?mixH(C,D,.5):C)}
   for(const e of[-4,2]){b.r(X+e,Y-2,3,4,'#ffffff');b.r(X+e+1,Y,2,2,OL)}p.pos===1?pSpr(b,X-3,Y+3,['k....k','.kkkk.'],{k:OL}):p.pos===2?b.r(X-2,Y+4,5,1,OL):pSpr(b,X-2,Y+3,['.kkk.','k...k'],{k:OL});if(p.pos===1)pSpr(b,X-6,Y-s-7,['y.....y.....y','yy...yyy...yy','yyy.yyyyy.yyy','yyyyyyyyyyyyy','yryyybyyyryyy','ddddddddddddd'],{y:'#ffd040',d:'#d89820',r:'#f0503c',b:'#3b86f7'})});return b.cv()}
function final(){const o=orde(),e=$('rank'),W=o.filter(p=>p.pos===1);W.forEach(p=>{sv.w=sv.w||{};sv.w[p.n]=(sv.w[p.n]||0)+1});save();$('rT').textContent=W.length>1?t('tie'):t('champ')(o[0].n);$('rP').replaceChildren(podio(o));
  $('rL').replaceChildren(...o.map(p=>{const d=document.createElement('div');d.style.setProperty('--c',COL[p.i]);d.innerHTML=`<u>${p.pos}º</u><i></i><span></span><s>${p.h.map(([q,m])=>`<em class="${m?'g':q?'':'z'}">${q}</em>`).join('')}</s><b>${p.pts}</b>`;d.querySelector('span').textContent=p.n;return d}));
  {const d=desemp(o);$('rE').textContent=d;$('rE').hidden=!d}$('rC').textContent=t('cells');const V=Object.entries(sv.w||{}).sort((a,b)=>b[1]-a[1]).slice(0,4);$('rW').textContent=t('wins')+': '+V.map(q=>q[0]+' '+q[1]).join(' · ');
  $('rB').replaceChildren(...[[t('menu'),toMenu],[t('again'),()=>newGame(pls.map(({k,i,n})=>({k,i,n})),nf,false),1]].map(([x,f,a])=>{const b=document.createElement('button');b.textContent=x;if(a)b.className='a';b.onclick=()=>{ac();f()};return b}));show('rank');[523,659,784,1047,784,1047].forEach((f,i)=>tone(f,i>4?.5:.13,'triangle',.18,f,i*.12))}

const CEN=/*DATOS:cen*/[];
const DIA=/*DATOS:dia*/[];
/*SOLO*/
/*RANKING*/
/*MUSICA*/
/* ---------- bucle ---------- */
// cámara lenta: só se a bóla (ou o burato) vén rápido; amodo parecería un freo. Ralentízase todo (bandeira, moedas, po), non só a bóla
const lento=()=>ph==='balls'&&lnt>0&&S.mt>tIn-.24&&S.mt<tIn+.02;
function frame(rd){let dt=rd;const ln=lento();if(ln){dt*=.24;if(!lento.on){lento.on=1;FX.lenta()}}else if(lento.on){lento.on=0;FX.volve()}lnA=clamp(lnA+(ln?rd*7:-rd*5),0,1);tm+=dt;shake=Math.max(0,shake-dt*1.8);blink-=dt;if(blink<0)blink=1.5+Math.random()*3;eatT=Math.max(0,eatT-dt);asT=Math.max(0,asT-dt);if(msg&&(msg.t+=dt)>msg.d)msg=null;if(tipT>0&&(tipT-=dt)<=0)$('tip').hidden=true;bs=bs.map(v=>Math.max(0,(v||0)-dt*2.4));ts=ts.map(v=>Math.max(0,(v||0)-dt*2.4));fx=fx.filter(f=>(f.t+=dt)<f.d);for(const w of lk)if(w.k<1&&w.k>0)w.k=Math.max(0,w.k-dt/1.2);
  for(const p of parts){p.l-=dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.z+=p.vz*dt;p.vz-=420*dt;p.a+=p.w*dt;if(p.z<0){p.z=0;p.vz*=-.3;p.vx*=.6;p.vy*=.6}}parts=parts.filter(p=>p.l>0);const h=S.hole;
  // as máquinas pensan de fondo mentres planean as persoas
  if(ph==='plan'||ph==='pass'||ph==='wait'){const t0=performance.now();for(let i=0;i<gens.length;i++){const g=gens[i];if(!g)continue;let r;do r=g.next();while(!r.done&&performance.now()-t0<5);if(r.done){plans[i]=r.value;gens[i]=null;hud()}if(performance.now()-t0>=5)break}}
  if(ph==='intro'){wait-=dt;if(wait<0)startRound()}
  else if(ph==='wait'){wait-=dt;if(wait<0&&plans.every(p=>p))resolve()}
  else if(ph==='push'){wait-=dt;if(wait<0)swing()}
  else if(ph==='swing'){wait-=dt;if(!swA&&wait<.2){swA=1;FX.aire()}if(wait<0)launch()}
  else if(ph==='carta'){wait-=dt;if(wait<0)go1()}
  else if(ph==='dend'){wait-=dt;if(wait<0)startField()}
  if(ph==='balls'){if(hs>0)hs-=dt;else{const P=S.balls.map(b=>[b.x,b.y]);frame.a=(frame.a||0)+dt;while(frame.a>=DT){frame.a-=DT;step(S,ev);if(tIn&&!SOL&&S.mt>tIn-.95&&S.mt<tIn+.35)rec.push({mt:S.mt,t:S.t,h:[S.hole.x,S.hole.y],b:S.balls.map(b=>[b.x,b.y,b.h,b.in,b.R])});if(hs>0)break}
      S.balls.forEach((b,i)=>{roll(b,b.x-P[i][0],b.y-P[i][1]);const v=hyp(b.vx,b.vy),q=tails[i];if(v>60&&!b.in)q.push({x:b.x,y:b.y-b.h,t:tm,v:clamp((v-60)/260,0,1)})})}
    const v=hyp(h.vx,h.vy);if(v>12){const l=trail[trail.length-1],R=Math.random;if(!l||hyp(l.x-h.x,l.y-h.y)>4){trail.push({x:h.x,y:h.y,t:tm,r:S.fat*.95,j:R()*4-1.5,l:R()*4-1.5,c:R()<.45?1+R()*2|0:0,cx:(R()<.5?-1:1)*(S.fat*.8+R()*7),cy:R()*12-6,cr:1.5+R()*2.6,g:R()<.4});if(R()<.4)puff(h.x,h.y,1,[TEMAS[S.M.th].soil2,TEMAS[S.M.th].g1],60,{q:1,s:2.2})}}
    if(still(S)&&hs<=0){wait-=dt;if(wait<0)parou()}}
  if(ph==='rob'){wait-=dt;if(wait<0)endRound()}
  if(ph==='rep'){repo.t+=dt*.42;repS();S.balls.forEach((b,i)=>{if(!b.in)tails[i].push({x:b.x,y:b.y-b.h,t:tm,v:.8})});if(!repo.eat&&repo.t>=tIn){repo.eat=1;eatT=.5;FX.eat();puff(h.x,h.y,14,['#ffffff',COL[pls[repo.i].i]],90,{up:120})}if(repo.t>=repo.end)repF()}
  if(nerv()){if(!nerv.on){nerv.on=1;FX.nerv();if(!sv.anv&&ph==='plan'){sv.anv=1;save();tip(t('nerv'),7)}}else if(ph==='plan'&&!sv.anv){sv.anv=1;save();tip(t('nerv'),7)}}else nerv.on=0;
  tails.forEach(q=>{while(q.length&&(!q[0]||tm-q[0].t>.42))q.shift()});flagA+=(clamp(-h.vx/300,-.7,.7)-flagA)*(1-Math.exp(-9*dt));
  // cámara: ao planear vese a bóla, o burato e onde caería
  let P;const B=S.balls;if(ph==='intro'){const u=clamp((2-wait)/1.5,0,1),e=u*u*(3-2*u);cam.x=h.x+(S.M.tee[0]-h.x)*e;cam.y=h.y+(S.M.tee[1]-h.y)*e}
  else{if(ph==='plan'){P=bend?[{x:70,y:80},{x:690,y:1060}]:[B[me],h];if(SOL&&SOL.e)P.push({x:clamp(h.x+Math.cos(SOL.e.a)*90,60,WW-60),y:clamp(h.y+Math.sin(SOL.e.a)*90,60,WH-60)});if(cur.p>0){const e=preview().e;P.push({x:e[0],y:e[1]})}}else if(ph==='push'||ph==='hole')P=[h];else if(ph==='rep')P=[h,h];else if(ph==='rob')P=[h];else if(ph==='balls'){P=B.filter(b=>!b.z&&!b.in);P=[...P,h];if(lento())P=[h]}else P=[h,...B.filter(b=>!b.in)];
    let a=1e9,b=1e9,e=-1e9,d=-1e9;for(const p of P){a=Math.min(a,p.x);b=Math.min(b,p.y);e=Math.max(e,p.x);d=Math.max(d,p.y)}const s=clamp(Math.min(VW/(e-a+110),HH()/(d-b+150)),allS(),baseS()*(ph==='push'||ph==='hole'?.85:ph==='rep'?1.7:ln?1.6:1)),k=1-Math.exp(-(ln?8:ph==='plan'&&drag?2.2:4)*rd);cam.x+=((a+e)/2-cam.x)*k;cam.y+=((b+d)/2-(demo?-30:14)-cam.y)*k;const vz=s*PX*dpr,fz=Math.floor(vz+.02),sn=(fz>0&&vz/fz<1.16?fz:Math.ceil(vz)/vz<1.1?Math.ceil(vz):vz)/(PX*dpr);cam.s+=(sn-cam.s)*k;if(Math.abs(sn-cam.s)<.004)cam.s=sn}
  const hw=VW/2/cam.s,hh=HH()/2/cam.s,lim=(v,a,W2,m,n)=>a*2>W2+m+n?(W2+n-m)/2:clamp(v,a-m,W2-a+n);cam.x=lim(cam.x,hw,WW,20,20);cam.y=lim(cam.y,hh,WH,demo?40:64/cam.s,40)}
let last=0;function loop(n){const dt=Math.min(.05,(n-last)/1000||0);last=n;frame(dt);draw();requestAnimationFrame(loop)}

/* ---------- entrada: arrastrar en calquera sitio apunta; o plan queda fixado ata premer Listo ---------- */
cv.addEventListener('pointerdown',e=>{ac();if(ph==='rep'){repF();return}if(ph==='intro'){wait=Math.min(wait,.2);return}if(ph!=='plan'||drag)return;try{cv.setPointerCapture(e.pointerId)}catch(_){}drag={id:e.pointerId,x:e.clientX,y:e.clientY,p:0,mv:false,o:{a:cur.a,p:cur.p}}});
cv.addEventListener('pointermove',e=>{if(!drag||e.pointerId!==drag.id||ph!=='plan')return;const dx=e.clientX-drag.x,dy=e.clientY-drag.y,d=hyp(dx,dy);if(d>12&&!drag.mv){drag.mv=true;$('tip').hidden=true}if(!drag.mv)return;drag.p=clamp((d-26)/105,0,1);if(d>3)cur.a=Math.atan2(-dy,-dx);cur.p=drag.p;if(cur.k==='h'){cur.a=Math.atan2(dy,dx);cur.p=drag.p>0?1:0}$('ok').disabled=cur.p<=0});
const up=e=>{if(!drag||e.pointerId!==drag.id)return;if(drag.mv&&drag.p<=0)FX.cancel();else if(drag.mv)FX.tick();else if(ph==='plan'){const s=what((e.clientX-VW/2)/cam.s+cam.x,(e.clientY-topB()-HH()/2)/cam.s+cam.y);if(s)tip(s,5)}drag=null};cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);

/* ---------- interface ---------- */
// carné de Cagando: garda estrelas, reto e partida, e pon o teu nome. Só na web publicada; se non carga, o xogo vai igual
if(/\.vercel\.app$/.test(location.hostname)){const e=document.createElement('script');e.async=true;e.src='https://cagar.vercel.app/carne-xogo.js';document.head.append(e)}
function rows(){const K=t('kinds'),q=window.CarneXogo&&CarneXogo.quen();if(q&&!sv.set[0].k&&!sv.set[0].n){sv.set[0].n=q.slice(0,12);save()}$('rows').replaceChildren(...sv.set.map((p,i)=>{const d=document.createElement('div');d.className='r';d.style.setProperty('--c',COL[i]);const n=document.createElement('input');n.id='n'+i;n.maxLength=12;n.disabled=p.k>0;n.placeholder=t('pl')+' '+(i+1);n.setAttribute('aria-label',n.placeholder);n.value=p.k===0?p.n:p.k===1?t('bots')[i]:'';n.oninput=()=>{p.n=n.value;save()};const b=document.createElement('button');b.textContent=K[p.k];b.className=['','pc','off'][p.k];b.onclick=()=>{p.k=(p.k+1)%3;save();rows()};d.append(document.createElement('i'),n,b);return d}));
  const ok=sv.set.filter(p=>p.k<2).length>1;$('bGo').disabled=!ok;$('bGo').style.opacity=ok?1:.4;$('uni').innerHTML=[...t('maps'),t('mixW')].map((n,i)=>{const m=i<NW?i:MEST;return`<button class="${sv.mp===m?'on':''}" data-m="${m}">${n}</button>`}).join('');[...$('uni').children].forEach((b,i)=>b.prepend(mapI(i)));$('seg').innerHTML=`<span>${t('fields')}</span>`+[3,6,9].map(n=>`<button class="${sv.nf===n?'on':''}" data-n="${n}">${n}</button>`).join('')}
$('uni').onclick=e=>{const b=e.target.closest('button');if(b){sv.mp=+b.dataset.m;save();rows()}};$('seg').onclick=e=>{const b=e.target.closest('button');if(b){sv.nf=+b.dataset.n;save();rows()}};
$('bGo').onclick=()=>{demo=false;ac();newGame(sv.set.map((p,i)=>({k:p.k,i,n:p.k?t('bots')[i]:(p.n.trim()||t('pl')+' '+(i+1))})).filter(p=>p.k<2),sv.nf,false)};
function toMenu(){SOL=null;solMenu();$('fx').hidden=true;drag=null;newGame([0,1,2,3].map(i=>({k:1,i,n:''})),1,true);show('menu')}
function ui(){document.documentElement.lang=LG[sv.lg];document.querySelectorAll('[data-t]').forEach(e=>e.textContent=t(e.dataset.t));$('fb').innerHTML=FLAGS[sv.lg];$('fl').innerHTML=FLAGS.map((f,i)=>i===sv.lg?'':`<button data-i="${i}" aria-label="${LG[i]}">${f}</button>`).join('');$('snd').innerHTML=pxI(IC[sv.snd?'s1':'s0'],{},30);{const on=sv.snd&&sv.mus!==0;$('mus').innerHTML=pxI(on?NOTA:NOTX,{x:'#e0402c'},27);$('mus').setAttribute('aria-pressed',!!on)}$('hl').replaceChildren(...t('help').map(h=>{const l=document.createElement('li');l.textContent=h;return l}));rows();solMenu();$('bCb').textContent=t('back')}
$('fb').onclick=()=>$('fl').hidden=!$('fl').hidden;$('fl').onclick=e=>{const b=e.target.closest('button');if(!b)return;sv.lg=+b.dataset.i;save();$('fl').hidden=true;ui()};$('snd').onclick=()=>{sv.snd=sv.snd?0:1;save();ui()};
$('bPlay').onclick=()=>{rows();show('setup')};$('bHelp').onclick=()=>show('help');$('bBack').onclick=$('bBack2').onclick=()=>show('menu');$('bMenu').onclick=()=>{const m=SOL&&SOL.m;m==='cen'?cenV():m==='dia'?diaV():toMenu()};$('bCen').onclick=()=>{ac();cenV()};$('bDia').onclick=()=>{ac();diaV()};$('bCb').onclick=toMenu;
addEventListener('resize',resize);$('bMenu').innerHTML=pxI(IC.bk,{},22);$('lg').append(logo());frames();resize();ui();toMenu();requestAnimationFrame(loop);document.fonts&&document.fonts.load('20px J10');
