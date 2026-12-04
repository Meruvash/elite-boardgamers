# Expansão "Degraus e Muralhas": 16 cartas novas (04/12/2026)

Pedido do autor (04/12/2026): mais cartas, com números progressivos para o jogador combar sempre, uma linha mais defensiva e outra mais ofensiva, e escolhas que premiam quem escolhe e joga a sequência certa. Meta: quem joga a sequência perfeita sobe de 35% para 40% de vitória; a dificuldade de quem joga normal fica igual.

Fonte das cartas: `kit/cartas_expansao.py`. Teste: `node teste_cartas_novas.js`.

## Pesquisa (consultada em 04/12/2026)

| Ideia de gênero | O que a fonte diz | Como entrou aqui |
|---|---|---|
| Carta de duas leituras | Mark Rosewater chama de "lenticular" a carta simples para o iniciante e mais funda para o experiente; a complexidade fica escondida na estratégia, não no texto. [Lenticular Design, Wizards of the Coast, 15/12/2014](https://magic.wizards.com/en/news/making-magic/lenticular-design-2014-12-15) | Toda carta nova tem um valor base que funciona sozinho e um bônus que só aparece para quem monta a jogada |
| Sinergia como recompensa | A equipe do Slay the Spire não se incomodava com combinações fortes descobertas pelo jogador, por não haver adversário humano. [Wikipedia, Slay the Spire](https://en.wikipedia.org/wiki/Slay_the_Spire). A palestra da GDC 2019 trata de equilíbrio guiado por métricas. [GDC Vault](https://gdcvault.com/play/1025731/) | O bônus condicional é maior que o valor base; o valor base é baixo |
| Ordem crescente de custo | No Vampire Crawlers o combo vem de jogar 0, depois 1, depois 2 e assim por diante; cartas coringa estendem o combo sem exigir a ordem. [Destructoid](https://www.destructoid.com/how-does-the-combo-system-works-in-vampire-crawlers/), [The Outerhaven](https://www.theouterhaven.net/how-combos-work-vampire-crawlers/) | Cartas de custo 0 e 3 (antes quase não havia), uma coringa (Meia Palavra) e uma que deixa descer sem quebrar (Mudança de Passo) |
| Defesa que vira ataque | No Slay the Spire, guias de jogadores descrevem a linha de bloqueio: acumular defesa e convertê-la em dano. [slaythespire.wiki.gg, Block](https://slaythespire.wiki.gg/wiki/Block) | Contragolpe (Espada pela Guarda), Parede de Escudos (cresce se já há Guarda), Espinhos |

Só ideias de gênero foram usadas. Nenhuma carta, nome ou arte desses jogos foi copiada.

## As cartas

Custos antes: 6 cartas de custo 0, 35 de custo 1, 9 de custo 2, nenhuma de custo 3. Agora: 8, 41, 15 e 2.

| Carta | Custo | Linha | Raridade | Valor base | Bônus de quem joga certo |
|---|---|---|---|---|---|
| Finta | 0 | Escada | comum | Espada +1 | A próxima carta faz Elo com qualquer ícone |
| Meia Palavra | 0 | Escada | comum | +1 Confiança | Coringa: sempre sobe 1 degrau; a Escada continua do custo anterior |
| Ataduras | 0 | Defesa | comum | Espada +1, cura 1, esgota | Cura 3 se você tem Guarda |
| Parede de Escudos | 1 | Defesa | comum | Espada +1, +2 Defesa | +3 a mais se já tinha Guarda |
| Escuta Paciente | 1 | Defesa | comum | +1 Confiança, +1 Urgência, +2 Defesa | Palavra que também defende |
| Contragolpe | 1 | Defesa | incomum | Espada +1 | +1 por ponto de Guarda (até +6) |
| Espinhos da Muralha | 1 | Defesa | incomum | Espada +1, +2 Defesa | No fim do turno, quem bater em você perde 2 de Vida |
| Degrau por Degrau | 1 | Escada | incomum | Espada +1 | Cada degrau vale +2 nesta carta |
| Mudança de Passo | 1 | Escada | incomum | Espada +1 | A próxima carta não recomeça a Escada |
| Golpe de Misericórdia | 2 | Ataque | comum | Espada +3 | +4 se o alvo já foi ferido no turno |
| Argumento em Três Tempos | 2 | Escada | incomum | +1 de cada ícone | Cada degrau vale +2 ícones |
| Muralha Viva | 2 | Defesa | incomum | Espada +2, +4 Defesa | A Guarda segura o golpe do chefe inteiro, menos 1 |
| Tempestade de Aço | 2 | Ataque | incomum | Espada +2 | Espada +2 em cada outro Vulto da estrada |
| Mestre de Armas | 2 | Escada | rara | Espada +2 | +2 por custo diferente já jogado no turno (até +6) |
| Machado do Carrasco | 3 | Ataque | rara | Espada +5 | +6 no degrau 3 da Escada |
| Juramento Público | 3 | Ataque | rara | +2 Confiança, +2 Urgência, +1 Valor | Se convencer: +1 Aliado e cura 2 |

As quatro cartas de escudo (Ataduras, Parede, Espinhos, Muralha Viva) têm "Sem pena se não vencer": a regra de perder Vida no golpe fraco anulava a defesa.

Exemplo de sequência perfeita: Bolsa de Viagem (0), Golpe de Guarda (1), Investida (2), Machado do Carrasco (3). O Machado sai com 5 + 6 + 3 da Escada + 2 do Combo = 16, mais os dados.

## Medição rápida (robô; o autor avisou que o robô não é confiável)

Mesmo robô, Acampamento no máximo, 1000 Descidas em cada linha:

| Situação | Vitória |
|---|---|
| Sem as cartas novas | 13% a 14% |
| Primeira versão das cartas | 21% |
| Versão publicada (valores base menores, Machado só no degrau 3) | 19% |

O robô sempre joga a carta de maior valor previsto, e esse valor já inclui Escada e Elo. Por isso ele pega parte dos combos sem planejar. O número dele não é os 35% do autor (ele joga pior que uma pessoa) e não separa "jogada normal" de "jogada perfeita". A subida de cerca de 5 pontos está na direção da meta, mas só o teste do autor confirma se ela vai para quem comba e não para todo mundo.

Se ficar fácil demais no teste, a primeira alavanca é baixar o Combo e a Escada das cartas novas de custo 2. Se ficar igual para todos, é subir o bônus condicional e baixar ainda mais o valor base.

## Arte

Pedida à sessão das artes em 04/12/2026: as 16 frentes e os 16 versos de Vulto. Até chegar, as cartas aparecem em texto no jogo.
