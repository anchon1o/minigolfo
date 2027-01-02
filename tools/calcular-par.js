// Busca con sementes un campo para cada posto e calcula o par xogándoo cunha máquina que tira case sen fallos.
// Uso: node tools/calcular-par.js cen|dia|mapas [desde] [ata]   (vai gardando en data/par-<lista>-<desde>.json; con «xuntar» pásase a data/campos.json)
//   «desde» deixa sen tocar os anteriores: no reto do día, os campos xa xogados (3 por día)
//      node tools/calcular-par.js xuntar
// Par = golpes que precisa esa máquina de media nove veces, coa fuxida do burato distinta cada vez, redondeado. Faino sempre que cambie a física ou o trazado.
const fs=require('fs'),path=require('path'),R=path.join(__dirname,'..'),F=path.join(R,'data/campos.json'),K=process.argv[2];
const D=JSON.parse(fs.readFileSync(F));
if(K==='xuntar'){for(const f of fs.readdirSync(path.join(R,'data')).filter(f=>/^par-/.test(f))){const[,k]=f.split('-');for(const[i,q]of JSON.parse(fs.readFileSync(path.join(R,'data',f))))D[k][i]=q;fs.unlinkSync(path.join(R,'data',f))}
 fs.writeFileSync(F,'{\n'+Object.entries(D).map(([k,v])=>`"${k}":[\n${v.map(q=>JSON.stringify(q)).join(',\n')}\n]`).join(',\n')+'\n}\n');process.exit()}
const MUN=20,L=D[K],SO=process.env.SO?JSON.parse(fs.readFileSync(process.env.SO))[K]:null; // SO=ficheiro.json: {lista:[postos]}, para refacer só eses
if(!L){console.log('Lista descoñecida. Usa cen, dia ou mapas');process.exit(1)}
const DESDE=+process.argv[3]||0,TOT={cen:MUN*25,mapas:MUN*12,dia:L.length}[K],ATA=Math.min(TOT,+process.argv[4]||TOT);
let s=fs.readFileSync(path.join(R,'src/xogo.js'),'utf8').replace('/*CAMPOS*/',()=>fs.readFileSync(path.join(R,'src/campos.js'),'utf8')).replace('/*VERBENA*/',()=>fs.readFileSync(path.join(R,'src/verbena.js'),'utf8'));
eval(s.slice(0,s.indexOf('/*END*/'))+`
RUI=.4;const N=9,Rn=rng(99);
// xoga un campo; devolve os golpes, 11 se non entra, 99 se algo sae mal
const xoga=(M,g,fx,sd)=>{const s=fresh(M,1);s.t=Rn()*9;let r=0;while(!s.ins.length&&r<ROLDAS){r++;deal(s,fx<0?'':CARDS[fx],rng(sd+5));const e=g?escapa(s,g,K==='cen'?Rn:escR(sd,r)):null,q0=Object.create(s);if(e)q0.hole={...s.hole,x:e.eg[0],y:e.eg[1]};const it=think(q0,0,0,Rn);let q;do q=it.next();while(!q.done);if(e)kick(s,e.v);s.mt=0;if(q.value.k!=='h')shoot(s,0,q.value.a,q.value.p,q.value.k,q.value.ef);let c=0;do step(s);while(!still(s)&&c++<3000);if(c>2999||s.balls.some(b=>!b.in&&!inP(M.out,b.x,b.y)))return 99;eject(s)}return s.ins.length?r:11};
const proba=(M,g,fx,sd,lo,hi)=>{let t=0,cedo=0;for(let i=0;i<N;i++){const r=xoga(M,g,fx,sd);if(r>10)return null;t+=r;if(i===2&&(t/3<lo-.7||t/3>hi+.9))return null}const m=t/N;return m>=lo&&m<=hi?m:null};
// que lle toca a cada posto: [mundo,dificultade,fuxida,carta,media mínima,media máxima]
const quere=i=>{if(K==='mapas'){const th=i/12|0,df=[0,1,1,2,2,3,2,3,1,3,4,2][i%12];return[th,df,0,-1,1.5,5.4]}
 if(K==='dia'){const c=L[i],df=[1,2,3][i%3]+(i%21>17?1:0);const b=i/MUN|0,R=rng(b*31+7),S=Array.from({length:MUN},(_,j)=>j);for(let j=MUN-1;j>0;j--){const k=R()*(j+1)|0;[S[j],S[k]]=[S[k],S[j]]}return[process.env.MD?JSON.parse(process.env.MD)[i]??c[1]:S[i%MUN],df,c[5],c[6],[1.9,2.5,2.8][i%3],[3.4,4.3,5.4][i%3]]}
 const c=L[i>199?100+i%100:i],w=i/25|0,p=i%25,df=Math.min(4,Math.floor(p/6.3+(w>2?.5:0)+(w>5?.4:0)));return[w===0?2:w===2?0:w,df,c[5],c[6],[1.5,2,2.4,2.8,3.1][df],[3,3.8,4.5,5.3,6][df]]};
// REPAR=1: non cambia os campos, só volve medir o par (cando cambia a física). Os que quedan moi curtos ou imposibles saen en /tmp/refacer-<lista>-<desde>.json para pasalos logo por SO
if(process.env.REPAR){const o=[],mal=[];for(let i=DESDE;i<ATA;i++){const q=L[i];if(q[3]!==9)continue;const M=prep(gen(...q.slice(0,5)));let t=0,x=0;for(let k=0;k<N;k++){const r=xoga(M,q[5],q[6],q[0]);t+=Math.min(r,11);if(r>10)x++}const m=t/N,c=quere(i);if(x>1||m<c[4]-.35||m>c[5]+.9)mal.push(i);o.push([i,[...q.slice(0,7),Math.max(2,Math.round(m))]]);if(o.length%50===0)console.log(i,mal.length)}fs.writeFileSync('${path.join(R,'data')}/par-'+K+'-'+DESDE+'-.json',JSON.stringify(o));fs.writeFileSync('/tmp/refacer-'+K+'-'+DESDE+'.json',JSON.stringify(mal));console.log('feito',o.length,'refacer',mal.length);process.exit()}
const sai=[],ult=[],SAL='${path.join(R,'data')}/par-'+K+'-'+DESDE+'-.json';let t0=Date.now();
for(let i=DESDE;i<ATA;i++){if(SO&&!SO.includes(i))continue;const[th,df,g,fx,lo,hi]=quere(i),VB=th===9&&K!=='dia'?K==='cen'?i%25:[1,3,5,6,7,9,10,12,13,18,19,22][i%12]:-1;let ok=null;if(VB>=0){for(let k=0;k<160&&!ok;k++){const sd=(K==='cen'?4e5:5e5)+i*200+k,M=gen(sd,th,VB,8,df);if(M.mal)continue;prep(M);const m=proba(M,g,fx,sd,k<80?1.5:1.2,k<80?5.6:7);if(m)ok=[sd,th,VB,8,df,g,fx,Math.max(2,Math.round(m))]}if(!ok)console.log('Sen campo bo para o',i);else{sai.push([i,ok]);console.log(i,ok.join())}if(i%25===24||i>=ATA-1||SO)fs.writeFileSync(SAL,JSON.stringify(sai));continue}for(let k=0;k<260&&!ok;k++){const ab=k>120?.3:0,o=(i*5+(i/14|0)*3+k*9+(K==='dia'?4:0))%14,sd=(K==='cen'?1e5:K==='dia'?3e5:2e5)+i*97+k,M=gen(sd,th,o,9,df);if(M.pz.length<[1,2,2,3,3][df]||ult.includes(th+M.pz.join()))continue;prep(M);const m=proba(M,g,fx,sd,lo-ab,hi+ab*2);if(m){ok=[sd,th,o,9,df,g,fx,Math.max(2,Math.round(m))];ult.push(th+M.pz.join());while(ult.length>(df?6:2))ult.shift();sai.push([i,ok])}}
 if(!ok)console.log('Sen campo bo para o',i);if(sai.length%10===9||i>=ATA-(SO?60:1)){fs.writeFileSync(SAL,JSON.stringify(sai));console.log(i+1,'/',ATA,Math.round((Date.now()-t0)/1e3)+'s')}}`);
