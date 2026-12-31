/* ---- universos novos (4 xeo, 5 mar, 6 concerto, 7 ánimas): cada un dá o seu fóra, chan, muro, pedra e ponte ---- */
const NOTAS=[262,294,330,392,440,523,587,659,784];
Object.assign(DECO,{
 pinguin:[['...kkk...','..kkkkk..','..kwkwk..','..kwywk..','.kkwwwkk.','kkwwwwwkk','kkwwwwwkk','k.wwwww.k','..wwwww..','..yy.yy..'],{k:'#2a2c48',w:'#ffffff',y:'#ffa030'}],
 foca:[['.....ggg..','....ggkgg.','....gggggk','g..ggggg..','gggggggg..','.gggggggg.','..ggggg.gg'],{g:'#8c9cc0',k:'#2a2c48'}],
 peixe:[['...oooo...','o.owwoooo.','ooowwookoo','ooowwooooo','o.owwoooo.','...oooo...'],{o:'#ff8a2c',w:'#ffffff',k:'#21152f'}],
 peixe2:[['....yyy....','...yyyyy..y','.ykyybbyyyy','yyyyybbyyyy','.yyyybbyyyy','...yyyyy..y','....yyy....'],{y:'#ffe050',b:'#3f78e0',k:'#21152f'}],
 medusa:[['..ppppp..','.plppppp.','pllpppppp','ppppppppp','.p.p.p.p.','.p.p.p.p.','p..p.p..p','p.p...p..','..p...p..'],{p:'#e88ce0',l:'#ffd0f8'}],
 clave:[['...gg..','..g..g.','..g..g.','..g.g..','..gg...','.gg....','g.ggg..','g.g..g.','g..g.g.','.gggg..','...g...','.g.g...','.gg....'],{g:'#ffd040'}],
 nota:[['...ggggg','...ggggg','...g...g','...g...g','...g...g','.ggg.ggg','gggg.ggg','.gg..gg.'],{g:'#ffd040'}],
 nota2:[['...gg..','...ggg.','...g.gg','...g..g','...g...','.ggg...','gggg...','.gg....'],{g:'#ffb8a0'}],
 cirio:[['..y..','.yoy.','.yoy.','..k..','.www.','.wwd.','.wwd.','.wwd.','.wwd.'],{y:'#ffe860',o:'#ff9a2c',k:'#4a2c20',w:'#fff4dc',d:'#d8c0a0'}],
 cruz:[['..sss..','..slsd.','ssslsss','slllsld','sssssdd','..slsd.','..slsd.','..slsd.','.sssss.','sllllsd'],{s:'#a0a4b8',l:'#c8ccdc',d:'#6c708c'}],
 pantasma:[['..wwww..','.wwwwww.','wwkwwkww','wwkwwkww','wwwwwwww','wwwkkwww','wwwwwwww','wwwwwwww','w.ww.ww.'],{w:'#d8e4ff',k:'#2a2c48'}]});
TEMAS.push(
 {g1:'#dff0fb',g2:'#cde6f7',gd:'#a4cbe8',gl:'#ffffff',sh:'#a4c4e0',gr:'#ffffff',gr2:'#eef8ff',top:'#7cc4f0',lt:'#ffffff',dk:'#4a94d0',sd:'#2f6cb0',out:'#1f4f8c',soil:'#5a88b8',soil2:'#8cb8dc',lk:'#2468b8',lkl:'#9adcff',lkd:'#184a8c',roof:'#eef6ff',roofl:'#ffffff',roofd:'#9cc0e4',bits:['#2468b8','#9adcff','#ffffff']},
 {g1:'#58c0b4',g2:'#4eb4aa',gd:'#36948e',gl:'#8ce0cc',sh:'#2f807e',gr:'#8ce4c8',gr2:'#7cd8bc',top:'#ff7c94',lt:'#ffc0c8',dk:'#d8506c',sd:'#92304c',out:'#143a78',soil:'#24606c',soil2:'#3a8a8c',lk:'#5a3c9c',lkl:'#c49cff',lkd:'#38246c',roof:'#a86c3c',roofl:'#d8a068',roofd:'#6c4024',bits:['#5a3c9c','#c49cff','#ffffff']},
 {g1:'#e0a45c',g2:'#d49650',gd:'#b47438',gl:'#f4c888',sh:'#a8703c',gr:'#c83c50',gr2:'#b83048',top:'#fffaf0',lt:'#ffffff',dk:'#d8d0c8',sd:'#8c8090',out:'#7c1830',soil:'#5c3018',soil2:'#94602c',lk:'#2c2c5c',lkl:'#8c94e0',lkd:'#181838',roof:'#4a2c24',roofl:'#a06c4c',roofd:'#2c1814',bits:['#2c2c5c','#8c94e0','#ffd040']},
 {g1:'#4c7460',g2:'#446a58',gd:'#335446',gl:'#74a084',sh:'#2c4640',gr:'#7cac84',gr2:'#70a07a',top:'#a4a8bc',lt:'#d4d8e8',dk:'#787c98',sd:'#4c5070',out:'#16183c',soil:'#2c2834',soil2:'#544c58',lk:'#4458e8',lkl:'#a8e0ff',lkd:'#2c34a0',roof:'#c85c3c',roofl:'#f09468',roofd:'#8a3828',bits:['#4458e8','#a8e0ff','#ffd040']});
const MU={
4:{out:(x,y,e)=>{const n=vn(x/38,y/26,31)*.85+vn(x/11,y/8,32)*.15,n2=vn(x/38,(y-3)/26,31)*.85+vn(x/11,(y-3)/8,32)*.15;if(e>10&&n>.66)return n<.685?'#b8dcf4':'#f2faff';if(e>10&&n2>.66)return'#7cb0dc';const w=y%11,z=(x+(y/11|0)*19)%38;return e<9||e>10&&n>.63?'#3f86c4':w===3&&(z<2||z>4&&z<7)||w===4&&z>1&&z<5?'#5ca0d8':vn(x/50,y/34,33)>.6?'#1c4680':'#235796'},
  gr:(x,y,P)=>{const n=vn(x/34,y/24,41);if(((x+y*2)%97+97)%97<3&&vn(x/20,y/20,42)>.52)return P.gl;return n>.68?'#eef8ff':n>.36?P.g1:P.g2},
  sc:(i,x,y,put,P)=>put([['d....','.dd..','...d.','..d.d'],['.w.','www','.w.'],['..d','dd.','.d.']][i%3],x,y,{d:P.gd,w:'#ffffff'}),
  cap:(a,P,e0,e1,e9,up,dn)=>e0?P.dk:up||e1?P.lt:dn||e9?P.dk:a.v>4.2+Math.sin(a.q*.9+a.id*6)*.9?'#ffffff':a.id<.4&&Math.abs(a.q-a.v-2)<.8?'#c0e8ff':P.top,
  rk:{top:'#f4faff',lt:'#ffffff',dk:'#c4dcf2',sd:'#8cb0d8'},rf:(u,v)=>hyp(u+.3,v+.3)<.22?'#ffffff':0,roof:(s,v,P)=>v%9<1.2||(s+((v/9|0)%2)*6)%12<1.2?P.roofd:0},
5:{out:(x,y,e)=>{const r=((x+y*.45)%92+92)%92,n=vn(x/40,y/30,51),b=n>.62?'#1a4c90':'#153f7c';if(e<8)return'#2c78b0';if(r<16&&vn(x/70,y/90,52)>.4)return n>.62?'#2464a8':'#1e5698';return h2(x,y,53)>.9985?'#a8e0ff':b},
  gr:(x,y,P)=>{const w=(y+Math.sin(x*.09+vn(x/30,y/30,54)*5)*3)%13;return w>=0&&w<1.1?P.gd:w>=1.1&&w<2.2?P.gl:vn(x/30,y/22,55)>.55?P.g1:P.g2},
  sc:(i,x,y,put,P)=>i%5?put([['.g.','g..','.g.','..g','.g.','g..'],['g.g','.g.','.g.'],['o']][i%3],x,y,{g:'#2c8c5c',o:'#fff0d8'}):put(i%2?DECO.estrela[0]:DECO.cuncha[0],x,y,{...DECO.estrela[1],...DECO.cuncha[1],o:'#ff8a5c'}),
  cap:(a,P,e0,e1,e9,up,dn)=>e0?P.dk:up||e1?P.lt:dn||e9?P.dk:hyp(a.q-a.w/2,a.v-3.5)<1.4?(a.id<.5?'#ffe0d8':P.dk):P.top,
  rk:{top:'#9a5cc8',lt:'#d8a8f8',dk:'#6c3c9c',sd:'#48246c'},rf:(u,v)=>{const a=Math.atan2(v,u)*12/TAU+24,r=hyp(u,v);return r<.16?'#ffe0ff':r<.9&&a%1<.24?'#5c3088':a%1<.42&&r<.8?'#c890f0':0},roof:(s,v,P)=>v%7<1.2||(s+((v/7|0)%3)*11)%34<1.2?P.roofd:(s+((v/7|0)%3)*11)%34<3?P.roofl:0},
6:{out:(x,y,e)=>{const p=((x+Math.sin(y*.02+(x/23|0))*2)%23+23)%23;if(e<8)return'#4c0c20';return p<2?'#4c0c20':p<6?'#7c1830':p<9?'#a82844':p<11?'#c84058':p<15?'#9c2440':p<20?'#7c1830':'#641228'},
  gr:(x,y,P)=>{const c=x/14|0,f=x%14,o=c%2?f:13-f,z=((y+o)%36+36)%36,b=(y+o)/9|0;return f===0||z%9===0?P.gd:h2(c,b,61)<.3?P.gl0:h2(c,b,61)<.62?P.g2:P.g1},
  sc:(i,x,y,put)=>put(DECO[i%2?'nota':'nota2'][0],x,y,{g:'#b47438'}),
  cap:(a,P,e0,e1,e9,up,dn)=>{const t=(b=>[1,2,4,5,6].includes(b%7)),L=a.q<2.6&&t(a.b),R=a.q>a.w-2.6&&t(a.b+1);if((L||R)&&a.v>2.2)return up?'#6c6480':'#2a2434';return e0?'#a89cac':up?'#ffffff':dn?P.dk:P.top},
  rk:{top:'#fbeecf',lt:'#ffffff',dk:'#dcc8a0',sd:'#c0602c'},rf:(u,v)=>{const r=hyp(u,v*1.05);return r>.8?(u+v<0?'#e8b070':'#8a4a28'):r<.24?'#e8d4a8':r<.3?'#d8c090':0},lado:(i,k)=>i%7===0?'#ffd040':k>7?'#e88c50':i%7===1?'#8a4020':'#c0602c',roof:(s,v,P)=>v%6<1.2?'#ffe0a0':s%22<1.6?'#c8a058':0},
7:{out:(x,y,e)=>{const n=vn(x/46,y/26,71)*.8+vn(x/17,y/9,72)*.2,s=h2(x,y,73);if(e<7)return'#22264c';if(n>.63)return'#2c3464';if(n>.54)return'#22284f';return s>.9975?'#ffe860':s>.996?'#7c88c0':'#181a40'},
  gr:(x,y,P)=>{const n=vn(x/30,y/18,74),t=h2(x>>1,y>>1,75);return n>.72?'#5c8670':t<.05?P.gd:((x/20|0)+(y/20|0))%2?P.g1:P.g2},
  sc:(i,x,y,put,P)=>i%7?put([['d.d','.d.'],['l.l','.l.'],['d']][i%3],x,y,{d:P.gd,l:P.gl}):put(i%2?['.rr.','rwrr','rrrw','.ww.','.ww.']:['..o..','.ooy.','oyoo.','..b..'],x,y,{r:'#d8405c',w:'#fff4dc',o:'#c8702c',y:'#f0a040',b:'#5c3a20'}),
  cap:(a,P,e0,e1,e9,up,dn)=>e0?P.sd:a.id<.4&&a.v>3.6+Math.sin(a.q*1.3)*1.2?(up?'#98c47c':'#5c9058'):up||e1?P.lt:dn||e9?P.dk:a.id>.75?'#949ab0':P.top,
  rk:{top:'#f08a2c',lt:'#ffc070',dk:'#c0601c',sd:'#8e4416'},rf:(u,v)=>{if(Math.abs(u)<.13&&v<-.62)return'#4c8a3c';const y=v+.02,e=Math.abs(Math.abs(u)-.36);if(y>-.28&&y<.02&&e<(y+.3)*.7)return'#ffe860';if(y>.2&&y<.5&&Math.abs(u)<.56-(y-.2)*.7&&!(y<.33&&Math.abs(Math.abs(u)-.2)<.09))return'#ffe860';return Math.abs(Math.abs(u)-.62)<.05||Math.abs(u)<.04&&v<-.2?'#d06c1c':0},roof:(s,v,P)=>v%8<1.2||(s+((v/8|0)%2)*5)%10<1.2?P.roofd:v%8<2.4?P.roofl:0}};
TEMAS[6].gl0='#e8b06c';
const PER=[16,11,13,15,13,9,8,14],SLB=[[11,14],0,0,[7,6],[9,3],[12,16],[9,0],[9,10]],DEC=[['cohete','satelite'],['amorodo','cereixa','galleta','amorodo','galleta'],['estrela','cuncha'],[],['pinguin','foca','pinguin'],['peixe','peixe2','medusa','peixe'],['clave','nota','nota2'],['cirio','cruz','cirio','pantasma']],DEN=[2,9,12,2,5,11,12,11];
// árbore espida (ánimas) e alga (mar)
function treeP(g,x,y,k){const t=new Buf(44,52,x-22,y-46),f=(X,Y,a,l,w,n)=>{const A2=X+Math.cos(a)*l,B=Y+Math.sin(a)*l;pLine(t,X,Y,A2,B,w,'#3c3050');if(w>1)pLine(t,X-1,Y,A2-1,B,1,'#5c4c78');if(n)for(const s of[-1,1])f(A2,B,a+s*(.42+h2(x,n,k)*.35),l*.68,Math.max(1,w-1),n-1)};f(x,y,-1.57+(h2(x,y,k)-.5)*.3,13,3,4);t.edge();t.on(g)}
function algaP(g,x,y,k){const t=new Buf(24,40,x-12,y-36);for(const[o,h,c,c2]of[[-4,18,'#2c8c5c','#5cc88c'],[3,24,'#2c8c5c','#5cc88c'],[0,30,'#38a468','#8ce8a8']])for(let i=0;i<h;i++){const X=Math.round(x+o+Math.sin(i*.35+k+o)*2);t.r(X,y-i,i>h-4?1:2,1,c);if(i%4<2)t.set(X,y-i,c2)}t.edge();t.on(g)}
