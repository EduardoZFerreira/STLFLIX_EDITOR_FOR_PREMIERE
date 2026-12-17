# STLFLIX — design system das VSLs (9:16, 1080x1920)

Feito em 17-12-2026 a partir da LP atual (`conteudo.stlflix.com.br/assine/`) e de dois prints da plataforma (Home e Drops). Substitui, para a VSL `2407_[PADRAO]` e as seguintes, a identidade da Black November (degradê verde→azul, glow verde). A pasta `../STLFLIX/` é do vídeo de YouTube 16:9 e tinha valores estimados; os daqui foram **lidos do código da LP**.

Origem de cada valor: **[LP]** código da LP · **[logo]** SVG do logo · **[print]** estimado dos prints · **[nosso]** escolha de design sem equivalente na marca.

## Marca
- Nome: STLFLIX. Promessa da LP: "Chega de imprimir só por hobby" / "sua impressora vira uma nova fonte de renda".
- Família de produtos (menu): **STLFLIX** (azul), **STLAI** (violeta), **STL Seller** (verde), **STLACADEMY** (laranja), Loja, Mentorias, ELITE 3D.
- Logo: ícone "S" em fita com gradiente `#68ADF7 → #3947A1` [logo] + wordmark claro `#F6FAFE`. Só sobre fundo escuro. Arquivos em `logos/` (`favicon.svg` = ícone; `stlflix-produto.svg` e `stlai-produto.svg` = selos de produto).

## Cores (`tokens.css`)
| Papel | Valor | Origem |
|---|---|---|
| Fundo | `#0C0C0D` (conteúdo `#0E0E0F`) | LP |
| Card / painel | `#17171C` | LP |
| Bloco de destaque | `#20295C` (azul-marinho) | LP |
| Texto | `#ECF5FE` · apoio `#8B8B8D` · mudo `#5D5D60` | LP |
| **Azul da marca** | `#5166E6` (claro `#7E8FF2`, escuro `#3947A1`) | LP |
| **CTA lima** | `#B9FF46` (suave `#E6FC7C`) | LP |
| Ciano / violeta / rosa | `#00FCFF` / `#9B51E6` / `#E65195` | LP |
| STL Seller / STLACADEMY | `#00C379` / `#FF7245` | LP |
| Check / erro | `#00C379` / `#FF5C5C` | LP / nosso |

**Decisão de 17-12-2026:** a identidade usa mais o azul da empresa. Degradê principal (títulos, palavra-chave, números de resultado): `#4457D6 → #5166E6 → #7E8FF2 → #68ADF7` (azul escuro para claro; o início foi clareado de `#3947A1`, que sumia no fundo escuro). Lima fica só no botão de ação. Na campanha `stlflix26`; o ciano→violeta abaixo ficou de lado.

Regras de uso: fundo sempre escuro; **azul** é a cor de números, barras e destaques; **lima só em botão de ação e em 1 número ou palavra por cena** (é a cor de "clique aqui"); o gradiente ciano→azul→violeta vale para **uma palavra-chave por cena**. Cada produto aparece na própria cor (STL Seller verde, STLAI violeta, STLACADEMY laranja). Nada de glow colorido em volta de textos e ícones (dava borda marcada no render); sombra preta suave basta.

## Tipografia
- Títulos e números: **Plus Jakarta Sans** 800 [LP]. Texto e rótulos: **Inter Tight** 500–700 [LP]. Arquivos em `fonts/` (variáveis, latim).
- Escala 1080x1920: impacto 120 · título 84 · subtítulo 52 · corpo 44 · mínimo 34 px.
- Caixa normal (não tudo maiúsculo), como na LP; número grande em azul, palavra de apoio em branco.

## Forma e layout
- Cantos: 12 (chips pequenos) · 24 (cards) · 32 (painéis grandes) · 999 (botões e pílulas) [LP].
- Cards em `#17171C` com borda de 1 px a 10% de branco, sombra preta suave.
- Prints da plataforma entram **dentro de uma moldura de celular/janela** com cantos de 24 px, nunca esticados (a plataforma é horizontal; ver "Como usar os prints").
- Zona segura: 72 px nas laterais, 160 px no topo, 260 px embaixo (legenda e interface do app).
- Números de ranking grandes em azul atrás do título (referência: "Top downloads" 01–07 e "Top 20 popular drops" 1–3 da plataforma).

## Linguagem visual da plataforma (para cenas de b-roll)
- Chrome da plataforma: barra superior escura, abas coloridas dos produtos, botão "Black November" azul `#0A8BFF`-like [print] (campanha atual, não usar como cor da marca).
- Cards de modelo: fundo preto, nome em serifa/display, imagem do modelo à direita; faixas de drop com cor do tema (rosa "Love Capsules", roxo "Vial Guard", laranja "Skeleton Frenzy", vinho "Wine Culture"). Quando mostrar um drop, deixe a cor do drop aparecer.

## Movimento
- GSAP, entrada `power3.out` 0,35–0,5 s, saída `power2.in`. Texto palavra a palavra sincronizado com a fala, deslocamento vertical de 16 px + fade.
- Números: contagem rápida (0,8 s) e parada. Troca entre cenas: corte seco ou fade curto; wipe horizontal em azul só entre blocos.
- Evitar: glitch, shake, zoom agressivo e brilho neon (a marca atual é limpa, escura e azul).

## Como usar os prints da plataforma
- Home: `Top downloads` (cards 01–07), `Releases`, `Vial Guard`, `Full library 4.559 models`. Drops: `Top 20 popular drops`.
- Para 9:16: recortar um bloco (ex.: faixa de cards) e escalar para encher a largura; não usar a página inteira.
- Números e textos em tela devem bater com a fala (ex.: "+4.000 arquivos" na LP; a plataforma mostra 4.559 modelos).

## Pendências
- Confirmar com o time a cor oficial da STLAI (a LP declara `#5166E6`, a etiqueta do menu parece violeta) e o verde do STL Seller.
- Peças já renderizadas no padrão antigo (Black): os `.mov` dos motions e as animações `SELLER_*.mp4` (fundo azul-marinho, verde neon) não seguem esta paleta; refazer só se o time pedir.
- Falta o wordmark do logo em PNG/SVG com fundo transparente (o logo da LP está em `.webp`/`.png` não baixado); pedir ao design.
