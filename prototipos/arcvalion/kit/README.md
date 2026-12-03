# Arcvalion: kit do Teste 1 (solo)

Protótipo de papel para uma partida solo do começo até o Rei-Cinza. Tudo foi feito em código, sem gerar imagem.

## Arquivos

| Arquivo | O que é |
| --- | --- |
| `kit_teste1.pdf` | As folhas para imprimir: 61 cartas, mais 7 de reserva |
| `cartas.py` | A fonte única de todas as cartas. Mude aqui e rode `python3 gerar_kit.py` e `node pdf.js` |
| `simular_solo.py` | Simulação grosseira de uma partida solo, com um robô guloso |
| `resultado_simulacao.txt` | O que a simulação deu |

## O que tem no kit

| Peça | Quantas | Observação |
| --- | --- | --- |
| Cartas iniciais do Arauto | 10 | Frente igual à de antes; verso reescalado para a tabela nova |
| Ofícios de Guardião | 6 | Frente nova; verso com os Vultos de nível 2 já escritos, reescalados |
| Ofícios de Vigia-Mor | 4 | Frente nova; verso com os Vultos de nível 3 já escritos, reescalados |
| Preceitos | 8 | Nomes do Guia do Jogador; frente vale cerca de 2 pontos, verso 1 |
| Espólios | 10 | As 6 famílias (cinto, couraça, calçado, escudo, elmo, espada) |
| Invasão | 8 | 2 por Distrito do teste; 4 comuns e 4 com um efeito |
| Distritos | 8 | O teste usa Celeiro, Mercado, Forja e Muralha |
| Esperança | 6 | Revele 1 a cada 4 de Esperança |
| Rei-Cinza | 1 | Regras do documento |
| Reserva | 7 | Os outros 6 Vultos já escritos, reescalados, e o Vigia dos Mil Olhos |

## Como os números foram tirados

- **Vultos:** tabela "Os Vultos por nível" (escala de dez/2026). Criatura: Vida +1, Ataque +1, sem Palavra e sempre 1 Espólio. Pessoa: Palavra da tabela e Espada com Vida +2. Habilidade forte: o Vulto perde 1 de Vida.
- **Palavra:** cada Pessoa soma exatamente o total do nível, nenhuma trilha passa da metade e não há Valor sem Urgência (regras de "Como gerar um Vulto novo"). O `cartas.py` confere isso sozinho.
- **Ofícios:** valor principal 3 a 4 no Guardião e 4 a 5 no Vigia-Mor (a curva do mercador). Nenhum ícone impresso passa de 2.
- **Melhorias:** frente vale cerca de 2 pontos, verso cerca de 1 (regra do preço duplo). Custo de 2 a 5 Crédito.

## Preparação do Teste 1 (solo)

1. Mesa: Rei-Cinza no centro e os 4 Distritos do teste em anel (Integridade 3, Defesa 1, 2 Bastiões cada).
2. Embaralhe as 8 cartas de Invasão. Relógio de Guerra no 0 (8 rodadas). Cinza: reserva de 4.
3. Suas 10 cartas iniciais: 3 na mão, 7 viradas com o Vulto para cima (as Brumas). Vida 10, Vigília de Sentinela (2 d20).
4. Ofícios de Guardião e de Vigia-Mor em pilhas separadas. Mercado de melhorias: 6 abertas (Preceitos e Espólios embaralhados).
5. **Fica fora do Teste 1:** Casas e matérias-primas, Clientes de Selo, negociação à mesa, Ardil e Modo Honra. Uma camada por vez.

## O que a simulação mostrou

A simulação é grosseira. O robô não compra melhorias, ignora o alcance e conta a Palavra sem tipo. Mesmo assim, o resultado se repetiu em todas as variações:

| Regras | Vitórias do robô |
| --- | --- |
| Como estão no documento | 0% |
| Rei-Cinza como última onda (para de chegar onda quando ele entra) | 0% |
| + torres + mão volta a 4 + Guarda só dos Acampados + mercador caído volta | 1% |
| O mesmo, com a mão voltando a 5 | 8% |
| O mesmo, com o Rei-Cinza atacando a cada 2 rodadas | 15% |

**Os três gargalos:**

1. **A mão seca.** Não se compra carta no começo da rodada. A carta só volta vencendo Vulto ou pelo Recolher (2 cartas), e cada tentativa gasta 1 carta mais até 2 de Reforço. O jogador fica com 0 ou 1 carta e faz uma tentativa por rodada, enquanto chega 1 Vulto novo por rodada (2 na zona vermelha). Quando as Brumas esvaziam, o descarte vira as Brumas novas e o Recolher fica sem carta.
2. **O chefe entra com a estrada cheia.** Ele chega logo depois da zona vermelha, e a Guarda impede atacá-lo enquanto houver Vulto na estrada ou Acampado. Enquanto isso, ele devasta um Distrito por rodada.
3. **Errar no chefe custa caro.** Cada falha na Espada tira 4 ou mais de Vida, de um total de 10.

**Duração:** quando o robô vence, leva de 10 a 17 rodadas. A meta de 20 minutos pede de 8 a 10.

## Regras aprovadas em 03/12/2026 (pacote das 4)

Aprovadas pelo autor depois da simulação. Valem para o Teste 1 em diante.

1. **Subir na Vigília não seca a mão:** quando as Brumas acabam e você sobe um degrau, primeiro complete a mão com cartas do descarte até o limite do novo degrau; o resto vira as Brumas novas.
2. **Mão volta no fim da rodada:** no fim de cada rodada, pegue do descarte até ficar com 4 cartas na mão (Sentinela), 5 (Guardião) ou 6 (Vigia-Mor).
3. **Rei-Cinza é a última onda:** quando ele entra, o Explorar para. A Guarda continua igual (não se ataca o Rei enquanto houver Vulto na estrada ou Acampado).
4. **Falhar na Espada custa pouco:** 1 de dano, ou 2 se o Vulto tiver Ataque 4 ou mais, ou contra o Rei-Cinza.

Relógio continua em 8 rodadas. Com o pacote, o robô vence **52 a 53%** das partidas, com mediana de **14 rodadas** e 82 a 86% das vitórias entre a 12ª e a 15ª rodada.

## Em teste: Soltar o Vulto (ideia vinda do Keep the Heroes Out)

No Keep the Heroes Out, uma vez por turno o jogador pode arriscar mandar um Herói para as Celas em troca de 3 cartas de Tática (fonte: rulespal.com/keep-the-heroes-out/rulebook). A versão do Arcvalion:

> **Soltar o Vulto.** Uma vez por turno, sem gastar ação, vire uma carta da mão para o lado do Vulto e ponha no Campo do seu Distrito. Compre 2 cartas do descarte. Se vencer esse Vulto, ganhe a Recompensa dele e mais 2 de Esperança. Ele é um Vulto de verdade: anda pela estrada, ataca e conta para o Relógio.

Simulação (3000 partidas por linha, duas sementes, com o pacote das 4 regras):

| Versão | Robô prudente (só solta se tem carta para vencer; 1 solto por vez) | Robô afoito (solta sempre, até 3) |
| --- | --- | --- |
| Sem a regra | 52 a 53% | – |
| Compra 1 carta | 47 a 48% | 18% |
| Compra 2 cartas | 52% | 20% |
| Compra 2 cartas + 2 de Esperança ao vencer | **53 a 55%** | 28 a 29% |
| Só 2 de Esperança ao vencer (sem compra) | 45 a 46% | – |

Leitura: com compra de 2 cartas e Esperança ao vencer, quem solta com juízo ganha um pouco (cerca de 1 a 3 pontos de vitória) e quem solta por ganância perde muito (cai para menos de 30%). É o pega-ou-larga que se queria. A duração não muda: mediana de 14 rodadas. O robô prudente solta 1,3 a 1,4 Vulto por partida e vence quase todos. Soltar Vulto no Distrito de outro jogador fica de fora por enquanto (mexe com o semi-cooperativo).

Comando: `SOLTA=1 SPREMIO=2 SESP=2` somado ao comando do pacote (`BOT=barato ESPP=1 TORRES=1 REFILP=1 KEEP=1 REL=8 FIM=1 GUARDA=toda CAIVOLTA=0 DANO1=1`). `SOLTA=2` é o robô afoito.

## Em teste: Firme ou Ousado (dados opcionais, 03/12/2026)

Pedido do autor: o jogo tem de poder ser vencido só com estratégia, para quem prefere Euro. Os dados ficam para quem quer emoção e aceita a consequência. Antes de cada tentativa (Espada ou Palavra), cada jogador escolhe:

- **Firme (sem dados).** Conte como acertos **metade dos dados** que você rolaria, arredondando para baixo: Sentinela (2 dados) = 1; Guardião (3) = 1; Vigia-Mor (4) = 2. Cartas e melhorias que dão "+1 dado" entram nessa conta. Sem sorte: você sabe o resultado antes de jogar.
- **Ousado (com dados).** Role os d20 da sua Vigília e leia a tabela, como sempre. Cada **20 natural é uma Façanha**: +1 de Prestígio (no solo, +1 de Esperança). Depois da rolagem, se ainda faltar, você pode **Insistir**: role de novo todos os dados que erraram. Se nenhum deles acertar, você sofre um **Revés**: −1 de Prestígio (no solo, −1 de Vida).

O resultado médio é parecido nos dois modos: o Ousado oscila mais, tem a Façanha e o Revés, e a decisão de insistir é dele. Nos robôs, insistir com 1 só dado errado dá Revés demais (65%). Insistir com 2 ou mais dados errados é a jogada boa.

3 jogadores, nível Normal (Rei-Cinza na 9ª), duas sementes de 3000 partidas:

| Mesa | Cidade vence | Vitória de cada jogador Firme | Vitória de cada jogador Ousado |
| --- | --- | --- | --- |
| Todos Firme | 41% | 33% (cada) | – |
| 2 Firme, 1 Ousado | 37 a 39% | 33 a 34% | 33 a 35% |
| 1 Firme, 2 Ousado | 37 a 38% | 33 a 34% | 33 a 34% |
| Todos Ousado | 35% | – | 33% (cada) |
| 1 Firme, 2 Ousado, ninguém desvia Vulto | 40 a 41% | 35 a 37% | 32 a 33% |

Solo (Firme ou Ousado o jogo todo), duas sementes:

| Nível solo | Regra | Firme | Ousado |
| --- | --- | --- | --- |
| Aprendiz | 2 Vultos por rodada a partir da 3ª | 44 a 45% | 40% |
| **Normal** | 2 Vultos por rodada a partir da 2ª | **36%** | **32%** |
| Pesadelo | 2 Vultos por rodada desde a 1ª | 24 a 25% | 22% |

Leitura:
- Dá para vencer sem rolar nenhum dado: o jogador Firme ganha a sua parte (33 a 37%) em qualquer mesa.
- O Ousado não é punido nem favorecido na disputa de Prestígio (32 a 35%). A mesa que rola tudo é um pouco mais difícil (35% contra 41%): é o preço da emoção.
- Testei antes duas versões que não funcionaram. Revés tirando Vida no jogo de 3 derrubava a cidade inteira (a cidade venceu só 6 a 26%): a coragem de um não pode derrotar quem não quis rolar. Façanha valendo também 1 acerto a mais deixava o Ousado forte demais (até 49% de vitórias).
- No solo, com a regra antiga só de dados, este mesmo Normal daria 15 a 16%: o Firme deixa o jogo mais estratégico e menos cruel, e por isso a zona vermelha cresceu.

Falta conferir: cartas que só fazem sentido rolando (O Sinal Verde, "role 1 dado a mais" da Palavra Mansa) precisam de um efeito equivalente para quem joga Firme.

## Em teste: Duelo de d20 (terceiro estilo, 03/12/2026)

Pedido do autor: dados contra dados. O inimigo também rola, e quem tirar o maior número no d20 vence. Mais formas de rolar mais dados, inspiradas no Andromeda's Edge. Na batalha desse jogo, todos rolam ao mesmo tempo (até os inimigos) e vence o maior dado único; em empate, compara-se o próximo dado. Cada nave soma dados pelo valor de armas, cada desenvolvimento perto soma 1 dado, cada energia gasta soma 1 dado, e ninguém rola mais de 6. A "mira" faz rolar de novo os resultados baixos. E quem perde ganha alguma coisa (operação tática: 1 carta de tática ou recurso). Fonte: rulebook no RulesPal (rulespal.com/andromedas-edge/rulebook), lido em 03/12/2026.

O Duelo é um terceiro jeito de atacar, ao lado do Firme e do Ousado. Antes da tentativa, o jogador anuncia o Duelo:

1. **Seus dados:** os d20 da sua Vigília (Sentinela 2, Guardião 3, Vigia-Mor 4), mais as cartas e melhorias que dão "+1 dado" (e o Auxílio de outro jogador que dá "+2 dados"), mais **1 dado comprado por 1 Crédito** (uma vez por Duelo). Máximo de 6 dados.
2. **Mira:** cada carta de Reforço jogada nesta tentativa dá 1 de Mira. Antes de comparar, role de novo, uma vez, cada dado seu que mostrar 5 × Mira ou menos (Mira 1: de 1 a 5; Mira 2: de 1 a 10).
3. **O Vulto rola:** tantos d20 quanto o nível dele (1 a 3). O Rei-Cinza rola 3.
4. **Compare o maior dado de cada lado.** Empate: compare o próximo. Se esgotar, vence quem tem mais dados; se ainda empatar, ninguém vence.
5. **Venceu:** 1 acerto na trilha, somado à carta e aos Reforços. Se você venceu com um 20 natural, **Façanha**: +1 de Prestígio (no solo, +1 de Esperança).
6. **Perdeu:** nenhum acerto e **Revés**, −1 de Prestígio (no solo não há Revés extra: o contra-ataque normal da Espada já pesa). **Consolo**, como no Andromeda's Edge: pegue 1 carta do seu descarte para a mão.

3 jogadores, nível Normal (Rei-Cinza na 9ª), duas sementes de 3000 partidas:

| Mesa | Cidade vence | Firme | Ousado | Duelo |
| --- | --- | --- | --- | --- |
| Todos no Duelo | 34 a 35% | – | – | 33% (cada) |
| 2 Firme, 1 Duelo | 37 a 39% | 34 a 35% | – | 31 a 33% |
| 1 Firme, 2 Duelo | 36 a 37% | 37% | – | 32% |
| 2 Ousado, 1 Duelo | 34% | – | 35% | 30% |
| 1 de cada | 35 a 37% | 35% | 32 a 33% | 32 a 33% |

Solo, Duelo o jogo todo: Aprendiz 42 a 44%, **Normal 37%**, Pesadelo 32%.

Leitura:
- Os três estilos se misturam na mesma mesa sem quebrar a cidade (34 a 39% no Normal). O Duelo fica 2 a 5 pontos atrás do Firme: é o preço da emoção, e a mesa pode testar se vale um empurrão.
- O que não entrou: deixar comprar dados à vontade (1 Crédito cada, até 6) e contar 1 acerto por dado acima do maior do Vulto deu 76% para a cidade e 45% para quem duela, contra 9% do Firme. Sem compra de dados (com a vitória valendo 2 acertos), o Duelo cai para 23%. Comprar até 2 dados, ou ganhar +1 dado pela Muralha, deixou o Duelo na frente (35 a 36% contra 27 a 30% do Firme).
- O Vulto rola pelo nível: o Vulto forte é mais perigoso no Duelo. Testei o Vulto rolar pelo Ataque (que cresce quando ele avança), mas só com a vitória valendo 2 acertos, e a cidade ficou fácil demais (56 a 67%). Com a vitória valendo 1, essa versão ainda não foi testada.

## Análise do Posto (SDR, Closer, Hunter), 03/12/2026

**Decisão do autor (03/12/2026): o Posto passa a se chamar Vigília, com os degraus Sentinela, Guardião e Vigia-Mor.** As regras ainda são as de antes; a mudança de mecânica (recomendação abaixo) espera aprovação.

Pedido do autor: os nomes não combinam com o jogo; ver se o Posto é útil. Hoje o Posto sobe quando as Brumas acabam e dá +1 dado, +1 carta no limite da mão, acesso aos Ofícios do nível e +2 de Vida ao Rei-Cinza.

| Teste (solo, Normal, robô Firme) | Vitórias |
| --- | --- |
| Como está (o robô recruta Ofício sempre que pode) | 36% |
| Posto nunca sobe | 10% |
| Sobe, mas sem o +1 dado | 15% |
| Sobe, mas sem o +1 na mão | 4% |
| Sobe, e ninguém recruta Ofício | 78% |
| Recruta Ofício só com Crédito sobrando para 1 Muralha | 51% |
| Ofício entra no descarte e tira do baralho a sua carta mais fraca | 75% |

Com 3 jogadores (Normal), o Posto **nunca sobe**: cada jogador explora em 2 de cada 3 rodadas e o Rei-Cinza entra antes de as 7 cartas das Brumas acabarem. Todo o equilíbrio de Firme, Ousado e Duelo com 3 jogadores foi medido com 2 dados.

Leitura:
- O crescimento é útil e necessário no solo: sem mão maior, o robô quase não vence. Mas não é escolha: 97% das partidas solo terminam no último Posto. É um relógio automático, não uma decisão.
- Com 3 jogadores, o Posto é conteúdo morto, e os Ofícios nunca aparecem.
- Recrutar Ofício como está **atrapalha**: cada Ofício põe nas Brumas um Vulto de nível 2 ou 3 e come o Crédito da Muralha. Quem nunca recruta vence mais. Fazer o Ofício entrar no descarte e tirar do baralho a carta mais fraca quase o neutraliza (75% contra 78%), mas ainda não compensa.
- Subir de Posto por Vultos vencidos funciona com 3 jogadores, mas premia quem já lidera: a virada cai de 30% para 25%.
- Todos subirem juntos em rodadas fixas (5ª e 9ª) funciona com 3 jogadores e não premia o líder, mas desequilibra os estilos: com 3 ou 4 dados, o Ousado ganha mais acertos e o Duelo continua valendo 1 (3 jogadores: Firme 33%, Ousado 43%, Duelo 25%). No solo, sem Ofícios, deu 67 a 76% (Firme) e precisaria de recalibração.
- "Metade dos dados arredondada para baixo" (Firme) fica fraca com 3 dados (3 dados = 1 acerto): com Posto 1, o Ousado sobe para 50% e o Firme cai para 27%. Qualquer mudança no número de dados exige recalibrar os estilos.

## Em teste: atrapalhar o vizinho (3 ou mais jogadores)

Aprovado para teste pelo autor em 03/12/2026. Referências: o conflito do Duna: Imperium – Uprising (recompensa por colocação, rodada de cartas de combate, Aliança que se rouba), Munchkin (mandar monstro para a luta do outro), Cutthroat Caverns e Castle Panic (luta em conjunto, ponto para quem mata), Dominion (Bruxa e Fosso). Fontes no documento do jogo.

1. **Desviar o Vulto** (substitui o "Mandar o Vulto", 03/12/2026). Uma vez por turno, gaste 1 ação e descarte 1 carta da mão: pegue um Vulto do Campo do seu Distrito e ponha no Campo do Distrito de um jogador com Prestígio igual ou maior que o seu. O Vulto segue normal lá: avança e ataca. Se estiver vivo no fim da rodada seguinte, você ganha 1 de Prestígio. Se o dono do Distrito vencê-lo, ele leva a Recompensa e mais 1 de Prestígio. Freio: só 1 Vulto desviado seu vivo por vez. Não vale com o Rei-Cinza em campo. Como o Vulto já estava na cidade, desviar não cria ameaça nova: a dificuldade é a mesma com ou sem sabotagem.
2. **Disputa.** Qualquer jogador ataca Vulto em qualquer Distrito. Quem tirou mais pontos dele leva a Recompensa; o 2º, se tirou algum, leva 1 de Prestígio.
3. **Hora do Ardil.** Antes de resolver uma Disputa ou um Vulto desviado, cada envolvido, na ordem, joga um Ardil ou passa, até todos passarem seguidos. (Não simulado.)
4. **Estandarte do Defensor.** Quem venceu mais Vultos tem o Estandarte: 2 de Prestígio no fim. Quem passar à frente toma.
5. **Primeiro jogador gira.** A cada rodada, o primeiro jogador passa para a esquerda.
6. **Duas ondas por rodada.** Com 3 ou mais jogadores, 2 jogadores exploram a cada rodada, em rodízio.
7. **Nível de dificuldade** (3 ou mais jogadores; números com Firme ou Ousado, ver a seção abaixo):

| Nível | Regra | Cidade vence (robôs) | Rodadas |
| --- | --- | --- | --- |
| Aprendiz | Rei-Cinza entra na 8ª rodada | 43 a 49% | 14 |
| **Normal** | Rei-Cinza entra na 9ª rodada | **35 a 41%** | **15** |
| Pesadelo | Rei-Cinza na 8ª e **1** Distrito caído já derrota a cidade | 23 a 32% | 13 |


Simulação de 3 robôs (`simular_3j.py`, 3000 partidas por linha, duas sementes; base: 1 jogador explora por rodada, em rodízio, Muralhas a 2 Crédito). "Virada" = quem liderava na 6ª rodada não venceu.

| Regras | Cidade vence | Rodadas | Virada | Distrito derrubado por Vulto mandado |
| --- | --- | --- | --- | --- |
| Base | 56 a 57% | 12 | 30% | – |
| + Soltar o Vulto | 49 a 51% | 13 | 36 a 38% | – |
| + Disputa | 88 a 89% | 11 | 17 a 18% | – |
| + Estandarte | 88 a 89% | 11 | 21 a 24% | – |
| + Mandar o Vulto, sem freio | 28 a 30% | 16 | 34 a 37% | 79 a 80% |
| + Mandar, 1 vivo por vez | 42 a 43% | 15 | 25 a 27% | 51% |
| + Mandar, Vulto mandado só saqueia (não ataca o Distrito) | 33 a 34% | 17 | 34 a 36% | 6 a 7% |
| + Mandar, 1 vivo por vez e só saqueia | 44 a 46% | 15 a 16 | 23 a 28% | 6% |
| + Mandar, robô afoito | 0% | 22 a 23 | 0% | 99% |

Leitura:
- A Disputa sozinha deixa a cidade forte demais (todo mundo ajuda a matar) e quem lidera dispara. O Mandar o Vulto compensa as duas coisas: a cidade volta para perto de 45% e as viradas sobem.
- Sem freio, o Vulto mandado derruba Distrito em 4 de cada 5 partidas: vira briga, não jogo. O freio "1 vivo por vez" segura a cidade; o "só saqueia" quase zera os Distritos derrubados pela sabotagem.
- Quem manda Vulto sem parar afunda a cidade: 0% de vitória. A derrota coletiva pune o abuso, como no Cutthroat Caverns e no Castle Panic.
- A duração fica em 15 a 16 rodadas, um pouco acima da meta de 12 a 15.

### Versão equilibrada (03/12/2026)

Metas: cidade vence 45 a 55%, partida de 12 a 15 rodadas, virada em 30 a 40%, sabotagem derruba Distrito em menos de 10% das partidas, nenhum assento e nenhuma estratégia dominante. Duas sementes, 3000 partidas cada; todos com Soltar o Vulto, Disputa, Estandarte, Mandar com os dois freios e primeiro jogador girando.

| Ajuste | Cidade vence | Rodadas | Virada | Derrubado por Vulto mandado | Vitórias por assento |
| --- | --- | --- | --- | --- | --- |
| Prêmio = nível do Vulto, Rei-Cinza na 8ª | 48% | 15 | 30% | 7% | 33/35/32 |
| Prêmio fixo de 2 | 45% | 15 | 35% | 9% | 35/33/32 |
| **Prêmio fixo de 2 e Rei-Cinza na 7ª (recomendada)** | **52 a 54%** | **14** | **34 a 35%** | **6%** | **34/33/33** |
| Recomendada, sem ninguém mandar Vulto | 90 a 92% | 10 | 26 a 27% | 0% | 33/34/33 |
| Recomendada, só o 1º jogador manda, com prudência | 83% | 11 | 32% | 1% | 36/35/29 |
| Recomendada, só o 1º jogador manda sem parar | 72% | 12 | 28 a 30% | 3 a 4% | **20**/48 a 51/29 a 31 |

Leitura:
- A versão recomendada cumpre todas as metas. Sem o primeiro jogador girando, o assento 1 ganhava até 55% das vezes; com o giro, cada assento fica perto de 33%.
- Prêmio fixo de 2 (em vez do nível do Vulto) aumenta as viradas: quem está atrás recupera sem depender de ter o Vulto mais forte na mão.
- O Rei-Cinza na 7ª encurta a partida em uma rodada e compensa a pressão extra do Mandar.
- Sabotar com prudência dá uma vantagem pequena (36% contra 33%), e mandar sem parar é punido: quem faz isso cai para 20% de vitórias e entrega o jogo ao vizinho. A sabotagem é uma ferramenta, não a estratégia vencedora.
- Sem ninguém mandar Vulto, a cidade fica fácil demais (90%). O Mandar faz parte do equilíbrio: tirar a regra exige outro ajuste de dificuldade.

### Mais difícil (03/12/2026)

Pedido do autor: a cidade vencia 90% quando ninguém mandava Vulto, e o jogo precisa ser mais difícil que o Kinfire Delve. As resenhas do Kinfire Delve divergem (há quem o ache fácil demais e quem não chegue ao chefe) e nenhuma publica taxa de vitória, então a meta ficou nossa: no Normal, a cidade vence cerca de 1 em cada 3 partidas, com ou sem sabotagem.

A causa dos 90%: o Vulto mandado saía da mão, era uma ameaça a mais. Calibrar a cidade com ele deixava o jogo fácil quando ninguém sabotava. O Desviar usa um Vulto que já está na cidade, e a pressão total não muda.

Normal (Rei-Cinza na 8ª, 2 ondas por rodada), duas sementes:

| Quem sabota | Cidade vence | Rodadas | Virada | Vitórias por assento |
| --- | --- | --- | --- | --- |
| Ninguém | 35% | 14 | 34 a 35% | 34/33/33 |
| Todos, com prudência | 34% | 14 a 15 | 29 a 32% | 32 a 36/34 a 35/30 a 32 |
| Só o 1º jogador, com prudência | 34 a 36% | 14 | 32 a 35% | 35 a 37/35 a 37/27 a 29 |
| Só o 1º jogador, sem parar | 34 a 36% | 14 | 31% | 32 a 33/37 a 40/27 a 30 |

Leitura:
- Com ou sem sabotagem, a dificuldade fica igual (diferença de 1 a 2 pontos): sabotar não facilita nem quebra a cidade.
- Sabotar não é a estratégia vencedora: quem desvia fica perto da média (32 a 37%). Quem paga a conta é o líder (cai para 27 a 30%), que é o objetivo da mecânica.
- Os Distritos caem na mesma quantidade com ou sem desvio. O desvio só muda qual Distrito cai.
- Sem o descarte de 1 carta, quem desviava sozinho ganhava 42 a 45%: o custo é o freio.
- A virada cai um pouco com todos sabotando (29 a 32%), ainda dentro da meta.

Limites: robôs simples, Prestígio só por nível de Vulto vencido, sem Ardil, sem Casas, sem melhorias. Os números comparam regras entre si; não preveem a mesa.

## Variantes para testar na mesa (uma por vez)

| Variante | Regra |
| --- | --- |
| A. Mão de 4 | No fim da rodada, pegue do descarte até ficar com 4 cartas na mão |
| B. Última onda | Quando o Rei-Cinza entra, o Explorar para |
| C. Guarda curta | O Rei-Cinza só fica protegido pelos Acampados, não pelas ondas na estrada |
| D. Chefe mais lento | O Rei-Cinza devasta a cada 2 rodadas |

Comece pela A, que mexe no gargalo maior. Anote em cada partida: rodadas, Vultos vencidos, cartas na mão no fim de cada rodada e em que rodada o chefe entrou.
