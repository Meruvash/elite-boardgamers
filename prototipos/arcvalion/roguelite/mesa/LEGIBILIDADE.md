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

## O que mudou

| Onde | Antes | Agora |
|---|---|---|
| Texto do efeito da carta escolhida | 5 a 8 px (era a letra da própria imagem) | 16 ou 17 px, em letra de verdade, por cima da caixa de texto da carta. 15 px se o texto passa de 120 letras, 14 px só acima de 190 em tela baixa |
| Carta escolhida | 1,5 vez o tamanho | cresce até 72% da largura da tela ou metade da altura |
| Rótulos e textos pequenos | 7,5 a 11,5 px | 12 px no mínimo |
| Textos de 12 a 13,5 px | | 13 e 14 px |
| Textos de 14 a 15,5 px | | +1 px (até 16) |
| Texto da carta nova oferecida | 14 px | 16 px |

O Espólio encaixado na carta aparece no mesmo painel de leitura, em verde, embaixo do efeito.

## O que ainda é pequeno

- **Carta na mão sem tocar:** continua sendo a imagem reduzida. O custo e os ícones se leem; o texto do efeito, não. É preciso tocar na carta.
- **Carta do Vulto na mesa:** a Vida, o Ataque e as barras se leem (são desenhados pelo jogo). O texto da habilidade só se lê tocando no Vulto.
- **Cartas na vitrine do Mascate e nos prêmios:** a imagem é pequena; o efeito aparece em 16 px embaixo ao tocar.

## Próximo passo sugerido

Uma opção "Letra grande" nas Opções, como recomendam as diretrizes de jogos (o jogador escolhe). Ainda não foi feita.
