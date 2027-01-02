# Minigolfo

Xogo web de golf en pixel art no que tamén se pode mover o burato. De 1 a 4 xogadores nun só móbil. En galego, catalán, éuscaro e castelán.

**Xogar:** https://minigolfo.vercel.app

by ancho

## Como se xoga

- Cada rolda, todo o mundo planea en segredo unha soa cousa: tirar a bóla (madeira, ferro ou putt) ou gastar un comodín para empurrar o burato. Despois móvese todo á vez.
- Se varios empurran o burato, os empurróns súmanse; en sentido contrario, anúlanse.
- **Puntos:** 3 para a primeira bóla en entrar e 2 para as demais da mesma rolda. Se só entra unha, ou ningunha, a máis preta leva 1.
- **Roubo:** 1 punto se o teu empurrón impide que entre unha bóla que ía entrar.
- **Burato nervioso:** treme cando alguén que xa planeou o vai mover, pero ás veces é unha falsa alarma.
- **Empate:** gaña quen metese máis bólas e, despois, quen entrase máis veces a primeira.

Modos: partida de 3, 6 ou 9 campos (con persoas ou coa máquina), 500 mapas en 8 mundos e reto do día.

## Ficheiros

| Onde | Que hai |
|---|---|
| `index.html` | O xogo completo, xa construído. **Non se edita a man.** |
| `src/xogo.js` | Física, xerador de campos, máquina, debuxo, sons, textos e pantallas |
| `src/mundos.js`, `src/mundos2.js`, `src/mundos3.js` | Mundos do 5 ao 8, do 9 ao 12 e do 13 ao 20, coa súa decoración |
| `src/campos.js` | Trazados: camiño da saída ao burato e obstáculos completos que cortan o paso |
| `src/verbena.js` | Verbena: 25 atraccións feitas á man (silueta, mecánica e nome de cada unha); na definición levan `peza` = 8 e `contorno` = número de atracción |
| `src/pezas.js`, `src/pezas2.js`, `src/pezas3.js` | Debuxo das pezas con tema de cada mundo e das pasarelas |
| `src/solo.js` | 500 mapas e reto do día |
| `src/musica.js`, `musica/*.mp3` | Música de fondo: tres cancións por mundo (`0`, `0b`, `0c`… ata `19c`) e `M` para o menú |
| `tools/musica/` | Partituras (`temas.js`) e gravación (`gravar.py`: fluidsynth, ffmpeg e o banco FluidR3_GM, licenza MIT) |
| `src/xogadas.js` | Xogadas gardadas: gravación de cada tiro, galería, visor e vídeo |
| `src/cabeceira.html`, `src/peche.html` | HTML, estilos e tipografía (Jersey 10) |
| `src/ranking.js` | Burato nun golpe (festa, bóla dourada) e pantalla de rankings |
| `src/ranking.html` | Páxina solta do ranking (constrúese en `ranking.html`) |
| `data/campos.json` | Campos e pares: `mapas` (partida), `cen` (500 mapas) e `dia` (3 por día) |
| `tools/construir.js` | Xunta todo en `index.html` |
| `tools/calcular-par.js` | Xoga os campos cunha máquina e recalcula o par |

Cada campo é `[semente, mundo, contorno, peza, mestura, forza da fuxida, carta (-1 = ningunha), par]`.

## Cambiar algo

1. Edita os ficheiros de `src/`.
2. Se tocaches a física ou o xerador de campos, recalcula os pares: `node tools/calcular-par.js cen`. Para o reto do día, indica desde que campo, para non cambiar os días xa xogados: `node tools/calcular-par.js dia 30`. Ao rematar, `node tools/calcular-par.js xuntar` pásao todo a `data/campos.json`. O día 1 é o 31-12-2026.

Se só cambia a física (non os trazados): `REPAR=1 node tools/calcular-par.js cen` volve medir os pares sen tocar os campos.
3. Constrúe: `node tools/construir.js`.

Non fai falta instalar nada máis ca Node.js. A tipografía Jersey 10 é libre (SIL Open Font License).

## Rankings

En Supabase `xogos`: táboas `mgf_reto` (reto do día) e `mgf_ases` (buratos nun golpe dos 500 mapas e do reto), só accesibles coas funcións `mgf_garda` e `mgf_ranking`. O reto ordénase por menos golpes, máis buratos nun golpe e quen chegou antes. O nome é o do carné de Cagando ou un alcume.

Un burato nun golpe é meter a bóla no primeiro tiro. O primeiro dá a bóla dourada para os 500 mapas e o reto.

## Xogadas gardadas

De cada tiro gárdanse as posicións (40 por segundo) e os avisos, máis unha copia do campo, para que a repetición se vexa igual aínda que cambien a física ou os trazados. Van en IndexedDB (`minigolfo` / `xogadas`, 60 como moito), non en localStorage, porque o carné de Cagando copia todo o localStorage. O vídeo grávase no propio móbil con MediaRecorder.

## Publicación

É unha páxina estática: en Vercel, importa o repositorio sen framework e sen orde de construción. As estrelas e o reto gárdanse no navegador e, se se entra co carné de Cagando (`carne-xogo.js`, cárgase desde cagar.vercel.app), tamén no carné. Minigolfo está dado de alta en `cag_apps` (Supabase `xogos`).
