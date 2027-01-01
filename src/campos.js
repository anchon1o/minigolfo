/* ---------- TRAZADOS ----------
   Cada campo é un percorrido da saída ao burato. Calcúlase o camiño, córtase en seccións e en cada corte móntase un obstáculo COMPLETO que atravesa o paso
   (nada queda solto no medio do campo). Cada mundo ten as súas pezas favoritas. sg=9 na definición indica que o campo é destes; mx = dificultade (0-4). */
const PEZ=[['rampla','tubo','pinos','mole'],['muino','cinta','foso','garda'],['foso','garda','muino','mole'],['foso','garda','mole','chicane'],['garda','pinos','chicane','rampla'],['tubo','cinta','garda','pinos'],['pinos','muino','cinta','garda'],['garda','tubo','muino','mole'],['disco','mole','foso','pinos'],['disco','muino','garda','tubo'],['porta','foso','garda','mole'],['porta','pinos','tubo','rampla'],['canon','foso','garda','pinos'],['canon','garda','pinos','mole'],['iman','cinta','muino','mole'],['canon','porta','garda','tubo'],['canon','disco','pinos','cinta'],['garda','foso','muino','mole'],['iman','porta','tubo','rampla'],['foso','garda','mole','pinos']],
 RESTO=['chicane','pinos','foso','muino','garda','mole','rampla'];
function trazo(seed,th,o,df){
  const R=rng(seed*7919+13),T=OUT[o],hole=T.h[R()*T.h.length|0],O=T.o,M={th,sd:seed,nv:1,...WG[th],tee:T.t,hole,out:O,lakes:[],sand:[],walls:[],rocks:[],springs:[],hedges:[],gems:[],blades:[],slopes:[],tramps:[],tubes:[],bumps:[],gards:[],planks:[],moles:[],discs:[],ports:[],cans:[],mags:[],hills:[]};
  M.rg=(M.rg||400)*.86;
  const W=38,H2=56,cel=(x,y)=>clamp(x/20|0,0,W-1)+clamp(y/20|0,0,H2-1)*W,edge=(x,y)=>{let m=1e9;for(let i=0;i<O.length;i++){const a=O[i],b=O[(i+1)%O.length];m=Math.min(m,hyp(...sd(x,y,{ax:a[0],ay:a[1],bx:b[0],by:b[1]})))}return m};
  // camiño máis curto, custando máis canto máis pegado ao bordo: vai polo medio do paso
  const E=new Float32Array(W*H2),F=new Float32Array(W*H2).fill(1e6),Q=[cel(...hole)];for(let i=0;i<E.length;i++){const x=i%W*20+10,y=(i/W|0)*20+10;E[i]=inP(O,x,y)?1+70/Math.max(18,edge(x,y)):0}F[Q[0]]=0;
  for(let q=0;q<Q.length;q++){const i=Q[q],x=i%W,y=i/W|0;for(let a=-1;a<2;a++)for(let b=-1;b<2;b++){const X=x+a,Y=y+b,j=X+Y*W;if(!(a||b)||X<0||Y<0||X>=W||Y>=H2||!E[j])continue;const d=F[i]+(a&&b?28:20)*E[j];if(d<F[j]-.5){F[j]=d;Q.push(j)}}}
  let P=[[...T.t]],i=cel(...T.t);for(let n=0;n<400&&F[i]>0;n++){let b=i;for(const d of[-1,1,-W,W,-W-1,-W+1,W-1,W+1])if(F[i+d]<F[b])b=i+d;if(b===i)break;i=b;P.push([i%W*20+10,(i/W|0)*20+10])}P.push([...hole]);
  for(let k=0;k<12;k++)P=P.map((p,j)=>j&&j<P.length-1?[0,1].map(c=>(P[j-1][c]+p[c]*2+P[j+1][c])/4):p);
  const D=[0];for(let j=1;j<P.length;j++)D.push(D[j-1]+hyp(P[j][0]-P[j-1][0],P[j][1]-P[j-1][1]));const LT=D.at(-1);M.lt=LT;
  const en=s=>{let j=1;while(j<P.length-1&&D[j]<s)j++;const u=(s-D[j-1])/(D[j]-D[j-1]||1);return[0,1].map(c=>P[j-1][c]+(P[j][c]-P[j-1][c])*u)},par=v=>Math.round(v/2)*2;
  // corte do paso na distancia s: o máis estreito dos rumbos recto ou a 45º que sexa case perpendicular ao camiño
  const corte=(s,recto)=>{const c=en(s),a=en(s-40),b=en(s+40),l=hyp(b[0]-a[0],b[1]-a[1])||1,t=[(b[0]-a[0])/l,(b[1]-a[1])/l];let m=null;
   for(let k=0;k<(recto?2:4);k++){const g=k*(recto?Math.PI/2:Math.PI/4),u=[Math.cos(g),Math.sin(g)],n=Math.abs(u[0]*t[0]+u[1]*t[1]);if(n>.5)continue;const ray=q=>{let d=0;while(d<700&&inP(O,c[0]+u[0]*q*d,c[1]+u[1]*q*d))d+=4;return d-2},A=ray(-1),B=ray(1),w=(A+B)*(1+n*.5);if(!m||w<m.w)m={w,u,A,B}}
   if(!m)return null;const{u,A,B}=m;let v=[-u[1],u[0]];if(v[0]*t[0]+v[1]*t[1]<0)v=[u[1],-u[0]];return{c:c.map(par),u,v,A,B,s}};
  const occ=[[...T.t,84],[...hole,56]],libre=(x,y,r)=>inP(O,x,y)&&edge(x,y)>r+6&&occ.every(q=>hyp(q[0]-x,q[1]-y)>q[2]+r+12),pt=(k,a,b)=>[par(k.c[0]+k.u[0]*a+k.v[0]*b),par(k.c[1]+k.u[1]*a+k.v[1]*b)];
  const ocupa=(k,a0,a1,b,r)=>{for(let a=a0;a<=a1;a+=Math.max(20,r))occ.push([...pt(k,a,b),r])};
  // muro de bordo a bordo cun oco centrado en x (medido sobre o corte) de medio ancho h
  const muro=(k,x,h,b=0)=>{if(x-h>-k.A+16)M.walls.push([pt(k,-k.A-6,b),pt(k,x-h,b)]);if(x+h<k.B-16)M.walls.push([pt(k,x+h,b),pt(k,k.B+6,b)]);ocupa(k,-k.A,k.B,b,16)};
  const oco=(k,h)=>{const a=-k.A+h+26,b=k.B-h-26;return a>b?(k.B-k.A)/2:clamp((R()-.5)*(k.A+k.B)*.5,a,b)};
  const lagoa=(k,x0,x1,b0,b1)=>{const p=[],n=Math.max(3,Math.round((x1-x0)/40));for(let j=0;j<=n;j++)p.push(pt(k,x0+(x1-x0)*j/n,b0+(j&&j<n?(R()-.5)*12:0)));for(let j=n;j>=0;j--)p.push(pt(k,x0+(x1-x0)*j/n,b1+(j&&j<n?(R()-.5)*12:0)));M.lakes.push({p});ocupa(k,x0,x1,(b0+b1)/2,(b1-b0)/2)};
  const PZ={
   muino:k=>{if(k.A+k.B<150)return 0;const l=46+R()*8|0,x=oco(k,l+12);muro(k,x,l+12);M.blades.push([...pt(k,x,0),l,(R()<.5?-1:1)*(2.5-df*.12+R()*.5)]);occ.push([...pt(k,x,0),l+10]);return 1},
   canon:k=>{const w=k.A+k.B;if(w<140)return 0;const x=clamp((R()-.5)*w*.6+(k.B-k.A)/2,-k.A+36,k.B-36),y=clamp((R()-.5)*w*.6+(k.B-k.A)/2,-k.A+40,k.B-40),a=pt(k,x,-58),b=pt(k,y,84+R()*26);if(!inP(O,...a)||!inP(O,...b)||edge(...a)<24||edge(...b)<30)return 0;M.walls.push([pt(k,-k.A-6,0),pt(k,k.B+6,0)]);ocupa(k,-k.A,k.B,0,16);M.cans.push([...a,...b]);occ.push([...a,26],[...b,26]);return 1},
   iman:k=>{const w=k.A+k.B;if(w<170)return 0;const h=50,x=oco(k,h),z=R()<.5?-1:1;muro(k,x,h);const a=pt(k,x+z*(h+14),-44);if(!inP(O,...a)||edge(...a)<20)return 0;M.mags.push([...a,150,th===18?-620:560]);occ.push([...a,34]);const b=pt(k,x-z*(h+4),56);if(R()<.6&&inP(O,...b)&&edge(...b)>20){M.mags.push([...b,130,th===18?-560:500]);occ.push([...b,34])}return 1},
   disco:k=>{const w=k.A+k.B;if(w<160)return 0;const r=Math.min(66,w/2-16),x=oco(k,r);muro(k,x,r+4);M.discs.push([...pt(k,x,0),r,(R()<.5?-1:1)*(2.1+R()*.6)]);occ.push([...pt(k,x,0),r+8]);return 1},
   porta:k=>{const w=k.A+k.B;if(w<130)return 0;const h=Math.min(46,w/2-24),x=oco(k,h);muro(k,x,h+4);M.ports.push([...pt(k,x-h+6,0),...pt(k,x+h-6,0),2.6+R()*.9,R()]);occ.push([...pt(k,x,0),h+6]);return 1},
   garda:k=>{if(k.A+k.B<150)return 0;const h=Math.min(64,(k.A+k.B)/2-30),x=oco(k,h);muro(k,x,h);M.gards.push([...pt(k,x,0),k.u[0],k.u[1],h-17,2.1+R()*.8-df*.1,R()]);occ.push([...pt(k,x,0),h]);return 1},
   foso:k=>{const g=38+df*4,x=oco(k,30);lagoa(k,-k.A-4,k.B+4,-g,g);M.planks.push({a:pt(k,x,-g-16),b:pt(k,x,g+16),w:k.A+k.B>300&&df<2?30:23});occ.push([...pt(k,x,-g-20),30],[...pt(k,x,g+20),30]);return 1},
   tubo:k=>{if(k.A+k.B<150)return 0;const x=oco(k,40),q=x>0?-k.A+34:k.B-34;if(Math.abs(q-x)<90)return 0;muro(k,q,30);const a=pt(k,x,-62),b=pt(k,x*.4,92+R()*30);if(!inP(O,...a)||!inP(O,...b)||edge(...a)<26||edge(...b)<26)return 0;M.tubes.push([...a,...b]);occ.push([...a,24],[...b,24]);return 1},
   chicane:k=>{const w=k.A+k.B,z=R()<.5?1:-1,d=w>360?64:56;if(w<170)return 0;for(const[q,b]of[[z,-d],[-z,d]])muro(k,q>0?k.B-Math.max(44,w*.17):-k.A+Math.max(44,w*.17),Math.max(44,w*.17),b);ocupa(k,-k.A,k.B,0,50);if(R()<.5){const c=pt(k,0,0);M.gems.push(c)}return 1},
   cinta:k=>{if(k.A+k.B<150||Math.abs(k.u[0]*k.u[1])>.01)return 0;const x=oco(k,34),contra=df>1&&R()<.4,v=Math.abs(k.v[1])>.5,c=pt(k,x,0),l=58,s=contra?-1:1;muro(k,x,34);if(contra)muroOco(k,x);M.slopes.push([...c,v?24:l,v?l:24,v?0:Math.sign(k.v[0])*s,v?Math.sign(k.v[1])*s:0]);occ.push([...pt(k,x,-40),34],[...pt(k,x,40),34]);return 1},
   rampla:k=>{const w=k.A+k.B,n=w>260?2:1,x=oco(k,40);for(let j=0;j<n;j++){const c=pt(k,n>1?-k.A+w*(j+1)/3:x,-64);M.tramps.push(c);occ.push([...c,24])}if(R()<.55)lagoa(k,-k.A-4,k.B+4,-14,62);else if(w<330){M.hedges.push([pt(k,-k.A+8,8),pt(k,k.B-8,8)]);ocupa(k,-k.A,k.B,8,24)}else muro(k,-k.A+34,24,10);return 1},
   pinos:k=>{const w=k.A+k.B,m=(k.B-k.A)/2,e=62,f=Math.min(3,Math.max(2,w/130|0));let n=0;for(let j=0;j<f;j++)for(let q=0;q<Math.min(6,(w-50)/e|0);q++){const z=Math.min(6,(w-50)/e|0)-(j%2),a=m+(q-(z-1)/2)*e;if(q>=z)continue;const c=pt(k,a,(j-(f-1)/2)*56);if(!inP(O,...c)||edge(...c)<32)continue;M.bumps.push([...c,12]);n++}ocupa(k,-k.A,k.B,0,f*28);return n>2},
   mole:k=>{const w=k.A+k.B,x=w>220?(R()-.5)*30:(k.B-k.A)/2+(R()<.5?-1:1)*14;if(w<160)return 0;const c=pt(k,x,0);M.moles.push([...c,36]);occ.push([...c,50]);for(const z of[-1,1]){const q=pt(k,x+z*(92+R()*16),18+R()*16);if(inP(O,...q)&&edge(...q)>42)M.rocks.push([...q,20+R()*7|0]),occ.push([...q,26])}if(R()<.7){const q=pt(k,x+(R()-.5)*40,92);if(inP(O,...q)&&edge(...q)>54){M.sand.push([...q,56,34,R()*9|0]);occ.push([...q,54])}}return 1}};
  // cinta en contra: deixa tamén un paso estreito a un lado, para quen non queira loitar con ela
  function muroOco(k,x){const L=M.walls,j=x>0?L.length-2:L.length-1,q=L[j];if(!q)return;const l=hyp(q[1][0]-q[0][0],q[1][1]-q[0][1]);if(l<110)return;const a=.45,c=u=>[0,1].map(z=>par(q[0][z]+(q[1][z]-q[0][z])*u)),d=27/l;L[j]=[q[0],c(a-d)];L.push([c(a+d),q[1]])}
  // ningún muro novo pode tocar os obstáculos que xa hai
  const tr=q=>q.slice(1).map((b,i)=>[q[i],b]),ds=(p,s)=>hyp(...sd(p[0],p[1],{ax:s[0][0],ay:s[0][1],bx:s[1][0],by:s[1][1]})),gi=(a,b,c)=>(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]),preto=(s,t)=>gi(s[0],s[1],t[0])*gi(s[0],s[1],t[1])<0&&gi(t[0],t[1],s[0])*gi(t[0],t[1],s[1])<0||Math.min(ds(s[0],t),ds(s[1],t),ds(t[0],s),ds(t[1],s))<46;
  const cruza=(w,h)=>{const N=[...M.walls.slice(w),...M.hedges.slice(h)].flatMap(tr),V=[...M.walls.slice(0,w),...M.hedges.slice(0,h)].flatMap(tr),O2=[...M.discs,...M.blades,...M.moles,...M.gards].map(q=>[q[0],q[1],q[4]>20?q[4]:q[2]]);return N.some(s=>V.some(t=>preto(s,t))||O2.some(o=>{const d=ds(o,s);return d<o[2]*.6}))};
  // nin os pinos poden quedar riba dun muro, dunha ponte ou da auga
  const pinta=(b,w)=>{const t=[...M.walls,...M.hedges,...M.planks.map(q=>[q.a,q.b])].flatMap(tr);return(b<M.bumps.length||w<M.walls.length||M.lakes.length)&&M.bumps.some(p=>t.some(s=>ds(p,s)<26)||M.lakes.some(l=>inP(l.p,p[0],p[1])))};
  /* reparto: cortes separados ao longo do camiño; a primeira peza é a máis propia do mundo */
  const quer=[1,2,3,3,4][df],n=Math.max(1,Math.min(quer,Math.floor((LT-260)/185)+(LT>430?0:1))),fav=PEZ[th].slice(),us=new Set;let pos=0;M.pz=[];
  for(let j=0;j<n;j++){const a=150,b=LT-130,paso=(b-a)/n;let ok=0;for(let q=0;q<26&&!ok;q++){const s=a+paso*(j+.5)+(R()-.5)*paso*.5,L=(q<14?fav:RESTO).filter(z=>!us.has(z)),z=L[j===0&&q<6&&df?R()*2|0:R()*L.length|0];if(!z)continue;const k=corte(s,z==='cinta');if(!k||pos&&s-pos<150)continue;
     const copia=JSON.stringify(M),oc=occ.length;const nW=M.walls.length,nH=M.hedges.length,nB=M.bumps.length;if(PZ[z](k)&&!cruza(nW,nH)&&!pinta(nB,nW)){ok=1;us.add(z);pos=s;M.pz.push(z)}else{const c=JSON.parse(copia);for(const x in c)M[x]=c[x];occ.length=oc}}}
  /* arredor do burato, segundo a dificultade: búnker en medialúa ou arco de muro aberto por un lado */
  {const a=en(LT-60),g=Math.round(Math.atan2(a[1]-hole[1],a[0]-hole[0])/(Math.PI/4))*Math.PI/4,at=(r,w)=>[par(hole[0]+Math.cos(w)*r),par(hole[1]+Math.sin(w)*r)],sg=R();
   if(df>1&&sg<.5){const s=R()<.5?1:-1,L=[-1.1,-.55,0,.55,1.1].map(w=>at(74,g+w+s*.35));if(L.every(q=>inP(O,...q)&&edge(...q)>12&&occ.slice(2).every(o=>hyp(o[0]-q[0],o[1]-q[1])>o[2]+14)))M.walls.push(L),L.forEach(q=>occ.push([...q,14]))}
   else if(df>0&&sg<.85)for(const w of sg<.68?[.9,-.9]:[0]){const q=at(98,g+w);if(inP(O,...q)&&edge(...q)>46&&occ.slice(2).every(o=>hyp(o[0]-q[0],o[1]-q[1])>o[2]+48))M.sand.push([...q,46,34,R()*9|0]),occ.push([...q,46])}}
  // comodíns fóra da liña recta: hai que ir por eles
  for(let j=0,k=M.gems.length;k<2&&j<400;j++){const x=par(70+R()*620),y=par(90+R()*940);if(hyp(x-T.t[0],y-T.t[1])>170&&libre(x,y,16)){M.gems.push([x,y]);occ.push([x,y,16]);k++}}
  // relevo só onde queda sitio de verdade, entre obstáculos
  {const z=R();if(z<.28)M.hills.push([...hole,92,80,18+R()*8|0,0]);else if(z<.45)M.hills.push([...hole,100,86,-(18+R()*8)|0,0]);let k=0;const m=1+(R()<.7)+(R()<.4);for(let j=0;j<500&&k<m;j++){const x=80+R()*600|0,y=100+R()*900|0,q=R();if(!libre(x,y,j<250?60:40)||M.hills.some(h=>hyp(h[0]-x,h[1]-y)<170))continue;M.hills.push(q<.5?[x,y,90+R()*34|0,80+R()*28|0,30+R()*14|0,0]:q<.8?[x,y,90+R()*32|0,78+R()*26|0,-(28+R()*10)|0,0]:[x,y,140+R()*36|0,58+R()*12|0,28+R()*10|0,(R()*4|0)*Math.PI/4]);k++}}
  return M}
