# Etapa 2: continuidade e leitura (guia para a sessão do jogo)

Pré-requisito: a Etapa 1 integrada. O `fx.js` da Etapa 2 é o mesmo arquivo, com funções novas no fim; nada da Etapa 1 mudou de nome. Laboratório: `lab/etapa2.html`.

Linhas citadas: `jogar/arcvalion-553aded5/r/20261205-033107/index.html`.

| Onde (hoje) | Troca |
|---|---|
| `render()` (l. 661) | Embrulhar: `const f1 = FX.flipAntes($.querySelector('.mao')), f2 = FX.numerosAntes($, ['.orbe b', '.pilhas b', '.vc .vida b', '.placar b']); /* render atual */ f1({ entrada: false }); f2();`. As cartas da mão deslizam em vez de pular, e todo número que mudou pulsa (sobe = brilho, desce = encolhe). Ajuste a lista de seletores aos números que existem de fato. |
| Jogar carta (`resolver(uid, id)`) | Antes do voo: `FX.gastarEnergia($.querySelector('.orbe'), cartaEl, custo)` e, ~160 ms depois, `FX.voar(...)`. Não espere as bolinhas terminarem. |
| Custo 4 a 7 (`c.custo >= 4`) | No impacto, use `FX.climax(el, opc)` no lugar de `FX.golpe(el, opc)`, com as mesmas opções: vinheta, onda de choque (carmesim na Espada, azul-safira na Palavra), hit-stop longo e tremor maior. O voo fica mais lento (`ms: 520`) e o golpe sai ~420 ms depois. |
| Turno novo / energia que cresce (l. 1376) | Depois do render do turno novo: `FX.ganharEnergia(orbe, [...orbe.querySelectorAll('.pips i')].slice(energiaAntiga))`. As bolinhas novas acendem uma a uma. |
| Intenção do Vulto (`intChip`, `.int`) | No começo do turno do jogador, depois do render: `$.querySelectorAll('.int').forEach((el, i) => FX.intencao(el, i * 120))`. No turno dos Vultos, antes de cada um agir: `await FX.anunciar(intEl)`. |
| Compra de cartas | Depois do render que traz as cartas novas: `FX.comprar($.querySelector('<monte>'), novasEls)`. Hoje as Brumas aparecem em `.pilhas`: dê um elemento-alvo para o monte (o ícone `verso_brumas` serve) e outro para o descarte. |
| Encerrar turno | Antes do render que esvazia a mão: `await FX.descartar([...mão], descarteEl)`. |
| Descarte volta para as Brumas | `await FX.embaralhar(descarteEl, monteEl, n, { verso: 'img/mesa/verso_brumas.webp' })` antes do render. |
| Segurar a carta (l. 787, `U.folha = 'inspecionar'`) | Guardar `const origem = el.getBoundingClientRect()` antes do `render()`; depois do render, `FX.ampliar(origem, imgDaFolha, 'cartas/mao/<id>.webp')`. A imagem de leitura cresce da posição da carta e a pequena se desfaz por cima. Ao fechar, `await FX.reduzir(img, origem)` antes de tirar a folha. |
| Raridade (`dados_kit.js`, campo `rar`) | Em cada carta da mão e da recompensa com `rar === 'rara'`: `FX.brilho(el, 'rara')`. Em `rar === 'exclusiva'` (O Monge Estudioso): `FX.brilho(el, 'exclusiva', { medalhao: [.84, .42, .105] })`, com a posição do medalhão em fração da carta (x e raio pela largura, y pela altura). O brilho segue o dedo e passa sozinho a cada ~4 s. |

Desempenho: o `FX.brilho` usa `mix-blend-mode`. Ligue-o só nas cartas visíveis da mão e da recompensa (no máximo ~10 por vez), nunca na coleção inteira.

Teste mínimo:
- Jogue uma carta de custo 1, uma de custo 7 (Espada e Palavra) e O Monge Estudioso.
- Encerre 3 turnos seguidos, para forçar o embaralhar.
- Segure uma carta e feche a leitura.
- Confira que nenhum erro aparece no console e que, com "reduzir movimento", nada voa.
