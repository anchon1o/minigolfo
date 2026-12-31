/* Música orixinal de Minigolfo: un tema por mundo (0-7, a mesma orde que os mundos) e M para o menú.
   Melodía: «nota.duración» en corcheas; - é silencio. Forma: A A' B A' (A' remata co final `z`).
   e: segundos por corchea · w: corcheas por compás (8 se non se di) · sw: balanceo · s: acompañamento
   l: instrumento da melodía · l2: o que a colle no B · c: o que fai os acordes.
   Para gravala: python3 tools/musica/gravar.py */
const TEMAS={
 M:{e:.222,s:'bossa',l:'vibra',l2:'frauta',c:'nylon',
  a:'Fmaj7 Fmaj7 Gm7 C7 Am7 D7 Gm7 C7',m:'a4.3 g4.1 a4.2 c5.2|d5.3 c5.1 a4.4|bb4.3 a4.1 bb4.2 d5.2|e5.3 d5.1 bb4.4|c5.3 d5.1 e5.2 g5.2|f#5.3 e5.1 d5.2 c5.2|bb4.2 c5.2 d5.2 f5.2|e5.6 -.2',
  za:'Gm7 C7 F6',z:'bb4.2 c5.2 d5.2 e5.2|f5.6 -.2',n:2,zc:'Gm7,C7 F6',
  b:'Bbmaj7 Bbm6 Am7 D7 Gm7 G7 C7 C7',mb:'f5.3 e5.1 f5.2 d5.2|db5.3 c5.1 db5.2 f5.2|e5.6 c5.2|d5.4 c5.4|bb4.3 a4.1 bb4.2 d5.2|b4.3 a4.1 b4.2 d5.2|c5.4 d5.4|e5.4 d5.2 c5.2'},
 0:{e:.265,s:'espazo',l:'theremin',l2:'theremin',c:'vibra',
  a:'Gmaj7 Ebmaj7 Gmaj7 Ebmaj7 Cmaj7 Cm6 Bm7 D7',m:'d5.6 b4.2|bb4.6 d5.2|d5.3 e5.1 f#5.2 d5.2|g5.4 d5.4|e5.6 d5.2|eb5.4 d5.2 c5.2|d5.6 b4.2|a4.6 -.2',
  zc:'Am7,D7 Gmaj7',z:'c5.2 b4.2 a4.4|g4.6 -.2',
  b:'Am7 D7 Bm7 E7 Am7 D7 Ebmaj7 D7',mb:'c5.3 b4.1 c5.2 e5.2|d5.4 c5.4|b4.3 a4.1 b4.2 d5.2|d5.4 b4.4|c5.2 d5.2 e5.2 g5.2|f#5.6 e5.2|g5.4 f5.2 d5.2|c5.4 a4.4'},
 1:{e:.178,w:6,s:'valse',l:'acordeon',l2:'acordeon',c:'nylon',
  a:'G G D7 D7 D7 D7 G G G G7 C C Am D7 G G',m:'b4.2 c5.2 d5.2|g5.4 d5.2|c5.2 d5.2 e5.2|f#5.4 c5.2|c5.2 b4.2 c5.2|e5.4 d5.2|b4.2 a4.2 b4.2|d5.6|b4.2 c5.2 d5.2|g5.4 f5.2|e5.2 f5.2 g5.2|e5.4 c5.2|e5.2 d5.2 c5.2|b4.2 c5.2 a4.2|g4.6|g4.2 -.4',f:'ABA',
  b:'Em Em B7 B7 Em Em Am Am D7 D7 G G C D7 G D7',mb:'e5.2 f#5.2 g5.2|b5.4 g5.2|a5.2 g5.2 f#5.2|d#5.6|e5.2 f#5.2 g5.2|e5.4 b4.2|c5.2 d5.2 e5.2|a5.6|f#5.2 g5.2 a5.2|c6.4 a5.2|g5.2 a5.2 b5.2|g5.4 d5.2|e5.2 f#5.2 g5.2|f#5.2 e5.2 d5.2|g5.6|d5.2 c5.2 a4.2'},
 2:{e:.205,s:'calipso',l:'pan',l2:'pan',c:'uke',
  a:'C F G7 C C F G7 C',m:'g4.1 c5.2 d5.1 e5.2 d5.1 c5.1|a4.1 c5.2 d5.1 c5.4|b4.1 d5.2 e5.1 f5.2 e5.1 d5.1|e5.3 d5.1 c5.2 -.2|g4.1 c5.2 d5.1 e5.2 d5.1 c5.1|f5.3 e5.1 d5.2 c5.2|d5.1 e5.2 d5.1 b4.2 a4.1 b4.1|c5.4 -.4',
  b:'F C G7 C7 F C D7 G7',mb:'a5.3 g5.1 f5.2 a5.2|g5.3 f5.1 e5.4|f5.3 e5.1 d5.2 f5.2|e5.4 g5.2 -.2|a5.3 g5.1 f5.2 e5.2|e5.2 d5.1 c5.1 e5.2 g5.2|f#5.3 e5.1 d5.2 f#5.2|g5.4 f5.2 d5.2'},
 3:{e:.215,s:'exotica',l:'twang',l2:'frauta',c:'vibra',
  a:'Am Am Dm Am F E7 Am E7',m:'a4.3 b4.1 c5.2 b4.2|a4.4 e4.4|a4.3 b4.1 c5.2 d5.2|c5.4 a4.4|c5.3 d5.1 c5.2 a4.2|b4.3 c5.1 b4.2 g#4.2|a4.6 -.2|b4.2 c5.2 d5.2 b4.2',
  zc:'Am Am',z:'a4.6 e4.2|a4.4 -.4',
  b:'Dm Dm Am Am B7 B7 E7 E7',mb:'f5.3 e5.1 d5.2 f5.2|e5.2 d5.2 c5.2 d5.2|e5.6 c5.2|a4.6 -.2|d#5.3 e5.1 f#5.2 d#5.2|b4.4 a4.2 b4.2|e5.3 d5.1 c5.2 b4.2|g#4.4 b4.4'},
 4:{e:.21,s:'trineo',sw:.33,l:'celesta',l2:'celesta',c:'piano',
  a:'Cmaj7 Am7 Dm7 G7 Em7 A7 Dm7 G7',m:'e5.3 f5.1 g5.2 e5.2|c5.4 d5.2 e5.2|f5.3 g5.1 a5.2 f5.2|d5.4 e5.2 f5.2|g5.3 a5.1 b5.2 g5.2|e5.4 c#5.4|d5.2 e5.2 f5.2 a5.2|g5.6 -.2',
  zc:'Dm7,G7 C6',z:'d5.2 e5.2 f5.2 d5.2|c5.6 -.2',
  b:'Fmaj7 Fm6 Em7 A7 D7 D7 G7 G7',mb:'a5.4 g5.2 f5.2|ab5.4 g5.2 f5.2|g5.4 e5.4|c#5.2 d5.2 e5.2 g5.2|f#5.3 e5.1 d5.2 e5.2|f#5.2 g5.2 a5.4|g5.4 f5.2 e5.2|d5.6 -.2'},
 5:{e:.33,w:6,s:'barca',l:'frauta',l2:'frauta',c:'harpa',
  a:'D Bm7 Em7 A7 F#m7 Bm7 Em7 A7',m:'f#5.3 e5.1 f#5.1 a5.1|d5.3 b4.3|g5.3 f#5.1 e5.1 g5.1|e5.3 c#5.3|a5.2 g5.1 f#5.2 e5.1|d5.3 f#5.3|g5.2 f#5.1 e5.2 d5.1|e5.5 -.1',
  zc:'A7 D',z:'c#5.2 d5.1 e5.2 c#5.1|d5.5 -.1',
  b:'Gmaj7 Gm6 F#m7 B7 Em7 E7 A7 A7',mb:'b5.3 a5.1 g5.1 b5.1|bb5.3 a5.1 g5.1 e5.1|a5.3 f#5.3|d#5.2 e5.1 f#5.3|g5.2 f#5.1 e5.2 g5.1|g#5.2 f#5.1 e5.3|a5.3 g5.2 f#5.1|e5.5 -.1'},
 6:{e:.225,s:'clasico',l:'piano',l2:'corda',c:'piano',
  a:'G G D7 G C G D7 G',m:'d5.2 b4.1 c5.1 d5.2 g5.2|f#5.1 g5.1 a5.1 g5.1 d5.4|c5.2 a4.1 b4.1 c5.2 f#5.2|a5.1 g5.1 f#5.1 g5.1 b4.4|e5.2 c5.1 d5.1 e5.2 g5.2|d5.2 e5.1 d5.1 b4.4|c5.1 b4.1 a4.1 g4.1 a4.2 f#4.2|g4.4 -.4',
  b:'Em B7 Em A7 D A7 D D7',mb:'g5.2 e5.1 f#5.1 g5.2 b5.2|a5.1 g5.1 f#5.1 e5.1 d#5.4|e5.2 f#5.1 g5.1 e5.2 b4.2|c#5.1 d5.1 e5.1 f#5.1 g5.4|f#5.2 d5.1 e5.1 f#5.2 a5.2|g5.1 f#5.1 e5.1 d5.1 c#5.4|d5.4 a4.2 b4.2|c5.1 b4.1 c5.1 e5.1 d5.2 c5.2'},
 7:{e:.225,w:6,s:'danza',l:'clave',l2:'coro',c:'clave',
  a:'Dm Dm A7 A7 Gm Dm A7 Dm',m:'a4.2 bb4.2 a4.2|d5.4 a4.2|g4.2 a4.2 g4.2|c#5.4 g4.2|bb4.2 c5.2 d5.2|a4.4 f4.2|g4.2 e4.2 c#5.2|d5.6',
  b:'Bb F C7 F Gm Dm E7 A7',mb:'d5.2 c5.2 d5.2|f5.4 c5.2|bb4.2 a4.2 bb4.2|c5.4 a4.2|bb4.2 c5.2 d5.2|f5.4 e5.2|d5.2 b4.2 g#4.2|a4.4 c#5.2'}};
const NOT={c:0,d:2,e:4,f:5,g:7,a:9,b:11},midi=s=>{const q=/^([a-g])([#b]?)(\d)$/.exec(s);return 12*(+q[3]+1)+NOT[q[1]]+(q[2]==='#'?1:q[2]==='b'?-1:0)},hz=m=>440*2**((m-69)/12),
 TIP={'':[0,4,7],m:[0,3,7],6:[0,4,7,9],m6:[0,3,7,9],7:[0,4,7,10],m7:[0,3,7,10],maj7:[0,4,7,11]},
 acorde=s=>{const q=/^([A-G])([#b]?)(.*)$/.exec(s),r=(NOT[q[1].toLowerCase()]+(q[2]==='#'?1:q[2]==='b'?11:0))%12;return{r,n:TIP[q[3]].map(x=>(r+x)%12)}};
// monta a lista de sons dun tema: [segundo, instrumento, nota midi, duración, forza, lado]
function musNotas(T){const w=T.w||8,E=T.e,ev=[],compases=x=>x.split(' ').map(c=>c.split(',').map(acorde)),mel=x=>x.split('|').map(c=>c.split(' ').map(n=>{const i=n.lastIndexOf('.');return[n.slice(0,i),+n.slice(i+1)]}));
 let A={c:compases(T.a),m:mel(T.m)},B={c:compases(T.b),m:mel(T.mb)},A2=T.z?{c:A.c.slice(0,6).concat(compases(T.zc)),m:A.m.slice(0,6).concat(mel(T.z))}:A;
 const S=T.f==='ABA'?[A,B,A]:[A,A2,B,A2],sw=p=>p%2>=1&&T.sw?T.sw:0,cedo=(b,p)=>(b*w+p+sw(p))*E;let b=0,ant=[60,64,67];
 // disposición do acorde preto da anterior, entre sol3 e la4
 const voz=n=>{let best=null,bd=1e9;for(let k=0;k<n.length;k++){const v=[];let l=54;for(let i=0;i<n.length;i++){let m=n[(k+i)%n.length]+48;while(m<=l)m+=12;v.push(m);l=m}const d=Math.abs(v.reduce((a,x)=>a+x,0)/v.length-ant.reduce((a,x)=>a+x,0)/ant.length)+(v.at(-1)>70?9:0);if(d<bd){bd=d;best=v}}return ant=best};
 S.forEach((P,si)=>P.m.forEach((c,i)=>{const L=P.c[i],at=p=>L[L.length>1&&p>=w/2?1:0],fin=si===S.length-1,alt=si===2&&S.length>3||T.f&&si===1;let p=0;
   for(const[n,d]of c){if(n!=='-'){const m=midi(n);ev.push([cedo(b,p),alt?T.l2:T.l,m,d*E*.96,(p===0?1:.88),-.05]);
     // na última volta, segunda voz por debaixo en notas do acorde
     if(fin&&d>1){const q=at(p).n;let x=m-3;while(!q.includes(((x%12)+12)%12))x--;ev.push([cedo(b,p),T.l2,x,d*E*.9,.42,.3])}}p+=d}
   const s=T.s,baixo=(p,k,d,v=1)=>{const q=at(p);let m=36+(k?q.n[2]:q.r);if(m<38)m+=12;if(k===2)m=36+q.r+12;ev.push([cedo(b,p),s==='clasico'||s==='espazo'?'pizz':'contra',m,d*E,v,0])},toca=(p,d,v=1,ras=.012)=>voz(at(p).n).forEach((m,j)=>ev.push([cedo(b,p)+j*ras,T.c,m,d*E,v,.28])),bate=(p,k,v=1)=>ev.push([cedo(b,p),k,0,.1,v,k==='kik'?0:-.25]);
   if(s==='bossa'){baixo(0,0,2.8);baixo(3,1,1,.7);baixo(4,1,2.8,.95);baixo(7,0,1,.7);(b%2?[1,4,6]:[0,3,6]).forEach(p=>toca(p,1.7,.85));for(let p=0;p<8;p++)bate(p,'shk',p%2?.55:p%4?.8:1);(b%2?[2,4]:[0,3,6]).forEach(p=>bate(p,'rim'));bate(0,'kik');bate(4,'kik',.8)}
   else if(s==='calipso'){baixo(0,0,2.6);baixo(3,1,2.4,.9);baixo(6,2,1.6,.85);[2,3,6,7].forEach((p,j)=>toca(p,.8,j%2?.75:1,.016));for(let p=0;p<8;p++)bate(p,'shk',p%4===2?1:.5);[3,6,7].forEach(p=>bate(p,p===7?'con':'cog',.8));bate(0,'kik');bate(4,'kik')}
   else if(s==='valse'){baixo(0,b%2,1.8);toca(2,1.2,.9);toca(4,1.2,.75);bate(0,'kik',.7);bate(2,'esc',.8);bate(4,'esc',.6)}
   else if(s==='danza'){baixo(0,b%2,1.8);[2,4].forEach(p=>toca(p,.9,.55));const v=voz(at(0).n);v.slice(0,3).forEach(m=>ev.push([cedo(b,0),'coro',m,w*E,.34,.2]));if(b%2)bate(4,'oso',.8);bate(0,'kik',.6)}
   else if(s==='exotica'){baixo(0,0,2.4);baixo(3,0,.9,.7);baixo(4,1,1.8,.9);baixo(6,2,1.6,.7);[2,6].forEach(p=>toca(p,1.8,.36));[[0,'con'],[1,'bon'],[2,'bon'],[3,'con'],[4,'bon'],[6,'con'],[7,'bon']].forEach(([p,k])=>bate(p,k,p%4?.6:.9));if(b%4===3)bate(7,'cog',.6);bate(4,'shk',.9)}
   else if(s==='trineo'){const q=at(0),q2=at(4),r=36+q.r+(q.r<2?12:0);[[0,r],[2,36+q.n[1]+(q.n[1]<2?12:0)],[4,36+q2.n[2]+(q2.n[2]<2?12:0)],[6,36+q2.n.at(-1)+(q2.n.at(-1)<2?12:0)]].forEach(([p,m])=>ev.push([cedo(b,p),'contra',m,1.7*E,.9,0]));toca(3,1,.6);if(b%2)toca(6,1,.5);for(let p=0;p<8;p+=2){bate(p,'cas',p%4?1:.7);bate(p,'esc',p%4?.8:.4)}bate(3,'esc',.35);bate(7,'esc',.35)}
   else if(s==='barca'){baixo(0,b%2?1:0,5.4,.8);const v=voz(at(0).n),x=[v[0],v[1],v[2],v[3]||v[0]+12,v[2],v[1]];x.forEach((m,j)=>ev.push([cedo(b,j),'harpa',m,2*E,j?.7:.95,.3]));if(b%2===0)bate(0,'onda',.9)}
   else if(s==='espazo'){baixo(0,0,3.6,.9);baixo(4,1,3.4,.7);const v=voz(at(0).n);v.forEach(m=>ev.push([cedo(b,0),'almofada',m,w*E*1.04,.8,.1]));[0,2,3,5,6].forEach((p,j)=>ev.push([cedo(b,p),'vibra',v[[0,2,3,1,2][j]%v.length]+12,1.6*E,.32,.4]));bate(2,'esc',.5);bate(6,'esc',.5)}
   else if(s==='clasico'){const v=voz(at(0).n).slice(0,3),v2=L.length>1?voz(at(4).n).slice(0,3):v;for(let p=0;p<8;p++){const x=p<4?v:v2;ev.push([cedo(b,p),'piano',x[[0,2,1,2][p%4]]-12,1.1*E,p%4?.42:.58,.25])}baixo(0,0,1.6,.8);baixo(4,1,1.6,.65);if(b%2===0)v.forEach(m=>ev.push([cedo(b,0),'corda',m,w*2*E*.5,.28,-.3]))}
   b++}));
 return{ev,dur:b*w*E}}

const o={};for(const k in TEMAS)o[k]=musNotas(TEMAS[k]);process.stdout.write(JSON.stringify(o));
