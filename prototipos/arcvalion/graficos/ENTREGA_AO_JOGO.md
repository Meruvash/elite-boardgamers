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

## 1. No jogo (Etapas 1 e 2, integradas pela sessão do jogo na 20261205-041704; seções 2, 2b, 2c e 2d inteiras na 20261205-051537, pelo aplicar_fx.py sobre a 043231, com `!P.treino` no descarte)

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

> **05/12/2026, autor, sobre a prévia inteira:** "tá tudo completamente aprovado. Ficou muito bom, tá aprovado. Pode avisar outra seção que é para botar no jogo." Vale para as seções 2, 2b, 2c e 2d.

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

### 2b. Pedido do autor de 05/12/2026: a Palavra convence, não fere (APROVADO pelo autor em 05/12/2026; falta integrar)

| # | Melhoria | O que o jogador vê | Onde mexe no index.html |
|---|---|---|---|
| 12 | Trilhas que sobem | Ao acertar com a Palavra, não aparece mais o número "+3", que parecia dano. Sobre o Vulto sobe o nome do que cresceu ("+2 Confiança", "+1 Urgência"), com ícone e na cor da trilha. Cada ícone ganho voa até a trilha certa no pé da carta, o número sobe de 1 em 1 quando ele chega, a trilha pulsa e, quando enche, acende com um anel. O Vulto não treme: inclina-se e clareia, como quem escuta | `posTentativa` (guarda `U.fxPal` com o ganho de C, V e U) e `fxImpacto` (`FX.palavraSobe`) |
| 13 | Vulto convencido | Em vez de se desfazer em névoa, como na Espada, a sombra sai dele, uma luz dourada o lava, aparece "Convencido! Agora é seu aliado: a carta vai para a sua mão" e a carta voa para a mão | `posTentativa` (`FX.convencer` quando `r.caminho === 'P'`) e `fxImpacto` (sem o "VENCEU" solto, `U.fxConv`) |
| 14 | Dados da Palavra | O dado que conta mostra "+1" com o ícone da face (Confiança, Valor, Urgência; a Estrela mostra "+1 ★") | `rolarDados` |
| 15 | Faixa de resultado nova (pedido do autor: "um dos maiores problemas do jogo") | A caixa escura no meio da mesa, com os dados repetidos, as trilhas e até 3 frases do registro, virou uma faixa de pergaminho compacta, no pé do tabuleiro, logo acima da energia. Ajuste do autor: não pode ficar sobre as cartas. A posição é calculada a cada desenho, pela borda de baixo de `.mesa`. Ela responde a 3 perguntas. **O que aconteceu:** medalhão com ícone e título curto ("Tirou 3 de Vida", "Saqueador está ouvindo", "Convenceu!", "Venceu!", "Errou o golpe", "Não convenceu", "Confundiu", "Ameaçou", "Rendeu-se!"). **O que falta ou o que você levou:** "faltam 2 de Vida para cair", "Falta para convencer: 1 [Valor] · 2 [Confiança]", "Agora é seu aliado: Investida vai para a sua mão". **O que mudou para você:** até 3 selos, em verde (ganho), vermelho (perda) ou dourado (bônus): "No fim do turno ele revida: −2", "−1 da sua Vida", "+1 Suspeita", "Combo +2", "+2 Esperança", "+1 Prestígio", "+1 de energia". Prestígio, Suspeita e Esperança só aparecem quando estão na tela daquele modo. Os dados e as trilhas não se repetem: já apareceram na rolagem e na carta do Vulto | CSS `#fx-resultado`, função nova `fxResultadoHTML(r)` antes do `toastHTML()` e 1 linha no começo do ramo `t.tentativa` |

### 2c. Ajustes do autor de 05/12/2026: nada passa por cima de mensagem (APROVADO pelo autor em 05/12/2026; falta integrar)

| # | Ajuste | O que mudou |
|---|---|---|
| 16 | Camada dos efeitos abaixo das mensagens | `FX.Z = 45` no fx.js. Números, partículas, seta, voos, onda, vinheta e os letreiros da Palavra ficam acima da mesa e da mão, mas abaixo da faixa de resultado (50), do resumo do turno (55) e das folhas (60). Antes ficavam em 9000 e cobriam o resumo do turno quando o jogador encerrava logo depois de jogar. Só o zoom da leitura e o foco do "O que é?" ficam acima. O Vulto vencido que se desfaz também desceu de 70 para 45 (troca nova no `posTentativa`) |
| 17 | Encerrar com mensagem aberta | Ao encerrar, a faixa de resultado fecha na hora, antes de a mão voar para o Descarte. As cartas voam pequenas (até 20%), na camada 40 |
| 18 | Compra de onde veio de fato | Pela regra (`fonte: 'descarte'`), a compra sai do Descarte, e a animação tirava das Brumas, no canto, com as cartas em tamanho cheio. Agora as cartas saem pequenas da pilha que de fato diminuiu e crescem uma a uma até a mão. Todas começam escondidas, e a animação só roda com a mesa livre (sem faixa, folha, resumo, rolagem ou golpe do chefe aberto) |

### 2d. (APROVADO pelo autor em 05/12/2026; falta integrar) O problema do encerramento na 20261205-050730 (relato do autor: "é no encerramento do turno que acontece o problema")

A 050730 integrou os itens 1 a 8, mas numa forma anterior às correções 16 a 18. Gravei o encerramento quadro a quadro no jogo no ar: com a caixa de resultado aberta, o jogador toca em Encerrar turno e as cartas da mão voam **por cima** da caixa, porque:

1. o `encerrarTurno()` da 050730 não fecha a mensagem aberta antes do descarte;
2. o `fx.js` da 050730 ainda é o antigo: o `FX.voar` põe as cópias na camada 8998, acima de tudo;
3. a compra do turno novo sai sempre das Brumas (`$.querySelector('.pilhas span')`) e não espera as mensagens fecharem.

O que a sessão do jogo precisa fazer (3 linhas e 1 arquivo; o `aplicar_fx.py` já faz isso sozinho quando acha `FX.descartar(cs, pd)` na versão, sem duplicar o que já entrou):

| Onde | Trocar | Por |
|---|---|---|
| `fx.js` | o arquivo inteiro | `prototipos/arcvalion/graficos/lab/fx.js` (traz `FX.Z = 45`, `FX.descartar` na camada 40 e o `FX.comprar` novo) |
| `encerrarTurno()`, linha do `FX.descartar(cs, pd)` | `U.fxDescartando = true; U.ocupado = true; FX.descartar(...)` | antes do `FX.descartar`: `if (U.toast) { U.toast = null; clearTimeout(timerToast); const tt = $.querySelector('#toast'); if (tt) tt.remove(); }`; no `.then`: `U.fxPilhas = { d: P.descarte.length + cs.length, b: P.brumas.length };` antes de `encerrarTurno()` |
| `fxDepois()`, linha do `FX.comprar` | `if (U.fxTurnoNovo && !U.invasao && !U.folha && maoEl) { const pb = ...` | `if (U.fxTurnoNovo && !U.invasao && !U.folha && !U.toast && maoEl && !document.querySelector('.veu, .toast, .golpe-chefe, .tut-foco, .rolagem')) { const [pb, pd] = $.querySelectorAll('.pilhas span'), de = U.fxPilhas && U.fxPilhas.d > P.descarte.length ? pd : pb; if (de) FX.comprar(de, [...]); }` |
| `rolarDados`, `FX.dadoConta(e)` | `FX.dadoConta(e)` | `FX.dadoConta(e, d.cam !== 'E' && x.f === 'X' ? '+1 ★' : '+1', d.cam === 'E' \|\| !FX.PAL[x.f] ? null : FX.PAL[x.f].ic)` (item 14) |

Conferido na prévia (já sobre a 050730): a caixa fecha, as cartas descem pequenas até o Descarte por baixo de tudo e só então abre o "Fim do turno". Nenhuma cópia de carta acima da camada 40 durante o encerramento.

### Conferência da 051537 no ar (05/12/2026)
Gravado no jogo publicado: a Palavra sobe as trilhas e mostra "Convencido!" (10 quadros em 15); a faixa de resultado responde certo ("Tirou 3 de Vida · faltam 6 · No fim do turno ele revida: −1 · −1 da sua Vida", "Confundiu…", "Convenceu!"); no encerramento, a mensagem fecha, as cartas descem na camada 40 e só então abre o "Fim do turno". Nenhum erro no console, nem no Chromium nem no WebKit (iPhone 13). Âncoras: desde o commit 6030e37 os estilos `#fx-cartas` e `#fx-resultado` se ancoram em `</head>`, não em `<style id="fx-clareza">`; o script atual já serve para jogo com o CSS de clareza no estilo principal.

### WebKit (pedido da sessão do jogo, 05/12/2026)
Jogo no ar (050730) aberto no WebKit do Playwright emulando iPhone 13: `window.FX` existe, rodapé "efeitos gráficos: ligados", leque e ambiente aplicados, nenhum erro no console. O fx.js não usa sintaxe que Safari antigo recuse; `composite: 'add'` e `translate`/`scale`/`rotate` separados só simplificam o efeito onde não há suporte.

### 2e. Rede de proteção no fx.js e âncora do miolo (pedido da sessão do jogo, 05/12/2026; No jogo (052735), conferido no ar: com animate recusado a jogada segue e não sobra erro de página)

| O quê | Como |
|---|---|
| Cada efeito em try/catch | No fim do `lab/fx.js`, toda função de `FX` é embrulhada. Se um aparelho recusar algum recurso, só aquele efeito some, com um aviso por efeito no console ("FX.voar falhou neste aparelho"). No erro, a função devolve `NADA`, um valor que aceita ser chamado, lido (`s.mover`, `s.fim`) e esperado (`await`, `.then`): o `voar(...).then(resolver)` do jogo segue. Promessas rejeitadas resolvem vazias |
| Teste | Simulei um aparelho que recusa `Element.animate` no meio da luta. Na 051537 sem a rede, a jogada trava (a carta não sai da mão). Com a rede, a carta é jogada, o turno encerra e o resumo abre. Sobra 1 erro que vem de um `animate` direto do index.html, fora do fx.js; ele não trava o jogo. Jogo normal sem mudança: encerramento, Palavra e WebKit conferidos |
| Âncora do miolo | O `aplicar_fx.py` aceita o fonte `roguelite/mesa/index.html`, que não tem `</head>`: os blocos de estilo entram logo depois do primeiro `</style>`. Correções que já entraram noutra ordem de linhas são reconhecidas e não duplicam. Sobre a 051537 e sobre o miolo: tudo já presente, nenhuma troca |

### 2f. Cenas do tabuleiro hexagonal (APROVADO pelo autor em 05/12/2026; No jogo na 20261205-061713 com o tabuleiro.js da 3a721c8, ainda no ritmo antigo; falta copiar o tabuleiro.js atual: ritmo mais lento, artigo dos bairros, letra de 14 px no mínimo e quadradinhos dourados de defesa)

Autor: "A animação deve aparecer sempre que houver uma mudança relevante no jogo. E se a animação ficar bem feita, talvez nem precise daquela tela do fim do turno explicando o que aconteceu. Faz só esse pequeno ajuste e está aprovado. Pode mandar para o jogo."

O layout de cartas continua. O tabuleiro hexagonal (`lab/tabuleiro.js`, objeto `TAB`, camada 49) entra como cena. Pesquisa e histórico em `PESQUISA_TABULEIRO.md`.

| Quando | O que mostra |
|---|---|
| **Fim do turno** (no lugar do resumo "Fim do turno") | Revide e ataque do chefe em você: o Vulto avança sobre o marcador "Você ♥N", que perde Vida. O grupo do Portão ataca o bairro: treme, perde os quadradinhos, "−N", e "CAIU" se cair. Quem acampa fica no bairro. Quem fica mais forte ganha o escudo "+1" e os números novos. A estrada anda hex a hex, quem é novo desce da Névoa, e aparecem "O chefe chegou", "Turno novo: energia sobe para N" e "Próximo alvo: X", com a seta vermelha. Depois volta direto ao jogo, com a compra |
| **Meio do turno**, a cada redesenho, se `TAB.relevante(antes, depois)` | Vulto que sai (Espada: desfaz-se; Palavra: vira aliado e desce a estrada até a cidade). Vulto que entra, anda ou acampa. Bairro que perde, recupera ou cai. Vulto que fica mais forte. Vida e trilhas de um Vulto que segue no lugar não contam: já aparecem na carta |

Regras: tocar pula; uma cena por vez (fila). No tutorial (`P.treino`) e com "Reduzir movimento", tudo fica como antes, inclusive o resumo.

Integração: copiar `lab/tabuleiro.js` para a pasta da versão (ao lado do fx.js) e aplicar as 5 trocas `TROCAS_TABULEIRO` do `aplicar_fx.py`:
1. `<script src="tabuleiro.js">` depois do fx.js;
2. `fxFoto()` e `fxVigia()` antes do `encerrarTurno()`;
3. `setTimeout(fxVigia, 0)` no começo do `fxDepois()`;
4. `U.fxFotoFim = ...fxFoto()` antes do `M.fimDoTurno(P)`;
5. no começo do `abrirResumo(pas)`, a cena no lugar do resumo, com `U.ocupado` durante a cena. No fim, ela faz o mesmo que o `fecharInvasao` (`U.invasao = null; U.fxTurnoNovo = true; P.fim → U.folha = 'fim'`), mais `Som.toca('sino')` e os sons da cena (`devastar`, `boom`, `chega`, `reiEntra`).

Ritmo (ajuste do autor, 05/12/2026: "o tempo da animação tem que ser um pouquinho maior para dar tempo da pessoa realmente entender o que aconteceu só olhando"): `TAB.velocidade = .72` e cada frase fica 450 ms a mais. Medido: Vulto vencido em 5,5 s; fim do turno de 9 a 15 s, conforme o que aconteceu (ex.: "Saqueador de Celeiro revida: −1 de Vida → fica mais forte → A estrada anda → Da Névoa desce: Mercenário sem Soldo → Turno novo: energia sobe para 4 → Próximo alvo: Forja"). Tocar pula a qualquer momento.

Testado na prévia sobre a 053640: 3 turnos, 6 cenas no meio do turno e 3 no fim do turno. O resumo não abre, o turno avança, os botões voltam e não há erro no console.

Ajuste para as regras da 063150 (pedido do construtor): os rótulos da cena passam a ter no mínimo 14 px na tela (medido em 390 px: Névoa 17, Campo 20, Muralha 23, Portão 26, bairros 24 e 25, "Você" 29). Os quadradinhos do bairro leem `integ/integMax` (até 8 ou 9, em pinos de 7 por 9 px) e a defesa do turno (`d.defTemp`) aparece como quadradinhos dourados ao lado. Para isso, a `fxFoto()` ganha `prot: d.defTemp || 0` na linha dos bairros. Se a fxFoto já está no jogo, o `aplicar_fx.py` só troca `max: d.integMax, caido: d.caido })),` por `max: d.integMax, caido: d.caido, prot: d.defTemp || 0 })),`. Testado na prévia sobre a 063150: as cenas rodam, sem erro no console.

Ajuste para a 065501 (os acampados atacam o bairro deles todo fim de turno): a cena mostra "Os acampados atacam o <bairro>" com as peças acampadas avançando sobre o hexágono, mesmo sem onda no Portão. Se o bairro já caiu, as peças avançam sobre "Você ♥N", que perde a Vida ("Os acampados atacam você: −N de Vida"). Se o grupo do Portão chega a um bairro caído, avança sobre você ("Atacam você: −N"), e o recado final diz "Próximo alvo: você" quando o bairro na mira já caiu. Só muda o tabuleiro.js; a fxFoto já tinha `vida`. Testado sobre a 065501 com 8 turnos passando sem jogar e com 3 turnos jogando: nenhum erro no console.

### 2g. As cenas do tabuleiro penduradas nos ganchos (para a 070458 em diante; já aprovado, é só a forma de ligar)

O tabuleiro.js agora traz a foto (`TAB.foto(ctx)`) e se pendura sozinho em `ARC_GANCHOS.depoisDoRender`, `antesDoFimDoTurno` e `fimDoTurno`. O `fimDoTurno` devolve a Promise da cena; não devolve nada no treino, com "Reduzir movimento" ou sem foto, e então o resumo abre como sempre. Enquanto o jogo tiver a `fxFoto()` antiga (`window.fxFoto`), os ganchos não fazem nada, então copiar o arquivo antes de apagar as trocas não duplica cena.

Para o jogo:
1. copiar `lab/tabuleiro.js`;
2. apagar as trocas antigas:
   - em tela_luta.js, `setTimeout(fxVigia, 0);`;
   - em tela_som.js, as funções `fxFoto()` e `fxVigia()` (com o comentário), a linha `U.fxFotoFim = window.TAB && !P.treino ? fxFoto() : null;` e o bloco `if (window.TAB && U.fxFotoFim && !P.treino) { ... return; }` do abrirResumo.

O `U.fxFotoFim = null` dentro do gancho pode ficar, mas não faz mais nada. A `<script src="tabuleiro.js">` continua. As TROCAS_TABULEIRO do aplicar_fx.py ficam só como histórico.

Testado sobre a 070458 nos dois jeitos, só com os ganchos e com as trocas antigas mais o tabuleiro.js novo: 3 turnos jogando, uma cena por vez, o resumo não abre, nenhum erro. A arte nova dos bairros aparece recortada no hexágono e não colide com os quadradinhos.

### 2h. Mapas por lugar da Descida: chão do tabuleiro, ar animado e subchefe (pedido do autor de 05/12/2026; o ar e o subchefe AGUARDAM aprovação no laboratório)

Laboratório: https://eliteboardgamers.com.br/prototipos/arcvalion/graficos/lab/ambiente

1. **Chão do tabuleiro** (pedido do construtor; pode entrar já): o tabuleiro.js usa `TAB.base + (TAB.chao || 'img/mesa/mapa_jornada.webp')` no `.chao`, e o jogo põe `TAB.chao` a cada render.
2. **Ar animado por lugar** (`lab/ambiente.js`, objeto `AMB`, uns 11 KB):
   - Um `<canvas>` desenhado em código, sem imagem.
   - Criptas: cinza caindo. Rio: correnteza de cinza e o feixe do farol varrendo. Salões: gotas que pingam do teto e abrem rodas no chão, e poeira que brilha num facho de luz. Floresta: folhas girando, esporos que sobem piscando e raízes balançando nos cantos. Coração: a Névoa batendo "tum-tum", com brasas subindo no ritmo e a borda escura apertando a cada batida.
   - Leveza: até ~70 partículas, carimbos pré-desenhados, densidade de pixel no máximo 1,5, pausa com a aba escondida e nada com "Reduzir movimento". Medido: 60 quadros por segundo; testado no Chromium e no WebKit, sem erro.
   - Integração, depois da aprovação:
     - (a) o jogo põe `data-lugar="<lugar>"` na `.mesa.playmat` quando `lugarDaFase()` não é null;
     - (b) carregar `ambiente.js` antes do tabuleiro.js e chamar `AMB.vigiar()` uma vez. Ele se pendura no `depoisDoRender`, põe o canvas na mesa, entre o fundo e as cartas (`isolation: isolate` na mesa e `z-index: -1` no canvas), reaproveita o mesmo canvas a cada render e define `TAB.lugar`. Com isso, a cena do tabuleiro também mostra o ar do lugar sobre o chão.
3. **Subchefe no mapa** (`lab/subchefe.css`, só CSS):
   - Um aro de brasa e ouro gira devagar em volta das lajes da fileira do subchefe, e o rótulo vira uma placa de lacre. Na Névoa, o aro fica mais baixo.
   - Integração: o jogo põe a classe `sub` no botão `.dl` quando `s.sub` (em qualquer vista, menos rocha) e acrescenta o subchefe.css ao estilo.

Pesquisa: para partículas, tsParticles (MIT) e particles.js (MIT, parado) resolvem, mas trazem dezenas de KB de biblioteca para o que aqui são 5 receitas. Partículas em CSS criam um elemento por partícula e pesam no redesenho. Ficou um canvas próprio, com as técnicas de desempenho do guia de canvas da MDN: desenhar fora da tela uma vez e só copiar, sem shadowBlur e um requestAnimationFrame por cena.

### 2i. O mapa do lugar no fundo da luta (pedido do construtor, 083009; acerto de exibição dos mapas que o autor pediu)

Problema: os mapas `mesa_<lugar>.webp` são verticais, com o tema só no alto e no pé. Com `center / cover` numa mesa de uns 350x440, sobrava só o centro escuro, e a névoa roxa do fx.js tingia tudo. As 5 fases ficavam iguais.

Solução (`lab/mesa_lugar.css`, só CSS, sem imagem nova): o alto do mapa entra na largura da mesa, preso em cima; o pé entra preso embaixo, num `::after` que se funde com degradê e tem um véu leve para os textos seguirem legíveis. A névoa roxa e a vinheta ficam mais fracas quando há `data-lugar`. Medido em 390x844 e 390x667: cada fase mostra o seu lugar (farol e cordas no Rio, arcos e ossos nas Criptas, lustre e colunas nos Salões, frutos e raízes na Floresta, o altar no Coração), sem erro.

Integração:
1. em tela_luta.js, linha 78, trocar o style inline do fundo por ` style="--mapa:url(img/descida/mesa_${lg}.webp)"` (o resto do fundo vem do CSS);
2. acrescentar o mesa_lugar.css ao estilo.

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

## 4. Combinado com o construtor (05/12/2026, versão 20261205-064119)

O jogo foi dividido em arquivos: estilo.css e tela_*.js, ao lado do index.html. As trocas por texto das seções 2 a 2f já estão no jogo. A partir de agora, a integração é por ganchos (`window.ARC_GANCHOS`: depoisDoRender, antesDoFimDoTurno, fimDoTurno, que pode devolver uma Promise e então substitui o resumo, antesDoVoo, noImpacto, aoVencer), cada um chamado com `ctx = { P, M, U, Som, render }` dentro de try/catch. Quando os ganchos existirem, a fxFoto e a fxVigia passam para o tabuleiro.js, e as TROCAS_TABULEIRO saem.

## 5. Auditoria gráfica (05/12/2026, sobre a 20261205-084639)

Página: `auditoria/index.html` (https://eliteboardgamers.com.br/prototipos/arcvalion/graficos/auditoria/). Doze itens em quatro etapas, nenhum no jogo ainda: cada etapa vira laboratório, passa pelo autor e só então vai ao construtor.
- Etapa 1, legibilidade: barra do topo em duas faixas (Relógio colide com "Turno 1"); modo compacto para 360×640 (Vultos e Distritos cortados), incluindo o zoom da carta em 600 px.
- Etapa 2, fluidez: View Transitions entre telas; inclinação e brilho das cartas na mão (código próprio, sem pokemon-cards-css, que é GPL); dado em CSS 3D sem apagar a mesa.
- Etapa 3, telas com arte: Acampamento com fogueira e árvore de talentos (pedir a ilustração à sessão de arte); entrada dos lugares em páginas curtas com Ken Burns; laterais no computador.
- Etapa 4, acabamento: molde da placa do Vulto (com a arte), fontes hospedadas no site, vibração no Android, marcos ilustrados por fase no tabuleiro.

## 2j. Mão tocável durante a cena do meio do turno (APROVADO pelo autor em 05/12/2026: pode ir para o jogo)

Decisão do autor: durante a cena de "Vulto vencido" (e as outras do meio do turno), a mão fica tocável, e tocar numa carta encerra a cena e escolhe a carta.
- Arquivo: `lab/tabuleiro.js` (substitui o tabuleiro.js do jogo inteiro; o resto do arquivo é igual ao da 20261205-113744).
- No meio do turno, a cena para acima da `#mao` (classe `.tab-cena.meio`, com `--livre` = altura da mão), e a mesa inclinada é medida e encaixada entre a faixa e a mão. Os rótulos ganham `--comp` para não ficarem abaixo de uns 14 px.
- Um `pointerdown` na `#mao` (em captura, sem parar o evento) encerra a cena; o toque segue para a carta, que amplia como sempre.
- No fim do turno nada muda: a cena ocupa a tela toda, como antes.
- O aviso embaixo vira "toque numa carta para jogar", logo abaixo do título.
- Testado em 360×640, 390×844 e 412×915: a cena some e a carta fica `.mirando`, sem erro no console.

## 2k. Etapa 1 da auditoria: barra do topo e modo compacto (APROVADO pelo autor em 05/12/2026: pode ir para o jogo)

Prévia: https://eliteboardgamers.com.br/prototipos/arcvalion/graficos/previa/jogo/ (sobre a 20261205-113744).
1. `lab/barra.css`: colar no fim do estilo.css. A regra `.app .mao .cm.mirando` tem `.app` de propósito, para vencer o `<style id="fx-cartas">` do index.html.
2. `tela_luta.js`, linha da `.relogio`: a palavra Relógio vai num `<span class="rot-rel">`, os separadores " · " antes dos botões saem e os três botões vão para `<span class="acoes">` com ícone (os ids `ver-log`, `ver-tut` e `som` continuam, então os listeners não mudam). `#som` ganha a classe `mudo` quando o som está desligado. A linha pronta está em `previa/jogo/tela_luta.js` (procure `class="acoes"`).
3. O modo compacto entra só com `max-height: 700px` (e 660 px): a carta do Vulto encolhe (`.arena .vc .verso`), a mão espia 44 ou 60 px de baixo, a carta tocada sobe a mesma medida e amplia com `--zoom: 1.85`. Assim a previsão do Vulto ("4–6, não vence") fica à vista. Isso resolve o item da carta ampliada em 600 px.
4. Com até 380 px de largura, as pilhas escondem "(comprar)" e "(usadas)" e não quebram linha.

## 2l. Cena do meio do turno com quem joga rápido (05/12/2026, caso achado pelo robô do construtor na 121010)

Mesma decisão do autor da 2j (mão tocável), aplicada ao caso de quem joga rápido. Arquivo: `lab/tabuleiro.js` (substitui o do jogo inteiro).
- A cena atrasada (`atraso` 1100/1900 ms) não abre se, quando chega a hora, já houver `#mao .cm.mirando`: a pessoa já escolheu a próxima carta. `TAB.mudou` devolve false.
- Com a cena do meio do turno aberta, um toque fora da mão fecha a cena, e o toque chega ao que está embaixo (`button`, `[data-v]` ou `[role=button]`, achado por `elementFromPoint` no pointerup): Vulto, `#rei`, botão. Um toque só, não dois.
- Testado: carta escolhida antes da cena (a cena não abre); cena aberta e toque no Vulto (a cena fecha e abre a ficha do Vulto); toque em área vazia (só fecha). Sem erro.

## 2m. Etapa 2 da auditoria: transições entre telas e rolagem de dados (APROVADO pelo autor em 05/12/2026: pode ir para o jogo)

Prévia: https://eliteboardgamers.com.br/prototipos/arcvalion/graficos/previa/jogo/ (sobre a 20261205-122009, junto com a etapa 1).
1. `lab/transicao.js`: carregar depois de todos os tela_*.js e chamar `try { TRANS.ligar(); } catch (e) {}`. Ele envolve o `render` global e, quando a "chave" da tela muda, faz a transição:
   - chaves: `luta`, `d:` + DU.tela, `acamp`, `j:` + JU.tela, `capa`;
   - antes do render, copia a `.app` (sem ids, sem canvas, vídeo pausado) num `.trans-foto` fixo, que se dissolve em 520 ms;
   - a tela nova assenta, e na entrada da luta ela sobe 22 px;
   - de `d:mapa` para `d:no`, a laje tocada cresce até a tela inteira e some sobre a sala.
   O render continua síncrono: não usei `document.startViewTransition`, que adiaria o redesenho. Com reduzir movimento (ou `FX.semMovimento`), não faz nada.
2. `lab/dado.css`: colar no fim do estilo.css. Só CSS sobre o `.rolagem`:
   - véu mais leve;
   - arremesso com quiques e sombra (`dadoRolaD`/`dadoRolaE`, 850 ms + 200 ms por dado, que termina antes do número parar);
   - o dado `.fx-fora` ganha a etiqueta "não conta".
3. A auditoria foi corrigida: o item 4 (cartas que reagem ao dedo) já existia no jogo e saiu do plano.
Testado: capa → luta, abertura → sala, mapa → laje → sala, tutorial em 390×600 e quatro turnos seguidos, sem erro e sem `.trans-foto` sobrando.

## 2n. Etapa 1, 2ª revisão (05/12/2026, caso do construtor na 123205: Descida em 390x600). Correção de defeito da etapa já aprovada.

Troque o bloco do barra.css colado no fim do estilo.css pelo `lab/barra.css` novo, ou cole só o trecho "2ª revisão" no fim:
- `.app { overflow: clip; }`: a mão que espia passava da borda e a .app podia ser rolada por código. Ela subia 64 px e escondia a barra do topo (era o "app rola 64 px" das suas medidas). Esse defeito veio da etapa 1.
- Com até 700 px de altura, as placas `.int` ficam mais justas (de 80 para uns 56 a 70 px em 2 linhas, letra de 14 px).
- Com até 700 px de altura, `.mesa.playmat > .cidade3` fica `position: sticky; bottom: 0`. A fileira dos Distritos aparece sempre, presa ao pé da mesa, e a estrada rola por trás dela. O seletor tem `.mesa.playmat` para vencer o `.playmat>.cidade3{position:relative}` que o fx.js injeta.
Medido (Descida, prof 2, 2 placas de 2 linhas): a cidade3 aparece inteira em 390×600 (342–403 dentro da mesa, que vai até 413), 360×640 e 390×700. Em 390×844 nada muda.

## 2o. Etapa 3 da auditoria: Acampamento, abertura da profundeza e laterais (APROVADO pelo autor em 05/12/2026: pode ir para o jogo)

INTEGRAÇÃO:
1. Copie `lab/cenas.js` e `lab/cenas.css` para a versão: o .css no fim do estilo.css (ou num link), o .js como arquivo.
2. Copie a arte `lab/img/acampamento.webp` para `img/acampamento/acampamento.webp`. É o caminho padrão do cenas.js; a prévia troca esse caminho com `window.CENAS_ARTE_FOGO`, e o jogo não precisa disso.
3. No index.html, depois do `transicao.js` e do `TRANS.ligar()`: `<script src="cenas.js"></script><script>try { CENAS.ligar(); } catch (e) {}</script>`.
4. Confira: na capa, Acampamento (quadro com fogo e medalhões na aba Fogueira); Descer (a abertura com zoom lento e o texto frase por frase); em 1280×800, as laterais.

Prévia: `/prototipos/arcvalion/graficos/previa/jogo/` (sobre a 123205). Arquivos: `lab/cenas.js` e `lab/cenas.css` (MIT, sem biblioteca).
- **Acampamento.** No alto, a pintura `img/eventos/fogueira_da_margem.webp` (já está no jogo) em zoom lento (Ken Burns, 26 s, ida e volta), com o fogo desenhado em código por cima: a luz tremula nos rostos, línguas de chama discretas e brasas que sobem. O título "O Acampamento" fica sobre o pé da pintura. Na aba Fogueira, cada talento ganha um medalhão de 56 px com o ícone (`img/ic_*.png`) e um anel de ouro que enche com o nível (o anel substitui os pips só nessa aba). Os medalhões de cada fileira ficam ligados por uma trilha, que acende até onde há talento comprado. O que dá para comprar pulsa devagar; o completo brilha; fileira fechada mostra um cadeado; ao comprar um nível, o anel acende e solta faíscas.
- **Abertura de cada profundeza** (tela `DU.tela === 'prof'`). A arte `abertura_<lugar>.webp` sai do fundo da `.jt` e vai para uma camada embaixo dela, em zoom lento (24 s), com o ar do lugar do `ambiente.js` por cima. O texto entra frase por frase, no tempo de leitura (0,9 s + 0,23 s por palavra, mínimo 1,7 s; respeita `FX.velocidade`). A tela rola sozinha se a frase nova cair atrás da barra. Um toque adianta uma frase. O aviso do chefe aparece no fim. O botão Descer fica sempre à vista e funciona a qualquer momento. Só anima na primeira vez em cada profundeza da Descida.
- **Laterais** (de 700 px de largura para cima; no celular nada muda). Atrás da coluna de 560 px fica a arte do lugar, desfocada e escurecida, com o ar do lugar se mexendo. Na luta, a arte vem do `data-lugar` da mesa; na Descida, da profundeza; no Acampamento, da fogueira, com brasas. Ao trocar de lugar, uma imagem se dissolve na outra (1,4 s). A coluna do jogo ganha uma borda fina de latão e sombra.
- **Como liga.** O gancho `depoisDoRender` só roda na luta, por isso o cenas.js envolve o `render()` (como o transicao.js) e roda depois de cada redesenho. Carregar depois do `transicao.js` e chamar `CENAS.ligar()`.
- **Com "Reduzir movimento"** (ou `FX.semMovimento`): imagens paradas, sem partículas, texto inteiro de uma vez.
- **Testado** em 390×844, 390×600 e 1280×800, também com "Reduzir movimento"; sem erro no console.
- **Arte do Acampamento.** Chegou a arte exclusiva da sessão de arte (05/12/2026, commit dfbe608 da branch dela): `prototipos/arcvalion/roguelite/kit_web/acampamento/acampamento.webp`, 1600×900. A cópia do laboratório está em `lab/img/acampamento.webp` e já é usada na prévia. As chamas pintadas ficam em x 49,5% e y 64%; o fogo animado nasce em 49,4% × 70%, e o recorte usa `object-position: 50% 55%`. Ao integrar, a imagem vai para `img/` do jogo e o `ARTE_FOGO.src` passa a apontar para lá. (Regra do autor: arte exclusiva se pede à sessão de arte, direto ou pela sessão do jogo.)

## Conferência no ar: 20261205-130315 (05/12/2026)
A 2m (etapa 2: transicao.js e dado.css) e a 2n (2ª revisão da etapa 1) estão no jogo, e conferi as duas no ar. A troca de telas e a laje que vira sala funcionam, e não sobra `.trans-foto`. Em 390×600 a cidade3 aparece inteira (342–403), sem erro no console. A prévia passou a usar o `transicao.js` e o `tabuleiro.js` do próprio jogo. Do laboratório, carrega só a etapa 3 (cenas.css e cenas.js).

## 2p. Etapa 4 da auditoria, parte 1: fontes do próprio site, vibração e legibilidade da capa (APROVADO pelo autor em 05/12/2026: pode ir para o jogo)

Prévia: `/prototipos/arcvalion/graficos/previa/jogo/` (sobre a 130315, já com a etapa 3).
- **Fontes (item 10)** em `lab/fontes/`: `fontes.css` e 9 arquivos woff2 do Fontsource (npm), licença SIL OFL 1.1 (textos `OFL-*.txt` na pasta, sem nenhuma alteração nos arquivos). Só o recorte latino, que cobre o português inteiro, e os mesmos pesos que o jogo pedia ao Google (Cinzel 700/900, Barlow Condensed 600/700/800, Barlow Semi Condensed 500/600/700). A Source Serif 4 vai na versão variável com tamanho óptico, como a do Google: a estática saía 5% mais larga e quebrava as linhas. Medido: as 8 combinações família/peso dão a mesma largura de texto que as do Google, sem nenhum pedido ao fonts.googleapis.com. Pré-carrega a Barlow Semi Condensed 600 e a Cinzel 900. No jogo: trocar o `<link>` do Google pelos dois `<link rel="preload" ... crossorigin>` e pelo fontes.css (ver o index da prévia), com a pasta em `fontes/`.
- **Vibração (item 11)** em `lab/vibra.js`: envolve o `FX.trauma`, então vibra quando a tela treme (golpe leve ~25 ms, forte ~50 ms; no clímax, um "tum-tum" [45, 50, 70]), no máximo uma vez a cada 160 ms. Só no Android: o iPhone não tem `navigator.vibrate`, e lá a chave nem aparece. Vibra também com "Reduzir movimento", porque não é movimento. Nas Opções da capa entra a chave "Vibração" (Ligada/Desligada, padrão ligada, `localStorage arc_vibra`). Envolve `render` e `titulo` para a chave sobreviver aos botões das Opções. Liga com `VIBRA.ligar()` depois do `CENAS.ligar()`.
- **Legibilidade da capa (defeito achado agora)** em `lab/acabamento.css`. Com as Opções abertas sobre a parte clara da arte, a linha da versão e os rótulos quase sumiam. Agora "Opções" é uma pílula escura com borda de latão; aberto, ganha um painel escuro; a versão ganha sombra.
- **Pedido à sessão de arte**: os 5 marcos do tabuleiro (item 12, 640×640 transparente, o coração em 2 camadas) e uma amostra do molde novo da placa do Vulto (item 9). Quando chegarem, eu posiciono e animo os marcos no hexágono da Névoa e testo a placa na prévia.

## 2q. Peça e animação do chefe no tabuleiro (pedido do construtor em nome do autor, prioridade máxima; APROVADO pelo autor em 05/12/2026: pode ir para o jogo)

Prévia: `/prototipos/arcvalion/graficos/previa/jogo/` (agora com `lab/tabuleiro.js` no lugar do tabuleiro do jogo). Tudo dentro de `tabuleiro.js`, sem mexer no motor nem nas telas.
- **`TAB.foto` leva `rei`**: `{ nome, arte: cartas/mao/<img||id>.webp, vida: vida − prog.E, max, atk, fora: fora >= rodada, alvo: intencao(P).rei.dist, vencido: P.fim==='vitoria' || P.audiencia, palavra: caminho==='P' || rendeu || P.audiencia }`.
- **A peça do chefe** (84×112, moldura de ouro e brasa, coroa, aura que pulsa, placa com o nome, Vida ♥ e Ataque ⚔) fica na estrada acima da cidade (hexágono [1, 8]). Uma linha vermelha liga o chefe ao bairro que ele vai atacar, e o bairro fica marcado; a linha some quando ele está fora ou vencido.
- **Entrada, um momento próprio**: a peça nasce na Névoa, cresce, desce a estrada em saltos largos e pousa com tremor. Faixas: "Da Névoa surge X", "X: Vida V, Ataque A" e, no fim, "X vai atacar o/a Y e você".
- **Fim do turno**: o ataque do chefe à cidade (passos `devastar` dele) e a você (`chefe`/`revide`) tem investida, tremor forte, clarão e número grande ("X ataca a Muralha!", "X ataca você: −4 de Vida"); se o bairro aguenta, aparece "aguentou". O dano já mostrado não se repete na contagem por bairro. Mais Ataque mostra "+N⚔" e "fica mais forte".
- **Meio do turno**: um golpe no chefe faz a peça tremer, com clarão e "−N"; a Vida da peça cai ("X: −N de Vida (resta R)"). Cura mostra "+N".
- **Vitória**: vencido pela Espada, a coroa voa, a peça tomba e some ("X caiu!"); pela Palavra/audiência, brilho dourado e a peça se curva ("X baixa a arma").
- Os passos do motor são reconhecidos pelo nome do chefe; quando o construtor publicar a marca `deChefe:true`, ela também vale.
- Testado com cenas sintéticas e com o motor real da 130315 (`entrarChefeJa` + Encerrar turno): entrada, ataque à Muralha, −3 em você e o próximo alvo, sem erro no console. Observação: quando a vitória abre a folha de fim ou a audiência, essas camadas podem cobrir a cena de queda; vale a cena terminar antes delas abrirem.

## 2r. Selo "Ver carta" ao segurar a carta (pedido do autor, 05/12/2026: "visualizar a carta na tela inteira precisa ser intencional"; APROVADO pelo autor em 05/12/2026: pode ir para o jogo)

Prévia: `/prototipos/arcvalion/graficos/previa/jogo/`, que agora roda sobre a **133559** (a etapa 3 já vem do jogo; tirei da prévia as cópias de `cenas.js` e `cenas.css` do laboratório).
- A regra de abrir é a do construtor na 133559: parado 0,7 s; mexer mais de 10 px, um segundo dedo ou uma animação em curso cancelam. Não mudei nada disso.
- **O que entra** (`lab/segurar.js` + `lab/segurar.css`): depois de 0,18 s parado, surge **acima da carta** (onde o dedo não cobre) um selo escuro com um olho, um anel azul-claro que se enche e a palavra "Ver carta" (14 px). O anel fecha exatamente quando a carta abre. Quem só está jogando vê o selo surgir e solta a tempo; quem quer ler espera o anel fechar. Toque rápido não mostra nada.
- Azul-claro de propósito: o dourado já é o brilho de carta jogável, e o fio dourado na borda se confundia com ele.
- O selo vive no `body` (posição fixa, camada 58), não dentro da carta: a carta inclina, sobe e cresce no modo de mira, e o selo não deve crescer junto.
- Medido (Pixel 7): o selo aparece em ~190 ms, a carta abre em ~730 ms, sem erros. Mexer o dedo apaga o selo junto com o timer do jogo.
- No jogo: copiar os dois arquivos, `<link>` do css e `<script src="segurar.js">` + `SEGURAR.ligar()` depois do `tela_luta.js`. Se `SEGURAR_MS` ou `SEGURAR_TOL` mudarem no jogo, mudar `MS`/`TOL` no alto do `segurar.js` (ou expor os do jogo e o selo lê de lá).

## 2s. Fluidez e modo pressa (pedido do construtor em nome do autor, 05/12/2026; vai junto da 2q, no `lab/tabuleiro.js`; APROVADO pelo autor em 05/12/2026)

Prévia agora sobre a **134508** (com o modo pressa do construtor: `U.pressa` multiplica `FX.velocidade` e `TAB.velocidade` por 2,2).
- **Auditoria do D(ms)**: no `tabuleiro.js` do laboratório (com o chefe), toda duração, atraso e pausa de cena passa por `D()`, inclusive as cenas novas do chefe. No `fx.js` da 134508 também, com estas exceções, que estão certas: os ramos de "Reduzir movimento" (são curtos de propósito), o balanço parado das peças (enfeite em laço) e a faixa de brilho que passa nas cartas de recompensa a cada 3,5 a 4,5 s (enfeite parado fora do turno; acelerar só faria piscar mais). Não sobrou pausa de turno sem `D`.
- **Medido** com a CPU 4× mais lenta, tela de 390×844 em 3×, sem GPU (um caso pior que um iPhone): as cenas rodam entre 44 e 50 quadros por segundo; os quadros longos (50 ms) são raros. Os únicos de 83 a 100 ms ficavam nos primeiros 0,35 s de cada cena, ao montar o tabuleiro e decodificar as artes.
- **Correção 1**: a cena decodifica as imagens (`img.decode()`, também as de fundo) antes de aparecer, com espera de no máximo 250 ms, e só então começa a entrar. O pior quadro caiu de 100 para 67 ms, e ele acontece antes de a cena ficar visível.
- **Correção 2**: a barra de Vida do chefe desce com `transform: scaleX` em vez de `width`, que refazia o layout a cada quadro, e com a duração em `D(500)`, o que faz o modo pressa valer nela também.
- **Fator**: 2,2 está bom. Com ele, o ataque do chefe cai de 15,3 s para 7,1 s, e a entrada cai de 12,8 s para 5,9 s, sem perder quadros. Não precisa de `FX.pressa()` meu: o que o construtor fez em `tela_base.js` cobre.

## 2t. Marcos das profundezas no hexágono da Névoa (item 12; arte exclusiva da sessão de arte, commit 6d3a21c; APROVADO pelo autor em 05/12/2026: pode ir para o jogo)

Prévia: `/prototipos/arcvalion/graficos/previa/jogo/` (no `lab/tabuleiro.js`, junto do chefe 2q e da fluidez 2s).
- **Arte**: `lab/img/marcos/marco_{criptas,rio,saloes,floresta,coracao_base,coracao}.webp`, reduzidas de 640 para 320 px, sem nenhuma outra mudança (para 128 px na tela a 2× e 3× bastam; 10 a 30 KB cada). Originais em `prototipos/arcvalion/roguelite/kit_web/marcos/` na branch da sessão de arte.
- **No tabuleiro**: o marco da profundeza em que a luta acontece fica em pé no hexágono da Névoa, com 128 px e o pé da arte (85% da altura) no centro do hexágono, uma névoa lilás rente ao chão e um contorno suave. A placa "Névoa" passa para o lado esquerdo do marco. Os Vultos e o chefe descem de lá, como antes.
- **Coração da Névoa**: duas camadas empilhadas sem deslocamento; a massa de névoa de cima pulsa devagar (3,4 s, +7% de escala e brilho, em torno de 50% 43%). Com "Reduzir movimento", fica parada.
- **Floresta**: raízes marrons sobre chão marrom, então ganhou um contorno claro e um brilho morno para a silhueta ler, como a sessão de arte sugeriu.
- **Qual marco**: `TAB.foto` leva `marco` ('criptas', 'rio', 'saloes', 'floresta', 'coracao') pela `DESCIDA_DEBUG().prof`, só em luta da Descida; luta avulsa e treino ficam sem marco, como antes. Conferido: avulsa → nenhum; prof 2 → saloes; prof além da 4ª → coracao; treino → nenhum.
- A classe é `.mnevoa`, não `.marco`, porque o `estilo.css` do jogo já tem um `.marco` (uma pílula dourada) que pintava um disco amarelo atrás da arte.
- No jogo: copiar a pasta para `img/marcos/` (o `tabuleiro.js` procura lá; a prévia aponta para o laboratório com `window.TAB_MARCOS`).

## 2u. Ajustes pedidos pelo construtor depois da 140410 (05/12/2026; correção do que já foi integrado, no `lab/tabuleiro.js` e no `lab/segurar.js`)

Prévia agora sobre a **140410**.
- **`TAB.ocupado` e `TAB.esperar()`**: `TAB.ocupado` é a promessa da fila de cenas enquanto houver cena rodando ou esperando; sem cena, é `null`. `await TAB.esperar()` dá antes a vez ao gancho `depoisDoRender` (30 ms), para a cena que o redesenho acabou de disparar já estar na fila, e resolve quando a fila esvazia. Uso no jogo: `await TAB.esperar()` antes de abrir a folha de fim ou a Audiência, no lugar do observador. Medido: a queda do chefe libera em 5,6 s (o observador dava 9,6 s).
- **Dica da cena com a luta acabada**: `TAB.foto` leva `acabou: !!P.fim`. Com a luta acabada, a cena do meio do turno mostra "toque para pular" em vez de "toque numa carta para jogar".
- **Selo "Ver carta"** lê `window.ARC_SEGURAR.ms` e `.tol` do jogo (com 700 e 10 se não houver).
- O `tabuleiro.js` do laboratório também já traz a fluidez (2s) e os marcos (2t). A 140410 copiou a versão de antes deles (d261b17).

## 2v. Defeito na 141001: o código dos marcos sem a pasta de arte (05/12/2026; correção de defeito)

A 141001 copiou o `tabuleiro.js` com o código dos marcos (2t), mas sem `img/marcos/`. Toda luta da Descida pedia `img/marcos/marco_*.webp` e recebia 404, e a peça do marco ficava vazia sobre a Névoa. Correção no `lab/tabuleiro.js`: se a arte do marco não carrega, a peça sai e a placa "Névoa" volta ao lugar de antes. Testado com a pasta ausente: a Névoa fica igual à de antes dos marcos. Ainda assim sobram os pedidos 404 no console; para acabar com eles, copiar a pasta (se o autor aprovar a 2t) ou manter o jogo sem ela, com esta proteção.

## Para integrar agora (autor aprovou 2p, 2q, 2r, 2s e 2t em 05/12/2026)

1. **Fontes (2p)**: copiar `lab/fontes/` para `fontes/`, com os `OFL-*.txt`. No `index.html`, trocar o `<link>` do Google Fonts por:
   `<link rel="preload" href="fontes/barlow-semi-condensed-latin-600-normal.woff2" as="font" type="font/woff2" crossorigin>`,
   `<link rel="preload" href="fontes/cinzel-latin-900-normal.woff2" as="font" type="font/woff2" crossorigin>` e
   `<link rel="stylesheet" href="fontes/fontes.css">`. O `fontes.css` usa caminhos relativos à própria pasta.
2. **Vibração (2p)**: copiar `lab/vibra.js`; `<script src="vibra.js">` + `VIBRA.ligar()` depois do `CENAS.ligar()` (e do `SEGURAR.ligar()`).
3. **Capa (2p)**: o conteúdo de `lab/acabamento.css` no fim do `estilo.css`.
4. **Tabuleiro (2q, 2s, 2t, 2u, 2v)**: `lab/tabuleiro.js` inteiro e a pasta `lab/img/marcos/` em `img/marcos/`.
5. **Selo (2r, 2u)**: `lab/segurar.js` inteiro (o css não mudou desde a 140410).
6. Depois de publicar, me avise a versão: eu confiro no ar (fontes sem pedido ao Google, marcos na Descida, vibração na capa do Android).

## Regra combinada com o construtor (05/12/2026)

O que ainda espera o autor, quando mora num arquivo que já está no jogo (como o `tabuleiro.js`), vai atrás de uma chave desligada (`global.TAB_<COISA>_LIGADO` ou equivalente) ou num arquivo à parte. Assim o construtor sempre pode copiar o arquivo mais novo do laboratório sem levar o que não foi aprovado. Ele liga a chave quando o autor aprovar.

## 2w. Placa nova do Vulto, molde "vulto2" (item 9; amostras da sessão de arte, commit c68138a; ADIADO pelo autor em 05/12/2026; depois APROVADO pelo autor em 05/12/2026: "eu aprovei porque as cartas já iam ser regeradas mesmo, então era conveniente já fazer agora". Entra junto com a regeneração das cartas, pelas sessões de arte e do jogo)

Prévia à parte: `/prototipos/arcvalion/graficos/previa/vulto2/`. É a mesma prévia do jogo, mas todo Vulto em jogo vira, em rodízio, uma das 3 amostras (Cavaleiro Sem Rosto, O Vigia dos Mil Olhos, Arauto Banido). Isso é só da prévia, feito com `lab/amostra_vulto2.js`; a Palavra e os ícones embaixo da carta continuam os do Vulto original, então podem não bater com o texto.
- **O que muda na placa**: a ilustração ganha cerca de 20% de altura; o escudo da Vida e a moeda do Ataque descem para a borda de baixo da arte; a caixa de texto fica mais baixa. As caixas do manifesto acompanham (Vida [0.0706, 0.5205, 0.1882, 0.6167], Ataque [0.7926, 0.519, 0.9324, 0.612], marcas [0.2132, 0.5327, 0.7794, 0.6108]).
- **Conferido em 390×844**: na mesa (cartas de ~110 px) e na carta ampliada, os números vivos caem certinho no escudo e na moeda; o nome e o texto continuam legíveis na ampliada; nenhum erro nem 404.
- **Se aprovado**: não é código. A sessão de arte (ou a do jogo) gera todas as cartas de Vulto no molde novo pelo kit, com o manifesto novo; o jogo não muda nada, porque já lê as caixas do manifesto.

## Vitrine de aprovação (pedido do autor, 05/12/2026)

"Em vez de me direcionar direto para onde eu vou ver as mudanças, você faz eu abrir o jogo inteiro e ficar procurando." A partir de agora o autor aprova pela **vitrine**: `https://eliteboardgamers.com.br/prototipos/arcvalion/graficos/previa/`. Cada mudança tem um botão que abre a prévia com `?demo=<cena>`: o jogo começa sozinho, já na cena da mudança, e uma faixa no alto diz o que olhar, com "Ver de novo" e "Vitrine". As cenas ficam em `lab/demo.js` (`DEMO.CENAS`), e o `demo.js` é só da prévia, não vai para o jogo. Toda entrega nova da sessão de gráficos ganha a sua cena e o seu cartão na vitrine antes de ir para o autor.

## Conferência no ar: 20261205-142852 (05/12/2026)

Aberta no site, na emulação de um Pixel 7: as fontes carregam do próprio site (Cinzel, Barlow Semi Condensed e Source Serif 4; o Barlow Condensed só carrega quando uma tela o usa), sem nenhum pedido para fora do eliteboardgamers.com.br; `fontes/fontes.css` e `img/marcos/*` dão 200; a chave "Vibração" aparece nas Opções da capa (Android); `VIBRA`, `SEGURAR` e `TAB.esperar` existem; nenhum 404 nem erro no console, nem na capa nem na luta. Com isso estão no jogo a 2p, a 2q, a 2r, a 2s, a 2t, a 2u e a 2v.

## 2x. Etapa 5, parte 2: dados que ensinam a regra (RECUSADO pelo autor em 05/12/2026: "Não gostei dos dados que ensina a regra. Não vamos colocar isso no jogo." NÃO integrar; o arquivo fica só como registro; arquivo separado `lab/dados_ensina.js`, só na prévia)
- Na rolagem, abaixo do título, uma **régua de 1 a 20** num painel escuro, com a faixa que conta acesa (Espada de 1 a 7 em vermelho, Palavra de 8 a 20 em azul). Cada dado, ao parar, finca na régua um pino com o seu número: aceso se cai na faixa, cinza se cai fora. O jogador vê por que um dado conta e outro não, sem precisar ler.
- Quando a rolagem acaba, os "+1" dos dados que contam voam e se somam no resultado, que só aparece quando o primeiro "+1" chega.
- Quando a rolagem fecha, ela esmaece e o total (as espadas ou os ícones da Palavra) voa até o Vulto atingido, que dá um tranco. Se o Vulto saiu da mesa (vencido ou convencido), não há voo: o desfecho do jogo já cobre esse momento.
- Decora o `.rolagem` do jogo por fora, com MutationObserver: não muda regra nem tempo do jogo. As durações passam por `FX.velocidade`, então o modo pressa vale. Com `prefers-reduced-motion`, nada voa. Letra de 14px ou mais.
- Conferido em 390x844 e 390x600, sem erros. Vitrine: `previa/?` → "Dados que ensinam a regra" (`previa/jogo/?demo=dados`).
- Integração depois da aprovação: carregar `dados_ensina.js` depois do `tela_luta.js`. Não há chamada `ligar()` a fazer: o arquivo se liga ao carregar.

## 2y. Etapa 5, parte 1: a carta explica o que faz (APROVADO pelo autor em 05/12/2026: "aprovei a carta, explica o que faz"; pode ir para o jogo; arquivo separado `lab/explica.js`, só na prévia)
- Na carta ampliada (folha "inspecionar", aberta pelo selo "Ver carta"), aparece logo abaixo da carta um painel "O que esta carta faz" com uma cena curta em laço:
  - **Espada**: as Espadas da carta (`EF.E`) voam até um Vulto da mesa e cada uma apaga 1 quadradinho de Vida, com "−1"; depois um d20 cai em 5 e tira mais 1.
  - **Palavra**: os ícones da carta (`EF.ic`; "CU" alterna Confiança e Urgência, "T" vale qualquer) voam para os ícones que a Pessoa pede e os acendem; depois um d20 cai em 14 e acende mais um.
  - **Espada e Palavra**: as duas cenas, uma depois da outra.
- Abaixo da cena vem uma frase de 15px com a regra. O Vulto da cena é um da mesa (criatura para Espada, pessoa para Palavra) ou, se a mesa estiver vazia, o verso da própria carta.
- Os números saem da regra da carta (`MESA.EF`); o dado é ilustrativo. Decora a folha por fora (MutationObserver em `.zoom`), sem mudar regra. As durações passam por `FX.velocidade`. Com `prefers-reduced-motion`, a cena roda uma vez sem laço.
- Conferido em 390x844, sem erros. Vitrine: "A carta explica o que faz" (`previa/jogo/?demo=explica`).
- **Atualizado em 05/12/2026, a pedido da sessão do jogo (PLANO_FEEDBACK.md 2c):**
  - Abaixo da cena entra a área das **palavras-chave**: cada palavra que aparece no texto da carta ganha uma linha com o ícone, o nome em dourado (18px) e uma frase (17px). Os textos vêm do `ARC_GLOSSARIO` da sessão do jogo (`mesa/glossario.js`); na prévia, a cópia fica em `lab/glossario_rascunho.js`.
  - Essa área vale para toda carta da mão, mesmo as que não têm Espada nem Palavra. A lista antiga de termos da folha some, e fica só a linha do "Verso".
  - Na Palavra, a cena segue a regra nova: os ícones pedidos aparecem na ordem Urgência, Confiança, Valor. O Valor começa com um cadeado, que cai quando a Urgência enche.
- Integração depois da aprovação: carregar `explica.js` depois do `tela_folhas.js`. Se a sessão do jogo mudar a estrutura do `.zoom` (plano de textos curtos e carta ampliada com explicação), basta que a carta ampliada continue num `.zoom`.

## Prévia direta: luta começa pelo motor (05/12/2026)
- O autor abriu um botão da vitrine e caiu na capa do jogo, sem a cena: "eu tive que entrar no jogo, não me apareceu a cena direto". A causa provável é o progresso salvo no aparelho, que muda a capa, ou uma cópia antiga da página guardada no aparelho.
- Correção no `lab/demo.js`: a luta começa direto pelo motor (`MESA.novaPartida` e `render()`), sem clicar na capa. O botão da capa fica só como reserva.
- Se a cena pedida não existir (página antiga no aparelho), a faixa avisa e oferece "Ver de novo".
- Os arquivos da prévia e os links da vitrine levam `?v=` com a versão, para o aparelho não usar cópia antiga.
- Conferido como jogador que já começou uma descida: abre direto na cena.
