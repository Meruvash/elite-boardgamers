# Ritmo roguelite (variante só do jogo digital)

**Status: PROPOSTA.** Nada disto está no `SISTEMA_DO_JOGO.md`. Com a opção "Regras do kit" na tela inicial, o jogo é o Teste 1 sem mudança.

O pedido do editor (03/12/2026): "o jogo precisa voltar a ter aqueles combos e mecânicas" e "tem que ter carta disponível o tempo todo". No Teste 1, a mão começa com 3 cartas, as cartas custam 1 ou 2 ações e o Reforço gasta cartas da mão. Por isso, depois de 2 ações não sobrava carta para jogar.

## As 3 mudanças

1. **Mão inicial de 5** (no kit são 3).
2. **Mão cheia toda rodada.** No fim da rodada, a mão é completada até 5 com cartas aleatórias do descarte; você não escolhe quais. Se o descarte acabar, compra-se das Brumas, e Brumas vazias sobem a Vigília, como no kit.

   No kit, a mão vai a 4, 5 ou 6 conforme a Vigília, e o jogador escolhe as cartas.
3. **Combo.** Cada carta já jogada na rodada dá +1 na próxima tentativa (+1 de Espada, ou +1 no ícone de Palavra que falta), até +2. O Combo zera no começo de cada rodada.

## Números do robô (500 partidas, 03/12/2026)

`node mesa/simular_mesa.js 500 dados 1 - ritmo`

| Vitórias do robô | Regras do kit | Ritmo roguelite |
|---|---|---|
| Kit, Dados | 27% | 41% |
| Kit, Firme | 28% | 43% |
| Aprendiz | 21% | 33% |
| Normal | 15% | 24% |
| Jornada completa (3 Trechos), Dados | 3,4% | 5,2% |

## Testadas e descartadas

| Teste | Vitórias do robô | Por que saiu |
|---|---|---|
| Comprar das Brumas até 5, 6 ou 7, mais 1 carta a cada vitória | 97% | A Vigília chegava ao máximo cedo e o jogo ficou fácil demais |
| Mesma compra, mas 1 carta a cada Vulto vencido | 65% | Ainda fácil demais |
| Sem Combo | 31% | A mão cheia sozinha muda pouco |

O robô é guloso e joga mal; servem para comparar as regras entre si.
