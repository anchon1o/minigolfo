/* ---- universos 9 ao 12 (8 deserto, 9 verbena, 10 castelo, 11 recreativa). Mesma estrutura ca mundos.js; arb = o que medra arredor do campo ---- */
Object.assign(DECO,{
 caveira:[['w.......w','ww.....ww','.wwwwwww.','..wkwkw..','..wkwkw..','..wwwww..','...wdw...','...wdw...','...www...'],{w:'#fff6e0',k:'#4a2c1c',d:'#c8a878'}],
 anfora:[['..ooo..','..odo..','.ooooo.','o.ooo.o','oobbboo','.obobo.','.obbbo.','..ooo..','..odo..','..ooo..'],{o:'#d8743c',b:'#2c5c8c',d:'#a04c24'}],
 camelo:[['...b..bb....kb','..bbbbbbb..bbb','.bbbbbbbbb.bb.','.bbbbbbbbbbb..','bbbbbbbbbbb...','b.bb...bb.....','..b.b..b.b....','..b.b..b.b....'],{b:'#a8683c',k:'#21152f'}],
 globo:[['.rrr..','rlrrr.','rlrrr.','rrrrr.','.rrr..','..r...','..w...','...w..','..w...'],{r:'#f0503c',l:'#ffd0c0',w:'#ffffff'}],
 globo2:[['.bbb..','blbbb.','blbbb.','bbbbb.','.bbb..','..b...','..w...','...w..','..w...'],{b:'#4cb8f0',l:'#e0f8ff',w:'#ffffff'}],
 farol:[['...k...','..kkk..','.rryrr.','rryyyrr','rryyyrr','rryyyrr','.rryrr.','..kkk..','...k...'],{k:'#3c2048',r:'#ff7a3c',y:'#ffe870'}],
 churro:[['r.....r','rw.w.wr','rrwrwrr','.rwwwr.','.rrwrr.','.rwrwr.','..rrr..'],{r:'#d8344c',w:'#ffe0a0'}],
 escudo:[['rrrryyyy','rrrryyyy','rrrryyyy','yyyyrrrr','yyyyrrrr','.yyyrrr.','..yyrr..','...yr...'],{r:'#c83040',y:'#ffd040'}],
 pendon:[['k......','kbbbbb.','kblllbb','kbbbbb.','kbbb...','k......','k......','k......'],{k:'#5c4030',b:'#3f68d0',l:'#ffd040'}],
 lirio:[['.ggg.pp.','gggg.ppg','gggggggg','.gggggg.','..gggg..'],{g:'#58b058',p:'#ff9cc8'}],
 corazon:[['.rr.rr.','rwrrrrr','rwrrrrr','rrrrrrr','.rrrrr.','..rrr..','...r...'],{r:'#ff3c78',w:'#ffd0e0'}],
 palanca:[['..rrr..','.rwrrr.','.rrrrr.','..rrr..','...w...','...w...','.bbbbb.','bbbbbbb','bbbbbbb'],{r:'#ff3c78',w:'#e0e0ff',b:'#4c50a8'}],
 raio:[['...yyy','..yyy.','.yyy..','yyyyyy','..yyy.','..yy..','.yy...','.y....'],{y:'#ffe838'}]});
TEMAS.push(
 {g1:'#ecb088',g2:'#e4a47a',gd:'#bc7c58',gl:'#ffd4b0',sh:'#b4785a',gr:'#98d068',gr2:'#8ac45c',top:'#2ca8a8',lt:'#8ce8dc',dk:'#1c7c88',sd:'#14505c',out:'#e8b450',soil:'#8c5434',soil2:'#b87850',lk:'#2f9ee0',lkl:'#d8f6ff',lkd:'#1f6fb4',roof:'#d8a050',roofl:'#ffe0a0',roofd:'#9c6830',bits:['#2f9ee0','#d8f6ff','#ffffff']},
 {g1:'#ffdc70',g2:'#fccc54',gd:'#dc9c34',gl:'#fff0b0',sh:'#d09440',gr:'#fff6dc',gr2:'#f8e8c4',top:'#f04858',lt:'#ff98a0',dk:'#b82c44',sd:'#701c38',out:'#3c2464',soil:'#6c3c58',soil2:'#94587c',lk:'#e858a8',lkl:'#ffd0ec',lkd:'#a83478',roof:'#3cb0c8',roofl:'#a0f0f8',roofd:'#247888',bits:['#e858a8','#ffd0ec','#ffffff']},
 {g1:'#c0b8a8',g2:'#b4ac9c',gd:'#8c8678',gl:'#dcd6c8',sh:'#8a8276',gr:'#8cc060',gr2:'#7eb254',top:'#6c7898',lt:'#a4b0cc',dk:'#4c5674',sd:'#323a54',out:'#4c8c44',soil:'#4c4438',soil2:'#70665a',lk:'#3c88b0',lkl:'#b8ecf0',lkd:'#285c84',roof:'#a83c3c',roofl:'#e88070',roofd:'#702428',bits:['#3c88b0','#b8ecf0','#ffffff']},
 {g1:'#2c2c64',g2:'#282858',gd:'#4c48b0',gl:'#8c84ff',sh:'#1a1840',gr:'#3c6cd0',gr2:'#3460c0',top:'#f038a8',lt:'#ff9ce0',dk:'#a81c84',sd:'#5c1060',out:'#0e0c20',soil:'#1c1840',soil2:'#34306c',lk:'#20c870',lkl:'#c0ffb0',lkd:'#0c7c58',roof:'#20c8e0',roofl:'#b0fcff',roofd:'#107890',bits:['#20c870','#c0ffb0','#ffffff']});
Object.assign(MU,{
8:{ca:110,out:(x,y,e)=>{const d=y+Math.sin(x*.022)*12+vn(x/40,y/50,81)*22,u=(d%34+34)%34;if(e<7)return'#c88c3c';return u<1.3?'#fff0b0':u<8?'#f8d480':u<20?'#f0c464':u<32?'#e4b052':'#cc9440'},
  gr:(x,y,P)=>{const r=y/12|0,w=(x+(r%2)*13)%26,s=h2((x+(r%2)*13)/26|0,r,82);return y%12===0||w===0?P.gd:y%12===1||w===1?P.gl:s<.14?'#dc9870':s<.5?P.g1:P.g2},
  sc:(i,x,y,put,P)=>put([['d.d','.d.','d.d'],['dd.','.dd'],['.l.','l.l','.l.']][i%3],x,y,{d:P.gd,l:P.gl}),
  cap:(a,P,e0,e1,e9,up,dn)=>e0?P.sd:up||e1?P.lt:dn||e9?P.dk:a.b%2?(Math.abs(a.q-a.w/2)+Math.abs(a.v-3.5)<2.6?'#ffd040':P.top):'#e8b040',
  rk:{top:'#d8884c',lt:'#ffc080',dk:'#b0602c',sd:'#7c3c1c'},rf:(u,v)=>{const s=((v*5+Math.sin(u*5)*.3)%1+1)%1;return s<.18?'#b0602c':s>.8?'#ecA468':0},
  arb:(g,x,y,k)=>{if(k%3===0)return palmP(g,x*PX-PD,y*PX-PD,k);const t=new Buf(26,34,x-13,y-30),c='#4c9c4c',l='#98dc78',d='#2c6c3c';for(const[a,b,w,h]of[[-2,-22,5,23],[-8,-15,3,7],[-8,-10,7,3],[6,-18,3,8],[3,-12,6,3]]){t.r(x+a,y+b,w,h,c);t.r(x+a,y+b,1,h,l);t.r(x+a+w-1,y+b,1,h,d)}t.set(x,y-16,'#fff');t.set(x+1,y-9,'#fff');t.r(x-1,y-24,3,2,'#ff7cb0');t.edge();t.on(g)}},
9:{ca:130,out:(x,y,e)=>{const n=vn(x/50,y/40,91);if(e<7)return'#5c3880';
   for(const o of[0,1]){const X=x+o*48,p=((X%96)+96)%96/96,Y=(y+o*46+h2(X/96|0,o,92)*10|0),f=((Y%92)+92)%92,c=14+Math.sin(p*Math.PI)*16;if(Math.abs(f-c)<.7)return'#20123c';const b=X%12;if(f>c&&f<c+4&&b>=4&&b<7)return['#ffe068','#ff7c88','#7ce0ff','#a0f080'][((X/12|0)%4+4)%4]}
   return h2(x,y,93)>.997?'#c8a0f0':n>.6?'#442a70':n>.35?'#3c2464':'#34205a'},
  gr:(x,y,P)=>{const a=((x+y)%28+28)%28,b=((x-y)%28+28)%28;return a<1||b<1?P.gd:(a<14)===(b<14)?P.g1:P.g2},
  sc:(i,x,y,put)=>put([['r'],['bb'],['g','g'],['p']][i%4],x,y,{r:'#f0503c',b:'#3f8cf0',g:'#4cb050',p:'#e858a8'}),
  cap:(a,P,e0,e1,e9,up,dn)=>{const s=((a.q+a.v)%(a.w||1))<a.w/2;return up?(s?'#ffffff':P.lt):dn?(s?'#d8ccd8':P.dk):s?'#ffffff':P.top},
  rk:{top:'#ff9cc8',lt:'#ffe0f0',dk:'#e06ca4',sd:'#a8407c'},rf:(u,v)=>{const a=Math.atan2(v,u)*1+hyp(u,v)*5,q=((a/TAU*3)%1+1)%1;return q<.3?'#ffffff':0},
  arb:(g,x,y,k)=>{const t=new Buf(24,46,x-12,y-42),c=['#ff7a3c','#4cb8f0','#f0503c'][k%3],l=['#ffe870','#e0f8ff','#ffd0a0'][k%3];t.r(x-1,y-28,2,29,'#8c5c9c');t.r(x-1,y-28,1,29,'#c090d0');for(const o of[-6,6]){t.r(x+Math.min(0,o),y-27,7,1,'#8c5c9c');pDisc(t,x+o,y-21,4,4.6,c);pDisc(t,x+o,y-21,2,3,l)}pDisc(t,x,y-34,5,5.6,c);pDisc(t,x,y-34,2.6,3.6,l);t.edge();t.on(g)}},
10:{ca:70,out:(x,y,e)=>{if(e<4)return'#70665a';if(e<22+vn(x/30,y/24,101)*6){const w=y%10,z=(x+(y/10|0)*13)%30;return w===3&&z<4||w===4&&z>2&&z<7?'#8cd0e0':e<7?'#285c84':'#3c88b0'}if(e<27)return'#8a7450';const n=vn(x/40,y/30,102);return h2(x>>1,y>>1,103)<.03?'#7cbc5c':n>.62?'#5c9c4c':n>.35?'#4c8c44':'#427c3e'},
  gr:(x,y,P)=>{const r=y/16|0,X=x+(r%2)*9,c=X/18|0,f=X%18,q=y%16,s=h2(c,r,104);if(f===0||q===0)return s<.3?'#7c9860':P.gd;if(f===1||q===1)return P.gl;return s<.2?'#a8a090':s<.55?P.g2:P.g1},
  sc:(i,x,y,put,P)=>put([['.g.','ggG','.G.'],['g.g','.G.'],['d.','.d','d.']][i%3],x,y,{g:'#8cb460',G:'#68903c',d:P.gd}),
  cap:(a,P,e0,e1,e9,up,dn)=>{const m=a.q>a.w*.58;return m?(up?P.dk:P.sd):e0?P.sd:up||e1?P.lt:dn?P.dk:a.id<.25?'#7c88a8':P.top},
  rk:{top:'#a08c78',lt:'#d8c4a8',dk:'#786450',sd:'#4c3c30'},rf:(u,v)=>v<-.15+Math.sin(u*7)*.12?(v<-.5?'#98cc6c':'#74ac50'):0,
  arb:(g,x,y,k)=>{const t=new Buf(28,46,x-14,y-42);t.r(x-1,y-5,3,6,'#6c4428');for(const[o,w,h]of[[-4,10,13],[-13,8,12],[-21,6,12]])for(let i=0;i<h;i++){const z=Math.round(w*(h-i)/h);t.r(x-z,y+o-i,z*2+1,1,'#2c6c48');t.r(x-z,y+o-i,Math.max(1,z*.8|0),1,'#4c9c5c')}t.edge();t.on(g)}},
11:{ca:60,out:(x,y,e)=>{if(e<2)return'#ff5cc8';if(e<5)return'#3c1450';const s=h2(x>>2,y>>2,111),Y=(y%40+40)%40;return s>.994?'#20c8e0':s>.988?'#f038a8':s>.984?'#ffe838':Y===0&&h2(x>>4,y/40|0,112)<.5||x%40===0&&h2(x/40|0,y>>4,113)<.5?'#1e1a48':'#0e0c20'},
  gr:(x,y,P)=>x%20===0||y%20===0?(x%20===0&&y%20===0?P.gl:P.gd):((x/20|0)+(y/20|0))%2?P.g1:P.g2,
  sc:(i,x,y,put)=>put([['c.','.c'],['mm'],['y']][i%3],x,y,{c:'#20c8e0',m:'#f038a8',y:'#ffe838'}),
  cap:(a,P,e0,e1,e9,up,dn)=>up?P.lt:dn?P.dk:a.v>2.4&&a.v<4.6?(a.b%2?'#20c8e0':'#b0fcff'):e0?P.sd:P.top,
  rk:{top:'#7c5cf0',lt:'#d0c0ff',dk:'#5438b8',sd:'#2c1c70'},rf:(u,v)=>Math.abs(u)<.07||Math.abs(v)<.07?'#20c8e0':0}});
PER.push(12,12,11,10);SLB.push([5,4],[7,3],[6,5],[6,0]);DEC.push(['caveira','anfora','camelo'],['globo','farol','globo2','churro'],['escudo','lirio','pendon'],['corazon','palanca','raio']);DEN.push(9,12,10,12);
const ARB={8:[16,20,80,42],9:[16,20,60,50],10:[30,30,90,30]};
// area dos búnkers: [bordo, sombra, onda, luz baixa, area, gran]
const SAN={8:['#8c5434','#c89850','#dcb468','#fff0b8','#f2d48c','#fff6d0'],9:['#8a5a34','#a87444','#b8824e','#e8bc88','#cc9860','#f4d4a8'],11:['#a88420','#c8a028','#d8b038','#fff4a0','#ffe070','#ffffff']};
