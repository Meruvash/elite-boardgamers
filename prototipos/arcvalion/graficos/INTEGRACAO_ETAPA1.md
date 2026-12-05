# Etapa 1: como ligar o `fx.js` no jogo (guia para a sessão do jogo)

Arquivo: `prototipos/arcvalion/graficos/lab/fx.js` (MIT, sem dependências). Copie para a pasta da versão e carregue antes do script principal: `<script src="fx.js"></script>`. Mantenha as medidas e classes do jogo; o `fx.js` só adiciona elementos temporários com `position:fixed`, um canvas (z-index 8999) e o SVG da seta (9001).

Linhas citadas: `jogar/arcvalion-553aded5/r/20261205-032357/index.html`.

| Onde (hoje) | Troca |
|---|---|
| `FX.tremorAlvo($)` uma vez na carga | Faz o tremor agir no `#app`. O `fx.js` usa `translate`/`rotate` separados, então não briga com o `transform` do jogo. |
| `tremer(forte)` (~l. 1316) | `FX.trauma(forte ? 1 : .35)`. Nos golpes, use `FX.trauma(.18 + .5 * min(1, dano/10))`. |
| `voar(cardEl, alvoEl)` (~l. 1302) | `return FX.voar(cardEl, alvoEl, { ms: 380, escalaFim: .45 })`. Dispare o golpe ~300 ms depois de começar, não depois do fim, para o impacto cair na chegada. |
| `U.flutua` + `.flut` (~l. 1295 e 1433) | Depois do `render()`, no lugar do `<span class="flut">`: `FX.golpe(el, { valor, tipo: cam === 'P' ? 'palavra' : 'dano', barra, vidaAntes, vidaDepois, vidaMax })`. Sem barra: `FX.impacto(el,{forca}); FX.numero(el, txt, {tipo, valor}); FX.particulas(el, 'faisca')`. |
| Vida do Vulto | Se puder, troque o número solto por `<div class="fx-barra"><i class="fx-fantasma"></i><i class="fx-cheio"></i></div>` (CSS no `lab/index.html`). Como o `render()` recria a barra, desenhe-a já com o valor ANTIGO e chame `FX.barra` logo depois. |
| Arrasto em `ligarTilt` (~l. 789–810): `voa = el.cloneNode(true)` | `voa = FX.seta(el)`; no `pointermove`, `voa.mover(e.clientX, e.clientY, !!s)`; no `limpa()`, `voa.fim()`. A carta original fica com `.saiu`. |
| Vulto vencido (`r.venceu`) | `await FX.dissolver(el)` antes do `render()` que tira o Vulto da mesa. Chefe: `FX.trauma(1)` + `FX.particulas(el, 'brasa', {qtd: 60})`. |
| `render()` da mesa/mão | `const fim = FX.flipAntes($); render(); fim();`. Precisa de `data-uid` estável nas cartas da mão (já existe) e, de preferência, `data-uid` nos Vultos. |
| Mão | Depois de desenhar: `FX.leque($.querySelector('.mao'))`. No CSS da carta da mão, inclua `translateY(var(--leque-y,0)) rotate(var(--leque-r,0))` no transform de repouso e zere no hover/inspeção. |
| Ouro / Crédito / Prestígio | `FX.contar(el, antes, depois)` + `FX.particulas(el, 'ouro', {dy: 1, espalha: Math.PI})`. |
| Recompensa de carta | Cartas viradas para baixo; `FX.revelar(cartaEl, 'comum' | 'incomum' | 'rara', i * 260)`. |
| Opções | `FX.velocidade = 2` para o modo rápido; `FX.semMovimento = true` para quem pedir menos movimento (o `prefers-reduced-motion` já é respeitado). |
| Som | No `Som.toca`, varie `playbackRate` em ±6% (`1 + (Math.random()*2-1)*.06`) para golpes, cartas e passos. Não varie música nem fanfarras. |

Teste mínimo depois de integrar: jogar uma carta de Espada e uma de Palavra num Vulto, vencer um Vulto, vencer um chefe, comprar uma mão nova, abrir uma recompensa; nenhum erro no console; com "reduzir movimento" ligado, nada treme nem voa.
