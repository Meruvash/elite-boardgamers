# Risco, recompensa e o Legado (04/12/2026)

> **Diretriz do autor (revista em 04/12/2026):**
> - maximizar todo o Acampamento leva **cerca de 200 Descidas**;
> - **com tudo no máximo, a chance de vencer o Rei-Cinza fica perto de 40%, e esse é o teto.**
>
> A diretriz anterior (35% com as melhorias antigas) foi substituída por esta.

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


## O Acampamento 2.0 (04/12/2026)
**O pedido do autor:** usar as mecânicas de progressão do Hades no Acampamento. Maximizar tudo deve levar cerca de 200 partidas e, com tudo no máximo, vencer o último chefe deve ficar perto de 40%, no máximo.

**O que pesquisamos (fontes consultadas em 04/12/2026):**
- **Espelho da Noite:** talentos comprados com Escuridão, cada um com uma versão alternativa.
  - Os talentos se abrem em pares com Chaves Ctônicas: 5, 10, 20 e 30.
  - Refazer tudo custa 1 Chave e devolve a Escuridão.
  - Fontes: [Fextralife](https://hades.wiki.fextralife.com/Mirror+of+the+Night), [Prima](https://primagames.com/gaming/hades-guide-mirror-of-night-upgrades-fated-list-of-prophecies), [GameSkinny](https://www.gameskinny.com/tips/how-to-reset-the-mirror-of-night-in-hades/), [Chave Ctônica](https://hades.fandom.com/wiki/Chthonic_Key).
- **Néctar e Lembranças:** presentear personagens rende Lembranças; você equipa uma por tentativa. Fonte: [RPG Site](https://www.rpgsite.net/feature/10266-hades-nectar-guide-who-to-gift-nectar-to-for-keepsakes).
- **Sangue de Titã:** vem dos chefes e abre os Aspectos das armas, 4 por arma, com níveis. Fonte: [Prima, itens](https://primagames.com/gaming/hades-items-guide-nectars-keys-ambrosia-titan-blood-and-more/2).
- **Gemas e o Empreiteiro:** reformam a casa com melhorias de jogo. Fonte: [Prima, Empreiteiro](https://primagames.com/gaming/hades-guide-house-of-hades-house-contractor-upgrades/2).
- **Profecias:** objetivos que pagam as moedas raras. Fonte: [TheGamer](https://www.thegamer.com/hades-best-rewards-fated-list-minor-prophecies/).

Usamos só as ideias de gênero. Os nomes, o tema e os números são do Arcvalion.

**As moedas e o que compram:**

| Moeda | De onde vem | O que compra |
| --- | --- | --- |
| Memórias | toda Descida | Fogueira dos Nomes; também entra nas Obras, nas Lembranças e nos Aspectos |
| Chaves de Ferro | 1 por chefe vencido ou convencido; Profecias | abrir as fileiras 2 (10 Chaves) e 3 (30), abrir cada versão alternativa (12), refazer a Fogueira (1), subir Lembranças (8 e 20) |
| Pedras da Névoa | 3 por Fenda, 1 por Elite, 1 por prêmio de Névoa desvendada; Profecias | as Obras do Acampamento |
| Cinza Fria | 3 por vitória sobre o Rei-Cinza, 5 se ele for convencido; Profecias | os Aspectos do baralho (3, 6, 9, 12 e 15 por nível) |

**A Fogueira dos Nomes** (cada talento tem uma versão alternativa; os níveis comprados valem para a versão escolhida):

| Talento | Versão alternativa | Níveis |
| --- | --- | --- |
| Coração Endurecido: +1 de Vida máxima por nível | Fôlego: +1 de Vida por luta vencida | 10 |
| Bolsa Herdada: +4 de Crédito | Faro do Mascate: cartas 1 mais baratas | 5 |
| Lanterna Maior: +2 de Óleo | Pés Leves: +1 passo grátis por Profundeza | 5 |
| Nomes Lembrados: +1 Aliado | Voz Firme: o chefe resiste 1 a menos na Audiência | 5 |
| Escudo Velho: +1 de Guarda por turno | Pele Grossa: o revide dos Vultos bate 1 a menos | 3 |
| Primeira Faísca: +1 de energia no 1º turno | Mão Cheia: +1 carta na 1ª mão | 3 |
| Brasa Viva: +2% de Vultos de Brasa | Elo Longo: +1 Elo por turno | 5 |
| Carta Herdada: 1 carta rara | Baralho Enxuto: começa sem 1 carta fraca | 2 |
| A Última Lanterna | (não tem) | 1 |

**Lembranças:** cada chefe convencido na Audiência deixa uma. Você leva 1 por Descida e tem o poder daquele chefe desde o começo.
- Nível 2: +1 Aliado. Nível 3: +2 de Vida máxima.
- O cinto verde, como Lembrança, segura a queda só 1 vez por Descida.
- A Lembrança do Rei-Cinza (a coroa) dá +6 de Crédito e +1 Aliado.

**Obras:**
- Mesa de Mapas: +1 carta para escolher nos prêmios.
- Poço de Água Limpa: o Santuário cura +2, até 3 níveis.
- Barraca do Mascate: +1 carta à venda, até 2 níveis.
- Prensa de Óleo: +1 de Óleo por luta, até 2 níveis.
- Tocheiro: 1 Clarear grátis por Profundeza.
- Mapa dos Esconderijos: +1 Fenda por Profundeza.

**Aspectos (leve 1 por Descida):**
- Espadachim: +1 de dano na 1ª Espada de cada turno; +2 no nível 3, +3 no nível 5.
- Negociante: o mesmo, em ícones na 1ª Palavra de cada turno.
- Mascate: +2 de Crédito por luta, por nível.

**Profecias:** 22 objetivos, como convencer cada chefe, vencer com cada Aspecto e vencer em cada Densidade.

**As contas dos 200 partidas:**
- Tudo somado custa cerca de 18 mil Memórias, 360 Chaves, 530 Pedras e 135 Cinza Fria.
- O freio é a Cinza Fria, que só sai do Rei-Cinza (e de algumas Profecias). É ela que leva a progressão completa para perto de 200 Descidas.
- Sobram Memórias no fim: a Densidade da Névoa multiplica o ganho para quem quer acelerar.

**Os ajustes de dificuldade para o teto de 40%:**
- **Audiência:** votam no máximo 3 Aliados. O Rei-Cinza resiste 9. Convencer o Rei exige responder bem as três objeções.
- **Ira:** a cada 2 turnos para todos os chefes. O Rei-Cinza não tem Ira: as 3 fases são a fúria dele.
- **Profundeza 5:** sem Elite-criatura. O Rei-Cinza entra depois de 2 ondas.
- **Talentos:** os mais fortes ficaram com níveis menores. O Coração passou a dar +1 por nível, o Escudo e a Faísca vão até 3 níveis, e os Aspectos sobem de 2 em 2 níveis.

**Medição (robô; o autor avisou que o robô joga pior que uma pessoa):**

| Situação | Resultado |
| --- | --- |
| Tudo no máximo, respostas medianas na Audiência | cerca de 20% a 25% de Descidas completas |
| Melhorias antigas completas (meio do caminho) | cerca de 1% |
| Sem Legado | 0% |

O robô quase nunca vence o Rei-Cinza pela Espada, e uma pessoa joga melhor. A estimativa é que um jogador no máximo fique perto do teto de 40%. O teste do autor decide o ajuste fino.

**Quem já tinha Legado:** os níveis comprados continuam. O Coração Endurecido passa a dar +1 de Vida por nível, em vez de +2.


## As moedas caem durante a Descida (04/12/2026)
**O pedido do autor:** as moedas do Acampamento precisam aparecer e ser ganhas durante a partida, das mais frequentes às mais raras, para que toda derrota deixe o personagem mais forte.

| Moeda | Frequência | Como cai na Descida |
| --- | --- | --- |
| Memórias | toda sala | como antes, contadas no fim da Descida |
| Pedras da Névoa | frequente | +1 por luta vencida, +2 por baú, +3 por Elite, +3 por Fenda, +2 pelo prêmio de Névoa desvendada |
| Chaves de Ferro | média | +1 por Elite, +2 por chefe vencido, +1 a mais se ele foi convencido |
| Cinza Fria | rara | +1 por chefe convencido, +1 por chefe vencido da Profundeza 3 em diante, +3 pelo Rei-Cinza (+3 se convencido) |

**Na tela:**
- Embaixo da barra do mapa, a linha "Para o Acampamento" mostra o que a Descida já rendeu.
- O prêmio de cada luta, baú e Fenda diz o que caiu.
- A tela final soma tudo.
- **O que foi ganho fica com você mesmo se cair.**

**A renda medida (robô, 150 Descidas por linha; o autor respondendo mediano na Audiência):**

| Momento da progressão | Memórias | Pedras | Chaves | Cinza Fria |
| --- | --- | --- | --- | --- |
| Começo (nada comprado) | 82 | 11,7 | 4,6 | 1,35 |
| Meio | 121 | 17,1 | 7,5 | 2,5 |
| Fim (quase tudo) | 192 | 26,8 | 12,4 | 5,3 |

**Os custos foram recalibrados para cerca de 200 Descidas:**

| Moeda | Custo para maximizar tudo | Renda média por Descida | Descidas |
| --- | --- | --- | --- |
| Memórias | 25.165 | cerca de 130 | cerca de 194 |
| Pedras da Névoa | 3.440 | cerca de 18 | cerca de 191 |
| Chaves de Ferro | 1.560 | cerca de 8 | cerca de 195 |
| Cinza Fria | 594 | cerca de 3 | cerca de 198 |

Os novos custos:
- Fogueira: ×1,4.
- Obras: ×6,5 em Pedras e ×1,4 em Memórias.
- Fileiras da Fogueira: 40 e 120 Chaves. Cada versão alternativa: 50 Chaves.
- Lembranças: 35 e 90 Chaves, mais 210 e 560 Memórias.
- Aspectos: 13, 26, 40, 53 e 66 de Cinza Fria, mais Memórias.

As Profecias dão um pouco a mais e encurtam a conta em algumas Descidas.
