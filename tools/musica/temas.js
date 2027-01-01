/* Música orixinal de Minigolfo: un tema por mundo (0-7, a mesma orde que os mundos) e M para o menú.
   Melodía: «nota.duración» en corcheas; - é silencio. Forma: A A' B A' (A' remata co final `z`).
   e: segundos por corchea · w: corcheas por compás (8 se non se di) · sw: balanceo · s: acompañamento
   l: instrumento da melodía · l2: o que a colle no B · c: o que fai os acordes.
   As claves «0b», «0c»… son as outras cancións do mesmo mundo.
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
 6:{e:.225,s:'clasico',l:'piano',l2:'corda',c:'piano',f:'ABA',
  a:'G G/B,C Am,D7 D7/F#,G Em,C Am,F#dim7 G/D,D7 G G A7/C# D,Bm Em,A7 D7/C G/B,Cm G/D,D7 G',
  m:'d5.2 b4.1 c5.1 d5.2 g5.2|f#5.1 g5.1 a5.1 g5.1 e5.4|c5.2 a4.1 b4.1 c5.2 f#5.2|a5.1 g5.1 f#5.1 g5.1 b4.4|g5.3 f#5.1 e5.2 c5.2|a4.2 c5.2 d#5.2 f#5.2|g5.2 d5.1 b4.1 a4.2 f#4.2|g4.4 -.2 g4.1 a4.1|b4.2 d5.1 c5.1 b4.2 g5.2|g5.1 f#5.1 e5.1 f#5.1 g5.4|f#5.2 a5.1 g5.1 f#5.2 d5.2|e5.2 g5.1 f#5.1 e5.2 c#5.2|d5.3 e5.1 f#5.2 a5.2|g5.4 eb5.2 c5.2|d5.2 b4.2 c5.1 b4.1 a4.2|g4.6 -.2',
  b:'Em B7/D# Em/D,A7/C# C,B7 Am E7/G#,Am D7 G,B7/F# Em C,Am F B7 Em,A7 D,Bm7 Em7,A7 D7',
  mb:'b4.2 e5.2 g5.3 f#5.1|f#5.2 d#5.1 e5.1 f#5.2 a5.2|g5.2 f#5.1 e5.1 c#5.2 e5.2|e5.2 g5.2 f#5.4|c5.2 e5.2 a5.3 g5.1|g#5.2 b5.2 a5.4|f#5.2 e5.1 d5.1 c5.2 a4.2|b4.4 d#5.2 f#5.2|g5.3 f#5.1 e5.2 b4.2|c5.3 d5.1 e5.2 c5.2|f5.3 e5.1 f5.2 a5.2|a5.1 g5.1 f#5.1 e5.1 d#5.4|e5.2 g5.2 g5.1 f#5.1 e5.1 c#5.1|d5.2 f#5.2 a5.2 b5.1 a5.1|g5.2 e5.2 c#5.2 e5.2|d5.4 c5.1 b4.1 a4.1 c5.1'},
 7:{e:.225,w:6,s:'danza',l:'clave',l2:'coro',c:'clave',
  a:'Dm Dm A7 A7 Gm Dm A7 Dm',m:'a4.2 bb4.2 a4.2|d5.4 a4.2|g4.2 a4.2 g4.2|c#5.4 g4.2|bb4.2 c5.2 d5.2|a4.4 f4.2|g4.2 e4.2 c#5.2|d5.6',
  b:'Bb F C7 F Gm Dm E7 A7',mb:'d5.2 c5.2 d5.2|f5.4 c5.2|bb4.2 a4.2 bb4.2|c5.4 a4.2|bb4.2 c5.2 d5.2|f5.4 e5.2|d5.2 b4.2 g#4.2|a4.4 c#5.2'}};
// máis cancións para cada mundo: mesma instrumentación e acompañamento, outra música. «b» e «c» collen do tema base o que non digan
/* mundos 8-11: deserto, verbena, castelo e recreativa */
Object.assign(TEMAS,{
 8:{e:.23,s:'deserto',l:'oboe',l2:'frauta',c:'nylon',a:'D D Eb D Gm Cm Eb D',m:'d5.3 eb5.1 f#5.2 eb5.2|d5.4 a4.4|g5.3 f#5.1 eb5.2 bb4.2|d5.6 -.2|bb4.3 c5.1 d5.2 g5.2|eb5.3 d5.1 c5.2 g4.2|bb4.2 c5.1 d5.1 eb5.2 g5.2|f#5.4 a4.4',zc:'Eb D',z:'g5.2 f#5.1 eb5.1 d5.2 bb4.2|d5.6 -.2',
  b:'Gm Gm D7 D7 Cm Gm Eb D7',mb:'g5.3 a5.1 bb5.2 g5.2|d5.4 g5.4|f#5.3 g5.1 a5.2 f#5.2|d5.6 -.2|eb5.3 d5.1 c5.2 eb5.2|d5.3 c5.1 bb4.2 d5.2|g5.3 f5.1 eb5.2 bb4.2|a4.4 c5.2 d5.2'},
 9:{e:.17,s:'pasodobre',l:'trompeta',l2:'acordeon',c:'nylon',a:'F F C7 C7 C7 C7 F F',m:'c5.2 f5.2 a5.3 g5.1|f5.4 c5.4|e5.2 g5.2 bb5.3 a5.1|g5.6 c5.2|d5.2 e5.2 g5.3 f5.1|e5.3 d5.1 c5.2 bb4.2|a4.3 c5.1 f5.2 e5.2|f5.6 -.2',
  b:'Dm Dm A7 A7 Gm Dm A7 C7',mb:'a5.3 g5.1 f5.2 e5.2|d5.4 f5.4|e5.3 f5.1 g5.2 e5.2|c#5.4 e5.4|bb5.3 a5.1 g5.2 bb5.2|a5.4 f5.4|g5.2 f5.2 e5.2 c#5.2|c5.2 d5.2 e5.2 g5.2'},
 10:{e:.205,w:6,s:'xiga',l:'doce',l2:'doce',c:'harpa',a:'Dm C Dm Am Dm C Am Dm',m:'d5.2 e5.1 f5.2 e5.1|c5.2 e5.1 g5.3|f5.2 e5.1 d5.2 a4.1|c5.3 a4.3|d5.2 e5.1 f5.2 a5.1|g5.2 e5.1 c5.3|e5.2 d5.1 c5.2 a4.1|d5.5 -.1',
  b:'F C Dm Am Bb F Gm A7',mb:'a5.3 f5.2 g5.1|e5.2 f5.1 g5.3|f5.2 g5.1 a5.2 f5.1|e5.3 c5.3|d5.2 f5.1 bb5.3|a5.2 g5.1 f5.2 c5.1|bb4.2 d5.1 g5.2 bb5.1|a5.3 c#5.3'},
 11:{e:.16,s:'chip',l:'cadrada',l2:'serra',c:'cadr2',a:'Am7 Fmaj7 Dm7 E7 Am7 Fmaj7 Bm7b5,E7 Am',m:'e5.1 a5.1 g5.1 a5.2 e5.1 c5.2|a5.2 g5.1 f5.1 e5.2 c5.2|d5.1 f5.1 a5.1 c6.2 a5.1 f5.2|g#5.4 e5.4|e5.1 a5.1 g5.1 a5.2 b5.1 c6.2|a5.2 g5.1 f5.1 c5.2 e5.2|f5.2 d5.2 e5.2 g#5.2|a5.6 -.2',
  b:'Fmaj7 G7 Em7 Am7 Dm7 G7 Cmaj7 E7',mb:'c6.3 b5.1 a5.2 f5.2|b5.3 a5.1 g5.4|g5.2 b5.1 g5.1 e5.2 d5.2|c5.4 e5.4|f5.2 a5.1 f5.1 d5.2 f5.2|b5.2 a5.1 g5.1 f5.2 d5.2|e5.3 g5.1 b5.2 g5.2|g#5.4 b5.4'}});
const MAIS={
 '0b':{a:'Dmaj7 E7 Dmaj7 E7 Bm7 Bbmaj7 Em7 A7',m:'f#5.6 d5.2|g#5.4 e5.4|f#5.3 g#5.1 a5.2 f#5.2|e5.6 -.2|d5.4 f#5.4|f5.6 d5.2|e5.4 g5.4|e5.4 c#5.4',zc:'Em7,A7 Dmaj7',z:'g5.2 f#5.2 e5.4|d5.6 -.2',
  b:'Gmaj7 Gm6 F#m7 B7 Em7 Cmaj7 A7sus4 A7',mb:'b4.2 d5.2 f#5.4|e5.6 d5.2|c#5.3 d5.1 e5.2 a5.2|f#5.4 d#5.4|g5.3 f#5.1 e5.2 b4.2|c5.4 e5.4|d5.4 e5.4|c#5.6 -.2'},
 '0c':{e:.28,a:'Fm7 Dbmaj7 Abmaj7 Eb7 Fm7 Bb7 Dbmaj7 C7',m:'c5.4 ab4.4|f5.6 eb5.2|eb5.3 db5.1 c5.2 g5.2|bb4.6 db5.2|c5.3 eb5.1 f5.2 ab5.2|ab5.4 f5.2 d5.2|f5.4 c5.4|e5.4 bb4.4',zc:'Dbmaj7,C7 Fm6',z:'f5.4 e5.4|f5.6 -.2',
  b:'Bbm7 Eb7 Abmaj7 Dbmaj7 Gm7b5 C7 Fm7 C7',mb:'db5.3 c5.1 bb4.2 f5.2|g5.4 eb5.4|c5.3 bb4.1 c5.2 eb5.2|f5.6 c5.2|bb4.2 db5.2 f5.4|e5.3 f5.1 g5.4|ab5.3 g5.1 f5.2 c5.2|e5.6 -.2'},
 '1b':{e:.168,a:'Am Am E7 E7 E7 E7 Am Am A7 A7 Dm Dm Am E7 Am E7',m:'e5.4 c5.2|a4.2 b4.2 c5.2|d5.4 b4.2|g#4.2 a4.2 b4.2|e5.4 d5.2|d5.2 c5.2 b4.2|c5.4 a4.2|e5.6|g5.4 e5.2|c#5.2 d5.2 e5.2|f5.4 d5.2|a5.6|e5.2 f5.2 e5.2|d5.2 c5.2 b4.2|a4.6|-.2 b4.2 d5.2',
  b:'C C G7 G7 G7 G7 C C C7 C7 F Fm C/G G7 C E7',mb:'g5.4 e5.2|c5.2 d5.2 e5.2|f5.4 d5.2|b4.2 c5.2 d5.2|g5.4 f5.2|f5.2 e5.2 d5.2|e5.4 c5.2|g5.6|bb5.4 g5.2|e5.2 f5.2 g5.2|a5.4 f5.2|ab5.4 f5.2|g5.2 a5.2 g5.2|f5.2 e5.2 d5.2|c5.6|b4.2 c5.2 d5.2'},
 '1c':{e:.19,a:'F F#dim7 Gm7 C7 Gm7 C7 F F F7 F7 Bb Bbm6 F/C C7 F C7',m:'a4.2 c5.2 f5.2|eb5.4 c5.2|d5.4 bb4.2|e5.4 c5.2|g5.2 f5.2 d5.2|e5.2 d5.2 c5.2|a5.4 f5.2|c5.6|a4.2 c5.2 f5.2|eb5.4 f5.2|d5.2 f5.2 bb5.2|bb5.2 g5.2 db5.2|c5.4 a5.2|g5.2 f5.2 e5.2|f5.6|-.2 bb4.2 g4.2',
  b:'Dm A7/C# Dm D7 Gm D7/F# Gm Gm C7 C7 F Am7 Dm G7 C7 C7',mb:'d5.2 e5.2 f5.2|g5.4 e5.2|a5.4 f5.2|f#5.4 a5.2|bb5.4 g5.2|a5.2 g5.2 f#5.2|g5.6|g5.2 f5.2 d5.2|e5.4 g5.2|bb5.4 g5.2|a5.4 f5.2|c5.4 e5.2|d5.2 e5.2 f5.2|g5.2 f5.2 d5.2|c5.2 e5.2 g5.2|bb4.2 c5.2 bb4.2'},
 '2b':{e:.2,a:'F Dm Gm7 C7 F F7 Bb,C7 F',m:'c5.2 f5.1 a5.2 g5.1 f5.2|d5.2 f5.1 e5.2 d5.1 a4.2|bb4.2 d5.1 f5.2 e5.1 d5.2|c5.3 d5.1 e5.2 g5.2|a5.2 g5.1 f5.2 e5.1 f5.2|eb5.3 d5.1 eb5.2 c5.2|d5.2 f5.2 e5.2 g5.2|f5.4 -.4',
  b:'Bb Bb F F G7 G7 C7 C7',mb:'d5.2 f5.1 bb5.2 a5.1 g5.2|f5.3 d5.1 f5.4|a5.2 g5.1 f5.2 g5.1 a5.2|c5.4 f5.4|b4.2 d5.1 g5.2 f5.1 d5.2|f5.3 d5.1 b4.4|c5.2 e5.1 g5.2 bb5.1 g5.2|e5.4 d5.2 c5.2'},
 '2c':{e:.225,a:'D G A7 D Bm Em7 A7 D',m:'f#5.1 e5.2 d5.1 f#5.2 a5.2|g5.1 f#5.2 e5.1 d5.2 b4.2|c#5.1 e5.2 f#5.1 g5.2 e5.2|f#5.6 -.2|d5.1 f#5.2 e5.1 d5.2 b4.2|e5.1 g5.2 f#5.1 e5.2 b4.2|a4.1 c#5.2 d5.1 e5.2 c#5.2|d5.4 -.4',
  b:'Bm F#m G D Em7 E7 A7sus4 A7',mb:'b5.3 a5.1 f#5.2 d5.2|a5.3 f#5.1 c#5.4|d5.2 e5.1 f#5.1 g5.2 b5.2|a5.6 -.2|g5.3 f#5.1 e5.2 g5.2|g#5.3 f#5.1 e5.2 d5.2|e5.4 d5.4|c#5.2 d5.1 e5.1 g5.2 e5.2'},
 '3b':{e:.205,a:'Em Em F Em C B7 Em B7',m:'b4.3 c5.1 b4.2 a4.2|g4.2 a4.2 b4.4|c5.3 d5.1 c5.2 a4.2|b4.6 -.2|e5.3 d5.1 c5.2 g4.2|b4.3 a4.1 f#4.2 a4.2|g4.6 -.2|f#4.2 a4.2 b4.2 d#5.2',zc:'Em Em',z:'g4.2 f#4.2 e4.4|e4.4 -.4',
  b:'Am Am G G F#m7b5 B7 C B7',mb:'c5.3 d5.1 e5.2 c5.2|a4.2 b4.2 c5.4|b4.3 c5.1 d5.2 b4.2|g4.4 b4.4|a4.2 c5.2 e5.2 c5.2|d#5.3 e5.1 f#5.4|g5.3 f#5.1 e5.2 c5.2|b4.4 a4.2 f#4.2'},
 '3c':{e:.235,a:'Dm7 G7 Dm7 G7 Bbmaj7 A7 Dm7 A7',m:'a4.2 c5.1 d5.3 c5.2|b4.3 a4.1 g4.4|a4.2 c5.1 d5.3 e5.2|f5.3 d5.1 b4.4|d5.3 c5.1 bb4.2 a4.2|c#5.3 d5.1 e5.2 g4.2|a4.4 f4.4|e4.2 g4.2 a4.2 c#5.2',zc:'Dm7 Dm7',z:'d5.6 a4.2|d5.4 -.4',
  b:'Gm7 C7 Fmaj7 Bbmaj7 Em7b5 A7 Dm7 A7',mb:'bb4.3 a4.1 bb4.2 d5.2|e5.3 d5.1 c5.2 bb4.2|a4.3 g4.1 a4.2 c5.2|d5.6 -.2|g5.3 f5.1 e5.2 bb4.2|a4.2 bb4.1 c#5.1 e5.4|f5.3 e5.1 d5.2 a4.2|c#5.4 e5.4'},
 '4b':{e:.2,a:'Fmaj7 Dm7 Gm7 C7 Am7 D7b9 Gm7 C7',m:'c5.2 f5.2 e5.1 f5.1 a5.2|f5.4 d5.2 c5.2|bb4.2 d5.2 f5.1 e5.1 d5.2|c5.4 e5.2 g5.2|g5.3 e5.1 c5.2 e5.2|eb5.3 d5.1 c5.2 a4.2|bb4.2 c5.2 d5.2 g5.2|e5.6 -.2',zc:'Gm7,C7 F6',z:'bb4.2 d5.2 e5.2 g5.2|f5.6 -.2',
  b:'Bbmaj7 Bbm6 Am7 Abdim7 Gm7 C7 F7 C7',mb:'d5.2 f5.2 a5.4|db5.2 f5.2 g5.4|g5.3 e5.1 c5.4|b4.2 d5.2 f5.4|bb5.3 a5.1 g5.2 f5.2|e5.2 g5.2 bb5.4|a5.3 g5.1 f5.2 eb5.2|e5.4 d5.2 c5.2'},
 '4c':{e:.23,a:'Am F Dm E7 Am D7 Dm7,G7 Cmaj7',m:'e5.3 d5.1 c5.2 e5.2|a5.4 g5.2 f5.2|f5.3 e5.1 d5.2 f5.2|e5.4 b4.2 d5.2|c5.3 d5.1 e5.2 a5.2|f#5.4 e5.2 d5.2|f5.2 a5.2 g5.2 f5.2|e5.6 -.2',zc:'Dm6,E7 Am6',z:'f5.2 d5.2 b4.2 g#4.2|a4.6 -.2',
  b:'Fmaj7 Em7 Dm7 Cmaj7 Fmaj7 B7 E7 E7',mb:'a5.3 g5.1 f5.2 e5.2|g5.4 e5.4|f5.3 e5.1 d5.2 c5.2|e5.4 c5.4|a5.3 c6.1 b5.2 a5.2|a5.3 f#5.1 d#5.4|e5.2 f#5.2 g#5.2 b5.2|b5.4 a5.2 g#5.2'},
 '5b':{e:.315,a:'G Em Am7 D7 Bm7 Em7 Am7 D7',m:'b4.3 d5.3|g5.3 f#5.1 e5.2|e5.2 d5.1 c5.2 e5.1|d5.3 a4.3|d5.2 e5.1 f#5.3|g5.2 f#5.1 e5.3|c5.2 d5.1 e5.2 g5.1|f#5.5 -.1',zc:'D7 G',z:'f#5.2 e5.1 d5.2 a4.1|g4.5 -.1',
  b:'Cmaj7 Cm6 Bm7 E7 Am7 A7 D7sus4 D7',mb:'e5.3 g5.3|eb5.3 a5.3|f#5.2 e5.1 d5.3|g#5.3 e5.3|c5.2 d5.1 e5.3|c#5.2 d5.1 e5.2 g5.1|g5.3 a5.3|f#5.5 -.1'},
 '5c':{e:.345,a:'Em Cmaj7 Am7 B7 Em G Am7 B7',m:'e5.3 g5.3|b5.3 g5.3|a5.2 g5.1 e5.3|f#5.3 d#5.3|e5.2 f#5.1 g5.2 a5.1|b5.3 d5.3|c5.2 d5.1 e5.2 a5.1|f#5.5 -.1',zc:'B7 Em',z:'a5.2 f#5.1 d#5.2 f#5.1|e5.5 -.1',
  b:'C D Bm7 Em Am7 D7 G B7',mb:'g5.3 e5.3|f#5.2 g5.1 a5.3|b5.3 f#5.3|g5.5 -.1|c5.2 d5.1 e5.2 g5.1|f#5.3 a5.3|g5.3 d5.3|d#5.2 e5.1 f#5.3'},
 '6b':{e:.185,w:6,a:'Bb Gm Cm7 F7 D7/F# Gm Cm7 F7 Bb Bb7/Ab Eb/G Ebm6/Gb Bb/F G7 Cm7,F7 Bb',m:'f5.4 d5.2|bb4.2 d5.2 g5.2|g5.2 f5.2 eb5.2|c5.4 f5.2|d5.2 f#5.2 a5.2|bb5.4 g5.2|g5.2 eb5.2 c5.2|a4.4 c5.2|f5.4 d5.2|ab5.4 f5.2|g5.2 bb5.2 g5.2|gb5.4 eb5.2|d5.2 f5.2 bb5.2|b4.2 d5.2 f5.2|eb5.3 c5.1 a4.2|bb4.6',
  b:'Dm A7/C# Dm D7/C Gm/Bb Em7b5 A7 Dm Db Ab7/C Db Gb Ebm Cm7b5 F7 F7',mb:'a5.4 f5.2|g5.2 f5.2 e5.2|f5.4 d5.2|f#5.4 a5.2|bb5.4 g5.2|e5.2 g5.2 bb5.2|a5.2 g5.2 e5.2|f5.6|f5.4 ab5.2|gb5.2 f5.2 eb5.2|f5.4 db5.2|bb4.2 db5.2 gb5.2|gb5.4 eb5.2|eb5.2 c5.2 gb5.2|f5.4 eb5.2|c5.2 a4.2 c5.2'},
 '6c':{e:.29,f:'',a:'Eb Cm,Ab Fm7,Bb7 Eb/G,Gbdim7 Fm7 Abm6 Eb/Bb,Bb7 Eb',m:'g5.3 f5.1 eb5.2 bb4.2|c5.2 eb5.2 c5.4|ab5.3 g5.1 f5.2 d5.2|eb5.2 bb4.2 a4.2 c5.2|c5.2 f5.2 ab5.3 g5.1|f5.3 eb5.1 b4.4|bb4.2 g5.2 f5.2 d5.2|eb5.6 -.2',
  b:'Cm G7/B Cm/Bb,Am7b5 Ab,G7 Fm Bb7/D,Eb F7/A Bb7',mb:'c5.2 d5.1 eb5.1 g5.4|f5.2 d5.1 eb5.1 f5.2 g5.2|eb5.4 c5.2 eb5.2|c5.2 eb5.2 d5.2 b4.2|c5.2 f5.1 g5.1 ab5.4|ab5.2 f5.2 g5.4|f5.2 eb5.1 f5.1 a5.2 c6.2|bb5.4 ab5.2 f5.2'},
 '7b':{e:.24,a:'Cm Cm Ab Ab Fm G7 Cm G7',m:'g4.2 c5.2 eb5.2|d5.2 c5.2 g4.2|ab4.2 c5.2 eb5.2|eb5.4 c5.2|f5.2 eb5.2 c5.2|d5.2 b4.2 g4.2|c5.4 g4.2|d5.2 f5.2 b4.2',zc:'G7 Cm',z:'d5.2 f5.2 b4.2|c5.6',
  b:'Fm Bb7 Eb Ab Dm7b5 G7 Cm G7',mb:'ab5.4 f5.2|d5.2 f5.2 ab5.2|g5.4 eb5.2|c5.2 eb5.2 g5.2|f5.4 d5.2|b4.2 d5.2 f5.2|eb5.4 c5.2|b4.4 d5.2'},
 '7c':{e:.255,a:'Gm D7/F# Gm7/F Em7b5 Ebmaj7 D7 Gm D7',m:'d5.4 bb4.2|a4.2 c5.2 d5.2|bb4.4 g4.2|g4.2 bb4.2 d5.2|eb5.4 d5.2|d5.2 c5.2 a4.2|g4.4 bb4.2|a4.4 d5.2',zc:'D7 Gm',z:'c5.2 a4.2 f#4.2|g4.6',
  b:'Cm Cm Gm Gm Eb A7 D7 D7',mb:'eb5.2 d5.2 c5.2|g5.4 eb5.2|d5.2 c5.2 bb4.2|d5.6|g5.2 f5.2 eb5.2|c#5.2 e5.2 g5.2|f#5.4 a5.2|d5.4 c5.2'},
 '8b':{e:.215,a:'Am Am Dm E7 Am F Bm7b5 E7',m:'e5.2 a4.2 b4.1 c5.1 e5.2|c5.4 b4.2 a4.2|f5.2 e5.1 d5.1 a5.2 f5.2|e5.4 g#4.4|a4.2 c5.2 e5.1 d5.1 c5.2|a5.3 g5.1 f5.2 c5.2|d5.2 f5.2 a5.1 f5.1 d5.2|g#5.4 e5.4',zc:'E7 Am',z:'d5.2 c5.1 b4.1 g#4.2 b4.2|a4.6 -.2',b:'Dm Am G F Dm Am Bm7b5 E7',mb:'f5.3 g5.1 a5.2 f5.2|e5.4 c5.4|d5.3 e5.1 d5.2 b4.2|c5.4 a4.4|a5.3 g5.1 f5.2 d5.2|e5.3 d5.1 c5.2 a4.2|b4.2 d5.2 f5.2 a5.2|g#5.4 b5.4'},
 '8c':{e:.245,a:'Em F Em F Am Dm B7 Em',m:'b4.1 e5.2 f5.1 g5.2 f5.2|f5.3 e5.1 c5.4|b4.1 e5.2 f5.1 g5.2 a5.2|f5.4 a5.4|a5.3 g5.1 e5.2 c5.2|d5.3 e5.1 f5.2 a5.2|f#5.2 a5.1 f#5.1 d#5.2 b4.2|e5.6 -.2',b:'C G Am Em C D7 B7 B7',mb:'g5.3 f5.1 e5.2 c5.2|d5.4 b4.4|c5.3 d5.1 e5.2 a5.2|g5.4 e5.4|e5.2 g5.2 c6.2 b5.2|a5.3 g5.1 f#5.2 d5.2|d#5.3 e5.1 f#5.2 a5.2|b5.6 -.2'},
 '9b':{e:.175,a:'Am G F E7 Am G F,E7 Am',m:'e5.2 a5.2 g5.1 a5.1 e5.2|d5.3 e5.1 d5.2 b4.2|c5.2 f5.2 e5.1 d5.1 c5.2|b4.4 g#4.4|a4.1 b4.1 c5.2 e5.3 a5.1|g5.3 f5.1 d5.2 b4.2|a4.2 c5.2 b4.2 g#4.2|a4.6 -.2',b:'C C G7 G7 G7 G7 C E7',mb:'g5.3 e5.1 g5.2 c6.2|b5.2 a5.2 g5.4|f5.3 d5.1 f5.2 b5.2|a5.2 g5.2 f5.4|d5.2 g5.2 f5.2 d5.2|b4.2 d5.2 f5.2 a5.2|g5.4 e5.4|g#5.4 e5.4'},
 '9c':{e:.19,a:'Gm Cm D7 Gm Gm Cm D7 Gm',m:'d5.1 g5.2 d5.1 bb5.2 a5.2|g5.1 eb5.2 c5.1 g5.4|f#5.1 a5.2 f#5.1 d5.2 c5.2|bb4.3 c5.1 d5.4|d5.1 g5.2 d5.1 bb5.2 d5.2|c5.1 eb5.2 g5.1 f5.2 eb5.2|d5.1 f#5.2 a5.1 c5.2 a4.2|g4.6 -.2',b:'Eb Bb F7 Bb Eb Gm A7 D7',mb:'g5.3 f5.1 eb5.2 g5.2|f5.4 d5.4|c5.3 d5.1 eb5.2 a5.2|bb5.6 -.2|g5.3 f5.1 eb5.2 bb4.2|d5.3 eb5.1 d5.2 bb4.2|c#5.2 e5.2 g5.2 e5.2|f#5.4 a5.4'},
 '10b':{e:.2,a:'G D Em C G D C,D G',m:'d5.3 g5.2 a5.1|f#5.2 e5.1 d5.3|e5.2 f#5.1 g5.2 b5.1|e5.3 c5.3|b4.2 d5.1 g5.2 b5.1|a5.2 f#5.1 d5.3|e5.2 c5.1 a4.2 f#4.1|g4.5 -.1',b:'Em Bm C G Am Em Am D7',mb:'g5.2 f#5.1 e5.3|d5.2 f#5.1 b5.3|c6.2 b5.1 g5.2 e5.1|d5.3 b4.3|c5.2 d5.1 e5.2 a5.1|g5.3 e5.3|c5.2 e5.1 a5.2 g5.1|f#5.5 -.1'},
 '10c':{e:.24,a:'Am G Am Em F C G Am',m:'a4.2 b4.1 c5.2 e5.1|d5.2 b4.1 g4.3|a4.2 c5.1 e5.2 a5.1|g5.3 e5.3|f5.2 e5.1 c5.2 a4.1|g4.2 c5.1 e5.3|d5.2 c5.1 b4.2 g4.1|a4.5 -.1',b:'C G F C Dm Am G E7',mb:'e5.2 f5.1 g5.3|d5.2 e5.1 b4.3|a4.2 c5.1 f5.2 a5.1|g5.5 -.1|f5.2 e5.1 d5.2 a5.1|e5.3 c5.3|b4.2 d5.1 g5.2 f5.1|e5.3 g#5.3'},
 '11b':{e:.165,a:'C Am7 F G7 C Am7 F,G7 C',m:'g5.1 e5.1 c5.1 e5.1 g5.2 c6.2|b5.1 a5.2 g5.1 e5.4|f5.1 a5.1 c6.1 a5.1 f5.2 c5.2|d5.2 f5.2 b4.4|g5.1 e5.1 c5.1 e5.1 g5.2 c6.2|a5.1 c6.2 a5.1 e5.4|f5.2 a5.2 g5.2 b4.2|c5.6 -.2',b:'Am7 Em7 F C Dm7 Am7 D7 G7',mb:'c6.2 b5.1 c6.1 a5.4|b5.2 a5.1 b5.1 g5.4|a5.2 g5.1 a5.1 f5.2 c5.2|e5.6 -.2|f5.2 e5.1 f5.1 a5.2 d5.2|e5.2 g5.2 a5.4|f#5.2 a5.1 f#5.1 d5.2 c5.2|b4.2 d5.2 f5.2 g5.2'},
 '11c':{e:.175,a:'Em C D Bm Em C D,B7 Em',m:'e5.2 b5.1 a5.1 g5.2 e5.2|g5.2 e5.1 d5.1 c5.4|a5.2 f#5.1 e5.1 d5.2 f#5.2|b4.4 d5.4|e5.2 b5.1 a5.1 g5.2 b5.2|c6.2 b5.1 g5.1 e5.4|f#5.2 a5.2 f#5.2 d#5.2|e5.6 -.2',b:'G D Am Em C G A7 B7',mb:'b5.3 a5.1 g5.2 d5.2|a5.3 g5.1 f#5.4|e5.2 a5.1 g5.1 e5.2 c5.2|b4.4 e5.4|g5.3 e5.1 c5.2 e5.2|d5.3 b4.1 g5.4|e5.2 g5.1 e5.1 c#5.2 a5.2|f#5.4 d#5.4'}};
for(const k in MAIS){const{z,zc,...B}=TEMAS[parseInt(k)];TEMAS[k]={...B,...MAIS[k]}}
const NOT={c:0,d:2,e:4,f:5,g:7,a:9,b:11},midi=s=>{const q=/^([a-g])([#b]?)(\d)$/.exec(s);return 12*(+q[3]+1)+NOT[q[1]]+(q[2]==='#'?1:q[2]==='b'?-1:0)},hz=m=>440*2**((m-69)/12),
 TIP={'':[0,4,7],m:[0,3,7],6:[0,4,7,9],m6:[0,3,7,9],7:[0,4,7,10],m7:[0,3,7,10],maj7:[0,4,7,11],dim7:[0,3,6,9],m7b5:[0,3,6,10],'7sus4':[0,5,7,10],'7b9':[1,4,7,10]},
 acorde=s=>{const[x,b]=s.split('/'),nota=(a,b)=>(NOT[a.toLowerCase()]+(b==='#'?1:b==='b'?11:0))%12,q=/^([A-G])([#b]?)(.*)$/.exec(x),r=nota(q[1],q[2]);return{r:b?nota(b[0],b[1]):r,f:(r+(/dim|b5/.test(q[3])?6:7))%12,n:TIP[q[3]].map(x=>(r+x)%12)}};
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
   const s=T.s,baixo=(p,k,d,v=1)=>{const q=at(p);let m=36+(k?q.f:q.r);if(m<38)m+=12;if(k===2)m=36+q.r+12;ev.push([cedo(b,p),s==='clasico'||s==='espazo'?'pizz':'contra',m,d*E,v,0])},toca=(p,d,v=1,ras=.012)=>voz(at(p).n).forEach((m,j)=>ev.push([cedo(b,p)+j*ras,T.c,m,d*E,v,.28])),bate=(p,k,v=1)=>ev.push([cedo(b,p),k,0,.1,v,k==='kik'?0:-.25]);
   if(s==='bossa'){baixo(0,0,2.8);baixo(3,1,1,.7);baixo(4,1,2.8,.95);baixo(7,0,1,.7);(b%2?[1,4,6]:[0,3,6]).forEach(p=>toca(p,1.7,.85));for(let p=0;p<8;p++)bate(p,'shk',p%2?.55:p%4?.8:1);(b%2?[2,4]:[0,3,6]).forEach(p=>bate(p,'rim'));bate(0,'kik');bate(4,'kik',.8)}
   else if(s==='calipso'){baixo(0,0,2.6);baixo(3,1,2.4,.9);baixo(6,2,1.6,.85);[2,3,6,7].forEach((p,j)=>toca(p,.8,j%2?.75:1,.016));for(let p=0;p<8;p++)bate(p,'shk',p%4===2?1:.5);[3,6,7].forEach(p=>bate(p,p===7?'con':'cog',.8));bate(0,'kik');bate(4,'kik')}
   else if(s==='valse'){baixo(0,b%2,1.8);toca(2,1.2,.9);toca(4,1.2,.75);bate(0,'kik',.7);bate(2,'esc',.8);bate(4,'esc',.6)}
   else if(s==='danza'){baixo(0,b%2,1.8);[2,4].forEach(p=>toca(p,.9,.55));const v=voz(at(0).n);v.slice(0,3).forEach(m=>ev.push([cedo(b,0),'coro',m,w*E,.34,.2]));if(b%2)bate(4,'oso',.8);bate(0,'kik',.6)}
   else if(s==='exotica'){baixo(0,0,2.4);baixo(3,0,.9,.7);baixo(4,1,1.8,.9);baixo(6,2,1.6,.7);[2,6].forEach(p=>toca(p,1.8,.36));[[0,'con'],[1,'bon'],[2,'bon'],[3,'con'],[4,'bon'],[6,'con'],[7,'bon']].forEach(([p,k])=>bate(p,k,p%4?.6:.9));if(b%4===3)bate(7,'cog',.6);bate(4,'shk',.9)}
   else if(s==='trineo'){const q=at(0),q2=at(4),r=36+q.r+(q.r<2?12:0);[[0,r],[2,36+q.n[1]+(q.n[1]<2?12:0)],[4,36+q2.n[2]+(q2.n[2]<2?12:0)],[6,36+q2.n.at(-1)+(q2.n.at(-1)<2?12:0)]].forEach(([p,m])=>ev.push([cedo(b,p),'contra',m,1.7*E,.9,0]));toca(3,1,.6);if(b%2)toca(6,1,.5);for(let p=0;p<8;p+=2){bate(p,'cas',p%4?1:.7);bate(p,'esc',p%4?.8:.4)}bate(3,'esc',.35);bate(7,'esc',.35)}
   else if(s==='barca'){baixo(0,b%2?1:0,5.4,.8);const v=voz(at(0).n),x=[v[0],v[1],v[2],v[3]||v[0]+12,v[2],v[1]];x.forEach((m,j)=>ev.push([cedo(b,j),'harpa',m,2*E,j?.7:.95,.3]));if(b%2===0)bate(0,'onda',.9)}
   else if(s==='espazo'){baixo(0,0,3.6,.9);baixo(4,1,3.4,.7);const v=voz(at(0).n);v.forEach(m=>ev.push([cedo(b,0),'almofada',m,w*E*1.04,.8,.1]));[0,2,3,5,6].forEach((p,j)=>ev.push([cedo(b,p),'vibra',v[[0,2,3,1,2][j]%v.length]+12,1.6*E,.32,.4]));bate(2,'esc',.5);bate(6,'esc',.5)}
   else if(s==='deserto'){baixo(0,0,3.2,.9);baixo(5,1,.9,.6);baixo(6,0,1.6,.8);const v=voz(at(0).n),v2=voz(at(4).n);[0,1,2,3,4,5,6,7].forEach((p,j)=>{const x=p<4?v:v2;ev.push([cedo(b,p),'nylon',x[[0,2,1,2,0,1,2,1][j]%x.length]-(j%4?0:12),1.3*E,j%4?.55:.9,.28])});[[0,'tam'],[3,'tam'],[4,'bon'],[6,'tam']].forEach(([p,k])=>bate(p,k,p?.7:1));[1,2,5,7].forEach(p=>bate(p,'pand',p===2?.7:.4))}
   else if(s==='pasodobre'){baixo(0,0,1.8,.6);baixo(4,1,1.8,.5);[2,6].forEach(p=>{toca(p,.9,.9);voz(at(p).n).slice(0,3).forEach(m=>ev.push([cedo(b,p),'metais',m,.8*E,.5,-.3]))});[3,7].forEach(p=>toca(p,.6,.5));bate(0,'kik',.5);bate(4,'kik',.4);[2,6].forEach(p=>bate(p,'caixa',.9));(b%4===3?[4,4.5,5,5.5,7,7.5]:[3,3.5,7]).forEach(p=>bate(p,'caixa',.45));[1,2,3,5,6,7].forEach(p=>bate(p,'cas',p%2?.4:.8))}
   else if(s==='xiga'){baixo(0,0,2.8,.9);baixo(3,1,2.6,.7);const v=voz(at(0).n),v2=L.length>1?voz(at(3).n):v;[0,1,2,3,4,5].forEach(p=>{const x=p<3?v:v2;ev.push([cedo(b,p),'harpa',x[[0,1,2,1,2,0][p]%x.length],1.8*E,p%3?.6:.9,.3])});v.slice(0,2).forEach(m=>ev.push([cedo(b,0),'corda',m,w*E*.98,.22,-.3]));bate(0,'tam',.8);bate(3,'tam',.5);[2,3,5].forEach(p=>bate(p,'pand',p===3?.7:.4))}
   else if(s==='chip'){const r=p=>36+at(p).r+(at(p).r<4?12:0);for(let p=0;p<8;p++)ev.push([cedo(b,p),'baixo8',r(p)+(p%2?12:0),.8*E,p%2?.6:.95,0]);const v=voz(at(0).n),v2=voz(at(4).n);for(let p=0;p<16;p++){const x=p<8?v:v2;ev.push([(b*w+p/2)*E,'cadr2',x[p%x.length]+12,.42*E,p%4?.5:.7,p%2?.4:-.35])}bate(0,'kik',.6);bate(3,'kik',.35);bate(4,'kik',.5);bate(2,'caixa');bate(6,'caixa');for(let p=0;p<8;p++)bate(p,'esc',p%2?.9:.6)}
   else if(s==='clasico'){const v=voz(at(0).n),v2=L.length>1?voz(at(w/2).n):v,meo=(x,k)=>x[[0,x.length-1,1,x.length-1][k%4]],
     pn=(p,m,d,f)=>ev.push([cedo(b,p),'piano',m-12,d*E,f,.25]),cd=(x,p,d,f)=>x.forEach(m=>ev.push([cedo(b,p),'corda',m,d*E,f,-.3]));
     if(w===6){baixo(0,0,1.7,.85);if(si===1){for(let p=0;p<6;p++){const x=p<3?v:v2;pn(p,x[[0,1,2,x.length-1,2,1][p]%x.length],1.1,p?.32:.42)}}else[2,4].forEach(p=>(p<3?v:v2).forEach(m=>pn(p,m+12,1,.26)));cd(v,0,L.length>1?2.9:5.9,.19);if(L.length>1)cd(v2,3,2.9,.19)}
     // Alberti nos A; no B, arpexos que soben e baixan e cordas tremendo por debaixo
     else{for(let p=0;p<8;p++){const x=p<4?v:v2,y=L.length>1?p%4:p;pn(p,si===1&&S.length===3||si===2&&S.length>3?x[(L.length>1?[0,1,2,1]:[0,1,2,3,2,1,2,1])[y]%x.length]:meo(x,p),1.1,p%4?.32:.44)}baixo(0,0,1.6,.85);baixo(4,L.length>1?0:1,1.6,.7);cd(v,0,L.length>1?3.9:7.8,fin?.24:.18);if(L.length>1)cd(v2,4,3.9,fin?.24:.18)}}
   b++}));
 return{ev,dur:b*w*E}}

const o={};for(const k in TEMAS)o[k]=musNotas(TEMAS[k]);process.stdout.write(JSON.stringify(o));
