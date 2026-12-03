# Ritmo roguelite (variante só do jogo digital)

**Status: PROPOSTA.** Nada disto está no `SISTEMA_DO_JOGO.md`. Com a opção "Regras do kit" na tela inicial, o jogo é o Teste 1 sem mudança.

## Por que existe

O que o editor reclamou (03/12/2026):
- "Tem que ter carta disponível o tempo todo."
- "Não tem monstro brotando, você não adquire carta, não tem mana, não consegue combar."
- A referência é o Kinfire Delve e o Slay the Spire.

No Teste 1 havia quatro motivos para isso:
- a estrada começava vazia, e o primeiro Vulto só chegava na Invasão;
- a mão tinha 3 cartas;
- cada carta só podia ser jogada na sua fase (Rápida ou Lenta);
- o alcance (Aqui, Vizinho) deixava a maior parte dos Vultos fora de mão.

## As regras do Ritmo

1. **Monstros desde o começo.** A estrada começa com 2 ondas, uma na Muralha e uma no Campo, cada uma com 1 Vulto.
2. **Mão de 5.** A partida começa com 5 cartas, e a mão volta a 5 no fim de cada rodada, com cartas aleatórias do descarte. Se o descarte acabar, a compra vem das Brumas; Brumas vazias sobem a Vigília, como no kit.
3. **Energia.** As 3 ações da rodada aparecem numa esfera ao lado da mão. Cada carta gasta o seu custo.
4. **Joga quando quiser.** Qualquer carta vale antes ou depois da Invasão (a Rápida e a Lenta deixam de prender a fase).
5. **Ataca qualquer Vulto.** O alcance deixa de limitar: qualquer Vulto na mesa pode ser alvo. A Guarda do Rei-Cinza continua valendo.
6. **Combo.** Cada carta já jogada na rodada dá +1 na próxima tentativa (+1 de Espada, ou +1 no ícone de Palavra que falta), até +2. O Combo zera a cada rodada.
7. **Carta nova a cada vitória.** Vencer um Vulto oferece 1 de 3 Ofícios novos (escolha ou pule). A carta entra no descarte, com o seu Vulto no verso, como a recompensa de carta do Slay the Spire.

**Na tela:** toque numa carta e os monstros que ela alcança brilham. Toque no monstro, escolha o Reforço se quiser e role.

## Números do robô (03/12/2026, 500 partidas cada)

`node mesa/simular_mesa.js 500 dados 1 - ritmo`

| Vitórias do robô | Regras do kit | Ritmo roguelite |
|---|---|---|
| Avulsa, Dados | 27% | 67% |
| Avulsa, Firme | 28% | 68% |
| Aprendiz | 21% | 40% |
| Normal | 15% | 29% |
| Pesadelo | não medido | 26% (400 partidas) |

**A Jornada com o Ritmo.** O baralho cresce com as recompensas, então a dificuldade sobe mais: Aprendiz no Trecho 1, Normal no 2 e Pesadelo no 3. O robô completa a Jornada em 17,6% das vezes; com as regras do kit, completava em 3,4%. Para reproduzir: `node mesa/simular_jornada.js 500 dados`.

## Testadas e descartadas

| Teste | Vitórias do robô | Por que saiu |
|---|---|---|
| Comprar das Brumas até 5, 6 ou 7, mais 1 carta a cada vitória | 97% | Fácil demais |
| Monstros desde o começo, mas com o alcance e a fase do kit | 22% | O robô não alcançava os Vultos, e as cartas ficavam presas na fase |
| 4 ações por rodada | | Mudava pouco; o alcance era o que travava |
| Jornada Kit, Aprendiz e Normal com o Ritmo | 34,5% de Jornadas completas | Fácil demais com o baralho crescendo |

O robô é guloso e joga mal; os números servem para comparar as regras entre si.
