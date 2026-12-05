# Arcvalion: o que a sessão gráfica fez e o que está em cada lugar

Atualizado em 05/12/2026, versão do jogo **20261205-043231**. Este é o registro único: a cada entrega, a sessão gráfica atualiza esta lista e manda à sessão do jogo o que mudou.

Par deste registro: `prototipos/arcvalion/roguelite/mesa/ENTREGA_DO_JOGO.md`, no ramo `claude/arcvalion-roguelite-web` (o que a sessão do jogo publica, versão por versão). O protocolo entre as duas sessões, decidido pelo autor em 05/12/2026, está lá. Em resumo:
- cada lado avisa o outro a cada entrega ou publicação;
- cada lado lê o registro e os últimos commits do outro antes de começar;
- gráficos desenha e testa, e o jogo integra;
- só vai para o jogo o que o autor aprovou.

**Aprovação do autor (05/12/2026):** "Eu aprovei tudo que eu vi aqui até agora [...] Elas estão aprovadas." Isso vale para todos os itens da seção 2.

Lugares:
- **No jogo**: já publicado em `/jogar/arcvalion-553aded5/`.
- **Na prévia**: pronto e testado em `/prototipos/arcvalion/graficos/previa/jogo/`, falta integrar.
- **No laboratório**: existe em `lab/`, mas ainda não foi ligado ao jogo nem à prévia.

Como integrar o que está na prévia, sem duplicar nada:
1. Troque o `fx.js` da versão pelo `prototipos/arcvalion/graficos/lab/fx.js`.
2. Rode `python3 prototipos/arcvalion/graficos/previa/aplicar_fx.py <pasta-da-versão> <saída>`.
3. Ele pula sozinho as 13 trocas das Etapas 1 e 2 (a versão já tem `fxDepois`) e aplica só as de `TROCAS_BELEZA`.
4. Se algum trecho do jogo tiver mudado, ele avisa qual em vez de gerar código quebrado.

## 1. No jogo (Etapas 1 e 2, integradas pela sessão do jogo na 20261205-041704)

| Melhoria | O que o jogador vê |
|---|---|
| Seta curva no arrasto | Ao arrastar a carta, uma seta em arco até o alvo, que trava no Vulto |
| Voo da carta em arco | A carta afunda, sobe em arco e encolhe até o alvo |
| Impacto | Pausa curta no golpe, faíscas (azuis na Palavra), tremor proporcional, número maior quanto maior o golpe |
| Clímax (custo 4 a 7) | Voo mais lento, bordas escurecidas, onda de choque |
| Vulto vencido | Desfaz-se em névoa |
| Energia | As bolinhas voam até a carta jogada; no turno novo, as novas acendem uma a uma |
| Números de estado | Energia e pilhas pulsam quando mudam |
| Mão e mesa deslizam | As cartas deslizam para o lugar novo em vez de pular |
| Brilho de rara e exclusiva | Reflexo que acompanha o dedo; medalhão dourado no Monge |
| Ler a carta | A imagem de leitura cresce da posição da carta |
| Intenções no turno novo | Aparecem uma a uma |
| Placa do alvo no pé da carta do Vulto (043231) | Arte, Vida e Ataque à vista; em tela baixa (até 720 px) a placa volta ao alto. Texto pequeno em 14 px |
| Intenções em pergaminho envelhecido (043231) | `.int` mais escuro |
| "O que é?" com foco (043231) | Anel dourado na peça, resto escurecido, bolha com ponta; se a bolha não cabe, fica no alto sem ponta |

## 2. Na prévia (aprovado pelo autor em 05/12/2026; falta integrar, todas em `TROCAS_BELEZA`)

Os itens 9 a 11 já entraram na 043231. O script reconhece isso (a versão tem `FX.foco`) e não os aplica de novo.

| # | Melhoria | O que o jogador vê | Onde mexe no index.html |
|---|---|---|---|
| 1 | Mão em leque | As cartas abrem em arco (até ±6°) e a carta sobe 18 px ao ser tocada | CSS `#fx-cartas` (propriedades `rotate` e `translate`, que não brigam com o `transform` do jogo) e `FX.leque` no `fxDepois` |
| 2 | Compra saindo das Brumas | No turno novo, as cartas vêm girando da pilha Brumas | `fxDepois`, quando `U.fxTurnoNovo` |
| 3 | Descarte ao encerrar | Ao tocar em Encerrar turno, a mão voa para o Descarte antes do resumo (só com `P.ritmo`, em que a mão é mesmo descartada) | início de `encerrarTurno()` |
| 4 | Recompensa revelada por raridade | As 3 cartas viram uma a uma; a rara segura mais, brilha dourado e solta faíscas | `fxDepois`, quando `U.folha === 'recompensa'` (uma vez por recompensa) |
| 5 | Barra de vida com rastro | O pedaço de vida perdido fica claro e escorre depois que os dados somem | começo do `render()` e CSS `.hp .fx-fantasma` |
| 6 | Dados que ensinam | O dado que conta ganha "+1" saltando; o que não conta fica cinza e menor | `rolarDados`: `FX.dadoConta` e `FX.dadoFora` |
| 7 | Vulto novo sobe da Névoa | Depois que o resumo do turno fecha, o Vulto novo sobe 40 px saindo do escuro, com névoa | `render()`, usando `U.fxVBase` enquanto `U.invasao` está aberto |
| 8 | Ambiente da mesa | Névoa roxa em 2 camadas atrás das cartas, luz do braseiro tremulando, luz fraca nos bairros das pontas, vinheta roxa, Vultos respirando e balançando, contorno âmbar pulsando nas cartas que dá para pagar, botões com mola | `FX.ambiente` no `fxDepois` |
| 9 | Placa do alvo sobre o texto do Vulto | A placa (`.prev`) desce para o pé da carta: arte, Vida e Ataque ficam à vista | CSS `#fx-clareza` |
| 10 | Intenções em pergaminho envelhecido | `.int` mais escuro, para não ser o bloco mais claro da mesa | CSS `#fx-clareza` |
| 11 | "O que é?" com foco | A peça tocada acende com anel dourado e o resto escurece; a bolha fica ao lado, com a ponta apontando para ela | 3 trocas no clique do `explica-cap` e 1 no `explicaDesligar`; `FX.foco` |

Também no `fx.js`: o `FX.voar` copia só a imagem à mostra, o que corrige a carta voando em dobro. Com isso, a opção `clone` do seu `voar()` deixa de ser necessária, mas continua funcionando.

### 2b. Pedido do autor de 05/12/2026: a Palavra convence, não fere (na prévia; falta o autor ver)

| # | Melhoria | O que o jogador vê | Onde mexe no index.html |
|---|---|---|---|
| 12 | Trilhas que sobem | Ao acertar com a Palavra, não aparece mais o número "+3", que parecia dano. Sobre o Vulto sobe o nome do que cresceu ("+2 Confiança", "+1 Urgência"), com ícone e na cor da trilha. Cada ícone ganho voa até a trilha certa no pé da carta, o número sobe de 1 em 1 quando ele chega, a trilha pulsa e, quando enche, acende com um anel. O Vulto não treme: inclina-se e clareia, como quem escuta | `posTentativa` (guarda `U.fxPal` com o ganho de C, V e U) e `fxImpacto` (`FX.palavraSobe`) |
| 13 | Vulto convencido | Em vez de se desfazer em névoa, como na Espada, a sombra sai dele, uma luz dourada o lava, aparece "Convencido! Agora é seu aliado: a carta vai para a sua mão" e a carta voa para a mão | `posTentativa` (`FX.convencer` quando `r.caminho === 'P'`) e `fxImpacto` (sem o "VENCEU" solto, `U.fxConv`) |
| 14 | Dados da Palavra | O dado que conta mostra "+1" com o ícone da face (Confiança, Valor, Urgência; a Estrela mostra "+1 ★") | `rolarDados` |
| 15 | Faixa de resultado nova (pedido do autor: "um dos maiores problemas do jogo") | A caixa escura no meio da mesa, com os dados repetidos, as trilhas e até 3 frases do registro, virou uma faixa de pergaminho compacta, no pé do tabuleiro, logo acima da energia. Ajuste do autor: não pode ficar sobre as cartas. A posição é calculada a cada desenho, pela borda de baixo de `.mesa`. Ela responde a 3 perguntas. **O que aconteceu:** medalhão com ícone e título curto ("Tirou 3 de Vida", "Saqueador está ouvindo", "Convenceu!", "Venceu!", "Errou o golpe", "Não convenceu", "Confundiu", "Ameaçou", "Rendeu-se!"). **O que falta ou o que você levou:** "faltam 2 de Vida para cair", "Falta para convencer: 1 [Valor] · 2 [Confiança]", "Agora é seu aliado: Investida vai para a sua mão". **O que mudou para você:** até 3 selos, em verde (ganho), vermelho (perda) ou dourado (bônus): "No fim do turno ele revida: −2", "−1 da sua Vida", "+1 Suspeita", "Combo +2", "+2 Esperança", "+1 Prestígio", "+1 de energia". Prestígio, Suspeita e Esperança só aparecem quando estão na tela daquele modo. Os dados e as trilhas não se repetem: já apareceram na rolagem e na carta do Vulto | CSS `#fx-resultado`, função nova `fxResultadoHTML(r)` antes do `toastHTML()` e 1 linha no começo do ramo `t.tentativa` |

### 2c. Ajustes do autor de 05/12/2026: nada passa por cima de mensagem (na prévia)

| # | Ajuste | O que mudou |
|---|---|---|
| 16 | Camada dos efeitos abaixo das mensagens | `FX.Z = 45` no fx.js. Números, partículas, seta, voos, onda, vinheta e os letreiros da Palavra ficam acima da mesa e da mão, mas abaixo da faixa de resultado (50), do resumo do turno (55) e das folhas (60). Antes ficavam em 9000 e cobriam o resumo do turno quando o jogador encerrava logo depois de jogar. Só o zoom da leitura e o foco do "O que é?" ficam acima. O Vulto vencido que se desfaz também desceu de 70 para 45 (troca nova no `posTentativa`) |
| 17 | Encerrar com mensagem aberta | Ao encerrar, a faixa de resultado fecha na hora, antes de a mão voar para o Descarte. As cartas voam pequenas (até 20%), na camada 40 |
| 18 | Compra de onde veio de fato | Pela regra (`fonte: 'descarte'`), a compra sai do Descarte, e a animação tirava das Brumas, no canto, com as cartas em tamanho cheio. Agora as cartas saem pequenas da pilha que de fato diminuiu e crescem uma a uma até a mão. Todas começam escondidas, e a animação só roda com a mesa livre (sem faixa, folha, resumo, rolagem ou golpe do chefe aberto) |

## 3. Só no laboratório (ainda não ligado)

| Melhoria | Função | Observação |
|---|---|---|
| Fechar a leitura encolhendo até a carta | `FX.reduzir(img, retângulo)` | Falta guardar o retângulo da carta ao fechar a folha |
| Descarte voltando às Brumas quando acaba o monte | `FX.embaralhar(descarte, monte, n, { verso })` | Precisa saber quando o motor reembaralha |
| Crédito subindo contando | `FX.contar(el, de, para)` | Placar do topo |
| Carta volta com salto quando o arrasto é cancelado | uma linha no `soltarArrasto` | |
| Vulto anuncia antes de agir | `FX.anunciar(el)` | Vai com a Etapa 3 |

## 4. Próximo: Etapa 3, o turno dos Vultos na mesa

Tocar os passos de `M.fimDoTurno(P)` na mesa, um por vez, antes do resumo. Passos usados: `revide`, `chefe`, `devastar`, `cai`, `acampa`, `fort`, `explorar`, mais a estrada comparada por `uid`. Cada Vulto que age fica aceso e o resto escurece; ele avança até o bairro, o dano cai e a estrada desliza.
