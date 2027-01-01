/* ---------- música de fondo ----------
   Tres cancións orixinais por mundo, coa mesma instrumentación, e outro para o menú, en plan fío musical de ascensor. As partituras están en tools/musica/temas.js e as
   gravacións en musica/*.mp3. DUR: segundos exactos de cada bucle; o ficheiro trae un pouco máis para que non se note a costura. */
const MUSD=/*DATOS:musica*/{};
/* reprodución: un tema cada vez, con fundido ao cambiar. Só despois do primeiro toque (os móbiles non deixan antes) */
let musT=null,musN=null,musOK=0,musF=0;const musC={},MUSV=.34;
// cada mundo ten tres cancións (1, 1b, 1c): tócalle a seguinte en cada campo ou nivel novo, e tamén se unha xa deu dúas voltas. Repetir un nivel non a cambia
const musI=Array.from({length:NW},()=>Math.random()*3|0);let musS=null;
const musQ=()=>{if(!musOK||!sv.snd||sv.mus===0||document.hidden)return null;if(demo)return'M';const th=S.M.th,s=SOL?SOL.def[0]:seq[fi];if(s!==musS){if(musS!==null)musI[th]++;musS=s}
 if(musN&&musT!=='M'&&!lento()&&AC.currentTime-musN.t>MUSD[musT]*2-1){musI[th]++;musN.t=1e9}return th+['','b','c'][musI[th]%3]};
function musPara(d=.5){if(!musN)return;const{s,g}=musN,n=AC.currentTime;g.gain.cancelScheduledValues(n);g.gain.setValueAtTime(g.gain.value,n);g.gain.linearRampToValueAtTime(0,n+d);s.stop(n+d+.05);musN=null}
function musSoa(){const q=musQ();if(q!==musT){musT=q;musPara(q?.7:.25);if(q)musVai(q)}
 // en cámara lenta, a música tamén se ralentiza e afástase
 if(musN){const l=lento()?1:0;if(l!==musF){musF=l;const n=AC.currentTime,{s,f}=musN;s.playbackRate.cancelScheduledValues(n);s.playbackRate.setTargetAtTime(l?.55:1,n,l?.07:.05);f.frequency.setTargetAtTime(l?650:15000,n,.06)}}}
async function musVai(q){try{AC=AC||new(window.AudioContext||window.webkitAudioContext)();if(AC.state!=='running')AC.resume()}catch(e){return}
 try{if(!musC[q])musC[q]=fetch('musica/'+q+'.mp3',{cache:'no-cache'}).then(r=>{if(!r.ok)throw 0;return r.arrayBuffer()}).then(b=>new Promise((ok,mal)=>AC.decodeAudioData(b,ok,mal)));const B=await musC[q];if(musT!==q||musN)return;const s=AC.createBufferSource(),g=AC.createGain(),f=AC.createBiquadFilter(),n=AC.currentTime;s.buffer=B;s.loop=true;s.loopStart=.12;s.loopEnd=.12+MUSD[q];f.type='lowpass';f.frequency.value=15000;g.gain.setValueAtTime(0,n);g.gain.linearRampToValueAtTime(MUSV,n+.9);s.connect(f).connect(g).connect(AC.destination);s.start(0,.12);musN={s,g,f,t:n};musF=0;
  // só se gardan o do menú e o actual, para non encher a memoria do móbil
  for(const k in musC)if(k!==q&&k!=='M')delete musC[k]}catch(e){delete musC[q]}} // sen conexión, o xogo segue sen música
for(const e of['pointerup','touchend','keydown'])addEventListener(e,()=>{musOK=1;if(AC&&AC.state!=='running'&&!document.hidden)AC.resume()},{passive:true});
document.addEventListener('visibilitychange',()=>{if(!AC)return;if(document.hidden)AC.suspend();else if(musOK)AC.resume()});
setInterval(musSoa,120);
const NOTA=['....ooooooo.','....ooooooo.','....o.....o.','....o.....o.','....o.....o.','....o.....o.','....o.....o.','..ooo...ooo.','.oooo..oooo.','.oooo..oooo.','..oo....oo..'],NOTX=NOTA.map((l,i)=>[...l].map((c,j)=>j===i||j===i+1?'x':c).join(''));
$('mus').onclick=()=>{musOK=1;sv.mus=sv.mus===0?1:0;if(sv.mus&&!sv.snd)sv.snd=1;save();ui()};
