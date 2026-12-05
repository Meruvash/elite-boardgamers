# Pesquisa: o tabuleiro hexagonal da invasão (05/12/2026)

Pedido do autor: o jogo foi pensado para mostrar a defesa como num dungeon crawler, à maneira de Vampire Crawlers, com o cenário, a carta dentro dele e a noção de movimento: de onde os inimigos vêm e aonde vão chegar. A ideia original era um tabuleiro hexagonal, como em Senhor dos Anéis: Jornadas na Terra-média e em Fate: Defensores de Grimheim, com os monstros vindo em direção aos lugares que defendemos.

Protótipo para testar: `lab/tabuleiro.html`, publicado em https://eliteboardgamers.com.br/prototipos/arcvalion/graficos/lab/tabuleiro

## O que falta hoje no jogo

A mesa atual mostra três colunas (Campo, Muralha, Portão) com as cartas dos Vultos empilhadas e os 4 bairros numa faixa embaixo. Faltam três coisas:

1. **Espaço.** Não há chão nem caminho. Campo, Muralha e Portão são rótulos de coluna, e não lugares de um mapa. O jogador não vê que é uma estrada que desce até a cidade.
2. **Movimento.** No fim do turno, os Vultos trocam de coluna de uma vez, no redesenho. Ninguém vê o grupo andar, nem qual bairro está na mira até ler o resumo.
3. **Escala e presença.** Os Vultos são cartas iguais às do jogador. No tabuleiro, um inimigo precisa ser uma peça, uma miniatura em pé no mapa.

## O que as referências fazem

| Jogo | O que copiamos da ideia (sem copiar arte nem nome) |
|---|---|
| Fate: Defensores de Grimheim (Fryxgames) | Mapa de áreas hexagonais com a cidade no centro. Os monstros entram pelas bordas e andam em direção a ela, e cada monstro que chega destrói uma peça da cidade. É exatamente o nosso "Vulto chega ao Portão e o bairro perde Integridade". Tempo e chegada de monstros ficam numa trilha na borda |
| Senhor dos Anéis: Jornadas na Terra-média | Peças de papelão em pé sobre hexágonos de terreno; o app mostra a cena e o tabuleiro ao mesmo tempo |
| Vampire Crawlers (poncle) | Câmera baixa, "pelos olhos" de quem anda na masmorra; os inimigos chegam em bandos; você joga cartas com a energia do turno e depois é a vez deles |
| Into the Breach | Cada inimigo mostra no mapa, antes da hora, o que vai fazer. Não há surpresa: o jogador planeja contra a seta |

## Repositórios e recursos livres

| Recurso | Licença | Uso |
|---|---|---|
| Red Blob Games, guia de grades hexagonais (redblobgames.com/grids/hexagons) | Guia público; os exemplos são receitas para adaptar | A matemática do protótipo (coordenadas "odd-r", centro e cantos do hexágono) foi escrita aqui seguindo o guia, sem copiar código |
| Honeycomb (github.com/flauwekeul/honeycomb) | MIT | Biblioteca de grade hexagonal em TypeScript, sem desenho. Útil se a grade crescer (caminhos, alcance). Para a estrada fixa de hoje, as 3 funções do protótipo bastam e não pesam no jogo |
| CSS 3D (perspective e rotateX) | Padrão do navegador | A mesa inclinada e as peças em pé, sem biblioteca e sem WebGL. Funciona no WebKit do iPhone |
| Arte do próprio jogo | Do jogo | `img/mesa/mapa_jornada.webp` (estrada das montanhas até os portões) como chão, `img/mesa/distrito_*.webp` nos hexágonos dos bairros, a arte das cartas `_vulto` nas miniaturas |

Nenhuma imagem nova foi gerada.

## O que o protótipo mostra (dados de demonstração)

- **Mesa inclinada**, como um tabuleiro visto da cadeira. O botão "Câmera" troca para a vista do alto, à maneira de Grimheim, para comparar.
- **Estrada em hexágonos:** Névoa (roxa, com bruma pulsando) → Campo → Muralha → Portão → porta da cidade → 4 bairros. Cada bairro é um hexágono com a sua arte e os quadradinhos de Integridade.
- **Vultos em pé**, como miniaturas de papelão: retrato da carta, base, sombra, Vida e Ataque. Eles respiram; os fortes têm aro vermelho.
- **Intenções no mapa:** seta amarela correndo pela estrada até a próxima zona; seta vermelha do Portão até o bairro que vai apanhar, com o dano ("−3") e o bairro pulsando.
- **Escolher alvo:** ao tocar numa carta, os hexágonos com Vultos acendem em azul e as miniaturas pulam. Ao tocar numa miniatura, a carta voa, o número sobe e o Vulto vencido some.
- **Turno dos Vultos encenado (a Etapa 3):** o grupo do Portão avança sobre o bairro, que treme e perde Integridade; depois a estrada anda, hex a hex, com pulinhos; depois a Névoa solta um grupo novo, que desce até o Campo.
- O enquadramento se ajusta: a mesa inteira cabe entre o topo e a mão em qualquer altura de tela.

## Plano em etapas (cada uma testável e aprovável)

1. **Aprovar o visual** com este protótipo: inclinação ou vista do alto, tamanho das miniaturas, leitura das setas. Nenhuma linha muda no jogo.
2. **Tabuleiro no lugar das colunas:** o `renderBase` desenha a `.mesa` como este tabuleiro, lendo `P.estrada`, `P.dist`, `M.intencao(P)` e os acampados. As miniaturas mantêm `data-v` e as classes `.alvo` e `.apaga`, então a mira, a carta, a placa do alvo, os dados e todos os efeitos do `fx.js` continuam valendo. Tocar e segurar uma miniatura abre a carta inteira do Vulto, como hoje.
3. **O turno dos Vultos andando** (Etapa 3): os `passos` de `M.fimDoTurno(P)` (revide, ataque do chefe, devastar, acampa, explorar, compra) viram a sequência do protótipo, antes do resumo "Fim do turno", que passa a ser só o recado final.
4. **Acabamento:** chão por região da descida (floresta, criptas, rio, salões, coração), usando as aberturas que o jogo já tem em `img/descida/`; neblina nas bordas que ainda não foram vistas; chefe como miniatura maior; marcadores de Fortificação e Confuso sobre as peças.

Cuidados para a etapa 2: letra mínima de 14 px no celular (os rótulos das zonas ficam grandes na tela de 390 px, mas em 667 px de altura a mesa encolhe e eles passam a ter menos que isso; aí a solução é rolar a mesa ou cortar a Névoa, não diminuir o texto); botões sempre à vista; nada de caixa preta.

## Segunda ideia do autor (05/12/2026): o tabuleiro como cena, mantendo o layout de cartas

"O jogo mantém esse layout de cartas e, na hora que a carta for usada para combater ou na hora que os vultos forem invadir, tivessem animações que fizessem essa representação do tabuleiro hexagonal e da cidade sendo defendida."

Feito na prévia do jogo de verdade (https://eliteboardgamers.com.br/prototipos/arcvalion/graficos/previa/jogo/), lendo o estado real da partida. Módulo `lab/tabuleiro.js` (objeto `TAB`), 6 trocas `TROCAS_TABULEIRO` no `aplicar_fx.py`:

- **Invasão (Encerrar turno):** depois de a mão voar para o Descarte e antes do resumo "Fim do turno", entra o tabuleiro com a estrada como estava: o grupo do Portão avança sobre o bairro que ele ameaçava, o bairro treme e perde os quadradinhos de Integridade ("−2"), quem acampa fica no bairro, a estrada anda hex a hex (Muralha → Portão, Campo → Muralha), quem é novo desce da Névoa, e a seta vermelha mostra o próximo alvo. Depois a cena sai e abre o resumo de sempre.
- **Vulto vencido:** a câmera aproxima da peça. Na Espada, ela se desfaz; na Palavra, acende em dourado e desce a estrada até a cidade, como aliada. A faixa de resultado continua por cima (camada 50; a cena fica na 49).
- Tocar na cena pula. As cenas entram em fila (o turno que se encerra sozinho espera a cena da vitória acabar). Fora do tutorial e com "Reduzir movimento" desligado.
- A "foto" do estado (`fxFoto()`): as três ondas com uid, arte (`cartas/jogo/<carta>_vulto.webp`), Vida e Ataque; os acampados; os 4 bairros com Integridade; e o bairro que o Portão ameaça (`M.intencao(P).portao.dist`). Tirada antes de cada carta e antes e depois do `M.fimDoTurno(P)`.

Duração: a invasão leva de 4 a 6 s, conforme quantos grupos andam; a vitória, uns 2,5 s. Se pesar, dá para encurtar ou deixar a cena da vitória só para o último Vulto da estrada.
