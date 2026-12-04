# Tamanho das letras (04/12/2026)

Pedido do autor (04/12/2026): "O tamanho das letras do jogo tá muito pequeno para pessoas de mais idade. Pesquise qual o tamanho ideal para todo mundo conseguir ler as cartas tranquilamente."

## Pesquisa (consultada em 04/12/2026)

| Fonte | O que diz |
|---|---|
| Apple, Human Interface Guidelines | No iOS, o tamanho padrão de texto é 17 pt e o mínimo é 11 pt. [developer.apple.com](https://developer.apple.com/design/human-interface-guidelines/typography) |
| Health Literacy Online (governo dos EUA) | "Use uma fonte legível de pelo menos 16 pixels." [odphp.health.gov](https://odphp.health.gov/healthliteracyonline/design-easy-scanning/use-readable-font-thats-least-16-pixels) |
| Xbox Accessibility Guidelines 101 | Tamanho mínimo padrão em celular e streaming: 18 px a 100 DPI, e opção de aumentar. [learn.microsoft.com](https://learn.microsoft.com/en-us/gaming/accessibility/xbox-accessibility-guidelines/101) |
| Game Accessibility Guidelines | O ideal é o jogador escolher o tamanho; se não der, um padrão grande é o primeiro passo. [gameaccessibilityguidelines.com](https://gameaccessibilityguidelines.com/?p=3285) |
| Revisão sistemática, Frontiers in Psychology, 2022 | Pessoas mais velhas preferem letras maiores; não há um número único que sirva a todos; um dos estudos citados recomenda 14 pontos para leitura em tablet por maiores de 65 anos. [pmc.ncbi.nlm.nih.gov](https://pmc.ncbi.nlm.nih.gov/articles/PMC9376262/) |
| BrowserStack (regra de acessibilidade de apps Android) | Texto abaixo de 14 sp é marcado como difícil de ler. [browserstack.com](https://www.browserstack.com/docs/app-accessibility/rule-repository/rules-list/text-resize/readable-font-size) |

As fontes usam medidas diferentes (pontos, pixels, sp), então os números não são comparáveis um a um. O que elas têm em comum: texto de leitura por volta de 16 a 18, e nada muito abaixo de 12.

## O que o jogo tinha

- 158 tamanhos de letra abaixo de 16 px no estilo do jogo; muitos rótulos em 10 e 11 px.
- O texto impresso na carta: a carta tem 680 px de largura e aparece com cerca de 100 a 140 px na mão. A letra do efeito ficava com 3 a 4 px. Mesmo ampliada, ficava com 5 a 8 px.

## Correção do autor (04/12/2026)

"Não pode ficar feio nem descaracterizar as cartas. Tem que usar a fonte correta. Procure trabalhos de outras pessoas que já foram feitos para resolver nossos problemas antes de tentar fazer do zero."

A primeira tentativa punha um painel de texto nosso por cima da carta ampliada. Saiu. O texto da carta só aparece na própria carta, com a moldura e as fontes dela.

### O que os outros jogos e projetos fazem

| Fonte | O que mostra |
|---|---|
| Fórum do Hearthstone | Jogadores de celular pedem exatamente uma opção que deixe "a imagem da carta menor e o texto maior", e reclamam de texto que só se lê ao tocar para ampliar. [Blizzard, Phone small text](https://eu.forums.blizzard.com/it/hearthstone/t/phone-small-text/5483) |
| Marvel Snap | O time mantém as habilidades em frases curtas; o jogo foi pensado para celular desde o começo. [Game Developer](https://www.gamedeveloper.com/design/why-second-dinner-first-prototyped-marvel-snap-using-physical-cards), [GamesHub](https://www.gameshub.com/?p=31692) |
| Relato de quem desenhou um jogo de cartas | Trocar a fonte do corpo do texto foi uma das mudanças para ganhar leitura. [Medium, 5 UX/UI Lessons](https://medium.com/@acbassettone/5-ux-ui-lessons-from-designing-a-card-game-b689d3f3187) |
| Bibliotecas prontas de ajuste de texto | fitty e textFit ajustam o tamanho da letra à caixa; a fitty é MIT. [fitty](https://www.npmjs.com/package/fitty), [textFit](https://github.com/STRML/textFit) (a licença da textFit precisa ser conferida no repositório antes de usar) |

Conclusão: o problema não é a ampliação, é a proporção da carta. A carta foi desenhada para a mesa: a letra do efeito tem cerca de 2,5% da largura da carta. Numa tela de 390 px, nem a carta do tamanho da tela inteira chega a 10 px de letra. A solução usada no gênero é uma **versão da carta para celular**: mesma moldura, mesma arte e mesmas fontes, com a caixa de texto maior e a arte menor.

### O que foi feito

- O jogo já aceita a versão de leitura: se existir `cartas/leitura/<id>.webp`, a carta ampliada mostra essa imagem. Sem ela, mostra a carta normal.
- A versão de leitura foi pedida à sessão que faz o render das cartas (é ela que tem a moldura, as fontes e o ajuste de texto). Medidas pedidas: imagem de 680 px de largura com a letra do efeito em 40 px ou mais (dá 16 px na carta ampliada a 280 px); sem as caixas de Apoio e Ardil, que o jogo digital não usa.
- Até a imagem chegar, o texto da carta ampliada é o impresso na carta, pequeno.

## O que mudou

| Onde | Antes | Agora |
|---|---|---|
| Texto do efeito da carta escolhida | 5 a 8 px (a letra da própria imagem) | ainda a letra da imagem, agora com a carta maior: cerca de 7 px. Vai a 16 px quando a versão de leitura da carta chegar |
| Carta escolhida | 1,5 vez o tamanho | cresce até 72% da largura da tela ou metade da altura |
| Rótulos e textos pequenos | 7,5 a 11,5 px | 12 px no mínimo |
| Textos de 12 a 13,5 px | | 13 e 14 px |
| Textos de 14 a 15,5 px | | +1 px (até 16) |
| Texto da carta nova oferecida | 14 px | 16 px |


## O que ainda é pequeno

- **Carta na mão sem tocar:** continua sendo a imagem reduzida. O custo e os ícones se leem; o texto do efeito, não. É preciso tocar na carta.
- **Carta do Vulto na mesa:** a Vida, o Ataque e as barras se leem (são desenhados pelo jogo). O texto da habilidade só se lê tocando no Vulto.
- **Cartas na vitrine do Mascate e nos prêmios:** a imagem é pequena; o efeito aparece em 16 px embaixo ao tocar.

## Próximo passo sugerido

Uma opção "Letra grande" nas Opções, como recomendam as diretrizes de jogos (o jogador escolhe). Ainda não foi feita.

## Segunda rodada: letra maior no jogo inteiro (04/12/2026)

Pedido do autor: "já aplica o aumento do tamanho da letra em todos os textos do jogo. Para ficar com certeza de que o povo vai conseguir ler. Tem que ficar agradável para leitura no celular."

- **185 tamanhos mudados** no estilo do jogo, em duas faixas, sem trocar nenhuma fonte:
  - **texto de leitura** (histórias, dilemas, explicações; Source Serif 4): tudo o que tinha de 12 a 15 px foi para 18 px; 16 e 17 px foram para 19 px; 18 e 19 px foram para 20 px;
  - **rótulos, botões e números** (Barlow): 12 para 14 px, 13 para 15, 14 para 16, 15 para 17, 16 e 17 para 18.
- **Piso novo: 14 px** (era 12). Só rótulos curtos ficam em 14 px (por exemplo "2 dados", "Memórias").
- **Carta ampliada em tela baixa:** com menos de 700 px de altura a carta escolhida agora ocupa 53% da altura (era 44%). O texto do efeito foi de cerca de 11 px para 13 px em 600 de altura, e de 12 para 14 px em 660. Em 844 continua em 17 px.
- **Ajustes de encaixe:** título "PORTÃO" não fica mais debaixo do braseiro; a faixa "Acampamento:" cabe em uma linha; em tela baixa as etiquetas de intenção dos Vultos ficam 1 px menores para as barras de Palavra não sumirem.
- **Como foi conferido:** um robô novo (auditoria da letra) passa por 29 telas (título, mesa, carta ampliada, registro, rolagem, resumo do turno, abertura, dilema, mapa, baralho, luta, Elite, baú, Mascate, Santuário, Mistério, Acampamento e abas) em 844 e 600 de altura e acusa texto cortado, saindo da tela, menor que o piso ou botão fora da tela. Resultado: nenhum.
- **O que não mudou:** o texto impresso nas cartas pequenas (mão, vitrine do Mascate, prêmios). Ali a leitura é pela carta ampliada ou pelo texto que aparece ao tocar, agora em 18 px.
