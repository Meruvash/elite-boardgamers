# Arcvalion: clareza das animações e beleza (pesquisa de 05/12/2026)

Pedido do autor: todo mundo que joga precisa entender exatamente o que está fazendo e o que foi feito, só pelas animações, sem ler o registro.

## O maior problema de clareza hoje

O turno dos Vultos aparece num **painel de texto** (`#invasao`, a lista "o que aconteceu"), e não como movimento na mesa. Por baixo do painel, a mesa já mudou: Vultos andaram, bairros perderam vida, chegaram Vultos novos. O jogador lê a frase, mas não vê quem fez o quê.

Em todos os jogos de referência, esse momento é onde a clareza se decide. Justin Ma, de Into the Breach, conta que dano espalhado pela tela era claro para quem fez o jogo e não para quem joga: faltava ver "who was doing what". A **Etapa 3** passa a ser o turno dos Vultos tocado na mesa, um de cada vez. O painel continua como resumo no fim.

## As regras de clareza (da mais para a menos importante)

| # | Regra | Como o mercado faz | No Arcvalion |
|---|---|---|---|
| 1 | **O motor calcula, a tela toca os eventos um de cada vez** | Into the Breach: as regras rodam e devolvem uma lista ordenada de eventos; a tela toca um, espera, toca o próximo | O `M.fimDoTurno(P)` já devolve a lista de passos (`devastar`, `explorar`, `cai`, `chefe`…). Falta um "tocador" que anime cada passo na mesa antes do resumo. Nunca dois eventos importantes ao mesmo tempo |
| 2 | **Todo efeito sai de uma origem e chega a um alvo** | Hearthstone: os efeitos mostram de onde vêm e para onde vão, com formas grandes e simples | Espada: a carta voa até o Vulto (Etapa 1, feito). Ataque ao bairro: o Vulto avança até o bairro e o golpe sai dele. Status (Confuso, Ameaça): o ícone sai da carta e "carimba" o Vulto (escala 1,2 → 1) |
| 3 | **Ver a intenção com o alvo** | Slay the Spire: ícone de intenção com o número já modificado. Into the Breach: o alvo do ataque fica marcado no chão | A intenção já diz "⚔ 6 vs 🛡 4, Celeiro". Falta ligar ao bairro: o bairro-alvo ganha uma marca (contorno vermelho pulsando) e, ao tocar no Vulto, aparece uma linha tracejada até o bairro. Numerar a ordem (①②③) em que os Vultos vão agir |
| 4 | **Prévia antes de confirmar, igual ao resultado** | Into the Breach e o "Oracle's Eye" de Legends of Runeterra: mostram o resultado antes; com sorte no meio, mostram a faixa | A sessão do jogo já pôs o aviso em texto ("tira 3 a 5, 60%"). Complemento visual: na barra de vida do Vulto, um trecho fantasma piscando com o dano mínimo (cheio) e o máximo (tracejado); na Palavra, as barrinhas mostram o que vai encher |
| 5 | **A peça que causou o efeito pisca antes do número mudar** | Balatro: cada Coringa pula quando ativa e o total muda depois. Slay the Spire: o ícone do poder pisca | Elo, Escada, Corrente, Embalo, torres e melhorias: o ícone de origem pulsa (1 → 1,25 → 1 em 150 ms), e só então o número muda |
| 6 | **O dado ensina a regra** | Balatro monta a pontuação passo a passo. Dicey Dungeons mostra a exigência de cada espaço | Hoje os d20 caem e os que contam acendem. Melhorar: os que não contam ficam cinza e encolhem para 0,9; sobre cada dado que conta aparece "+1"; os "+1" voam e somam num total; o total vai até o Vulto como golpe |
| 7 | **Uma cor para cada significado, sempre** | Balatro: azul = fichas, vermelho = multiplicador, dourado = dinheiro | Vermelho-carmesim = Espada e dano; azul-safira = Palavra; verde = cura e defesa do bairro; dourado = recursos; roxo = Névoa e chefe (o mesmo código dos "símbolos de clareza" da sessão de arte). Número que subiu por bônus em verde, que caiu por penalidade em vermelho. Cor sempre acompanhada de forma (ícone) |
| 8 | **Número de estado muda no lugar; número de evento flutua** | Slay the Spire e Balatro | Vida, energia e pilhas mudam no lugar e pulsam (Etapa 2, feito). Dano e ganho flutuam saindo do alvo (Etapa 1, feito). Barra com fantasma (feito no laboratório) |
| 9 | **Escurecer o que não importa durante a resolução** | Marvel Snap destaca quem revela; vários jogos táticos escurecem o resto | No turno dos Vultos, cada um que age fica aceso com o bairro-alvo, e o resto da mesa escurece a 50% |
| 10 | **Antecipação, ação e reação** | "Juice it or lose it", Nijman, Lin et al. (arXiv 2208.06155): hit-stop de 2 a 3 quadros no golpe leve, até ~12 no crítico | Vulto recua 6 px (120 ms) antes de atacar, avança, hit-stop de 50 ms no comum e 150 ms no crítico, depois o tremor e o número |
| 11 | **Explicar com animação curta, não com texto** | Into the Breach: os tooltips animados foram, nas palavras de Ma, "mil vezes" mais eficazes que a descrição | Ao segurar uma carta, além da leitura, um loop de 1,5 s numa miniatura da mesa mostra o efeito (ex.: Palavra → ícones voando para as barras). Fica para a Etapa 5 |
| 12 | **Rápido sem perder a ordem** | Slay the Spire: Fast Mode. Balatro: 0,5× a 4× | Modo rápido corta as durações pela metade sem juntar etapas. Tocar na tela pula só o evento atual, não a fila inteira |
| 13 | **Acessível** | WCAG 1.4.11: ícones com contraste de pelo menos 3:1 | Com "reduzir movimento": troca voo e tremor por brilho e fade. Texto flutuante nunca pequeno (mínimo de 30 px no celular) |

**Erros a evitar:**
- dois eventos importantes juntos;
- prévia que mente ou que mostra um número só quando há dado;
- número que muda sem mostrar a causa;
- a mesma cor com dois sentidos;
- vinheta de tela cheia em todo golpe (o Hearthstone evitou por parecer "pesado");
- hit-stop em todo toque;
- botão de pular que esconde o que aconteceu;
- partícula fina que some na tela pequena.

## Beleza: o que deixa o jogo mais bonito sem mudar a arte

Ordem de prioridade, com o custo no iPhone:

1. **Luz dos braseiros e lanternas tremulando** (baixo/médio): manchas de luz quente (`radial-gradient`, `mix-blend-mode: screen`) sobre o tabuleiro, animando só `opacity` e `scale` em ritmos diferentes. É a lore em imagem: a luz segura a Névoa. No máximo 4 a 6 luzes por tela.
2. **Vinheta roxa fixa nas bordas** (baixo): um pseudo-elemento estático. A Névoa "aperta" a mesa.
3. **Névoa em 2 ou 3 camadas com paralaxe** (baixo): textura de névoa já desfocada (ruído CC0), rolando em velocidades de 35 a 90 s. Sem `filter: blur` ao vivo. Perto das luzes, a névoa fica mais rala.
4. **Brilho de "jogável" nas cartas** (baixo): contorno âmbar pulsando só na opacidade (nunca animar o `box-shadow`), nas cartas que dá para pagar. As que não dá ficam acinzentadas, sem animação.
5. **Sombra que acompanha a altura da carta** (baixo): ao erguer a carta, a sombra se afasta, cresce e clareia (Hearthstone, Runeterra).
6. **Vultos vivos** (baixo): respiração (feita no laboratório), balanço lento de ±0,6° em ritmo diferente, olhos com brilho roxo e sombra embaixo.
7. **Entrada dos Vultos saindo da Névoa** (baixo): sobe 40 px com um sopro de névoa (700 ms). **Chefe:** faixas de cinema e o nome em Cinzel dourado, com 1,8 s de pausa.
8. **Transição do mapa para a luta em "íris de névoa"** (médio): a névoa fecha sobre o mapa e abre na mesa.
9. **Texto dourado premium nos títulos e números** (baixo): gradiente dourado com contorno escuro, números em `tabular-nums`.
10. **Botões com mola** (baixo): afundam para 0,96 ao tocar e voltam passando um pouco (1,04).
11. **Reflexo holográfico nas raras** (médio, só na carta em foco): gradiente que acompanha o dedo, escrito do zero (o pokemon-cards-css é GPL).
12. **Grão de filme e gradação de cor** (baixo): PNG de ruído rolando em passos (como o grained.js, MIT) e um `filter: saturate(1.1) contrast(1.05)` fixo. Nunca usar `feTurbulence` ao vivo: o bug 287982 do WebKit deixa o Safari lento.
13. **Fundo vivo em shader** (médio, opcional, com botão para desligar): ruído roxo em baixa resolução, a 30 fps, como o fundo do Balatro.

**Safari no iPhone:**
- As propriedades separadas `translate`, `rotate` e `scale` funcionam desde o Safari 14.1. O `@property`, desde o 16.4.
- Evitar `backdrop-filter` na luta: teve regressões no iOS 18 e no 26.2.
- Não animar `filter: blur` nem `box-shadow`.
- `will-change` só durante a interação.
- Um canvas só, com DPR de no máximo 2.

## Fontes principais

- Justin Ma, interface de Into the Breach: https://gamedeveloper.com/design/-i-into-the-breach-i-dev-on-ui-design-sacrifice-cool-ideas-for-the-sake-of-clarity-every-time-
- Prévia em cópia do tabuleiro e eventos em fila: https://forum.godotengine.org/t/into-the-breach-style-tactics-in-gdscript-rules-as-events-previews-on-a-cloned-board-and-attacks-that-move-when-pushed/146380
- Devlog de Catachasm (prévia que confunde): https://unbreaded.itch.io/catachasm/devlog/724716/how-i-made-my-game-easier-to-understand
- Efeitos visuais do Hearthstone: https://hearthstone.blizzard.com/en-us/blog/22552047
- Análise de Balatro: https://blakecrosley.com/guides/design/balatro
- Oracle's Eye: https://support.riotgames.com/en-us/legends-of-runeterra/gameplay/oracle-s-eye
- Dicey Dungeons: https://gamedeveloper.com/design/witch-craft-how-i-dicey-dungeons-i-balances-chance-and-predictability
- Hit-stop: https://arxiv.org/abs/2208.06155
- WCAG 1.4.11: https://www.w3.org/WAI/WCAG21/Understanding/non-text-contrast.html
- WebKit no Safari 16.4: https://webkit.org/blog/13966/webkit-features-in-safari-16-4/
- Bug do `feTurbulence` no WebKit: https://bugs.webkit.org/show_bug.cgi?id=287982
- grained.js (MIT): https://github.com/sarathsaleem/grained
