# Plano: feedback do jogador de 05/12/2026

Feedback recebido pelo autor (jogou no smartphone e no tablet). Elogios: arte, animação, ambientação, história, núcleo mecânico com decisões e combos ("público de Slay the Spire e Aeon's End"). Três pontos a melhorar, analisados abaixo com o estado do jogo na versão 20261205-142852.

## 1. Muita informação no começo

**O jogador:** "Tem muita informação já no início. Me senti meio perdido. Energia, Esperança, Crédito, Prestígio, Suspeita, Guarda, Embalo, Fortificação, Elo, Escada… O tutorial ajuda, mas o volume continua grande. Melhor explorar alguns conceitos de forma repetida e ir liberando os novos aos poucos."

**O que medi no jogo:**
- As 10 cartas iniciais citam termos herdados do jogo de mesa, que pouco servem no digital: mover para um Distrito vizinho (Investida), Esperança, Fortificação, Portão, Brumas, "olhe a próxima Invasão" e Pessoa trocando de Espada para Palavra.
- Prestígio e Suspeita só existem na Partida rápida, mas aparecem na tela (Suspeita: 11 lugares nas telas; Prestígio: 8).
- Embalo, Elo e Escada aparecem desde a primeira luta.
- O autor decidiu antes (05/12): "ensinar uma regra por vez eu não acho legal, deixa que o povo se vira no tutorial; tem que ter Espada e energia desde sempre". **Este ponto pede uma nova decisão do autor.**

**Proposta (respeitando Espada e energia desde o início):**
- 1a. **Tirar a herança da mesa do digital:** sai das cartas iniciais e da tela o que não muda decisão na Descida (mover entre Distritos, Esperança, Prestígio, Suspeita, Brumas, Invasão como palavras). Os efeitos viram coisas que o jogador já vê: dano, ícones da Palavra, Guarda, Crédito, comprar carta.
- 1b. **Conceitos liberados por Profundeza, no jogo e não no tutorial** (se o autor aprovar):
  - Profundeza 1: Espada, Palavra, energia, Vida, Guarda e Revide.
  - Profundeza 2: Elo e Escada.
  - Profundeza 3: Embalo e Fortificação dos Vultos.
  - Depois da primeira Descida: Oficina, Favor das Casas e Espólios.
  - Antes de liberar, a regra não age e a tela não mostra. Na primeira vez que um conceito aparece, entra uma faixa curta "Novo: Escada", com uma frase.
- 1c. O tutorial encolhe junto: ensina só o que existe na Profundeza 1.

## 2. Legibilidade das cartas

**O jogador:** "Menos texto e mais iconografia, ou textos mais curtos e maiores. Joguei no smartphone e no tablet. Poderia ampliar a carta ao pressioná-la, com a descrição dos efeitos numa área maior."

**O que medi:**
- Das 92 cartas com arte, o texto do efeito tem 17 palavras na mediana e 37 no máximo; 26 cartas passam de 20 palavras.
- Segurar a carta já a amplia (0,7 s, com o selo "Ver carta"), mas a carta ampliada é a mesma imagem, com o mesmo texto pequeno, sem explicação maior.

**Proposta:**
- 2a. **Textos curtos:** no máximo 12 palavras por efeito, com palavra-chave e número ("Espada 3. Se vencer: +2 Crédito."). Feito em kit/cartas.py, depois a sessão de arte desenha de novo. Começa pelas 10 iniciais e pelas 26 longas.
- 2b. **Iconografia na carta:** ícone de Espada com o número, ícones de Urgência, Confiança e Valor no lugar das palavras, e ícone de energia. A sessão de arte faz e a sessão de gráficos confere a clareza.
- 2c. **Carta ampliada com explicação:** ao segurar, abaixo da carta grande aparece uma área em letra grande (18 px ou mais) que explica cada palavra-chave da carta numa frase (glossário automático, a partir do EXPLICA), e o que ela faz agora contra o alvo. Feito pela sessão de gráficos, com os textos meus.
- 2d. **Tablet:** a partir de 768 px de largura, cartas da mão maiores e a mesa em duas colunas. Feito pela sessão de gráficos.

## 3. Balanceamento: bola de neve

**O jogador:** "Senti o crescimento bem rápido. Desconto de energia, bônus de força, aumento progressivo de energia: o jogador cresce muito rápido e o jogo não oferece desafio."

**Medido com o robô da Descida jogando como quem sabe combar (SABIDO=1, sem Legado, 150 Descidas):**

| Turno da luta | Energia | Cartas jogadas | Dano de Espada | Vida perdida no fim do turno |
|---|---|---|---|---|
| 1 | 3 | 6,0 | 23 | 0,65 |
| 2 | 4 | 3,1 | 13 | 0,42 |
| 3 | 5 | 2,9 | 11 | 0,20 |
| 4 | 6 | 5,6 | 22 | 0,18 |
| 5 | 7 | 13,7 | 62 | 0,95 |

| Profundeza | Luta comum: vence / Vida perdida | Chefe: vence / turnos |
|---|---|---|
| 1 | 97% / 3,5 | 44% / 1,9 |
| 2 | 98% / 4,3 | 91% / 1,9 |
| 3 | 100% / 4,2 | 96% / 1,9 |
| 4 | 99% / 4,6 | 51% / 2,2 |
| 5 | 96% / 5,0 | 18% / 2,1 |

**Leitura:**
- O jogador tem razão. Com 3 de energia já joga 6 cartas no 1º turno (custo 0 e Elo). No 5º turno joga quase 14 cartas e causa 62 de dano: o combo explode.
- As lutas comuns não ficam mais difíceis ao descer: a Vida perdida fica quase igual da Profundeza 1 à 5.
- Os chefes morrem em cerca de 2 turnos, e a curva dos chefes é torta: o 1º é difícil (44%), o 2º e o 3º são fáceis (91% e 96%) e depois tudo volta a ficar difícil (51% e 18%).

**Proposta (cada número atrás de uma constante, medido antes de publicar):**
- 3a. **Teto de energia extra:** Embalo, Coroa de Brasa, Corrente Dourada e parecidos dão no máximo +1 de energia por turno, somados.
- 3b. **Combos com teto por turno:** o Elo desconta no máximo 2 cartas por turno, e a Escada vale até 3 degraus, mas recomeça a cada turno (como hoje). Cartas de custo 0 contam no máximo 3 por turno.
- 3c. **Rampa de energia** (decisão do autor): manter 3→7 (+1 por turno), ou +1 a cada 2 turnos até 6, ou até 5.
- 3d. **Inimigos que crescem com a Profundeza:** Vida e Ataque dos Vultos comuns sobem por Profundeza, para a Vida perdida por luta subir de 3,5 para 7 até a Profundeza 5.
- 3e. **Curva dos chefes:** chefes das Profundezas 2 e 3 mais fortes. A meta, para o jogador novo que sabe combar, é vencer 45%, 40%, 35%, 30% e 25% dos chefes, e cada luta de chefe durar 3 turnos ou mais.
- 3f. **Teste novo na bateria da publicação** (`teste_bola_de_neve`): o robô mede a tabela acima e falha se o 5º turno passar de 2× o dano do 1º, ou se a Vida perdida não crescer com a Profundeza.

## Ordem de trabalho

1. **Etapa 1, sem decisão polêmica:** 1a (tirar a herança da mesa), 2a (textos curtos das 10 cartas iniciais e das 26 longas), 3a, 3b, 3d, 3e e 3f. A sessão de arte desenha de novo as cartas com texto novo. Mostro ao autor a tabela nova antes de publicar.
2. **Etapa 2, depois das decisões do autor:** 1b e 1c (liberar conceitos por Profundeza) e 3c (rampa de energia).
3. **Etapa 3, visual, pela vitrine de aprovação:** 2b (iconografia), 2c (carta ampliada com explicação) e 2d (tablet), com as sessões de arte e de gráficos.

## Decisões do autor

1. Liberar conceitos aos poucos ao longo da primeira Descida (1b)? Isso muda a decisão de 05/12.
2. Rampa de energia (3c): 3→7 como hoje, +1 a cada 2 turnos até 6, ou até 5?
3. Teto de +1 de energia extra por turno (3a)?
