# Jornada: o roguelite por cima do Teste 1 solo

**Status: PROPOSTA, para o editor aprovar.** Nada disto está no `SISTEMA_DO_JOGO.md`. Cada partida usa as regras do Teste 1 sem mudança (`motor_mesa.js`). A Jornada só costura as partidas umas nas outras (`jornada.js`).

A decisão é do editor (03/12/2026): "o solo do jogo de mesa com o roguelite por cima. As mesmas regras, mas em várias partidas seguidas, com mapa de encontros e prêmios entre elas: melhorias, Ofícios, cartas novas."

## As regras propostas

1. **3 Trechos.** Cada Trecho é uma partida inteira do Teste 1. Perder um Trecho encerra a Jornada.
2. **A dificuldade sobe.** Os níveis são os do solo no `SISTEMA_DO_JOGO.md`:

   | Trecho | Nome | Nível | Vultos por Explorar |
   |---|---|---|---|
   | 1 | O Cerco Começa | do kit | 2 só nas 2 últimas rodadas do Relógio |
   | 2 | As Ondas Engrossam | Aprendiz | 2 a partir da 3ª rodada |
   | 3 | O Rei Desperto | Normal | 2 a partir da 2ª rodada |

   A cidade não muda de um Trecho para outro. As cartas de Invasão só citam Celeiro, Mercado, Forja e Muralha, então trocar os Distritos exigiria cartas de Invasão novas (fica para a sessão das cartas).
3. **O que passa de um Trecho para o outro:**
   - o baralho, com as melhorias encaixadas;
   - os Ofícios recrutados durante a partida;
   - o Crédito.

   Voltam ao começo: Vida, Vigília, Esperança, Suspeita, a cidade e o Relógio.
4. **A Mochila.** Antes de cada Trecho, você escolhe 10 cartas do seu baralho. O resto fica na Carroça e pode voltar num Trecho seguinte.
5. **O mapa entre os Trechos:** são 2 passos, com 3 paradas sorteadas em cada um, e você escolhe 1 parada por passo.
   - **Ferreiro:** escolha 1 de 3 melhorias e encaixe de graça numa carta.
   - **Guilda:** escolha 1 de 2 Ofícios que você ainda não tem. A carta entra no baralho, com o Vulto dela no verso.
   - **Mercado da Estrada:** 4 melhorias pelo preço de tabela, pagas com o Crédito. Pode comprar quantas puder.
   - **Taverna:** +3 de Crédito.
   - **Poço Fundo:** tire 1 carta do baralho para sempre (o Vício, por exemplo). O baralho não fica com menos de 8 cartas.
6. **Placar da Jornada:** o Prestígio de cada Trecho, menos a Suspeita acima de 2 daquele Trecho, mais o Crédito final dividido por 2.

## Por que a Mochila (números do robô, 03/12/2026)

O robô é guloso e joga mal. Os números servem para comparar as regras entre si, não para dizer quanto um jogador vence.

Primeiro testei levar o baralho inteiro de um Trecho para o outro. O baralho crescia e o jogo piorava: com mais cartas, as Brumas demoram mais a esvaziar e a Vigília sobe mais devagar. Entre os 111 casos em que o robô venceu o Trecho 1:

| Trecho 2 (Aprendiz), vitórias do robô | |
|---|---|
| Baralho novo do kit | 14% |
| Baralho inteiro do Trecho 1 | 3% |
| Baralho inteiro + Vigília mantida | 19% |
| **Mochila de 10 (a proposta)** | **41%** |
| Mochila de 10 + Vigília mantida | 60% |

Escolhi a Mochila sem manter a Vigília. Assim os prêmios ajudam, a escolha das cartas vira decisão de verdade, e a Jornada continua difícil.

**A Jornada inteira:** `node mesa/simular_jornada.js 500 dados`.

| Estilo | Venceu 0 / 1 / 2 / 3 Trechos | Jornada completa |
|---|---|---|
| Dados | 354 / 92 / 37 / 17 | 3,4% |
| Firme | 335 / 98 / 44 / 23 | 4,6% |

Partidas avulsas: `node mesa/simular_mesa.js 500 dados`. As do kit dão 27%; com o nível Aprendiz o robô vence 19%, e com o Normal, 14%.

## Correção de regra no motor, achada pelo teste da Jornada

A carta de Esperança **Sino ao Longe** pode ser revelada no meio do Devastar, porque o Distrito que aguenta dá +1 de Esperança. Quando isso acontecia, a onda voltava para a Muralha e, mesmo assim, os Vultos dela acampavam: o mesmo Vulto ficava em dois lugares.

Agora, se o Sino devolve a onda, ela não acampa. Os números do robô não mudaram (27% e 28%).
