# Risco, recompensa e o Legado (04/12/2026)

> **Diretriz do autor (04/12/2026): com todas as melhorias do Acampamento (Densidade 0), a Descida completa deve ficar perto de 35%.** É o ponto de equilíbrio do jogo. Toda mudança de regra ou de números deve ser medida no simulador contra esta meta (`node mem.js`, legado completo, 600 Descidas).

## O pedido do editor
Um jogo difícil, com risco e recompensa altos, que dá vontade de tentar de novo. Quem morre precisa voltar mais forte: a morte tem que ajudar o jogador a evoluir. É o elemento roguelite.

## O que pesquisamos (fontes consultadas em 04/12/2026)
- **Hades** (Supergiant):
  - Ao morrer, o jogador perde as bênçãos e as moedas da tentativa, mas guarda a Escuridão.
  - A Escuridão compra melhorias permanentes no Espelho da Noite. Uma delas faz o personagem voltar da morte com metade da vida.
  - Depois de vencer, o Pacto de Punição deixa o jogador somar dificuldade ("Calor") em troca de prêmios maiores.

  Fontes: [Twinfinite, melhorias permanentes](https://twinfinite.net/guides/hades-permanent-upgrades-unlocks/), [Prima, Espelho da Noite](https://primagames.com/gaming/hades-guide-mirror-of-night-upgrades-fated-list-of-prophecies), [RPG Site, Pacto de Punição](https://rpgsite.net/feature/10287-hades-pact-of-punishment-heat-modifiers-and-how-to-maximize-your-rewards), [Hades Wiki, Heat](https://hades.fandom.com/wiki/Heat).
- **Rogue Legacy** (Cellar Door Games):
  - O ouro vira melhorias da casa (vida, mana, classes), herdadas pelo próximo personagem.
  - No segundo jogo, cada compra encarece todas as outras.
  - A crítica: quando a melhoria permanente é o único caminho, o jogador passa a jogar pelas tentativas futuras.

  Fontes: [Game Wisdom](https://game-wisdom.com/analysis/rogue-legacy-genealogical-rogue-like), [GamesRadar](https://www.gamesradar.com/au/rogue-legacy-review/), [Digital Trends](https://digitaltrends.com/gaming/rogue-legacy-2-beginners-guide).
- **O cuidado:** se o poder permanente for grande demais, a vitória deixa de parecer conquistada ("só venci por causa das melhorias"). O desafio por escolha, como o Calor de Hades, devolve o mérito. Fontes: [Bugnet, meta progressão](https://bugnet.io/blog/how-to-design-a-roguelite-meta-progression), [Game Developer, armadilhas do meta jogo](https://www.gamedeveloper.com/design/the-pitfalls-of-meta-game-design).

Usamos só ideias de gênero. Os nomes, o tema e os números são do Arcvalion.

## O risco: o Revide
- **Revide:** todo Vulto que você atacou e que continua de pé bate em você no fim do turno, com o Ataque dele menos 1 (mínimo 1).
  - Na carta aparece **REVIDA −X**.
  - A tela do fim do turno avisa antes ("vai revidar") e mostra depois ("revidou").
- **Guarda:** as cartas que dão Defesa ao bairro (Carroças, Escudo da Muralha, Escudo Erguido) também dão Guarda, que segura o revide daquele turno.
- **O chefe com a guarda aberta** bate em você com o Ataque inteiro, em vez de devastar um bairro.

## A recompensa: Memórias e o Acampamento
**Memórias:** toda Descida rende Memórias, vencendo ou caindo.

| De onde vêm | Quanto |
| --- | --- |
| Por descer | 5 |
| Cada Vulto vencido | 1 |
| Cada luta vencida | 2 |
| Cada elite | 5 |
| Cada chefe | 12 (mais 6 se foi convertido na Audiência) |
| Cada Fenda | 4 |
| A Névoa desvendada | 1 a cada 10% ao chegar a cada chefe |
| Descida completa | 20 |

A soma é multiplicada pela Densidade da Névoa.

**Acampamento:** as Memórias viram melhorias permanentes, e cada nível custa mais.

| Melhoria | Efeito por nível | Custos |
| --- | --- | --- |
| Coração Endurecido | +2 de Vida máxima | 8, 16, 28, 44, 64, 88, 115, 145 |
| Bolsa Herdada | +4 de Crédito no começo | 5, 12, 22 |
| Lanterna Maior | +2 de Óleo no começo e no máximo | 6, 14, 26 |
| Nomes Lembrados | +1 Aliado no começo | 12, 28, 50 |
| Escudo Velho | +1 de Guarda em todo turno | 18, 45, 85 |
| Primeira Faísca | +1 de energia no 1º turno de cada luta | 20, 50, 95 |
| Brasa Viva | +2% de Vultos de Brasa | 15, 35, 60 |
| Carta Herdada | começa com 1 carta rara sorteada | 30 |
| A Última Lanterna | 1 vez por Descida, ao cair, levanta com metade da Vida | 70 |

Tudo somado custa 1.206 Memórias, cerca de 13 a 15 Descidas (revisto com as 5 Profundezas; ver DESCIDA.md).

## O desafio por escolha: a Densidade da Névoa
Cada nível se libera vencendo a Descida no nível anterior e soma os efeitos dos de baixo:

| Nível | O que muda | Memórias |
| --- | --- | --- |
| 0. Névoa rala | normal | ×1 |
| 1. Névoa densa | Vultos com +1 de Ataque | ×1,5 |
| 2. Névoa sufocante | chefes com +5 de Vida, e o revide bate +1 | ×2 |
| 3. Coração da Névoa | Vultos chegam com +1 de Fortificação; −3 de Óleo e −2 de Vida máxima | ×2,5 |

## Medição (simulador, 150 Descidas por linha; o robô joga pior que uma pessoa)

| Situação | Descidas completas | Memórias por Descida |
| --- | --- | --- |
| Antes do Revide | 42% | — |
| Com Revide, sem Legado (a 1ª Descida) | 4% a 5% | cerca de 37 |
| Com metade do Legado | 35% | cerca de 78 |
| Com o Legado completo, Densidade 0 | 91% | cerca de 116 |
| Legado completo, Densidade 1 | 76% | 161 |
| Legado completo, Densidade 2 | 65% | 198 |
| Legado completo, Densidade 3 | 15% | 135 |

O Legado é guardado no navegador do aparelho (`localStorage`, chave `arc_legado`). Limpar os dados do navegador apaga o Legado.
