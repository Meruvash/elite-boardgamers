# Combo e energia: o Embalo e os Vultos de Brasa (04/12/2026)

## O pedido do editor
- Vencer um Vulto já devolve a carta para a mão, mas com só 3 de energia por turno ela não dá para ser jogada.
- O jogador precisa conseguir encadear cartas e gerar energia, passando de 3, para às vezes limpar a estrada inteira num turno só.
- Meta: cerca de **10%** de chance de limpar tudo num turno.
- Cerca de **4%** dos Vultos devem dar energia extra e voltar como carta.

## O que pesquisamos (fontes consultadas em 04/12/2026)
- **Vampire Crawlers** (poncle): o combo nasce de jogar as cartas em ordem crescente de custo (0, 1, 2…). Cartas curingas, sem custo, mantêm a corrente. Sem energia, o combo acaba cedo. Fontes: [Destructoid](https://www.destructoid.com/how-does-the-combo-system-works-in-vampire-crawlers/), [The Outerhaven](https://www.theouterhaven.net/how-combos-work-vampire-crawlers/), [Critical Hits](https://criticalhits.com.br/dicas/vampire-crawlers-como-funciona-o-sistema-de-combo/).
- **Dominion** (Donald X. Vaccarino): o "motor" de combos tem três peças.
  - Cartas de +Ações ("vilas"), que deixam jogar mais cartas.
  - Cartas de compra.
  - Uma recompensa no fim da corrente.

  A regra prática: uma vila para cada carta que gasta a ação. Fontes: [DominionStrategy Wiki, Engine](https://wiki.dominionstrategy.com/index.php/Engine), [Village](https://wiki.dominionstrategy.com/index.php/Village), [+Actions/+Cards](https://dominionstrategy.com/2011/03/07/actionscards/).
- **Slay the Spire** (Mega Crit): a corrente infinita só acontece quando as cartas devolvem a energia que custam, ou custam 0 e compram outra. A sequência cortou várias correntes infinitas no primeiro ajuste de equilíbrio. Lição: devolver energia é forte e precisa de teto ou condição. Fontes: [wiki, Infinite Combo](https://slay-the-spire.fandom.com/wiki/Infinite_Combo), [PC Gamer](https://www.pcgamer.com/watch-a-two-card-deck-lay-waist-to-slay-the-spires-bosses-with-an-infinite-combo), [PCGamesN](https://www.pcgamesn.com/slay-the-spire-2/patch-notes-infinites-nerfed).
- **Balatro** (LocalThunk): o prazer vem da escala multiplicativa, quando um bônus se soma a outro e o número explode. Fontes: [Super Jump](https://www.superjumpmagazine.com/getting-to-the-heart-of-the-cards-of-balatro), [análise de design](https://saschb2b.github.io/game-mechanics/games/balatro/design-tensions).

## A regra
1. **Embalo:** a cada 2 Vultos vencidos no mesmo turno, +1 de energia (na 2ª vitória, na 4ª, e assim por diante).
   - Na tela aparece "Embalo 1/2" e "2/2".
   - É a "vila" do Dominion vinda da própria luta: vencer paga a próxima carta.
2. **Vulto de Brasa:** 4% dos Vultos entram com uma brasa acesa e o selo "BRASA +1". Vencê-lo dá:
   - +1 de energia;
   - a carta volta para a mão pronta, com custo 0 naquele turno.
3. **Sem teto de 3:** a energia passa de 3, até 12. A orbe brilha e ganha bolinhas extras.
4. Continuam valendo o Combo (+1 por carta já jogada, até +2), Fôlego (+1 ação) e Hora da Coragem (Combo sem teto).

## Medição (simulador, robô que joga a melhor chance; não é um jogador humano)
Turnos da Descida com **3 Vultos ou mais** na mesa, em que o robô limpou tudo, em 3 lotes de 600 lutas:

| Regra | Turnos limpos |
| --- | --- |
| Antes (sem Embalo nem Brasa) | 4,4% a 5,8% |
| Só a Brasa (4%) | cerca de 9% |
| Embalo a cada 3 + Brasa | 5% a 7% |
| **Embalo a cada 2 + Brasa (a escolhida)** | **15,7% a 17,4%** |
| +1 de energia a cada vitória | cerca de 41% (forte demais) |

Um jogador que planeja deve passar um pouco desses números. Se ficar fácil demais, o ajuste está em `REGRAS.ritmo` (`embaloCada`, `brasaChance`, `brasaAcao`, `acoesMax`).

## O Elo: combo por ícones (04/12/2026)
**O problema do playtest:** a energia nunca passava de 3 e quase não havia combo. O pedido: um combo que exija escolher as cartas certas, com limite.

**O que pesquisamos (fontes consultadas em 04/12/2026):**
- **Star Realms, habilidade de aliado:** a carta ganha um bônus quando há outra da mesma facção em jogo; cada habilidade só vale 1 vez por turno. Fontes: [FAQ oficial](https://www.starrealms.com/?p=50), [regras (rulespal)](https://rulespal.com/star-realms/rulebook).
- **Dominion, as "vilas":** cartas com +Ações deixam encadear outras cartas, mas só funcionam se o baralho for montado para isso. Fontes: [Village](https://wiki.dominionstrategy.com/index.php/Village), [Terminal draw](https://wiki.dominionstrategy.com/index.php/Terminal_draw).
- **Hearthstone, a palavra-chave Combo:** a carta fica mais forte se outra carta já foi jogada no turno. Fontes: [Keywords](https://hearthstone.wiki.gg/wiki/Keywords), [Rogue (Liquipedia)](https://liquipedia.net/hearthstone/Rogue).
- **Balatro:** a graça está em escolher quais cartas juntar e em ver os números subindo. Fontes: [PC Gamer](https://www.pcgamer.com/balatro-tips/), [GameSpot](https://GameSpot.com/reviews/balatro-review-one-more-blind/1900-6418192/).

Usamos só as ideias de gênero. O Elo usa os ícones que já estão impressos nas cartas do Arcvalion.

**A regra:**
- **Elo:** a carta que tem um ícone em comum com a carta jogada logo antes custa 1 a menos. Os ícones são Espada, Confiança, Valor e Urgência.
- **Limite:** cada ícone só faz elo 1 vez por turno. Para seguir a corrente, é preciso trocar de ícone. As cartas com 2 ou 3 ícones são as pontes.
- **Corrente:** os 4 elos no mesmo turno dão +1 de energia e 1 carta.
- Carta que já custa 0 não gasta o elo, mas passa o ícone adiante.

**Na tela:** a carta com elo brilha em verde e mostra "ELO: custa X". A barra da Corrente mostra os 4 ícones: aceso é o que já fez elo, com anel é o que a próxima carta precisa ter. Tocar na barra abre a explicação.

**Medição (robô, que não procura os elos de propósito):**

| | Cartas por turno | Turnos com 4 cartas ou mais |
| --- | --- | --- |
| Sem o Elo | 3,3 | 38% |
| Com o Elo | 4,0 | 56% |

**Para compensar,** os chefes ficaram mais duros. Eles revidam com o Ataque inteiro e ganham Ira (o nome evita confusão com as cartas Fúria Crescente e Fúria do Sangue): +1 de Ataque a cada 2 turnos na mesa.

Descidas completas: sem Legado, 1%; metade, 7%; Legado completo, cerca de 51%.

### Revisão do Elo (04/12/2026, playtest do autor)
O autor só conseguia fazer 1 elo por turno. Com "cada ícone só 1 vez", uma sequência de Espadas parava no segundo golpe.
- **Agora:** o mesmo ícone pode encadear de novo, até **3 elos por turno**. A carta com elo passa os ícones dela para a próxima.
- **Corrente:** fechar os 3 elos dá +1 carta (não dá mais energia).
- **Na tela:** a barra mostra os ícones que a próxima carta precisa ter e a contagem "Elo N/3". A carta com elo brilha em verde, sem texto.
- **Exemplo testado:** Golpe de Guarda (custa 1) → Carroças (elo, custa 0) → Golpe de Guarda (elo, custa 0) → Investida (elo, custa 1). São 4 cartas num turno de 3 de energia, e ainda sobra energia.
- **A rolagem de dados** voltou ao tempo antigo, mais rápido (pedido do autor). O texto do resultado continua dizendo o que saiu.
- **Para segurar a meta de 35%,** a Ira de todo turno voltou a valer nas Profundezas 4 e 5. Com o Legado completo, o robô fecha 38% das Descidas.

## A Escada: combo pelo número de custo (04/12/2026)
**O pedido do autor:** pesquisar o Vampire Crawlers e usar o número de custo das cartas para combar, inclusive com cartas de Palavra. O Elo e a Escada valem juntos.

**O que pesquisamos (fontes consultadas em 04/12/2026):**
- O Vampire Crawlers (poncle, lançado em 21/04/2026) faz o combo pela ordem de custo de mana. Jogando 0 → 1 → 2 → 3, cada carta multiplica a próxima.
  - Custo igual não quebra a corrente.
  - Os Curingas (custo "W") entram em qualquer ponto.
  - Fontes: [Wikipédia](https://en.wikipedia.org/wiki/Vampire_Crawlers), [guia da TurboTurn (games.gg, 22/04/2026)](https://games.gg/vampire-crawlers-the-turbo-wildcard-from-vampire-survivors/guides/vampire-crawlers-turboturn-guide/), [review da GameBrief](https://www.gamebrief.net/blog/vampire-crawlers-review).
- Os multiplicadores exatos vêm de um guia de fã e não fecham entre si. Usamos só a ideia de gênero; os números são do Arcvalion.

**A regra:**
- Vale o custo **impresso** na carta. O desconto do Elo não muda o degrau, então os dois combos somam.
- **Custo maior** que a carta anterior sobe 1 degrau. **Custo igual** mantém o degrau. **Custo menor** recomeça a escada. O máximo é 3 degraus.
- Cada carta ganha **+1 por degrau**:
  - Espada: +1 de dano por degrau.
  - Palavra: +1 ícone que falta (como a Estrela) por degrau.
  - Cartas de efeito sobem a escada, mas não ganham bônus.

**Na tela:** a carta que vai subir a escada brilha em **branco**, sem selo nem texto (pedido do autor). O Elo brilha em verde. A barra mostra "Escada ▲N" ao lado do Elo. A explicação abre ao tocar na barra.

**Exemplo testado:** Bolsa de Viagem (0) → Palavra Mansa (1, +1 ícone) → Proposta Selada (2, +2 ícones).

**Medição rápida (o robô não planeja a ordem):** com o Legado completo, 37%. Uma pessoa que usa a Escada de propósito deve ganhar mais. Se ficar fácil demais no teste do autor, a primeira alavanca é a Ira.

**Cartas Curinga:** ainda não existem. São uma ideia para depois: entram em qualquer degrau e viram prêmio de baú ou da Fenda.
