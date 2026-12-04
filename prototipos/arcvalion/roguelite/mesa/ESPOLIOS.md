# Espólios que valem a pena além do dano (04/12/2026)

Pedido do autor (04/12/2026): "parece que o jogo não tem incentivo para você pegar nenhum outro tipo de espólio que não seja aumento de dano. Tem que ter outras opções que façam você ficar mais forte durante o jogo, mantendo o nosso padrão de dificuldade."

## O que estava errado

1. Na entrega das melhorias de Bronze, Prata e Ouro, os Espólios (que se encaixam numa carta) saíram dos baús e do Mascate. Só um evento ainda dava Espólio, e a tela dele quebrava.
2. Dos 10 Espólios, 5 não faziam nada no jogo web: dois escudos e a couraça só valiam "ao falhar na Espada", as Botas mudavam o Alcance (que o digital não usa) e o Cinto de Couro Cru dependia de Reforço (que o digital não tem). Sobravam as duas Lâminas, o Elmo Rachado e o Cinto de Fivela. Por isso só o dano parecia valer.

## Pesquisa (consultada em 04/12/2026)

| Jogo | O que a fonte diz | O que aproveitamos (ideia de gênero) |
|---|---|---|
| Monster Train | Cada carta aceita 2 melhorias, permanentes. Algumas só sobem números; outras dão mecânicas: custar 1 a menos, ficar na mão até ser usada, e pedras com troca (perde ataque, ganha outra coisa). [bo3.gg](https://bo3.gg/games/articles/how-to-upgrade-units-in-monster-train-2), [Destructoid](https://www.destructoid.com/how-to-upgrade-units-in-monster-train-2/) | Espólio de custo (Bainha Oleada) e de comportamento (Gancho, Anel), não só de número |
| Balatro | Três camadas que convivem na mesma carta: selos (dinheiro ao pontuar, repetir a carta, gerar carta), edições (fichas, multiplicador) e realces. [Gameranx](https://gameranx.com/features/id/495237/article/balatro-complete-card-modifier-guide/) | Cada Espólio pertence a uma família diferente (economia, repetição, defesa, compra), para a escolha ser entre jogos diferentes |
| Slay the Spire | A equipe aceitava combinações fortes achadas pelo jogador, por não haver adversário humano. [Wikipedia](https://en.wikipedia.org/wiki/Slay_the_Spire) | O Espólio certo na carta certa vale muito; na carta errada, quase nada |

Só ideias de gênero. Nenhum nome, texto ou arte desses jogos foi copiado.

## As famílias agora

| Família | Espólios | O que fazem |
|---|---|---|
| Dano | Lâmina do Ferreiro, Lâmina Dentada | +1 e +2 de Espada (iguais) |
| Sorte | Elmo Rachado | +1 dado (igual) |
| Defesa | Escudo de Carvalho, Couraça Amassada, Escudo de Ferro Batido | Ao jogar a carta: 2, 3 ou 1 de Guarda (o de Ferro também dá +1 Espada) |
| Compra | Elmo de Vigia | +1 Espada; na 1ª vez em cada turno, compre 1 carta |
| Escada | Botas de Estrada | A carta sempre sobe 1 degrau, seja qual for o custo |
| Energia | Cinto de Couro Cru | Ao vencer um Vulto com a carta, +1 de energia |
| Crédito | Cinto de Fivela de Bronze | +1 Crédito cada vez que joga (igual) |
| Custo | Bainha Oleada (novo, raro) | A carta custa 1 a menos |
| Cura | Amuleto de Ervas (novo) | Ao vencer um Vulto com a carta, +2 de Vida |
| Elo | Anel de Guilda (novo) | A carta faz Elo com qualquer carta anterior |
| Repetição | Gancho de Ferro (novo, raro) | Na 1ª vez em cada luta, a carta volta para a mão |

Os 8 Preceitos (encaixe de baixo, ícones de Palavra) não mudaram.

Os 6 textos trocados e os 4 Espólios novos estão em `kit/espolios_expansao.py`. A carta física dos 6 antigos ainda mostra o texto velho: a troca depende da aprovação do autor.

## Onde aparecem

- **Baú do mapa e Fenda:** depois da melhoria, 1 Espólio à escolha entre 3.
- **Mascate:** 2 Espólios à venda, pelo dobro do custo da carta (4 a 8 de Crédito).
- **Eventos e dilemas:** alguns dão 1 Espólio à escolha.
- **Baú de luta:** continua com 3 melhorias, sem Espólio.

Escolhido o Espólio, o jogo pede a carta. Ele fica nela até o fim da Descida.

## Dificuldade

Medição rápida com o robô (o autor avisou que ele não é confiável), Acampamento no máximo, 1000 Descidas:

| Situação | Vitória |
|---|---|
| Antes desta entrega | 19% |
| Espólio no lugar de uma das 3 melhorias de todo baú | 13% (o robô encaixa ao acaso; descartado) |
| Versão publicada (Espólio à parte, no Baú do mapa, na Fenda e no Mascate) | 20% |

O robô encaixa o Espólio numa carta qualquer e não compra no Mascate. Uma pessoa que escolhe a carta certa tira mais proveito; quanto mais, só o teste do autor mostra.

Teste: `node teste_lore_espolios.js`.

## Preceitos de comportamento e encaixes cruzados (04/12/2026)

Ver `PROFUNDIDADE.md`, seção 9: os 8 Preceitos ganharam uma regra cada, o Preceito numa carta de Espada entra quando ela Ameaça, e o Espólio de Espada numa carta de Palavra soma quando ela Confunde. Toda oferta de 2 ou mais traz os dois tipos.
