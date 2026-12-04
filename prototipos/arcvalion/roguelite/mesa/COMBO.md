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
