// Xunta as pezas de src/ e os datos de data/campos.json nun só ficheiro: index.html
// Uso: node tools/construir.js
const fs=require('fs'),path=require('path'),R=path.join(__dirname,'..'),le=f=>fs.readFileSync(path.join(R,f),'utf8');
const D=JSON.parse(le('data/campos.json')),J=JSON.stringify,mete=(s,a,b)=>{if(s.split(a).length!==2)throw Error('Falta ou repítese a marca '+a);return s.replace(a,()=>b)};
let s=le('src/xogo.js');
s=mete(s,'/*DATOS:mapas*/[]',J(D.mapas.map(q=>q.slice(0,5))));
s=mete(s,'/*DATOS:cen*/[]',J(D.cen));s=mete(s,'/*DATOS:dia*/[]',J(D.dia));
s=mete(s,'/*MUNDOS*/',le('src/mundos.js'));s=mete(s,'/*MUNDOS2*/',le('src/mundos2.js'));s=mete(s,'/*PEZAS2*/',le('src/pezas2.js'));s=mete(s,'/*MUNDOS3*/',le('src/mundos3.js'));s=mete(s,'/*PEZAS3*/',le('src/pezas3.js'));s=mete(s,'/*PEZAS*/',le('src/pezas.js'));s=mete(s,'/*CAMPOS*/',le('src/campos.js'));s=mete(s,'/*VERBENA*/',le('src/verbena.js'));s=mete(s,'/*SOLO*/',le('src/solo.js'));s=mete(s,'/*RANKING*/',le('src/ranking.js'));s=mete(s,'/*MUSICA*/',le('src/musica.js'));s=mete(s,'/*XOGADAS*/',le('src/xogadas.js'));s=mete(s,'/*DATOS:musica*/{}',le('data/musica.json'));
new Function(s); // se hai un erro de sintaxe, para aquí
fs.writeFileSync(path.join(R,'index.html'),le('src/cabeceira.html')+s+le('src/peche.html'));
fs.writeFileSync(path.join(R,'ranking.html'),mete(le('src/ranking.html'),'/*LETRA*/',le('src/cabeceira.html').match(/@font-face\{[^}]*\}/)[0]));
console.log('index.html listo:',D.mapas.length,'campos xerados,',D.cen.length,'niveis e',D.dia.length/3,'días');
