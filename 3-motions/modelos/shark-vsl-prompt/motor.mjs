// Modelo "shark-vsl-prompt": o mesmo motor do shark-vsl (faixa de lettering acima da cabeça), com a casa de letterings
// do Eduardo: SÓ a fonte Prompt, misturando pesos (fino contra grosso). A caixa (MAIÚSCULA contra minúscula) é de quem
// escreve o plano: `título: Muita gente **PEDIU**` já sai com "PEDIU" em ExtraBold e o resto em ExtraLight.
// Não altera o motor original: gera as cenas com ele e, depois, copia as fontes Prompt para <pasta>/prompt e acrescenta
// um bloco de CSS no fim de cada composição (cena-*.html).
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { construir as base, lerCampanha } from "../shark-vsl/motor.mjs";

export { lerCampanha };

const AQUI = path.dirname(fileURLToPath(import.meta.url));
const PESOS = [[200, "ExtraLight"], [300, "Light"], [500, "Medium"], [700, "Bold"], [800, "ExtraBold"]];

const CSS = `
/* ── shark-vsl-prompt: só Prompt, fino contra grosso ── */
${PESOS.map(([w, n]) => `@font-face { font-family: "Prompt"; src: url("prompt/Prompt-${n}.ttf") format("truetype"); font-weight: ${w}; font-style: normal; font-display: block; }`).join("\n")}
[id^="r-cena"] { --font-title: "Prompt", sans-serif; --font-body: "Prompt", sans-serif; }
.kicker, .label, .chip, .chip *, .num, .cnt, .rn, .pn, .bv, .bl, .rl, .cl, .btn, .arrow, .t-sm, .t-md, .t-lg, .t-xl { font-family: "Prompt", sans-serif; }
.title, .title.imp, .title.vax { font-family: "Prompt", sans-serif; font-weight: 200; letter-spacing: -.01em; }
.title .g, .imp .g, .vax .g, .imp .kw, .g { font-weight: 800; }
.kicker, .kicker.hf-tracking-in { font-weight: 700; font-size: 32px; }
.label { font-weight: 300; font-size: 38px; }
/* chips "liquid glass": vidro com tinta azul, borda de luz, reflexos que parecem refratados (gradientes deformados por um filtro
   de ruído) e sombra suave. O .mov é transparente, então o fundo atrás do vidro não pode ser borrado aqui: o brilho e a
   deformação ficam dentro do próprio vidro. */
.chip { position: relative; isolation: isolate; overflow: hidden; padding: 14px 34px; border: 0; border-radius: 999px;
  font-weight: 600; font-size: 36px; color: #fff; text-shadow: 0 1px 10px rgba(0,30,90,.5);
  background: linear-gradient(160deg, rgba(255,255,255,.16) 0%, rgba(255,255,255,.04) 50%, rgba(120,170,255,.10) 100%), rgba(26,40,120,.30);
    box-shadow: inset 0 0 0 1px rgba(255,255,255,.26), inset 0 2px 0 -1px rgba(255,255,255,1), inset 2px 0 0 -1px rgba(255,255,255,.7),
                inset 0 -2px 0 -1px rgba(190,225,255,.55), inset -1.5px 0 0 -1px rgba(190,225,255,.3), 0 14px 34px rgba(0,10,60,.34);
    backdrop-filter: blur(14px) saturate(1.7); }
.chip::before { content:""; position:absolute; inset:-8px; z-index:-1;
       background: radial-gradient(38% 80% at 30% 55%, rgba(255,255,255,.10), rgba(255,255,255,0) 100%),
                   radial-gradient(30% 70% at 72% 40%, rgba(170,210,255,.12), rgba(170,210,255,0) 100%),
                   radial-gradient(60% 70% at 8% -10%, rgba(255,255,255,.45), rgba(255,255,255,0) 60%),
                   radial-gradient(50% 60% at 96% 120%, rgba(150,200,255,.3), rgba(150,200,255,0) 60%);
       filter: url(#liquid); opacity: .8; }
.chip > * { position: relative; z-index: 1; }
.chip.dim { color: rgba(255,255,255,.86); border: 0; opacity: .92; }
.chip .ck { filter: drop-shadow(0 1px 3px rgba(0,20,80,.4)); }
.chips.two { max-width: 1040px; gap: 14px 12px; }
.chips.two .chip { font-size: 30px; padding: 12px 22px; gap: 8px; }
.num, .num.lime { font-weight: 800; }
.rn, .pn, .bv, .btn { font-weight: 700; }
.cl, .bl, .rl, .arrow { font-weight: 500; }
.t-sm { font-size: 52px; } .t-md { font-size: 66px; } .t-lg { font-size: 90px; } .t-xl { font-size: 130px; }
.n-lg { font-size: 150px; } .n-md { font-size: 108px; }
`;

const SVG = `<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs><filter id="liquid" x="-10%" y="-10%" width="120%" height="120%"><feTurbulence type="fractalNoise" baseFrequency="0.016 0.03" numOctaves="2" seed="4" result="ruido"/><feDisplacementMap in="SourceGraphic" in2="ruido" scale="34" xChannelSelector="R" yChannelSelector="G"/></filter></defs></svg>`;

export function construir(cenas, opt) {
  const r = base(cenas, opt);
  const pasta = opt.pasta;
  const fontes = path.join(pasta, "prompt");
  fs.mkdirSync(fontes, { recursive: true });
  for (const [, n] of PESOS) fs.copyFileSync(path.join(AQUI, "fonts", `Prompt-${n}.ttf`), path.join(fontes, `Prompt-${n}.ttf`));
  const comps = path.join(pasta, "compositions");
  for (const f of fs.readdirSync(comps)) {
    if (!f.startsWith("cena-") || !f.endsWith(".html")) continue;
    const arq = path.join(comps, f);
    let html = fs.readFileSync(arq, "utf8");
    if (html.includes("shark-vsl-prompt")) continue;
    if (!html.includes("</style>")) throw new Error(`${f}: sem </style> para acrescentar o CSS do Prompt`);
    html = html.replace("</style>", CSS + "</style>");
    if (!html.includes('id="liquid"')) html = html.replace("<template>", "<template>" + SVG);
    fs.writeFileSync(arq, html);
  }
  return r;
}
