// Volve xogar cunha máquina todos os campos dunha lista e recalcula o par. Se un campo queda imposible ou demasiado doado, busca outro.
// Faino sempre que cambie a física. Garda o resultado en data/campos.json.
// Uso: node tools/calcular-par.js cen|dia|mapas [desde]     (o reto do día completo tarda uns minutos)
//   «desde» deixa sen tocar os anteriores: no reto do día, os campos xa xogados (3 por día)
const fs=require('fs'),path=require('path'),R=path.join(__dirname,'..'),F=path.join(R,'data/campos.json'),K=process.argv[2],DESDE=+process.argv[3]||0;
const D=JSON.parse(fs.readFileSync(F)),L=D[K];if(!L){console.log('Lista descoñecida. Usa cen, dia ou mapas');process.exit(1)}
let s=fs.readFileSync(path.join(R,'src/xogo.js'),'utf8').replace('/*DATOS:mapas*/[]',()=>JSON.stringify(D.mapas.map(q=>q.slice(0,5))));
eval(s.slice(0,s.indexOf('/*END*/'))+`
const Rn=rng(99);
// xoga un campo; devolve os golpes, 11 se non entra, 99 se algo sae mal
const xoga=(M,d,sd)=>{const s=fresh(M,1);let r=0;while(!s.ins.length&&r<ROLDAS){r++;deal(s,d.fx<0?'':CARDS[d.fx],rng(sd+5));const e=d.g?escapa(s,d.g,escR(sd,r)):null,q0=Object.create(s);if(e)q0.hole={...s.hole,x:e.eg[0],y:e.eg[1]};const it=think(q0,0,0,Rn);let q;do q=it.next();while(!q.done);if(e)kick(s,e.v);s.mt=0;if(q.value.k!=='h')shoot(s,0,q.value.a,q.value.p,q.value.k);let c=0;do step(s);while(!still(s)&&c++<3000);if(c>2999||s.balls.some(b=>!b.in&&!inP(M.out,b.x,b.y)))return 99;eject(s)}return s.ins.length?r:11};
const media=(M,d,sd,varia)=>{let t=0;for(let i=0;i<5;i++){const r=xoga(M,d,sd+(varia?i*7e6:0));if(r>10)return 99;t+=r}return t/5};
const par=m=>Math.max(2,Math.ceil(m+.2));
const busca=(id,c)=>{const[,th,o,sg,mx,g,fx]=c;for(let q=0;q<8;q++)for(let k=0;k<60;k++){const sd=(id+q*3001)*61+k,O=(o+q)%14,X=(mx+q)%10,M=gen(sd,th,O,(sg+(q>3))%4,X),n=['blades','slopes','tramps','tubes'].reduce((a,z)=>a+M[z].length,0),m=['lakes','sand','walls','springs','rocks','hedges'].reduce((a,z)=>a+M[z].length,0);if(!n||m<Math.min(3,MIX[X].length)||M.gems.length<2)continue;prep(M);const v=media(M,{g,fx},sd,K==='cen');if(v>=1.4&&v<=6)return[sd,th,O,(sg+(q>3))%4,X,g,fx,par(v)]}return null};
let novos=0;for(let i=DESDE;i<L.length;i++){const c=L[i],v=media(prep(gen(...c.slice(0,5))),{g:c[5],fx:c[6]},c[0],K==='cen');if(v>1.3&&v<6.2)L[i]=[...c.slice(0,7),par(v)];else{const z=busca(400000+i+(K==='dia'?40000:K==='mapas'?20000:0),c);if(z){L[i]=z;novos++}else console.log('Sen campo bo para o',i)}if(i%50===49)console.log(i+1,'/',L.length)}
console.log('Campos cambiados:',novos)`);
fs.writeFileSync(F,'{\n'+Object.entries(D).map(([k,v])=>`"${k}":[\n${v.map(q=>JSON.stringify(q)).join(',\n')}\n]`).join(',\n')+'\n}\n');
