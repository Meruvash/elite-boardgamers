# Arcvalion: sistema do jogo v0.2

Dec 2, 2026

Arcvalion é um deck-builder de 1 a 6 jogadores em que cada mercador defende Valderren do cerco do Rei-Cinza. O baralho cresce vencendo os Vultos que estão no verso das próprias cartas, pela Espada ou pela Palavra, e cada carta fica mais forte com melhorias encaixadas no sleeve. Esta versão substitui as regras v0.1 (sleeve de um lado só, com três faixas); os números são pontos de partida para teste.

## Pilares

1. **Toda carta é uma escolha dupla.** Na frente, o que ela faz por você; no verso, o que ela cobra de você antes de chegar à mão.
2. **Ficar forte deixa o mundo mais perigoso.** Toda melhoria fortalece a sua carta e também o Vulto atrás dela.
3. **Lutar e negociar são caminhos iguais.** Todo Vulto pode ser vencido pela Espada (Força) ou pela Palavra (Confiança, Valor e Urgência). Nenhum dos dois caminhos pode dominar.
4. **A cidade é de todos, a vitória é de um.** Se Valderren cair, todos perdem; se o Rei-Cinza cair, vence quem tem mais Prestígio, somado ao Crédito que sobrou (2 Crédito valem 1 Prestígio).
5. **Nenhuma partida igual à outra.** Cidade montada por sorteio, Vultos embaralhados, chefe e clientes variando.
6. **Pouco atrito.** Uma camada de regra por vez, só entra o que aparecer nas decisões dos testadores.

## Regras v0.3: Turno direto (decisão do autor, 03/12/2026)

A rodada de 6 fases saiu: um turno agora é jogar cartas até acabarem as ações, e a Invasão roda sozinha. Vale para o jogo digital e para o físico. O digital é o playtest: o que funcionar no celular vem para a mesa, e o que não funcionar sai. Onde as seções abaixo contradizem esta, vale esta.

**O turno, em 4 passos:**

1. **Começo:** complete a mão até 5 cartas (do descarte; com as Brumas vazias, suba a Vigília). Receba a energia do turno (tabela abaixo).
2. **Jogue:** escolha uma carta e o Vulto alvo, e role os d20. Carta de Espada luta, carta de Palavra negocia; o caminho é o da carta.
3. **Combo:** cada carta já jogada no turno dá +1 na próxima tentativa, até +2.
4. **Fim:** acabou a energia, ou nenhuma carta da mão pode ser paga, e a Invasão roda (torres, Devastar, Construir, Explorar, a estrada anda). Próximo turno.

**Energia que cresce** (decisão do autor, 05/12/2026: "Energias pros custos mais elevados aumenta a cada turno"). A energia paga o custo das cartas. Ela começa em 3 no 1º turno de cada luta e sobe 1 por turno, até 7. Energia que sobra não passa para o turno seguinte. É ela que abre espaço para as cartas de custo 4 a 7.

| Turno da luta | 1 | 2 | 3 | 4 | 5 em diante |
| --- | --- | --- | --- | --- | --- |
| Energia | 3 | 4 | 5 | 6 | 7 |

**O que saiu da luta:**

| Antes | Agora |
| --- | --- |
| Crescimento com 3 escolhas | Mão completa até 5, sem escolha |
| Cartas Rápidas e Lentas | Tudo se joga antes da Invasão |
| Reforço com cartas da mão | O Combo faz esse papel |
| Mover o mercador, Alcance Aqui, Vizinho e Qualquer | Toda carta alcança qualquer Vulto da estrada |
| Mercado, melhorias e torres no meio da rodada | Nas paradas entre lutas (no digital, as paradas da Jornada) |
| Fase de Tempo e limiares de elementos | Saem |

**O que fica:** a carta de duas faces e as Brumas, a Vigília, Espada ou Palavra com d20, as melhorias de preço duplo, a estrada com o Relógio de Guerra e o Rei-Cinza.

**Em aberto:** com 2 ou mais jogadores na mesa, a Invasão roda depois do turno de todos (a testar); as 3 cartas da mão inicial; de onde sai o Espólio da criatura.

## A carta em sleeve de dois lados

Cada carta do jogador é um sleeve com quatro camadas, no máximo, da frente para trás:

| Camada | O que é | O que mostra |
| --- | --- | --- |
| Frente | Carta do mercador | Nome, custo em ações, ícones de efeito (Força, Defesa, Confiança, Valor, Urgência, Crédito) |
| Encaixe superior | Melhoria 1 (opcional) | Face da frente: um bônus para a sua carta. Face de trás: um agravante para o Vulto |
| Encaixe inferior | Melhoria 2 (opcional) | Igual ao superior, em outra posição da carta |
| Verso | Vulto | Os dois caminhos: Espada (Vida, Ataque) e Palavra (Confiança, Valor, Urgência e a objeção que o Vulto diz), mais a recompensa de cada um |

**Regras da carta:**

- **Dois encaixes, nunca mais.** O limite físico do sleeve é o freio contra o efeito bola de neve: você escolhe que carta merece a melhoria.
- **Melhoria é permanente.** Uma vez no sleeve, não sai. A exceção é a Superação, que cobre um Vício (seção RPG).
- **Melhoria tem preço duplo.** A face da frente fortalece você; a face de trás fortalece o Vulto. Uma carta muito melhorada é difícil de recuperar quando volta às Brumas.
- **Dois tipos de melhoria**, com o mesmo formato físico:
  - **Preceitos** (os 28 do Guia do Jogador): fortalecem negociação; atrás, o Vulto fica mais difícil de convencer.
  - **Espólios:** fortalecem combate e defesa; atrás, o Vulto fica mais difícil de derrubar.

## Anatomia da carta e as 10 cartas iniciais

A frente de cada carta tem estes campos (a moldura está descrita logo depois da tabela):

| Campo | O que é | Por que importa |
| --- | --- | --- |
| Custo | 0, 1 ou 2 das 3 ações da rodada | Cartas fortes custam a rodada quase inteira |
| Velocidade | **Rápida** (antes da invasão) ou **Lenta** (depois) | Rápidas previnem; Lentas são mais fortes, mas chegam tarde |
| Elementos | Espada, Coração (Confiança), Moeda (Valor), Ampulheta (Urgência) | Somados na rodada, disparam os limiares da sua Origem |
| Alcance | **Aqui**, **Vizinho** ou **Qualquer** | Com 4 Distritos em anel, estar no lugar certo é parte da jogada |
| Efeito | Espada ou Palavra contra um Vulto, Defesa, Crédito, controle | O texto da carta |
| Encaixes | Dois recortes na lateral para as melhorias | O limite físico do sleeve |

**A moldura (v2, feita em código).** Estudamos como Star Wars Unlimited, Altered e Netrunner organizam a carta e ficamos só com as convenções comuns aos card games: custo no canto superior esquerdo, arte grande em cima, nome e linha de tipo entre a arte e o texto, texto num quadro claro e liso, números de combate nos cantos de baixo e código da carta no rodapé. Do Altered vem a ideia de uma área separada para o efeito secundário, que aqui virou as duas caixas gêmeas de Apoio e Ardil. A forma é nossa:

| Elemento | Na Arcvalion |
| --- | --- |
| Custo | Lacre pendente (pentágono que desce da borda) na cor do caminho, com "ação" escrito embaixo |
| Ícones | Coluna de quadrados arredondados sob o lacre, sobre a arte |
| Velocidade | Aba no canto direito: Rápida (verde) ou Lenta (vinho), com "antes" ou "depois da Invasão" |
| Nome | Faixa escura com fio na cor do caminho; o Alcance fica num selo à direita do nome |
| Texto | Quadro claro, letra de 34 px (cerca de 7 pt na carta impressa), palavras-chave em negrito |
| Apoio e Ardil | Duas caixas lado a lado, com cabeçalho verde e vinho e o custo em ações |
| Vulto | Lacre com o nível, Vida num escudo vinho e Ataque num círculo escuro, ícones da Palavra com a quantidade, a objeção entre aspas e o nome de Caído no rodapé |
| Encaixes | Duas marcas na borda direita, onde entram as melhorias |

Arquivo: `moldura/moldura.html`. As cartas de Vulto ainda usam arte provisória.

**Limiares (os poderes inatos).** O tabuleiro da Origem tem dois poderes que disparam sozinhos no fim da rodada quando os elementos jogados chegam a um nível. Exemplo do Arauto, **Faro do Arauto**:

- 2 Coração: olhe a próxima carta de Invasão.
- 2 Coração e 1 Ampulheta: mova 1 Vulto para um Distrito vizinho antes do próximo Devastar.
- 3 Coração e 2 Ampulheta: tire 1 Fortificação de qualquer Vulto.

As melhorias também trazem elementos, então montar uma carta é também montar o caminho até os limiares.

**As 10 cartas iniciais do Arauto** (as imagens de frente e verso foram entregues na conversa):

| Carta | Custo | Vel. | Elementos | Efeito | Vulto no verso (Espada · Palavra) |
| --- | --- | --- | --- | --- | --- |
| Golpe de Guarda | 1 | Rápida | Espada | Espada +2; ou tira 1 Fortificação | Batedor de Cinza (Vida 3, Ataque 1 · C U) |
| Investida | 2 | Lenta | Espada Espada | Move a um vizinho e Espada +4 | Saqueador de Celeiro (4, 1 · V U) |
| Carroças em Barricada | 1 | Rápida | Espada | Distrito +2 Defesa na rodada | Mercenário sem Soldo (4, 2 · V V) |
| Palavra Mansa | 1 | Rápida | Coração | +1 Confiança ou +1 Urgência; 1 dado a mais no primeiro avanço | Lobo da Fumaça (3, 2 · C C C) |
| Proposta Selada | 2 | Lenta | Moeda Moeda | +2 Valor (portão de Urgência); +2 Crédito se vencer | Cobrador dos Lenmark (5, 1 · C V U) |
| O Espelho do Amanhã | 1 | Lenta | Ampulheta Ampulheta | +2 Urgência; se completar, o Vulto não Devasta | Desertor Assustado (2, 1 · C) |
| Ouvir nas Tavernas | 1 | Rápida | Coração Ampulheta | Olha e reordena as Brumas ou olha a Invasão; +1 Confiança | Contrabandista (3, 1 · V C) |
| Bolsa de Viagem | 0 | Rápida | Moeda | +2 Crédito (+1 com outra Moeda) | Arauto do Rei-Cinza (4, 1 · U U) |
| Trégua Armada | 1 | Lenta | Espada Coração | Troca o caminho de um Vulto sem perder progresso, +1 | Sentinela de Cinza (5, 1 · C C U) |
| Vício: Medo de Insistir | 1 | Lenta | Ampulheta | Na mão: 1 dado a menos ao rolar Urgência | Sombra do Medo (3, 1 · C C) |

## Dificuldade e equilíbrio das melhorias

**O dado de Arcvalion** é o d20 comum lido por tabela: 1 a 7 Espada, 8 a 10 Confiança, 11 a 13 Valor, 14 a 16 Urgência, 17 a 20 **Estrela da Manhã** (vale qualquer ícone da Palavra). Cada dado tem 35% de chance de ajudar qualquer caminho, Espada ou Palavra. A troca do d6 de ícones (33%) pelo d20 foi simulada em todas as tabelas, no modo normal, nas famílias e no Modo Honra, com 40 mil partidas por caso: nenhuma chance mudou mais que 3 pontos, por isso as tabelas ficaram como estavam. Script e resultado: referencias/mageknight/d20.py e d20\_resultado.txt.

**Histórico: o peso do Empenho (regra antiga, com Vida de 3 a 9; substituída pelo Reforço em dez/2026).** Empenhar 1 carta somava 1 ao caminho:

| Tentativa | Sem Empenho | Com 1 carta empenhada |
| --- | --- | --- |
| Sentinela, carta básica, contra nível 1 | 56% | 100% |
| Sentinela, carta básica, contra nível 1 forte | 11% a 19% | 55% |
| Guardião, 2 melhorias, contra nível 2 forte | 70% | 100% |
| Guardião, 2 melhorias, contra nível 3 | 4% a 9% | 26% |
| Vigia-Mor, 2 melhorias, contra nível 3 | 41% | 80% |
| Vigia-Mor, 2 melhorias, contra nível 3 forte | 11% | 41% |

Com 2 cartas, quase todo teste do mesmo nível virava 100%, por isso o limite é 1 carta por tentativa. Empenho como dado extra (em vez de +1) somava só 10 a 15 pontos e não criava a decisão. Um Empenho e um Apoio juntos fecham um Vulto um nível acima do seu, e custam uma carta da sua mão e uma ação de outro jogador.

**A meta (régua do Kinfire Delve):** um Vulto do seu nível quase nunca cai de primeira (de 3% a 50%, conforme for fraco ou forte), mas cai até a 2ª tentativa. O progresso fica marcado, então insistir vale, mas custa ações, cartas de reforço e dá tempo para a invasão.

| Situação (Golpe de Guarda, Espada +2) | Sentinela, 2 dados | Guardião, 3 dados |
| --- | --- | --- |
| Batedor sem Fortificação (Vida 3) | 56% | 70% |
| Batedor com 1 Fortificação (Vida 5), sem melhoria | 0% | 4% |
| Mesmo Batedor, carta com 1 melhoria de +1 Espada | 11% | 26% |
| Mesmo Batedor, carta com 2 melhorias de +1 Espada | 56% | 70% |

A tabela mostra o desenho pedido: um Vulto que recebeu Fortificação só cai de forma confiável com cartas melhoradas, e mesmo assim depende do dado.

**O preço duplo da melhoria (como no Unstoppable).** Regra de projeto para escrever cada melhoria:

- **Face da frente vale cerca de 2 pontos:** por exemplo, +1 Espada e +1 elemento, ou +1 Confiança e 1 dado a mais.
- **Face de trás vale cerca de 1 ponto no Vulto:** +1 Vida, +1 Ataque ou +1 ícone na Palavra.
- **O equilíbrio:** o bônus vale toda vez que você joga a carta; o custo só aparece quando ela volta às Brumas e sai como Vulto. Melhorar muito uma carta deixa o Vulto dela entre os mais perigosos da mesa.
- **Níveis dos Vultos:** ver a Tabela de equilíbrio dos Vultos, logo abaixo. Do nível 2 em diante, vencer sem melhorias fica improvável.

## Tabela de equilíbrio dos Vultos

Regra de ouro: **um Vulto do mesmo nível do mercador cai até a 2ª tentativa, por qualquer dos dois caminhos, como os desafios do Kinfire Delve (dificuldade 7 a 9: de 12% a 49% no 1º turno e quase 100% até o 2º).** Os números abaixo foram calibrados por simulação (40 mil partidas por combinação), com a carta de ação, até 2 reforços e os dados da Vigília.

### De onde vêm os números (o Guia do Jogador)

| No RPG | No jogo de cartas |
| --- | --- |
| Trilhas de 0 a 6 e limiar de fechamento Confiança 3, Valor 4, Urgência 4 | A Palavra de cada Vulto é a distância até o limiar. A rendição do Rei-Cinza usa o limiar inteiro |
| Pool de dados pela Vigília (Sentinela 1, Guardião 2, Vigia-Mor 3) | Sentinela rola 2, Guardião 3, Vigia-Mor 4: aqui toda tentativa rola, então o piso sobe 1 |
| Teto de movimento: no máximo 2 por jogada | Regra de design: nenhuma carta é impressa com mais de 2 num mesmo ícone |
| Resistência Forte e Fraca (a objeção do cliente) | Vira só a objeção impressa no Vulto, lida em voz alta por quem interpreta (a voz do Vulto). Não mexe nos números |
| Resultados graduados (não existe só acerto e erro) | O progresso fica marcado: uma tentativa que falhou ainda adianta a próxima |
| Portão de fase (Valor antes da Urgência não cola) | Valor só conta depois que a Urgência pedida estiver cheia |

### A curva do mercador

| Vigília | Dados | Espada por carta | Ícones de Palavra por carta | Melhorias esperadas |
| --- | --- | --- | --- | --- |
| Sentinela | 2 | 2 (3 com melhoria) | 1 (2 com melhoria) | 0 a 1 |
| Guardião | 3 | 4 a 5 | 3 a 4 | 1 a 2 |
| Vigia-Mor | 4 | 6 a 7 | 5 a 6 | 2 a 4 |

O mercador tem **Vida 10**, como no Kinfire Delve. O modo difícil agora é o Modo Honra (veja "Modo Honra", abaixo), que muda o combate e a negociação, não a Vida.

### Os Vultos por nível

| Nível | Onde aparece | Vida (Espada) | Ataque | Palavra (total e exemplo) | Recompensa |
| --- | --- | --- | --- | --- | --- |
| 1 fraco | Cartas iniciais | 6 | 1 | 5 (C2 V1 U2) | +1 Crédito ou Espólio comum |
| 1 forte | Cartas iniciais | 7 | 2 | 6 (C2 V2 U2) | +1 Crédito ou Espólio comum |
| 2 fraco | Ofícios de Guardião | 8 | 2 | 7 (C3 V2 U2) | +2 Crédito ou Espólio |
| 2 forte | Ofícios de Guardião | 9 | 3 | 8 (C3 V2 U3) | +2 Crédito ou Espólio, +1 Esperança |
| 3 fraco | Ofícios de Vigia-Mor | 10 | 3 | 9 (C3 V3 U3) | +3 Crédito ou Espólio raro |
| 3 forte | Ofícios de Vigia-Mor | 11 | 4 | 10 (C4 V3 U3) | +3 Crédito ou Espólio raro, +1 Prestígio |

**A conta que liga as duas colunas:** a Palavra pede 1 ponto a menos que a Vida em todos os níveis, porque cada ícone precisa ser do tipo certo. A escala dobrou em dez/2026 (antes a Vida ia de 3 a 9) para ficar na proporção do Kinfire Delve, em que o desafio comum tem dificuldade 7 ou 8 e a carta típica vale 2.

**Modificadores:**

- **Fortificação:** +2 Vida, +1 Ataque, +1 ícone (repete o primeiro exigido).
- **Melhoria na carta:** cada melhoria encaixada soma, no Vulto do verso, +1 Vida ou +1 ícone, conforme a face de trás dela.
- **Família:** criatura = Vida +1, Ataque +1, sem Palavra. Pessoa = Vida +2, lutar custa 1 Prestígio, Palavra da tabela. Caído = pessoa com a Palavra fechada e Ataque +1.
- **Habilidade forte no Devastar** (avançar o Relógio, dar Suspeita): o Vulto perde 1 de Vida ou 1 ícone para pagar.

### Chances simuladas

E = Espada, P = Palavra. Cada tentativa: 1 carta de ação (Sentinela 2 a 3, Guardião 3 a 4, Vigia-Mor 4 a 5), até 2 reforços (+1 ou +2) e os dados da Vigília. Sem Fortificação entre as tentativas e sem Apoio de outros jogadores.

| Mercador | Vulto | Vence na 1ª (E / P) | Vence até a 2ª (E / P) |
| --- | --- | --- | --- |
| Sentinela | Nível 1 fraco (Vida 6, Palavra 5) | 47% / 41% | 100% / 100% |
| Sentinela | Nível 1 forte (Vida 7, Palavra 6) | 16% / 18% | 100% / 98% |
| Guardião | Nível 2 fraco (Vida 8, Palavra 7) | 27% / 31% | 100% / 100% |
| Guardião | Nível 2 forte (Vida 9, Palavra 8) | 7% / 13% | 100% / 99% |
| Vigia-Mor | Nível 3 fraco (Vida 10, Palavra 9) | 14% / 21% | 100% / 100% |
| Vigia-Mor | Nível 3 forte (Vida 11, Palavra 10) | 3% / 9% | 100% / 100% |

**A régua do Kinfire Delve** (mesma medida; carta de ação e boosts sorteados das 42 cartas de herói lidas, 4 dados do manual): dificuldade 7 cai em 49% no 1º turno e 100% até o 2º; dificuldade 8, 26% e 100%; dificuldade 9, 12% e 98%; dificuldade 13, 0% e 60%. A carta de herói típica vale 2 (22 de 49 cartas com valor), o boost típico +1, o herói tem Vida 10 e a falha custa quase sempre 1 de dano. Fonte de cada número: referencias/kinfire/kinfire\_delve\_dados\_com\_fonte.csv (121 linhas; manual oficial de Vainglory's Grotto, transcrições do RulesPal e fotos de cartas em resenhas). Cobertura: 33 dos 171 desafios e cerca de 50 das 108 cartas de herói; não há lista oficial completa publicada. Scripts: referencias/kinfire/sim.py e sim2.py.

**O que a simulação deixa de fora:** a Fortificação entre rodadas (+2 Vida), o Apoio de outros jogadores, a mão que esvazia com os reforços e as famílias (criatura +1 Vida e +1 Ataque; Pessoa pela Espada +2 Vida). Testar na mesa.

A segunda tentativa quase sempre fecha, mas custa outra carta e outra ação. O aperto do jogo não está num Vulto sozinho: está em várias ondas chegando ao mesmo tempo para uma mão de 3 a 5 cartas.

### Dano, base e chefe

| Item | Valor |
| --- | --- |
| Vida do mercador | 10 (também no Modo Honra) |
| Falhar na Espada | Você toma o Ataque do Vulto menos a sua Defesa |
| Falhar na Palavra | +1 Suspeita |
| Vida de cada Distrito | 6 losangos; a Muralha, 8 (decisão do autor, 05/12/2026: a antiga Defesa entrou na Vida, 2 losangos por ponto) |
| Vida do Rei-Cinza | 12 por jogador, +2 por Cinza, +2 por degrau de Vigília acima de Sentinela de cada mercador |
| Ataque do Rei-Cinza | 4, +1 por Cinza |
| Rendição do Rei-Cinza | Confiança 3, Valor 4 e Urgência 4 por jogador (o limiar do Guia) |

### Modo Honra (a dificuldade do Mage Knight)

O Modo Honra é o modo difícil do Arcvalion e substitui o antigo "modo difícil" (Vida 8). Serve para qualquer um dos três modos de jogo (Aurora, Confronto e Véu). O mercador continua com Vida 10: o que muda é o combate e a negociação. A régua é o Mage Knight: contra um inimigo do seu tamanho você quase sempre vence, mas paga caro; contra um inimigo acima do seu nível, quase não vence.

**A tentativa no Honra.** Jogue 1 carta como ação e até 2 cartas da mão como reforço. Cada reforço vale o número de Apoio impresso nele (+1 ou +2) e vai para o descarte. Depois role os dados da sua Vigília (Sentinela 2, Guardião 3, Vigia-Mor 4).

**Três regras da Espada:**

1. **O Vulto golpeia em toda tentativa.** Não só quando você falha: a cada tentativa você toma o Ataque do Vulto menos a sua Defesa e o seu bloqueio.
2. **Reforço pode bloquear.** Cada reforço soma o seu valor no ataque ou no bloqueio, à sua escolha. É a decisão do Mage Knight: bater ou se proteger.
3. **Carta Rápida resolve antes do golpe.** Se a ação Rápida derrubar o Vulto, ele não chega a golpear.

**Vida e Ataque dos Vultos no Honra:**

| Vulto | Vida (Sentinela / Guardião / Vigia-Mor) | Ataque |
| --- | --- | --- |
| Fraco, do seu nível | 6 / 8 / 10 | 3 |
| Forte, do seu nível | 7 / 9 / 11 | 4 |
| Um nível acima | 9 / 11 / 13 | 4 |

Lutar contra uma Pessoa continua custando Vida +2 e 1 Prestígio.

**A Palavra no Honra.** Mesma tentativa (1 ação, até 2 reforços, os dados). A Pessoa não golpeia quem negocia. **Se a Palavra falhar, você ganha 1 Suspeita e perde metade do progresso marcado** (arredonde o que fica para baixo). A pessoa ouviu, mas ainda não confia.

| Vulto | Palavra (Sentinela / Guardião / Vigia-Mor) | Exemplo de ícones (Sentinela) |
| --- | --- | --- |
| Fraco | 5 / 7 / 9 | C2 V1 U2 |
| Forte | 6 / 8 / 10 | C2 V2 U2 |
| Um nível acima | 7 / 9 / 12 | C3 V2 U2 |

A Palavra pede 1 ponto a menos que a Vida, como no resto do jogo.

**Chances simuladas no Honra** (30 a 60 mil partidas por caso; mercador com Vida 10):

| Situação | Vence até a 2ª tentativa | Custo médio |
| --- | --- | --- |
| Espada, Vulto fraco do seu nível | 100% (22% sem dano) | 2,1 de Vida |
| Espada, Vulto forte do seu nível | 89% a 95% | 3,6 de Vida |
| Espada, Vulto um nível acima | 27% a 51% | 4,3 a 4,8 de Vida |
| Espada contra Pessoa fraca | 59% a 79% | 2,2 a 2,4 de Vida e 1 Prestígio |
| Palavra, Pessoa fraca | 74% a 83% | Suspeita, nenhum dano |
| Palavra, Pessoa forte | 59% a 68% | Suspeita, nenhum dano |
| Palavra, Pessoa um nível acima | 34% a 38% | Suspeita, nenhum dano |

**Comparação com o Mage Knight** (baralho inicial, mão de 5, 1 carta forte por turno, inimigos reais com resistências):

| Mage Knight | Vence | Vence sem ferimento | Ferimentos (nocaute em 5) |
| --- | --- | --- | --- |
| Inimigo verde | 98% | 63% | 1,0 |
| Inimigo cinza | 85% | 39% | 1,2 |
| Marrom e violeta | 75% a 93% | 15% a 18% | 2,4 a 3,4 |
| Branco e vermelho | 16% a 63% | 0% | 1,9 a 3,2 |
| Recrutar Unidade nível 1 / 2 / 3 (Influência) | 100% / 74% / 50% | — | nenhum |

O Vulto fraco do Honra equivale ao inimigo verde no dano (cerca de 20% da Vida), o forte ao cinza e marrom, e o de um nível acima ao branco e vermelho. A Palavra segue a Influência: negociar é mais fácil que lutar e não fere.

**De onde vieram os números.** As regras de combate e de ferimento do Mage Knight foram lidas no livro de regras da Ultimate Edition. A armadura e o ataque dos inimigos e o custo das Unidades vêm de dois jogos digitais feitos por fãs no GitHub, que concordam entre si; não há foto oficial dos tokens. Planilha com fonte de cada número e os scripts em referencias/mageknight/ (mageknight\_dados\_com\_fonte.csv, mk2.py, honra2.py, palavra.py, palavra3.py).

**O que a simulação deixa de fora:** várias ondas de Vultos ao mesmo tempo; a mão que esvazia com os reforços; o Portão, que trava o Valor; e a Fonte de mana do Mage Knight, considerada sempre disponível (o que deixa o Mage Knight um pouco mais fácil do que é). Testar na mesa antes de fechar.

### Como gerar um Vulto novo

1. Escolha o nível pelo baralho de onde a carta sai: iniciais são nível 1, Ofícios de Guardião são nível 2, Ofícios de Vigia-Mor são nível 3.
2. Copie a linha base (fraco ou forte) da tabela.
3. Escolha a família: criatura (só Espada) ou pessoa (os dois caminhos, com um nome de Caído no rodapé).
4. Distribua os ícones da Palavra: nunca Valor sem Urgência, e nenhuma trilha com mais da metade do total.
5. Escreva o Devastar. Se for forte, pague com 1 de Vida ou 1 ícone.
6. Dê as duas recompensas: a da Espada é material (Crédito, Espólio); a da Palavra é social (informação, aliado, Esperança).
7. Confira na tabela de chances: o Vulto tem que ficar dentro da faixa do nível dele pelos dois caminhos.

### Ajustes nas 10 cartas iniciais

- **Cobrador dos Lenmark** e **Sentinela de Cinza** estão com Vida 5, acima do nível 1: passam para Vida 4.
- As outras 8 já estão na faixa.

### Plano de teste

1. Partidas solo do Sentinela até o Vigia-Mor, anotando quantas tentativas cada Vulto levou e quantas cartas sobraram na mão por rodada.
2. Meta da partida inteira: jogadores experientes vencem entre 40% e 60% das partidas; iniciantes, entre 20% e 35%.
3. Se a Palavra vencer mais de 10 pontos acima da Espada (ou o contrário) em qualquer nível, ajuste 1 ícone ou 1 de Vida naquele nível e simule de novo.

## As Brumas

As Brumas são o baralho de cada jogador, sempre com o lado do **Vulto** virado para cima. Como Avalon, Valderren vive escondida pela névoa, e cada carta sua está atrás de um Vulto: um soldado de cinza, um nobre, uma fera, um contrabandista. Você não compra cartas no início do turno: **para trazer uma carta para a mão, alguém precisa vencer o Vulto que está na frente dela.**

- **Como os Vultos saem das Brumas:** pelo Explorar da invasão, que puxa Vultos do topo das Brumas dos jogadores em rodízio, ou pelo crescimento Chamar das Brumas, que coloca o seu próximo Vulto no Distrito onde você está. Todo Vulto fora das Brumas está numa onda da estrada ou Acampado num Distrito.
- **Vencer:** a bruma se abre, a carta vira e o lado do mercador vai para a mão do dono. Quem venceu leva a recompensa.
- **Cartas jogadas** vão para o seu descarte. Elas voltam para a mão pelo crescimento Recolher.
- **Brumas vazias = subir na Vigília.** Quando a sua última carta sai das Brumas, embaralhe o descarte com o lado do Vulto para cima (ele vira as novas Brumas) e suba um degrau da Vigília: Sentinela, depois Guardião, depois Vigia-Mor. Cada degrau dá um dado a mais e um benefício permanente e, em troca, faz o Rei-Cinza ganhar Vida.
- **Carta nova (Recrutamento):** custa 1 ação e Crédito. A carta de Ofício da sua Vigília chega com um Vulto do mesmo nível e entra no **fundo** das Brumas.
- **Baralho inicial:** as 10 cartas iniciais (9 da sua Origem e 1 Vício do Temperamento). Você começa com 3 na mão, escolhidas pela Origem, e as outras 7 viram Brumas.

## A rodada

Seis fases, na ordem do Spirit Island: os jogadores agem antes e depois da invasão, e escolher o momento é metade da estratégia. As fases 1, 2 e 4 são simultâneas, para que uma mesa de 6 não fique esperando.

1. **Crescimento.** Cada jogador recebe 3 ações (a Tríade) e escolhe uma opção de crescimento:
   - **Recolher:** pegue de volta 2 cartas do seu descarte para a mão.
   - **Investir:** ganhe 2 de Crédito.
   - **Chamar das Brumas:** coloque o Vulto do topo das suas Brumas no Distrito onde você está, para enfrentá-lo e ganhar a carta. E mova o seu mercador 1 Distrito.
2. **Cartas Rápidas.** Joguem as cartas Rápidas. Elas agem antes da invasão, então servem para impedir um Devastar ou derrubar um Vulto antes que ele receba Fortificação. Em compensação, são mais fracas.
3. **Invasão.** As torres disparam e o automa age na ordem **Devastar, Construir, Explorar**, e a fila anda (seção da invasão).
4. **Cartas Lentas.** Joguem as cartas Lentas. São mais fortes, mas a invasão já agiu.
5. **Mercado.** Gaste Crédito em melhorias e torres. É aqui que fica a mesa de negócios (seção Negociação à mesa).
6. **Tempo.** Confira os limiares de elementos (seção da carta), descarte as cartas jogadas e avance o Relógio de Guerra em 1.

Todas as cartas, Rápidas ou Lentas, saem das mesmas 3 ações: gastar cedo dá controle, gastar tarde dá força. A mão não é renovada no fim da rodada: ela cresce vencendo Vultos e com o Recolher.

## Vencer os Vultos: Espada ou Palavra

Todo Vulto pode ser vencido de dois jeitos, e o verso de cada carta traz os dois caminhos impressos:

| Caminho | O que o Vulto mostra | Se você falhar | Recompensa extra |
| --- | --- | --- | --- |
| **Espada** (lutar) | Vida (quanta Força precisa) e Ataque | Você toma o Ataque dele, menos a sua Defesa | Um Espólio, se tiver o ícone |
| **Palavra** (negociar) | O que ele precisa ouvir em Confiança, Valor e Urgência (ex.: C1 U1) e a objeção que ele diz | +1 de Suspeita | Um ganho social: Crédito, informação, aliado num Distrito ou Preceito com desconto |

Nem todo Vulto aceita os dois caminhos. Há três famílias: criaturas (só Espada), pessoas (os dois caminhos, e a Palavra é bem mais fácil) e Caídos (pessoas que a Cinza tomou, só Espada). As regras estão em "As três famílias de Vultos", logo abaixo.

**Como enfrentar um Vulto** (custa as ações impressas no canto da carta, no mínimo 1; a carta já é a ação, não se paga nada além disso):

1. Escolha um Vulto ao alcance da carta (Aqui, Vizinho ou Qualquer) e um caminho, Espada ou Palavra.
2. Jogue 1 carta. Os ícones dela que servem ao caminho somam progresso.
3. **Reforce, se quiser.** Antes de rolar, jogue até 2 cartas da mão como reforço. Cada uma soma ao caminho o número de Apoio impresso nela (+1 ou +2) e vai para o descarte. Reforçar não gasta ação, mas a mão não se renova sozinha: é gastar a mão para garantir o teste. É o boost do Kinfire Delve e substitui o antigo Empenho (dez/2026).
4. Role os d20 da sua Vigília: Sentinela rola 2, Guardião 3, Vigia-Mor 4. Leia cada resultado na tabela do dado; cada face que serve ao caminho soma 1.
5. Marque o progresso na carta; ele fica de uma rodada para a outra. Completou: a bruma se abre e a carta vai para a sua mão, com a recompensa do caminho.
6. Não completou: sofra a penalidade do caminho.
7. Trocar de caminho no meio não zera mais o progresso: a carta do outro caminho Confunde ou Ameaça. Ver "Misturar Espada e Palavra", logo abaixo.

### Misturar Espada e Palavra (decisão do autor, 04/12/2026)

Pedido do autor: "usar a palavra precisa servir pra algo quando o inimigo já tiver recebido dano: confundir o inimigo, aumentando potencialmente o dano da próxima carta de dano. E usar dano em alguém que já está sendo persuadido pela palavra deve servir para ameaçar, aumentando a urgência do inimigo mas diminuindo a confiança." Na segunda versão, do mesmo dia: "o uso de cartas consecutivas dá benefícios", e a mistura vale contra os chefes, com regra própria para o Imortal. Vale na mesa e no digital (números em `MISTURA`, no `motor_mesa.js`).

**Confundir.** Carta de Palavra num Vulto que já tem dano: o dano fica e a Palavra não avança. O Vulto fica Confuso: ponha sobre ele o marcador "Confuso +N", com +1 para cada 2 ícones de Palavra obtidos (fixos e dados, arredondando para cima, mínimo +1).

- **Em sequência, sem teto.** Cada Confundir no mesmo alvo, no mesmo turno, soma +1 a mais que o anterior: o 2º dá +1 extra, o 3º dá +2 extra.
- A próxima carta de Espada nesse alvo gasta todo o Confuso como bônus de Espada. Se gastou 3 ou mais, o alvo fica **Atordoado** (veja abaixo).

**Ameaçar.** Carta de Espada num Vulto que já tem progresso de Palavra: não fere e não zera. Cada 2 de dano que a carta daria viram +1 Urgência (arredondando para cima, mínimo +1). Se isso completar a Palavra, ele é convencido.

- Só a 1ª Ameaça do turno em cada alvo tira 1 de Confiança.
- Da 2ª Ameaça em diante, a Urgência que sobra vira Valor (o portão de fase já está aberto).
- Na 3ª Ameaça seguida no mesmo alvo, ele fica **Atordoado**.

**Atordoado** (decisão do autor, 05/12/2026: Desnorteado, Atordoado e Apavorado viraram um estado só). Ganha-se com uma Espada que gasta 3 ou mais de Confuso ou com a 3ª Ameaça seguida no mesmo alvo.

- **Vulto:** neste turno, não revida, não ataca e não anda.
- **Chefe:** não revida esse golpe, e você ganha 2 de Guarda.
- O antigo "+1 de energia com 5 de Confuso" saiu do jogo.

**Rendição pelo medo** (decisão do autor, 05/12/2026: "a ameaça no jogo tem que ter uma possibilidade de convencer o inimigo [...] A chance tem que ser pequena, mas tem que existir"; revisada no mesmo dia para 20% fixos). Toda Ameaça num Vulto que não fecha o acordo pode fazê-lo se render: role 1d20 logo depois dela e, com **17 ou mais** (20%), ele se rende.

- Rendido, conta como convencido pela Palavra: as barras se completam, o Vulto vira Aliado e deixa a carta, com a recompensa social de uma conversa bem-sucedida.
- **Chefes nunca se rendem.**

**O que não muda.** Nenhuma das duas pune por "não vencer". O Vulto atingido e de pé revida no fim do turno, como sempre (salvo Atordoado). Vulto sem progresso nenhum: a carta só define o caminho. Trégua Armada e Duas Línguas continuam convertendo o progresso.

**Chefes: BATALHA ou AUDIÊNCIA** (decisão do autor, 05/12/2026). Pedido do autor: "caso alguém queira mudar a opção inicial, que era usar a espada contra o chefe e lutar, e passar a usar a palavra para ter uma audiência, essa pessoa precisa gastar 4 cartas consecutivas. Aí ninguém faz isso sem querer."

- A primeira carta jogada num chefe que conversa escolhe o modo: Espada abre a **BATALHA**, Palavra abre a **AUDIÊNCIA**. Marque o modo sobre a carta do chefe.
- Na BATALHA, carta de Palavra não avança a conversa: só **Confunde**. Na AUDIÊNCIA, carta de Espada não fere: só **Ameaça**.
- **Trocar de modo:** jogue 4 cartas seguidas do outro tipo no chefe. As três primeiras Confundem ou Ameaçam como sempre (conte 1/4, 2/4, 3/4). Na quarta o modo vira e o Confuso acumulado se apaga. Uma carta do tipo do modo atual no meio zera a contagem.
- O progresso do modo antigo (dano ou barras de Palavra) fica guardado: quem volta não recomeça do zero.
- Vultos comuns e Elites não mudam: seguem as regras de Confundir e Ameaçar acima.

**Koschei, o Imortal.** É a exceção: nele Espada e Palavra andam juntas, sem modo e sem mistura (ele não se confunde nem se ameaça: quem guardou a morte longe do corpo não tem medo). A regra do ovo fica igual: complete uma trilha de Palavra para a Espada poder derrubá-lo.

**Cruzar os encaixes.** Um Preceito numa carta de Espada passa a servir: quando a carta Ameaça, os ícones do Preceito entram na conversa. Um Espólio de Espada numa carta de Palavra também: quando a carta Confunde, o +Espada dele soma no Confuso. Antes, o encaixe "errado" não fazia nada.

**Componentes.** Marcador "Confuso +N" (ícone `ic_confuso`). O ícone `ic_ameaca` marca a Ameaça.

**Medição** (robô do digital, 400 Descidas com tudo no máximo; o robô é pouco confiável): sem a mistura, 28% de vitória; com a mistura, 38%. A diferença é de 10 pontos, o teto que o autor pediu ("até 10% mais fácil").

**O dado é o d20 comum.** Cada jogador usa o seu d20 de RPG, e o resultado vira uma face pela tabela impressa no playmat do jogador. O que vale é a face, não o número: o d20 nunca é somado à Vida.

| d20 | Face | Chance |
| --- | --- | --- |
| 1 a 7 | Espada | 35% |
| 8 a 10 | Confiança | 15% |
| 11 a 13 | Valor | 15% |
| 14 a 16 | Urgência | 15% |
| 17 a 20 | Estrela da Manhã (qualquer ícone da Palavra) | 20% |

Cada d20 tem 35% de chance de ajudar a Espada e 35% de ajudar a Palavra (15% do ícone certo mais 20% da Estrela). Quem preferir pode usar o d6 com ícones gravados (Espada, Espada, Confiança, Valor, Urgência, Estrela), que dá 33% para cada caminho: as tabelas do jogo valem para os dois.

**Estrela da Manhã.** A Estrela da Manhã continua valendo um ícone da Palavra e, uma vez por rodada, dispara também o efeito de Estrela impresso no tabuleiro da sua Origem (o Arauto olha o próximo Vulto das Brumas; o Selador põe 1 de Urgência num Cliente de Selo). A sorte passa a ter a cara do personagem.

**Regras herdadas do Guia do Jogador** para a Palavra:

- **Portão de fase:** Valor só conta depois que a Urgência pedida estiver cheia. Valor antes da hora é fruta verde.
- **Teto de movimento** (regra de design, não de jogo): nenhuma carta nem melhoria é impressa com mais de 2 num mesmo ícone.

### As três famílias de Vultos

O baralho das Brumas tem metade de criaturas e metade de pessoas. Os números saem da tabela "Os Vultos por nível", com o ajuste da família.

| Família | Espada | Palavra | Vencer dá |
| --- | --- | --- | --- |
| **Criatura da Cinza** | Vida +1 e Ataque +1 sobre a tabela | Não tem: não há o que negociar com o que a Cinza criou | Recompensa da Espada e sempre 1 Espólio. Nunca vira Aliado |
| **Pessoa** | Vida +2 sobre a tabela, e lutar custa 1 Prestígio | A da tabela, com a objeção impressa | Pela Palavra: recompensa social e 1 Aliado (a pessoa vem para o seu lado). Pela Espada: só a recompensa da Espada |
| **Caído** (pessoa tomada pela Cinza) | A Vida da pessoa, Ataque +1; lutar não custa Prestígio | Fechada: só combate | Recompensa da Espada e 1 Aliado: quem vence liberta a pessoa, e ela se junta a você |

**Criaturas da Cinza.** São os inimigos do Rei-Cinza: cães, corvos, serpentes, gigantes. Só se vencem pela Espada, e com Vida e Ataque acima do nível são o desafio de combate do jogo. Quem montou o baralho só de Palavra precisa de Apoio, de Reforço com cartas de Espada ou de um aliado de Espada.

**Pessoas.** Gente de Valderren perdida nas Brumas: desertores, viúvas, cobradores, soldados com fome. A Palavra é o caminho natural. Dá para lutar, mas com Vida 2 acima e 1 Prestígio de custo: bater em quem só precisava ser ouvido não é vitória.

**Caídos.** Uma pessoa cai quando:

- chega ao Portão sem ter sido atendida (fica lá e devasta como Caído); ou
- nos modos com Trevas, um jogador das Trevas usa Insuflar para pôr 1 ficha de Cinza numa pessoa à vista.

A ficha de Cinza cobre a faixa da Palavra, e o nome de Caído impresso no rodapé da carta passa a valer. **Com Caído não se negocia.** Quem o vence pela Espada tira a ficha e liberta a pessoa: a carta vai para a mão como pessoa de novo, e o vencedor ganha 1 Aliado. A luta é contra a Cinza, não contra a pessoa. É o lembrete de que vale atender as pessoas cedo: depois que caem, só sobra a briga, e ela é difícil.

**Chances por família (modo normal, escala nova, com Reforço; 40 mil partidas por caso).** Cada mercador contra o Vulto fraco do seu nível (Sentinela Vida 6, Guardião 8, Vigia-Mor 10). Criatura = Vida +1; Pessoa pela Espada e Caído = Vida +2. Formato: vence na 1ª / até a 2ª tentativa.

| Família e caminho | Sentinela | Guardião | Vigia-Mor |
| --- | --- | --- | --- |
| Criatura, Espada | 16% / 100% | 7% / 100% | 3% / 100% |
| Pessoa, Palavra | 41% / 100% | 31% / 100% | 21% / 100% |
| Pessoa ou Caído, Espada | 3% / 100% | 1% / 100% | 0% / 100% |
| Criatura, Espada, com Apoio | 56% / 100% | 35% / 100% | 20% / 100% |
| Pessoa, Palavra, com Apoio | 73% / 100% | 54% / 100% | 36% / 100% |
| Pessoa ou Caído, Espada, com Apoio | 24% / 100% | 12% / 100% | 6% / 100% |

O Apoio foi simulado como +1 ou +2 de outro jogador na 1ª tentativa.

**O que a tabela mostra.** Na escala nova, com até 2 tentativas, quase tudo cai até a 2ª: a diferença entre as famílias está na 1ª tentativa e no custo. Negociar com uma Pessoa resolve de primeira 41% das vezes no Sentinela (1,6 tentativa em média); lutar com ela, 3% (2 tentativas em média), e ainda custa 1 Prestígio e o Ataque do Vulto a cada falha. O Caído só aceita a Espada e quase sempre pede a 2ª tentativa ou um Apoio: é luta para o grupo, não para um só. Subir a Vida da Pessoa pela Espada para +3 ou +4 não separa mais os caminhos (ainda cai em 85% a 99% até a 2ª), por isso fica +2. A separação forte entre negociar e lutar está no Modo Honra, em que o Vulto golpeia em toda tentativa. Script: referencias/mageknight/familias.py.

**Criaturas da Cinza (8):**

| Criatura | Nível | Vida / Ataque | O que ela faz |
| --- | --- | --- | --- |
| Cão de Cinza | 1 | 4 / 2 | Anda em matilha: entra na estrada junto com o próximo Vulto |
| Corvo Agourento | 1 | 4 / 2 | Ao chegar, dá 1 Suspeita a um mercador no Distrito (espalha boatos) |
| Lobo das Brumas | 1 forte | 5 / 3 | Rápido: anda 2 casas na estrada |
| Serpente do Poço | 2 | 6 / 3 | Quem falhar contra ela descarta 1 carta (ela sussurra) |
| Enxame de Gafanhotos | 2 forte | 7 / 4 | Ao devastar, cada jogador perde 1 Crédito (come a colheita) |
| Gigante de Cinza | 2 forte | 7 / 4 | Uma Sentinela que o vencer ganha 2 Prestígio a mais (o menor derruba o maior) |
| Cavaleiro Sem Rosto | 3 | 9 / 4 | Ao devastar, avança o Relógio 1 |
| Serpe Alada | 3 forte | 10 / 5 | Voa: ataca qualquer Distrito, e as torres de Alcance Aqui não a alcançam |

**Pessoas (8), com o nome de Caído impresso no rodapé:**

| Pessoa | Nível | Palavra | Objeção (voz do Vulto) | Pela Palavra | Espada (Vida / Ataque) | Se cair |
| --- | --- | --- | --- | --- | --- | --- |
| Desertor de Cinza | 1 | C1 U1 | "Se eu voltar, me enforcam." (Confiança) | Olha os 3 próximos Vultos das Brumas | 5 / 1 | Carrasco de Cinza (Ataque 2) |
| Viúva do Moinho | 1 | C1 U1 | "Ninguém veio quando o moinho queimou." (Confiança) | +1 Esperança | 5 / 1 | Carpideira das Brumas (Ataque 2) |
| Menino da Ponte | 1 forte | C1 V1 U1 | "Vocês só aparecem quando querem alguma coisa." (Confiança) | Compra 1 carta e ganha 1 Crédito | 6 / 2 | Ladrão das Brumas (Ataque 3) |
| Coletor dos Lenmark | 2 | C2 V1 U1 | "Quanto você ganha nisso?" (Preço) | +2 Crédito | 7 / 2 | Usurário Cinzento (Ataque 3) |
| Filho que Partiu | 2 | C2 V1 U1 | "Meu pai não vai me receber." (Confiança) | +1 Esperança, e todos no Distrito recuperam 2 de Vida (a festa da volta) | 7 / 2 | Filho Perdido (Ataque 3) |
| Sargento Druvar faminto | 2 forte | C2 V1 U2 | "A tropa não come promessa." (Prazo) | +1 Defesa permanente num Distrito | 8 / 3 | Saqueador Druvar (Ataque 4) |
| Capitã dos Mercenários | 3 | C3 V2 U2 | "Quem paga mais leva a minha espada." (Preço) | +1 Defesa em 2 Distritos até o fim da onda | 10 / 3 | Senhora da Guerra (Ataque 4) |
| Cavaleiro Exilado | 3 forte | C3 V3 U2 | "Já traí um rei. Por que você confiaria em mim?" (Confiança) | Vira companheiro: +1 de Força enquanto estiver na mão, e 1 Prestígio | 11 / 4 | Cavaleiro da Cinza (Ataque 5) |

As alegorias continuam veladas: o Gigante que o menor derruba, o cobrador que muda de vida, o filho que volta para casa, a serpente que sussurra. Nenhuma carta cita versículo nem nome bíblico.

**Clientes de Selo** (Lorde Aldric, Mestra Brida…) são os líderes das Casas. Não estão nas Brumas: ficam no tabuleiro da cidade e são disputados por todos. São o encontro completo do Guia do Jogador, com trilhas de conversa de 0 a 6, Cadeia do Selo, Impulso e limiar. Fechar um Selo dá o selo da Casa (a matéria-prima dela em toda Coleta; ver "As Casas e as matérias-primas") e Prestígio.

## Economia e progressão

**De onde vem o Crédito:** a opção Investir do Crescimento, as recompensas de Vultos e de Apoios que falham e os negócios entre jogadores. Os selos das Casas não dão Crédito: dão matéria-prima na Coleta.

**Onde se gasta o Crédito:**

| Gasto | Custo inicial | O que dá |
| --- | --- | --- |
| Melhoria (Preceito ou Espólio) | 2 a 5 | Um encaixe permanente numa carta. Mercado de 6 abertas, reposto ao comprar |
| Recrutar carta nova | 2, 3 ou 4 conforme a Vigília | Uma carta de Ofício, que entra no fundo das Brumas com um Vulto |
| Torre | 2 ou 3 | Uma das 3 torres num Bastião livre (seção da invasão) |
| Quitar Dívida | 3 | Tira uma carta de Dívida do baralho |

## A invasão: o tower defense sem mapa

O jogo tem as peças de um tower defense (estrada, ondas, torres, o que escapa e uma base que aguenta pouco), mas tudo cabe em cartas na mesa, como no Kinfire Delve.

**A mesa.** O Rei-Cinza fica no centro, com 4 cartas de **Distrito** ao redor, em anel; cada Distrito é vizinho dos dois ao lado. Os 4 são sorteados entre 8 a cada partida (Celeiro, Mercado, Forja, Muralha, Porto, Templo, Cais, Banco). Cada um tem um número só, a **Vida** em losangos (6; a Muralha, 8), um bônus e **2 Bastiões**, as vagas para torres. O seu mercador fica marcado no Distrito onde está. Na caixa Deluxe, os Distritos viram hexágonos com miniaturas, e a regra não muda.

**"+N Defesa" nos Distritos.** O texto impresso das cartas ("+2 Defesa neste turno") continua valendo: dá N losangos dourados extras, que apanham primeiro e somem no fim do turno. Defesa permanente (Sargento Druvar, Muralha Reforçada) vira +1 losango de verdade por ponto.

**A estrada.** Acima do Rei-Cinza ficam três espaços em linha: **Campo, Muralha e Portão**. São o Explorar, o Construir e o Devastar do Spirit Island. Cada carta de Invasão é uma **onda**: ela nomeia o Distrito que vai atacar e traz Vultos em cima dela. A cada rodada, toda onda anda um espaço rumo ao Portão. O jogador vê cada ataque chegando duas rodadas antes.

**A fase de Invasão, em ordem:**

1. **As torres disparam.** Cada torre atira sozinha nos Vultos das ondas que vão para o Distrito dela, nos espaços que ela alcança.
2. **Devastar (onda no Portão).** Os Vultos dessa onda, mais os Acampados que já estão no Distrito, somam o Ataque e tiram esse tanto de losangos do Distrito, sem descontar defesa nenhuma (os losangos dourados de "+N Defesa" apanham primeiro). Cada mercador ali toma 1 de dano. Cada Vulto aplica o próprio texto de Devastar. Os Vultos que sobraram **entram no Distrito como Acampados**: ficam ali e formam a guarda do Rei-Cinza. Um Distrito sem losangos cai: perde o bônus e os Bastiões, e 1 de **Cinza** vai para o Rei-Cinza.
3. **Construir (onda na Muralha).** Cada Vulto dessa onda recebe 1 **Fortificação**: +2 de Vida, +1 de Ataque e +1 ícone na Palavra. É a onda se entrincheirando. Derrubar Vultos ainda no Campo é o jeito de evitar isso.
4. **Explorar (onda nova no Campo).** Revele a carta do topo do baralho de Invasão. Chegam nela 1 Vulto, mais 1 a cada 2 jogadores, tirados do topo das Brumas dos jogadores em rodízio (o marcador de Vigia passa à esquerda). O exército inimigo é feito das cartas que vocês ainda não conquistaram.
5. **Os Acampados atacam** (decisão do autor, 05/12/2026). No fim de toda rodada, mesmo sem onda no Portão, os Acampados de cada Distrito somam o Ataque e tiram esse tanto de losangos dele, como um ataque comum. Se o Distrito já caiu, cada mercador ali perde Vida igual à soma. Quando há onda no Portão daquele Distrito, eles atacam junto com ela, no Devastar, e não de novo.
6. **A estrada anda.** A onda que devastou sai; as outras avançam um espaço.

**As torres (Defesas).** Construídas na fase de Mercado num Bastião livre, pagas só em Crédito. Ficam até o Distrito cair. São três, uma para cada jeito de defender a cidade:

| Torre | Custo | Alcance na estrada | Efeito a cada rodada |
| --- | --- | --- | --- |
| Balestra (Espada) | 3 | Campo e Muralha | 2 de dano em 1 Vulto |
| Muralha Reforçada (Defesa) | 2 | — | +2 de Defesa no Distrito |
| Tenda de Parlamento (Palavra) | 3 | Campo | +1 de progresso na Palavra de 1 Vulto (a torre que negocia) |

As torres só enfraquecem: quem dá o golpe final num Vulto é sempre um mercador, com Espada ou Palavra. Vulto que zera a Vida pelas torres fica com 1 e cai no primeiro golpe. A carta só volta para a mão quando alguém vence o Vulto.

**Enfrentar Vultos na estrada.** O alcance da carta diz até onde ela chega. **Aqui:** as ondas que vão para o Distrito onde você está e os Acampados dele. **Vizinho:** também os dois Distritos ao lado. **Qualquer:** a cidade toda. Quem derruba um Vulto leva a recompensa do caminho e 1 de Prestígio, e a carta volta para a mão do **dono** (a cor do sleeve).

**Esperança** (o medo do Spirit Island, do lado dos jogadores). Vencer pela Palavra dá 2 de Esperança; pela Espada, 1; um Distrito que passa por um Devastar sem perder losango dá 1. A cada 4, revele uma carta de Esperança: pular um Explorar, tirar Fortificações, recuperar losangos. **A corrida:** a Esperança corre contra o Relógio de Guerra. Se chegar a 12 antes de o Relógio encher, o Rei-Cinza entra sem Fortificação e a rendição pela Palavra pede 1 ícone a menos de cada tipo.

**As ondas crescem.** O Relógio de Guerra avança 1 por rodada e tem 8 segmentos. Nos 2 últimos (a zona vermelha), cada Explorar traz 1 Vulto a mais.

**O Rei-Cinza** é a última onda. Ele entra quando o Relógio enche ou quando 3 de Cinza estão sobre ele:

- **Vida:** 12 por jogador, mais 2 por Cinza, mais 2 por degrau de Vigília acima de Sentinela de cada mercador. Ficar forte deixa o chefe mais forte.
- **Guarda:** enquanto houver Vulto Acampado em qualquer Distrito ou onda na estrada, ele não pode ser atacado.
- **Ação:** depois de cada Invasão, ele Devasta o Distrito com mais losangos.
- **Dois caminhos:** cai pela Espada, ou se rende pela Palavra (Confiança 3, Valor 4 e Urgência 4 por jogador, o limiar do Guia do Jogador, somados ao longo de várias rodadas). Quem conseguir a rendição ganha 5 de Prestígio.

**Fim de jogo:**

- **Vitória:** o Rei-Cinza cai ou se rende. Cada um converte o Crédito que sobrou (2 Crédito valem 1 Prestígio), e vence quem tiver mais Prestígio. Veja o Placar final.
- **Derrota coletiva:** a reserva de Cinza acaba (2 por jogador, mais 2), 3 dos 4 Distritos caem, ou todos os mercadores estão caídos ao mesmo tempo.
- **Mercador caído** (vida 0): na rodada seguinte volta com metade da vida, descarta a mão e perde 2 de Prestígio.

  **Resgate.** Quando um mercador vai cair, outro mercador no mesmo Distrito pode cair no lugar dele. Cada jogador resgata no máximo uma vez por partida.
  - **Quem foi resgatado** fica com 1 de Vida e não sofre mais nada.
  - **Quem resgatou** cai: fica fora da rodada seguinte inteira (não joga cartas, não apoia, não negocia e não vota na Urna), mas não descarta a mão nem perde Prestígio. Volta no começo da terceira rodada, contando a da queda, com a Vida cheia, e ganha 1 Aliado.
  - Enquanto está fora, conta como caído para a derrota coletiva.

  **Por que é equilibrado.** A queda comum custa 2 Prestígio, a mão e metade da Vida. O Resgate troca isso por uma rodada inteira fora: 3 ações, que valem perto de 4 a 6 Prestígio pela simulação do Apoio. Quem resgata perde mais do que ganha, e o grupo ganha pouco. É sacrifício de verdade, não atalho. No Véu, resgatar alguém parece prova de lealdade, e as Trevas podem usar isso para ganhar confiança.

## A Descida: Subchefes e eventos de aposta (decisão do autor, 05/12/2026)

Pedido do autor: "precisamos também de mais sub-bosses, subchefes de cada fase". Dados em `kit/cartas.py` (`SUBCHEFES`).

**Subchefe.** No meio de cada Profundeza (o andar 3 do mapa, a fileira inteira) há um Subchefe, e todo caminho passa por ele. Cada Profundeza tem dois; sorteie um por partida.

- **A luta:** como a de uma Elite. Uma onda de Vultos entra na mesa, e o Subchefe está nela desde o 1º turno.
- **Como cai:** pela Espada ou pela Palavra, sem Audiência (não precisa das 4 cartas seguidas para trocar de caminho).
- **Prêmio:** o mesmo da Elite.

| Profundeza | Subchefe | Vida | Ataque | Palavra | Regra |
| --- | --- | --- | --- | --- | --- |
| Criptas | O Coveiro de Cinza | 12 | 2 | C2 V2 U2 | Cova rasa: no fim do turno, se há menos de 2 Vultos na estrada, ele desenterra 1. |
| Criptas | A Sineira das Criptas | 11 | 2 | C2 V2 U2 | Dobre: a cada 2 turnos, o sino toca e você perde 1 de energia nesse turno. |
| Rio de Cinza | A Pescadora de Rostos | 14 | 3 | C3 V2 U3 | Anzol: no fim do turno, se você tem 3 ou mais de Crédito, ela fisga 2. |
| Rio de Cinza | O Faroleiro Afogado | 15 | 3 | C3 V3 U2 | Maré: nos turnos pares, a maré sobe e ele recupera 3 de Vida. |
| Salões Afundados | O Mordomo dos Salões | 16 | 3 | C3 V3 U3 | Etiqueta: a 1ª carta que você joga em cada turno custa 1 de energia a mais. |
| Salões Afundados | A Escultora de Ecos | 15 | 3 | C3 V3 U3 | Eco: no fim do turno, ataca você uma segunda vez, com metade do Ataque. |
| Floresta sem Sol | O Lenhador sem Sombra | 18 | 3 | C4 V3 U3 | Corte raso: no fim do turno, todos os bairros que ainda estão de pé perdem 1 de vida. |
| Floresta sem Sol | A Pastora de Raízes | 17 | 3 | C3 V4 U3 | Seiva: na metade da Vida, recupera 5 e ganha +1 de Ataque. |
| Coração da Névoa | O Arauto do Trono | 20 | 3 | C4 V4 U4 | Decreto: a cada turno, lê mais uma lei do Rei-Cinza e ganha +1 de Ataque. |
| Coração da Névoa | A Guardiã do Véu | 19 | 4 | C4 V4 U4 | Véu: não perde mais de 6 de Vida por turno. |

**Eventos de aposta.** Alguns eventos da Descida têm um "se der sorte / se der azar". Cada lado sai metade das vezes: na mesa, role 1d20; com 11 ou mais, deu sorte.

## De 1 a 6 jogadores

**Prestígio** é o placar individual. Ganha-se Prestígio vencendo Vultos, fechando Selos, apoiando quem acerta, negociando bem, derrotando guardas e o Rei-Cinza, e defendendo Distritos. Perde-se Prestígio caindo em combate, com Suspeita alta e com Dívidas não quitadas no fim.

**Placar final: Crédito vira Prestígio.** O Crédito conta pontos, mas só no fim e convertido: **cada 2 Crédito que sobrarem viram 1 Prestígio** (arredonde para baixo). Durante a partida, o Prestígio fica à vista de todos e o Crédito fica escondido atrás da tela do mercador, como os louros do Zoo Vadis. Assim, todo Crédito gasto num suborno, num aval ou numa melhoria é ponto que sai do seu placar, e ninguém sabe ao certo quanto cada um guardou.

| Opção | Como fica | Por que não (ou por que sim) |
| --- | --- | --- |
| **Converter no fim (escolhida)** | Um número só decide a partida | A conta de 2 para 1 é rápida, e o Crédito escondido dá suspense até a contagem |
| Dois placares separados | É preciso uma regra para juntar os dois: o menor dos dois vale, ou dois vencedores | Mais anotação e mais explicação, e o jogador fica sem saber qual dos dois perseguir |

**Por que 2 para 1:** uma ação de Investir rende 2 Crédito, e uma ação de Apoio bem-sucedido rende 2 Prestígio. Se a troca fosse de 1 para 1, guardar Crédito valeria tanto quanto agir, e o melhor plano seria não gastar nada, o que mata a negociação. Com 2 para 1, o Crédito vale mais gasto do que guardado, mas sobra ainda conta.

**Desempate:** quem tiver mais selos de cera (a palavra cumprida); depois, quem tiver mais Crédito que sobrou da conversão.

**Interação entre jogadores:**

- **Disputa:** os Clientes de Selo são de quem chegar primeiro. Dois mercadores podem trabalhar o mesmo Cliente; fecha quem completar o limiar, e o outro perde o progresso.
- **Ajuda:** qualquer jogador pode reforçar ou sabotar a tentativa de outro (Apoiar ou atrapalhar, logo abaixo).
- **Suspeita:** vem de cada Ardil. No fim, cada Suspeita acima de 2 tira 1 de Prestígio.

### Apoiar ou atrapalhar

Toda carta tem no rodapé uma faixa de **Apoio** e uma de **Ardil**. É o reforço do Kinfire Delve, com os dois lados.

**Quando:** depois que um jogador escolhe o Vulto e o caminho e joga a carta, antes de rolar os dados. Em sentido horário, a partir da esquerda dele, cada outro jogador pode intervir uma vez, com no máximo 2 intervenções por tentativa.

**Como:** quem intervém mostra uma carta da mão e escolhe a faixa de Apoio ou a de Ardil; o resto da carta é ignorado. **Cada faixa tem custo de ação próprio, impresso nela: 0, 1 ou 2.** A ação sai da Tríade de quem intervém. Por isso, quem quer ajudar ou atrapalhar precisa guardar ações: as ações não gastas ficam disponíveis até a fase de Tempo e depois se perdem. Gastar uma ação na tentativa de outro jogador é deixar de jogar uma carta sua.

**Quanto vale cada faixa.** Os valores seguem uma régua única, calibrada na simulação, para que uma faixa de 1 ação mude o resultado tanto quanto jogar uma carta sua:

| Custo da faixa | Efeito típico | Efeito na chance (Vulto do mesmo nível) |
| --- | --- | --- |
| 0 ação | Fraco ou pago com outra coisa (ex.: −1 dado; pague 2 Crédito: +2 dados) | ±10 a 25 pontos |
| 1 ação | +1 ou −1 no caminho (Espada ou ícone), ou ±2 dados | ±15 a 45 pontos |
| 2 ações | +2 ou −2 no caminho | Decide a tentativa: vai a 100% ou a quase 0% |

**As faixas das 10 cartas iniciais:**

| Carta | Apoio | Ardil |
| --- | --- | --- |
| Golpe de Guarda | 1 ação: +1 Espada | 1 ação: −1 Espada |
| Investida | 2 ações: +2 Espada | 2 ações: −2 Espada |
| Carroças em Barricada | 1 ação: +1 Espada e +2 Defesa para quem enfrenta | 1 ação: o Vulto ganha +2 Ataque e −1 dado |
| Trégua Armada | 1 ação: se falhar, sem penalidade e o progresso fica | 1 ação: se falhar, o progresso zera e o Vulto avança 1 casa na estrada |
| Palavra Mansa | 1 ação: +1 Confiança ou +1 Urgência | 1 ação: −1 ícone na Palavra |
| O Espelho do Amanhã | 1 ação: +1 Urgência; se completar, o Vulto não Devasta | 1 ação: −1 Urgência |
| Proposta Selada | 2 ações: +2 Valor (portão de Urgência) | 1 ação: Desvio, leva o Crédito da vitória |
| Ouvir nas Tavernas | 1 ação: +2 dados | 1 ação: −2 dados |
| Bolsa de Viagem | 0 ação: pague 2 Crédito, +2 dados | 1 ação: Desvio, leva o Prestígio da vitória |
| Vício: Medo de Insistir | — | 0 ação: −1 dado (o medo contagia) |

**Dois tipos de Ardil:**

- **Obstáculo** atrapalha a chance: −1 Espada, −1 dado, +1 Ataque no Vulto, o progresso zera se falhar.
- **Desvio** atrapalha a pontuação: se a tentativa der certo, quem atrapalhou leva o Crédito ou o Prestígio da vitória.

**As duas escolhas dão recompensa:**

| Escolha | Se a tentativa der certo | Se falhar | Custo social |
| --- | --- | --- | --- |
| Apoio | Quem apoiou ganha 2 Prestígio, e a carta usada volta para a mão dele, em vez de ir para o descarte. A mesa ganha 1 Esperança | Quem apoiou ganha 1 Crédito; a carta vai para o descarte | Nenhum |
| Ardil de Obstáculo | Quem foi atrapalhado ganha 1 Prestígio extra | Quem atrapalhou ganha 2 Prestígio e tira 1 Crédito de quem falhou. O Vulto ganha 1 Fortificação e continua na estrada, um perigo para todos | +1 Suspeita, dando certo ou não |
| Ardil de Desvio | Quem atrapalhou leva a recompensa do caminho (Crédito, Espólio ou o ganho social) e mais 1 Prestígio; quem venceu fica só com a carta | Nada | +1 Suspeita, dando certo ou não |

**O peso de uma intervenção (simulado):**

| Tentativa | Sozinho | Apoio de 1 ação | Apoio de 2 ações | Ardil de 1 ação | Ardil de 2 ações |
| --- | --- | --- | --- | --- | --- |
| Sentinela, carta básica, contra Vulto nível 1 | 56% | 100% (+1 Espada) ou 80% (+2 dados) | 100% | 11% (−1 Espada) ou 0% (−2 dados) | 0% |
| Guardião, 2 melhorias, contra nível 2 forte | 71% | 100% ou 87% | 100% | 26% ou 33% | 4% |
| Vigia-Mor, 2 melhorias, contra nível 3 | 40% | 80% ou 65% | 100% | 11% ou 11% | 1% |

Na rodada, a intervenção pesa em três lugares: na chance da tentativa, no placar (Prestígio, Crédito e a carta que volta para a mão) e na invasão. Um Vulto que sobrevive a um Ardil ganha Fortificação e segue para o Portão.

**O que segura a sabotagem:**

- **Suspeita:** cada Ardil dá 1, dando certo ou não. Tem um efeito só: no fim, cada Suspeita acima de 2 tira 1 de Prestígio. Vencer um Vulto pela Palavra tira 1 de Suspeita.
- **A cidade é de todos:** um Vulto que sobrevive graças a um Ardil continua na estrada. Se ele devastar um Distrito, todos sofrem, inclusive quem atrapalhou.
- **Solo:** você pode apoiar a si mesmo com 1 carta da mão por tentativa, sem ganhar Prestígio. Não há Ardil.

**Escala por número de jogadores:**

| Jogadores | Vultos por onda (Explorar) | Reserva de Cinza | Clientes de Selo | Intervenções por tentativa |
| --- | --- | --- | --- | --- |
| 1 (solo) | 1 | 4 | 3 | 1 (autoapoio) |
| 2 | 2 | 6 | 3 | 1 |
| 3 | 2 | 8 | 4 | 2 |
| 4 | 3 | 10 | 4 | 2 |
| 5 | 3 | 12 | 5 | 2 |
| 6 | 4 | 14 | 5 | 2 |

Na zona vermelha do Relógio, cada onda traz 1 Vulto a mais. A Vida do Rei-Cinza já escala sozinha com a soma dos degraus de Vigília de todos os mercadores.

No solo não há Ardil, e a vitória é derrubar o Rei-Cinza; o Prestígio vira a nota da partida.

## Negociação à mesa (plano)

No RPG, a alma do jogo é a conversa. Aqui ela precisa ser obrigatória para ganhar, e não um enfeite. Objetivo: treinar os jogadores a descobrir o que o outro precisa, apresentar uma proposta, contornar objeções e fechar. Tudo isso falando em voz alta, uns com os outros.

### O que aprendemos com o Zoo Vadis (Reiner Knizia)

| No Zoo Vadis | Por que funciona | Como entra no Arcvalion |
| --- | --- | --- |
| Para subir de um recinto, você precisa da **maioria dos votos** dos animais que estão lá. A maioria é contada pelo tamanho do recinto, não por quem está nele | Você depende dos outros o tempo todo, então precisa pedir | **Aval do Distrito:** fechar um Cliente de Selo exige o aval da maioria dos mercadores naquele Distrito |
| Quem vota ganha 1 louro **do banco**, mas só pelos votos necessários. Votos a mais não rendem nada, e quem pede escolhe quem recebe | Dar o voto é lucrativo, e há disputa para ser o escolhido | Quem dá o aval ganha 1 Crédito do banco. O vendedor escolhe de quem aceita o aval, e os mercadores disputam a vaga |
| Os pavões são votos neutros que só aceitam suborno grande, e o suborno volta para a caixa | Existe uma saída cara, para ninguém ficar refém | **Notáveis da cidade:** cartas neutras que dão aval por 2 Crédito pagos ao banco |
| Os pontos (louros) são escondidos atrás de uma tela e também servem de moeda | Gastar para negociar é gastar a própria vitória | O Crédito fica atrás da tela e, no fim, cada 2 viram 1 Prestígio (seção Placar final), então cada concessão dói |
| Negociação livre, a qualquer hora. Promessa para o mesmo turno é obrigatória; promessa futura pode ser quebrada | Cria confiança, blefe e reputação | **Palavra Dada** (abaixo): a promessa do mesmo turno vale; a futura vale se tiver um selo como garantia |
| Os poderes dos animais dos outros só podem ser usados se você pedir | Moeda de troca além de pontos | **Contratos Conjuntos** e empréstimo de cartas: o poder do outro só vem se ele aceitar |
| Problema: com 4 a 5 jogadores e poderes, a partida passa de uma hora e emperra | — | Ampulheta de 60 segundos por janela de negociação, e menos ofertas por rodada com muita gente |

### As 6 mecânicas do jogo base

**1. Aval do Distrito (a maioria, como no Zoo Vadis).** Fechar um Cliente de Selo exige o aval da maioria dos mercadores no Distrito (só o Selo; torres e o resto não pedem aval):

| Mercadores no Distrito | Avais necessários |
| --- | --- |
| Só você | Automático |
| 2 ou 3 | 1 aval de outro jogador |
| 4 a 6 | 2 avais |

Quem dá o aval ganha 1 Crédito do banco. Votos a mais não rendem nada, e o vendedor escolhe quem recebe. Sem aval, você pode pagar um **Notável** (2 Crédito ao banco) ou tentar de novo na outra rodada.

**2. Palavra Dada (confiança como recurso).** Cada jogador começa com 3 **selos de cera**. Uma promessa para a mesma rodada é obrigatória. Uma promessa futura só vale com um selo entregue como garantia. Cumpriu: o selo volta para você e você ganha +1 Prestígio. Quebrou: quem recebeu o selo fica com ele (vale 2 Prestígio no fim) e você ganha +1 Suspeita. Mentir pode compensar, mas a mesa vê quem está sem selos.

**3. Objeções (contornar o "não").** Cada jogador tem **4 fichas de Objeção**, uma de cada tipo, com o verso igual para todos. Quem recebe uma proposta pode baixar uma ficha **virada para baixo** e dizer a objeção em voz alta. Pode falar a verdade ou disfarçar: dizer "está caro" com a ficha de Confiança embaixo. Para fechar, o vendedor paga o recurso da ficha **verdadeira**:

| Ficha | Recurso que contorna | Por quê |
| --- | --- | --- |
| Preço (Moeda) | 1 Crédito a mais, ou 1 carta | Valor |
| Prazo (Ampulheta) | 1 ficha de Ação: você cumpre a sua parte agora | Urgência |
| Confiança (Coração) | 1 selo de cera como garantia | Confiança |
| Autoridade (Coroa) | O aval de outro jogador, ou 1 Notável (2 Crédito ao banco) | Quem decide |

Antes de pagar, o vendedor pode perguntar uma vez **"o que te preocupa de verdade?"**, e o dono vira a ficha. Contornar e fechar dá Prestígio a quem vendeu: **+2 se acertou sem perguntar** (leu a pessoa), **+1 se perguntou**. Pagou o recurso errado: a ficha é revelada, o pagamento volta e o negócio não fecha nesta proposta. Em cada proposta se baixam no máximo 2 fichas (a objeção forte), e cada uma é contornada separadamente. A ficha usada fica virada para cima diante do dono até a fase de Tempo, então cada tipo serve uma vez por rodada. As falas de exemplo estão no Guia de Objeções, no verso da Ficha de Pitch.

**4. A voz do Vulto (interpretar o cliente).** Todo Vulto traz impressa uma objeção, numa frase só. Quando alguém tenta a Palavra contra um Vulto, o jogador à esquerda dele interpreta o Vulto e lê a objeção em voz alta ("Seu preço é alto demais para uma cidade sitiada"). O jogador ativo responde em uma frase. Se a resposta tratar a objeção, a critério de quem interpreta, a tentativa rola 1 dado a mais. Quem interpreta ganha 1 Crédito, aceitando ou não, para ninguém ter motivo de negar por birra. No solo, você lê a objeção e responde em voz alta.

**5. Contratos Conjuntos (negociar a divisão).** Alguns Clientes de Selo trazem o ícone de dupla: só fecham com dois mercadores somando ícones. **Antes de rolar**, os dois combinam em voz alta como dividem a recompensa (Crédito, Prestígio, Espólio). Sem acordo antes do fim da ampulheta, o contrato não sai nesta rodada.

**6. Melhor Argumento (a mesa premia quem fala bem).** Cada jogador tem **1 ficha de Voto**. No fim do Mercado, quem não participou de um negócio pode entregar a sua ficha a quem negociou melhor naquela rodada. Quem recebe sobe 1 Prestígio e devolve a ficha na fase de Tempo. Não vale votar em si mesmo nem em quem fez negócio com você. Quem lidera em Prestígio não recebe voto, para ninguém decidir quem ganha de fora. *Em teste: fica se a mesa votar pelo argumento; sai se virar política.*

**Guardado para depois: o módulo de Necessidades.** As 36 cartas de Pedido aberto e Necessidade secreta (descobrir o que o outro precisa com perguntas de sim ou não) saíram do jogo base para deixar a partida mais leve. O texto delas está salvo no repositório e pode voltar como módulo avançado ou no Modo Treinamento, depois que o jogo base estiver testado. No jogo base, a descoberta acontece nas fichas de Objeção: ler a pessoa e acertar a objeção verdadeira.

### Ritmo da conversa

- **Janelas de negociação:** em qualquer momento da rodada vale fazer oferta, mas a **mesa de negócios** é o Mercado. Lá, cada jogador abre uma proposta por vez, com uma ampulheta de 60 segundos.
- **Limite por número de jogadores:** de 1 a 3 jogadores, 2 propostas por jogador por rodada. De 4 a 6, 1 proposta.
- **O que pode ser negociado:** Crédito, cartas, melhorias, Apoio e Ardil, avais, promessas com selo, divisão de Contratos Conjuntos, e a ordem de enfrentar Vultos no mesmo Distrito.
- **O que não pode:** o Prestígio já marcado e as fichas de Objeção.

### Modo Treinamento (para empresas e equipes)

- **Ficha de Pitch** na mão de cada jogador, na ordem do Guia: Abertura (Confiança), Proposta de valor (Valor), Por que agora (Urgência), Pedido de fechamento.
- **Diário do Mercador:** depois da partida, cada um marca quantas Objeções leu certo sem perguntar, quantas contornou, quantas promessas cumpriu e quantos negócios fechou. Um facilitador conduz 10 minutos de conversa sobre o que funcionou.
- **Guia de Objeções por setor:** versões da Ficha de Pitch para varejo, agro e serviços, com as objeções reais de cada mercado.

### Componentes novos

**Playmat do jogador (decisão de dez/2026).** O tabuleiro do jogador é um playmat de tecido com base de borracha, do tamanho comum de card game (cerca de 60 × 35 cm), fácil de fabricar e de enrolar na caixa. Um só desenho serve para todos: a Origem de cada jogador é uma carta grande que se encaixa num espaço marcado do playmat, então não é preciso um playmat por Origem.

O que vai impresso no playmat:

- A tabela do d20 (1 a 7 Espada, 8 a 10 Confiança, 11 a 13 Valor, 14 a 16 Urgência, 17 a 20 Estrela da Manhã), perto de onde se rola.
- Os espaços das Brumas (baralho, com o Vulto para cima), do descarte e do Vulto que está sendo enfrentado, com uma trilha de progresso para Espada e Palavra.
- O espaço da carta de Origem, com os Limiares e o efeito da Estrela da Manhã.
- As trilhas de Vida (0 a 10), Suspeita e Prestígio, e a Vigília (Sentinela, Guardião, Vigia-Mor) com quantos d20 cada um rola.
- Um resumo da tentativa: 1 carta de ação, até 2 reforços, os d20 da Vigília; e, no Modo Honra, as três regras da Espada e a regra da metade na Palavra.

O layout final fica para depois dos testes de mesa, quando as trilhas e os marcadores estiverem fechados.

- Nenhuma carta nova: a negociação do jogo base é feita só com fichas
- As fichas de Objeção, os selos, as fichas de Voto e os Notáveis estão na seção **Recursos e tokens**
- 6 telas de mercador
- 1 ampulheta de 60 segundos
- 6 Fichas de Pitch (o verso traz o Guia de Objeções) e o bloco do Diário do Mercador

**Guia de Objeções (verso da Ficha de Pitch).** As Objeções são fichas (mecânica 3). As 24 falas abaixo continuam no jogo como referência, impressas no verso da Ficha de Pitch: dão ideias do que dizer ao baixar cada ficha e, no Modo Treinamento, a dica de vendedor. As linhas marcadas como **escondida** mostram exemplos de disfarce: a fala de um tipo com a ficha de outro embaixo. As marcadas como **forte** são bons momentos para baixar 2 fichas na mesma proposta. A coluna "Para contornar" serve de inspiração para a conversa; quem decide o pagamento é a ficha.

| Tipo | Fala | Para contornar | Dica de vendedor |
| --- | --- | --- | --- |
| Preço | “Está caro para o que entrega.” | Acrescente **1 Crédito** ou **1 carta** à oferta. | Não baixe o preço: mostre o que ele ganha. |
| Preço | “O mercador do Porto faz por menos.” | Iguale com **1 Crédito** *ou* diga o que só você oferece e acrescente **1 ícone de Moeda**. | Compare valor, não preço. |
| Preço | “Não tenho caixa agora.” | Aceite pagamento **na próxima rodada**, com selo dele. | Às vezes o problema é o fluxo, não o valor. |
| Preço (forte) | “Isso vale metade.” | Acrescente **2 Crédito**, ou divida a recompensa meio a meio. | Ancore alto e ceda devagar. |
| Preço | “Quanto você ganha nisso?” | Mostre a sua parte **e** acrescente 1 Crédito. | Transparência compra confiança. |
| Preço (escondida) | “Caro demais…” *(mas o medo é outro)* | **Escondida:** só contorna com uma **garantia** (selo ou Apoio). Crédito não resolve. | Descubra a objeção verdadeira antes de responder. |
| Prazo | “Agora não. Volte depois do cerco.” | Ofereça cumprir a sua parte **nesta rodada**. | Mostre o custo de esperar. |
| Prazo | “Preciso pensar.” | Faça **uma pergunta** sobre o que o prende e responda a ela. | “Pensar” costuma esconder uma dúvida concreta. |
| Prazo | “A onda chega antes do seu prazo.” | Jogue uma carta **Rápida** como parte do acordo. | Prove que dá tempo. |
| Prazo | “Só na próxima rodada.” | Aceite, mas peça **1 selo** dele para segurar o acordo. | Feche o compromisso, mesmo que a entrega espere. |
| Prazo (forte) | “Não vale a pressa.” | Mostre a onda que vem: acrescente **1 Ampulheta** ou 1 Esperança ao acordo. | Urgência real convence; urgência falsa queima. |
| Prazo (escondida) | “Sem tempo…” *(mas falta caixa)* | **Escondida:** só contorna com **Crédito** (1 ou mais) ou pagamento parcelado. | Ouça o que não foi dito. |
| Confiança | “Da última vez você não cumpriu.” | Entregue **1 selo de cera** como garantia. | Reputação se paga com garantia, não com discurso. |
| Confiança | “Quem me garante?” | Traga um **terceiro** que dê aval ou Apoio ao acordo. | Prova social vale mais que promessa. |
| Confiança | “Você paga primeiro.” | Entregue a sua parte **antes** da dele. | Quem dá o primeiro passo ganha a mesa. |
| Confiança | “Você é amigo do meu rival.” | Prometa, com selo, **não apoiar** o rival nesta rodada. | Trate a relação, não só o negócio. |
| Confiança (forte) | “Não acredito no seu número.” | Mostre **atrás da tela** o que for preciso **e** entregue 1 selo. | Abra o jogo quando a desconfiança travar tudo. |
| Confiança (escondida) | “Não confio…” *(mas a pressa é outra)* | **Escondida:** só contorna cumprindo **nesta rodada**. | Pergunte “o que precisaria acontecer para fecharmos?”. |
| Autoridade | “Preciso consultar a Casa.” | Consiga o **aval** de outro jogador no seu Distrito. | Descubra quem decide e fale com ele. |
| Autoridade | “Meu sócio decide.” | Faça a proposta também ao **jogador à esquerda dele** e feche com os dois. | Venda para o grupo que decide. |
| Autoridade | “O Conselho não aprova isso.” | Pague **1 Notável** (2 Crédito ao banco) para dar aval. | Entenda as regras da casa do cliente. |
| Autoridade | “Só fecho com quem tem nome.” | Mostre **Prestígio 2 acima** dele *ou* traga 1 Apoio de quem tem. | Credencial abre portas. |
| Autoridade (forte) | “Não é comigo, fale com os Lenmark.” | Ofereça **1 Crédito ao intermediário** como parte do acordo. | Dê ao intermediário um motivo para levar a proposta. |
| Autoridade (escondida) | “A Casa não deixa…” *(mas é preço)* | **Escondida:** só contorna com **1 Crédito** ou mais. | Autoridade às vezes é desculpa educada. |

### Etapas para testar

1. **Protótipo de papel** só com as fichas de Objeção, o Aval do Distrito e a Palavra Dada. Duas partidas de 4 jogadores. Medir o tempo de conversa por rodada e quantos negócios fecham.
2. Somar **Objeções e a voz do Vulto**. Medir se as respostas ficam repetitivas ou se os jogadores criam argumentos novos.
3. Somar **Contratos Conjuntos e Melhor Argumento**. Conferir se alguém está decidindo quem ganha sem jogar.
4. **Metas:** pelo menos 3 negócios por rodada numa mesa de 4. Nenhuma rodada com mais de 12 minutos. Quem negocia mais deve vencer com mais frequência do que quem joga calado, mas sem garantia de vitória.

## Camada RPG

As três camadas do personagem do Guia do Jogador viram peças do baralho:

| Camada | No jogo de cartas |
| --- | --- |
| **Vigília** (Sentinela, Guardião, Vigia-Mor) | O nível do mercador. Sobe cada vez que as Brumas esvaziam. Define quantos dados você rola (2, 3 ou 4). Cada degrau dá +1 de mão máxima ou uma 4ª ação a cada duas rodadas, libera Ofícios mais fortes e faz o Rei-Cinza crescer |
| **Origem** (Arauto, Lapidário, Lastreador, Selador) | Define o baralho inicial e as 3 cartas da primeira mão. Dá uma habilidade fixa ligada a uma Casa (o Arauto olha o próximo Vulto; o Selador fecha Selos com 1 a menos de Urgência…) |
| **Temperamento** (Caloroso, Analítico, Assertivo, Reservado) | Uma Força impressa na carta de personagem (+1 num tipo de ícone) e uma carta de **Vício** no baralho inicial |

**Vício.** É uma carta morta: atrás dela há um Vulto, e na frente não há efeito útil. Na mão, ela atrapalha (no Caloroso, por exemplo, cada Falha nos dados tira 1 de progresso quando ele usa Urgência). Quem vence um Vulto com o Vício na mão pode comprar a melhoria **Superação**, a única que cobre uma face já impressa: o Vício vira uma carta boa. É a Retomada do Guia.

**Dívida.** Alguns Preceitos e contratos (o Pacto de Concessão) dão um ganho grande agora e põem uma carta de Dívida no fundo das suas Brumas. Ela tem um Vulto atrás e nenhum efeito na frente. Some pagando 3 de Crédito. No fim, cada Dívida não quitada tira 2 de Prestígio.

**Modo campanha.** Uma partida é um cerco. Entre cercos, cada mercador guarda uma carta melhorada à escolha, a Vigília e as Dívidas; os Distritos caídos começam o próximo cerco danificados. O Conselho dos Selos do Guia vira o mapa da campanha.

## Recursos e tokens

O jogo usa poucos recursos, e cada um tem uma função só. Onde dava, o que era carta ou ficha avulsa virou peça de mexer na mão: as Objeções viraram fichas, e as 30 fichas de Melhor Argumento viraram 1 ficha de Voto por jogador.

### Os recursos

| Grupo | Recurso | Para que serve | Onde fica |
| --- | --- | --- | --- |
| Placar | **Crédito** | Moeda: melhorias, torres, Notáveis, negócios. No fim, 2 viram 1 Prestígio | Moedas, escondidas atrás da tela |
| Placar | **Prestígio** | Pontos de vitória | Trilha de pontos em volta da mesa, aberta |
| Ação | **Ações (a Tríade)** | 3 por rodada: jogar cartas, Apoio e Ardil, contornar Prazo | 3 fichas viradas quando gastas |
| Confiança | **Selos de cera** | Garantia de promessa futura; contornam Confiança; desempate | 3 por jogador, na cor dele |
| Negociação | **Fichas de Objeção** | Preço, Prazo, Confiança e Autoridade, baixadas viradas para baixo | 4 por jogador |
| Negociação | **Ficha de Voto** | Melhor Argumento (em teste) | 1 por jogador |
| Negociação | **Notáveis** | Aval neutro, por 2 Crédito ao banco | 6 fichas grandes, na mesa |
| Mercador | **Vida** | 10; cai ao falhar na Espada | Marcador no tabuleiro do mercador |
| Mercador | **Suspeita** | Custo do Ardil; no fim, −1 Prestígio por Suspeita acima de 2 | Marcador no tabuleiro do mercador (0 a 6) |
| Mesa | **Esperança** | A cada 4, uma carta de Esperança | Trilha compartilhada |
| Mesa | **Relógio de Guerra** | Marca as rodadas até o Rei-Cinza | Trilha de 8 com marcador |
| Mesa | **Cinza** | O estrago da invasão; fortalece o Rei-Cinza | Fichas na reserva e nos Distritos |
| Mesa | **Vida do Distrito** | Losangos (6; a Muralha, 8) | Marcador na carta do Distrito |
| Mesa | **Fortificação** | +2 Vida, +1 Ataque, +1 ícone num Vulto | Fichas sobre a carta do Vulto |
| Mesa | **Progresso** | Quanto falta para vencer um Vulto: Espada, Confiança, Valor, Urgência | Cubos em 4 cores sobre a carta |
| Mesa | **Torres e Defesa** | 3 tipos de torre nos Bastiões; Defesa extra por cartas como Carroças | Peças de torre e fichas de +1 e +2 Defesa |

**Fica como carta, não como ficha:** Dívida, Vício, Preceitos e Espólios (estes dois são as melhorias de encaixar no sleeve), Distritos, Invasão e Esperança. Todos trazem texto.

### As Casas e as matérias-primas

Além do Crédito, o jogo tem **seis matérias-primas**, uma para cada Casa de Valderren. O Crédito continua sendo o dinheiro de tudo (cartas novas, Notáveis, negócios); a matéria-prima entra nas melhorias e nos efeitos. Cada custo pede no máximo um tipo de matéria-prima, para o jogo continuar simples.

| Casa | Selo | Matéria-prima | Para que serve |
| --- | --- | --- | --- |
| Vhalden | Trigo | **Grão** | Recuperar Vida; manter Aliados |
| Corwen | Água | **Sal** | Provisões para as Brumas: olhar e reordenar Vultos, explorar 1 Vulto a mais |
| Therion | Forja | **Ferro** | Melhorias de Espada e Espólios |
| Lenmark | Pena | **Pergaminho** | Melhorias de Palavra e contratos |
| Druvar | Lanças | **Madeira** | Torres, Defesas e barricadas nos Distritos |
| Sevrin | Chama | **Cera** | Preceitos, limpar Suspeita, selos de cera extras |

**Como se conquista o selo.** O líder de cada Casa é um Cliente de Selo. Para levar o selo é preciso fechar um acordo com ele, pela regra de Cliente de Selo (trilha de conversa, aval do Distrito, quem chegar primeiro leva). A Espada não fecha selo: ninguém ganha a confiança de uma Casa à força. Cada Casa tem um dono só.

**Coleta.** No início de cada rodada, cada selo que você tem rende 1 da matéria-prima daquela Casa. No dia em que fecha o acordo, você recebe 2.

**Casas na partida.** Entram tantas Casas quanto os Clientes de Selo da tabela de preparação (3 a 5), sorteadas. Como nem toda matéria-prima tem dono e cada uma só tem um, quem precisa de Ferro sem ter a Forja negocia com quem tem. Quem não consegue negociar compra 1 matéria-prima no mercado por 3 Crédito: caro de propósito, para a mesa de negócios valer mais.

**Componentes:** 6 selos de Casa (ficha grande com o brasão) e 20 fichas de cada matéria-prima, à vista de todos (o Crédito continua atrás da tela).

**Aliados continuam como ficha.** Pôr Aliados como peças no mapa (à maneira de Spirit Island) pediria dividir a cidade em setores e uma etapa que diga onde o ataque cai a cada turno. Fica para depois, se os testes pedirem.

### Proposta em teste: Economia das Casas (modelo do Terraforming Mars)

No Terraforming Mars, os 6 recursos não fazem a mesma coisa. Há três papéis: recursos de **desconto**, que só pagam um tipo de carta e valem mais que o dinheiro (aço vale 2 M€ em cartas de construção, titânio vale 3 M€ em cartas espaciais); recursos de **acumular e converter**, que empurram o avanço global (8 plantas viram uma floresta e sobem o oxigênio, 8 de calor sobem a temperatura); e um recurso que **se transforma se sobrar** (a energia que não foi gasta vira calor na fase de produção). Cada recurso tem uma trilha de **produção**, e é ela que se disputa. Fontes: [manual no RulesPal](https://rulespal.com/terraforming-mars/rulebook) e [regras no Dized](https://rules.dized.com/terraforming-mars/rule/concepts/resources).

A tradução para Valderren usa a estrutura, não as regras nem os nomes:

| Casa | Matéria-prima | Papel | Uso |
| --- | --- | --- | --- |
| Therion | Ferro | Desconto (como o aço) | Vale 2 Crédito ao pagar Espólios e a torre Balestra |
| Druvar | Madeira | Desconto (como o aço) | Vale 2 Crédito ao pagar torres; 2 Madeira: um Distrito recupera 1 losango |
| Lenmark | Pergaminho | Desconto forte (como o titânio) | Vale 3 Crédito ao pagar Preceitos e ao recrutar Ofícios |
| Vhalden | Grão | Acumular (como as plantas) | Banquete, 5 Grão: +1 Esperança e cada mercador no Distrito escolhido recupera 3 de Vida |
| Sevrin | Cera | Acumular (como o calor) | Vigília, 5 Cera: +2 Esperança, ou tire 2 de Suspeita |
| Corwen | Sal | Gastar ou transformar (como a energia) | 1 Sal: olhe e reordene 3 Brumas; 2 Sal: Chame das Brumas sem gastar o Crescimento. Na Coleta, o Sal que sobrou conserva o Grão: cada 1 vira 1 Grão |

**Por que é temático:** o ferro da forja barateia a guerra, a madeira das lanças levanta torres, o pergaminho barateia contratos e quem você contrata; o grão e as velas da vigília são o que dá esperança a uma cidade sitiada; e o sal conserva o grão, como a energia do Terraforming Mars vira calor.

**Produção.** O selo da Casa dá produção 1 daquela matéria-prima. Cada Aliado posto numa Casa sua soma +1, no máximo 2 Aliados por Casa. Assim os Aliados, que eram só fichas, ganham um uso: trabalhar nas Casas. Na Coleta, no começo da rodada, cada um recebe a sua produção. Sem a Casa, a matéria-prima custa 3 Crédito no Mercado, e o desconto só vale no tipo certo.

**Teste 2 (solo):** entram 3 Casas sorteadas; você começa com o selo de uma delas; as outras duas fecham vencendo o líder da Casa (uma Pessoa de nível 2) pela Palavra. As 10 cartas (6 Casas e 4 de regra) estão no kit, depois das do Teste 1.

**O que observar na mesa:** se alguma matéria-prima sobra sem uso no fim (recurso morto); se o desconto deixa o Crédito sem importância; quantos Banquetes e Vigílias saem por partida (a conta dá cerca de 2 de cada com produção 1, mais o Sal que vira Grão); e se a Coleta deixa a rodada mais lenta.

### Lista de tokens para 6 jogadores

| Token | Quantidade | Formato sugerido |
| --- | --- | --- |
| Moedas de Crédito | 50 de valor 1 e 15 de valor 5 | Moeda de metal ou papelão, dourada |
| Marcadores de Prestígio | 6, um por cor, e 6 fichas de "+50" | Disco na cor do jogador |
| Fichas de Ação | 18 (3 por jogador) | Dupla face: disponível e gasta |
| Selos de cera | 18 (3 por cor) | Disco com relevo de selo, na cor do jogador |
| Fichas de Objeção | 24 (4 por jogador) | Frente com o ícone do tipo, verso igual para todos |
| Fichas de Voto | 6 | Disco com o ícone de louros |
| Notáveis | 6 | Ficha grande com retrato |
| Marcadores de Vida e Suspeita | 12 (2 por jogador) | Cubo na cor do jogador |
| Peões de mercador | 6 | Peão ou miniatura (Deluxe) |
| Cubos de Progresso | 60 (15 de cada cor: vermelho, azul, dourado, roxo) | Cubo de 8 mm |
| Fichas de Cinza | 14 | Ficha cinza-escura |
| Fichas de Fortificação | 20 | Ficha com muralha |
| Marcadores de Vida do Distrito | 4 | Cubo preto |
| Marcadores de Esperança e do Relógio | 2 | Disco grande |
| Torres | 8 (2 por Distrito) | Peça de madeira ou miniatura (Deluxe) |
| Fichas de Defesa | 8 (4 de +1 e 4 de +2) | Ficha com escudo |
| Dados de Arcvalion | 8 | Dado de 6 faces personalizado |
| Telas de mercador | 6 | Tela dobrável com o resumo da rodada |
| Ampulheta | 1 | 60 segundos |

**Para o protótipo de papel:** moedas e cubos podem vir de outros jogos; as únicas peças que precisam ser impressas são as fichas de Objeção, os selos, as fichas de Ação e os Notáveis.

## Direção de arte: o prompt padrão

Desde 03/12/2026, toda arte nova de monstro (Vulto, criatura da Cinza, Caído, Rei-Cinza) e de personagem (mercadores, líderes das Casas, pessoas das Brumas) usa o bloco de estilo abaixo. Primeiro se escreve a cena (quem é, o que faz, onde está, de que ângulo); depois se cola o bloco, sem mudar. As cinco artes de referência ficam em `prototipos/arcvalion/arte/monstros/` no repositório do Elite Boardgamers: a entidade dos olhos, a quimera, a besta de chifres, o rei coroado e o carniçal das ruínas. O mesmo texto está em `prototipos/arcvalion/arte/PROMPT_PADRAO.md`.

```text
Original neo-expressionist graphic surrealism, premium tabletop card game illustration, sophisticated hand-crafted visual language combining expressive pen-and-ink drawing, angular geometric silhouettes, metaphysical surrealism, traditional gouache painting and editorial illustration. Bold solid black shadows, deliberate chiaroscuro, controlled irregular linework, selective cross-hatching, stylized anatomy, expressive gestures, asymmetrical composition, restrained mineral color palette, matte pigments, subtle localized paper grain, impossible architecture, symbolic visual storytelling, strong negative space, selective detail, sharp graphic readability at small print sizes. Visually coherent art direction, distinctive character design, intentional imperfections, sophisticated two-dimensional illustration. Avoid photorealism, glossy digital rendering, generic fantasy concept art, excessive ornamentation, airbrush gradients, artificial bloom, unnecessary particles, plastic textures, excessive symmetry, repetitive patterns, meaningless symbols, malformed anatomy, text, watermarks and signatures.
```

Continuam valendo: nada que copie personagem ou estilo reconhecível de outro jogo; tema religioso velado (nada sagrado como carta, nenhum nome real de anjo ou demônio); elenco variado, com gente feia, gorda, velha e maltratada pela guerra.

## Kit do Teste 1 (solo)

O primeiro protótipo de papel: uma partida solo do começo até o Rei-Cinza, com 61 cartas mais 7 de reserva, todas feitas em código. Arquivos no repositório do Elite, em `prototipos/arcvalion/kit/`: `kit_teste1.pdf` (as folhas para imprimir), `cartas.py` (a fonte única das cartas), `simular_solo.py` e `README.md` (preparação e variantes).

| Peça | Quantas | Observação |
| --- | --- | --- |
| Cartas iniciais do Arauto | 10 | Frente igual; verso reescalado para a tabela nova |
| Ofícios de Guardião | 6 | Frente nova; verso com os Vultos de nível 2 já escritos |
| Ofícios de Vigia-Mor | 4 | Frente nova; verso com os Vultos de nível 3 já escritos |
| Preceitos | 8 | Nomes do Guia do Jogador (Leis 8, 9, 12, 13, 19, 20, 21 e 23) |
| Espólios | 10 | As 6 famílias: cinto, couraça, calçado, escudo, elmo, espada |
| Invasão | 8 | 2 por Distrito do teste; 4 comuns e 4 com um efeito |
| Distritos | 8 | O teste usa Celeiro, Mercado, Forja e Muralha |
| Esperança | 6 | Degelo, Água Correndo, Pássaro na Janela, Broto na Neve, Pegadas na Neve, Sino ao Longe |
| Rei-Cinza | 1 | Regras de "Dano, base e chefe" |
| Reserva | 7 | Os outros 6 Vultos, reescalados, e o Vigia dos Mil Olhos |

**Fica fora do Teste 1:** Casas e matérias-primas, Clientes de Selo, negociação à mesa, Ardil e Modo Honra. Uma camada por vez.

### Os Vultos reescalados

As tabelas de criaturas e pessoas em "As três famílias de Vultos" e a coluna de Vulto das 10 cartas iniciais ainda estão na escala antiga (Vida de 2 a 10). Os números abaixo, na escala de dez/2026 com os modificadores de família, valem no lugar deles. Habilidade forte: o Vulto perde 1 de Vida.

| Carta (frente) | Vulto | Família e nível | Vida / Ataque | Palavra |
| --- | --- | --- | --- | --- |
| Golpe de Guarda | Batedor de Cinza | Criatura, 1 fraco | 7 / 2 | — |
| Investida | Saqueador de Celeiro | Pessoa, 1 forte | 9 / 2 | C2 V2 U2 |
| Carroças em Barricada | Mercenário sem Soldo | Pessoa, 1 forte | 9 / 2 | C1 V3 U2 |
| Trégua Armada | Sentinela de Cinza | Criatura, 1 forte | 8 / 3 | — |
| Palavra Mansa | Lobo da Fumaça | Criatura, 1 fraco | 7 / 2 | — |
| O Espelho do Amanhã | Desertor Assustado | Pessoa, 1 fraco | 8 / 1 | C2 V1 U2 |
| Proposta Selada | Cobrador dos Lenmark | Pessoa, 1 forte | 9 / 2 | C2 V2 U2 |
| Ouvir nas Tavernas | Contrabandista | Pessoa, 1 fraco | 8 / 1 | C2 V2 U1 |
| Bolsa de Viagem | Arauto do Rei-Cinza | Pessoa, 1 fraco | 8 / 1 | C2 V1 U2 |
| Vício: Medo de Insistir | Sombra do Medo | Criatura, 1 fraco | 7 / 2 | — |
| Lâmina de Aluguel (Guardião) | Serpente do Poço | Criatura, 2 fraco, forte | 8 / 3 | — |
| Grito de Guerra (Guardião) | Enxame de Gafanhotos | Criatura, 2 forte, forte | 9 / 4 | — |
| Escudo da Muralha (Guardião) | Gigante de Cinza | Criatura, 2 forte | 10 / 4 | — |
| Conversa ao Pé do Fogo (Guardião) | Coletor dos Lenmark | Pessoa, 2 fraco | 10 / 2 | C3 V2 U2 |
| A Promessa Cumprida (Guardião) | Filho que Partiu | Pessoa, 2 fraco | 10 / 2 | C3 V1 U3 |
| Mapa das Brumas (Guardião) | Sargento Druvar Faminto | Pessoa, 2 forte | 11 / 3 | C3 V2 U3 |
| Golpe do Caçador (Vigia-Mor) | Cavaleiro Sem Rosto | Criatura, 3 fraco, forte | 10 / 4 | — |
| Carga ao Portão (Vigia-Mor) | Serpe Alada | Criatura, 3 forte, forte | 11 / 5 | — |
| A Palavra do Caçador (Vigia-Mor) | Capitã dos Mercenários | Pessoa, 3 fraco | 12 / 3 | C3 V3 U3 |
| Aperto de Mão no Portão (Vigia-Mor) | Cavaleiro Exilado | Pessoa, 3 forte | 13 / 4 | C4 V3 U3 |

Na coluna Vida das Pessoas já está o +2 de quem luta com elas.

### O que a simulação mostrou

Uma simulação solo grosseira (3 mil partidas por regra, com um robô que não compra melhorias, ignora o alcance e conta a Palavra sem tipo) deu o mesmo resultado em todas as variações:

| Regras | Vitórias do robô |
| --- | --- |
| Como estão neste documento | 0% |
| Rei-Cinza como última onda | 0% |
| + torres, mão volta a 4, Guarda só dos Acampados, mercador caído volta | 1% |
| O mesmo, com a mão voltando a 5 | 8% |
| O mesmo, com o Rei-Cinza atacando a cada 2 rodadas | 15% |

**Os três gargalos:**

1. **A mão seca.** A carta só volta vencendo Vulto ou pelo Recolher, e cada tentativa gasta 1 carta mais até 2 de Reforço. O jogador fica com 0 ou 1 carta e faz uma tentativa por rodada, enquanto chega 1 Vulto por rodada.
2. **O chefe entra com a estrada cheia.** Logo depois da zona vermelha, a Guarda o protege enquanto houver onda na estrada, e ele devasta um Distrito por rodada.
3. **Errar no chefe custa caro.** Cada falha na Espada tira 4 ou mais de Vida, de 10.

Quando o robô vence, leva de 10 a 17 rodadas; a meta de 20 minutos pede de 8 a 10.

**Variantes para testar na mesa, uma por vez:** (A) no fim da rodada, pegue do descarte até ter 4 cartas na mão; (B) quando o Rei-Cinza entra, o Explorar para; (C) a Guarda do Rei-Cinza vale só para os Acampados; (D) o Rei-Cinza devasta a cada 2 rodadas. Comece pela A.

## Regras aprovadas em 03/12/2026 (pacote das 4)

Aprovadas pelo autor depois da simulação do solo. Valem do Teste 1 em diante.

1. **Subir na Vigília não seca a mão:** quando as Brumas acabam e você sobe um degrau, primeiro complete a mão com cartas do descarte até o limite do novo degrau; o resto vira as Brumas novas.
2. **Mão volta no fim da rodada:** no fim de cada rodada, pegue do descarte até ficar com 4 cartas (Sentinela), 5 (Guardião) ou 6 (Vigia-Mor).
3. **Rei-Cinza é a última onda:** quando ele entra, o Explorar para. A Guarda continua igual.
4. **Falhar na Espada custa pouco:** 1 de dano, ou 2 se o Vulto tiver Ataque 4 ou mais, ou contra o Rei-Cinza.

Relógio em 8 rodadas. Com o pacote, o robô vence 52 a 53% das partidas solo, com mediana de 14 rodadas e 82 a 86% das vitórias entre a 12ª e a 15ª rodada.

## Em teste: Soltar o Vulto

Ideia vinda do Keep the Heroes Out, em que, uma vez por turno, o jogador pode arriscar mandar um Herói para as Celas em troca de 3 cartas de Tática ([manual](https://rulespal.com/keep-the-heroes-out/rulebook)).

> **Soltar o Vulto.** Uma vez por turno, sem gastar ação, vire uma carta da mão para o lado do Vulto e ponha no Campo do seu Distrito. Compre 2 cartas do descarte. Se vencer esse Vulto, ganhe a Recompensa dele e mais 2 de Esperança. Ele é um Vulto de verdade: anda pela estrada, ataca e conta para o Relógio.

| Versão (com o pacote das 4) | Robô prudente | Robô afoito |
| --- | --- | --- |
| Sem a regra | 52 a 53% | – |
| Compra 1 carta | 47 a 48% | 18% |
| Compra 2 cartas | 52% | 20% |
| Compra 2 + 2 de Esperança ao vencer | 53 a 55% | 28 a 29% |
| Só 2 de Esperança ao vencer | 45 a 46% | – |

Quem solta com juízo ganha um pouco; quem solta por ganância perde muito. A duração não muda (mediana de 14 rodadas). Soltar Vulto no Distrito de outro jogador fica de fora por enquanto, porque mexe com o semi-cooperativo.

## Em teste: atrapalhar o vizinho (3 ou mais jogadores)

Aprovado para teste em 03/12/2026. Serve para atrapalhar quem lidera, ganhar Prestígio e virar o jogo, sem tirar a derrota coletiva.

1. **Mandar o Vulto.** Uma vez por turno, gaste 1 ação: vire uma carta da mão para o lado do Vulto e ponha no Campo do Distrito de um jogador com Prestígio igual ou maior que o seu. Se o Vulto estiver vivo no fim da rodada seguinte, você ganha Prestígio igual ao nível dele. Se o dono do Distrito vencê-lo, leva a Recompensa e mais 1 de Prestígio. Freios: só 1 Vulto mandado seu vivo por vez; não vale com o Rei-Cinza em campo.
2. **Disputa.** Qualquer jogador ataca Vulto em qualquer Distrito. Quem tirou mais pontos dele leva a Recompensa; o 2º, se tirou algum, leva 1 de Prestígio.
3. **Hora do Ardil.** Antes de resolver uma Disputa ou um Vulto mandado, cada envolvido, na ordem, joga um Ardil ou passa, até todos passarem seguidos.
4. **Estandarte do Defensor.** Quem venceu mais Vultos tem o Estandarte: 2 de Prestígio no fim. Quem passar à frente toma.

**Referências.** Duna: Imperium – Uprising: recompensa por colocação no conflito (1º, 2º e 3º), empate em 1º leva só a 2ª recompensa, rodada de cartas de Intriga de Combate em que cada um joga ou passa até todos passarem seguidos, e o marcador de Aliança que muda de dono quando alguém passa à frente ([manual](https://rulespal.com/dune-imperium-uprising/rulebook)). Munchkin: cartas como Wandering Monster mandam outro monstro para a luta de um rival ([manual](https://www.munchkin.game/site-munchkin/assets/files/1138/munchkin_rules-1.pdf)). Cutthroat Caverns: semi-cooperativo, só quem dá o golpe final ganha Prestígio ([resumo](https://www.orderofgamers.com/downloads/CutthroatCaverns_v2.pdf)). Castle Panic: todos perdem juntos, mas quem dá o último dano fica com o troféu ([regras](https://c.tabletopia.com/games/castle-panic/rules/cp-rulesweb/en)). Dominion: a Bruxa dá Maldição a cada outro jogador e o Fosso protege ([manual](https://www.riograndegames.com/wp-content/uploads/2016/09/Dominion2E.pdf)).

**Simulação de 3 robôs** (3000 partidas por linha; "virada" = quem liderava na 6ª rodada não venceu):

| Regras | Cidade vence | Rodadas | Virada | Distrito derrubado por Vulto mandado |
| --- | --- | --- | --- | --- |
| Base | 56 a 57% | 12 | 30% | – |
| + Soltar o Vulto | 49 a 51% | 13 | 36 a 38% | – |
| + Disputa e Estandarte | 88 a 89% | 11 | 21 a 24% | – |
| + Mandar, sem freio | 28 a 30% | 16 | 34 a 37% | 79 a 80% |
| + Mandar, 1 vivo por vez | 42 a 43% | 15 | 25 a 27% | 51% |
| + Mandar, 1 vivo por vez e só saqueia | 44 a 46% | 15 a 16 | 23 a 28% | 6% |
| + Mandar, robô afoito | 0% | 22 a 23 | 0% | 99% |

A Disputa deixa a cidade forte demais e o líder dispara; o Mandar o Vulto compensa as duas coisas. Sem freio, a sabotagem derruba Distrito em 4 de cada 5 partidas. Quem manda Vulto sem parar afunda a cidade de todos. Em aberto: o Vulto mandado ataca o Distrito (mais tensão) ou só saqueia Prestígio (mais seguro).

### Versão equilibrada (03/12/2026)

Três ajustes sobre o pacote em teste:

1. **O Vulto mandado só saqueia.** Ele não ataca o Distrito. Se estiver vivo no fim da rodada seguinte, quem mandou ganha **2 de Prestígio** (fixo, não mais o nível do Vulto).
2. **Primeiro jogador gira.** A cada rodada, o primeiro jogador passa para a esquerda.
3. **Rei-Cinza na 7ª rodada** com 3 ou mais jogadores (no solo continua na 8ª).

Metas: cidade vence 45 a 55%, 12 a 15 rodadas, virada em 30 a 40%, sabotagem derruba Distrito em menos de 10% das partidas, nenhum assento e nenhuma estratégia dominante. Robôs, 2 sementes de 3000 partidas.

| Ajuste | Cidade vence | Rodadas | Virada | Derrubado por Vulto mandado | Vitórias por assento |
| --- | --- | --- | --- | --- | --- |
| Prêmio = nível, Rei-Cinza na 8ª | 48% | 15 | 30% | 7% | 33/35/32 |
| Prêmio fixo de 2 | 45% | 15 | 35% | 9% | 35/33/32 |
| **Prêmio 2 e Rei-Cinza na 7ª (recomendada)** | **52 a 54%** | **14** | **34 a 35%** | **6%** | **34/33/33** |
| Recomendada, ninguém manda Vulto | 90 a 92% | 10 | 26 a 27% | 0% | 33/34/33 |
| Recomendada, só um jogador manda, com prudência | 83% | 11 | 32% | 1% | 36/35/29 |
| Recomendada, só um jogador manda sem parar | 72% | 12 | 28 a 30% | 3 a 4% | 20/48 a 51/29 a 31 |

Leitura: a versão recomendada cumpre todas as metas. Sabotar com prudência dá vantagem pequena (36% contra 33%); sabotar sem parar derruba o sabotador para 20%. Sem o giro do primeiro jogador, o assento 1 chegava a 55% das vitórias. Sem ninguém mandar Vulto, a cidade fica fácil (90%): o Mandar faz parte do equilíbrio.

### Mais difícil (03/12/2026), substitui a versão equilibrada

Pedido do autor: com 90% de vitória da cidade quando ninguém sabota, o jogo estava fácil. Ele precisa ser mais difícil que o Kinfire Delve. As resenhas do Kinfire Delve divergem (há quem o ache fácil demais e quem não chegue ao chefe) e nenhuma publica taxa de vitória ([Board Game Quest](https://www.boardgamequest.com/kinfire-delve-vainglorys-grotto-review/), [Casual Game Revolution](https://casualgamerevolution.com/node/3526), [The Opinionated Gamers](https://opinionatedgamers.com/2024/08/19/dale-yu-review-of-kinfire-delve-scorns-stockade/)). Por isso a meta é nossa: no Normal, a cidade vence cerca de 1 em cada 3 partidas, com ou sem sabotagem.

A causa dos 90%: o Vulto mandado saía da mão, era uma ameaça a mais. Calibrar a cidade com ele deixava o jogo fácil quando ninguém sabotava.

Regras novas:

1. **Desviar o Vulto** (substitui o Mandar). Uma vez por turno, gaste 1 ação e descarte 1 carta da mão: pegue um Vulto do Campo do seu Distrito e ponha no Campo de um jogador com Prestígio igual ou maior que o seu. Lá ele segue normal: avança e ataca. Vivo no fim da rodada seguinte: você ganha 1 de Prestígio. Vencido pelo dono do Distrito: ele leva a Recompensa e mais 1. Só 1 Vulto desviado seu vivo por vez; não vale com o Rei-Cinza em campo.
2. **Duas ondas por rodada.** Com 3 ou mais jogadores, 2 jogadores exploram a cada rodada, em rodízio.
3. **Primeiro jogador gira** a cada rodada (mantido).
4. **Níveis:** Aprendiz (Rei-Cinza na 7ª): 42 a 45%. **Normal (Rei-Cinza na 8ª): 32 a 36%**, 14 a 15 rodadas. Pesadelo (Rei-Cinza na 7ª e 1 Distrito caído já derrota a cidade): 24 a 28%.

Normal, robôs, 2 sementes de 3000 partidas:

| Quem sabota | Cidade vence | Rodadas | Virada | Vitórias por assento |
| --- | --- | --- | --- | --- |
| Ninguém | 35% | 14 | 34 a 35% | 34/33/33 |
| Todos, com prudência | 34% | 14 a 15 | 29 a 32% | 32 a 36/34 a 35/30 a 32 |
| Só um, com prudência | 34 a 36% | 14 | 32 a 35% | 35 a 37/35 a 37/27 a 29 |
| Só um, sem parar | 34 a 36% | 14 | 31% | 32 a 33/37 a 40/27 a 30 |

Leitura: a dificuldade fica igual com ou sem sabotagem. Quem desvia fica perto da média; quem paga a conta é o líder. Os Distritos caem na mesma quantidade, o desvio só muda qual cai. Sem o descarte de 1 carta, quem desviava sozinho ganhava 42 a 45%: o custo é o freio.

## Em teste: Firme ou Ousado (dados opcionais, 03/12/2026)

Pedido do autor: o jogo tem de poder ser vencido só com estratégia, para quem prefere Euro. Os dados ficam para quem quer emoção e aceita a consequência. Antes de cada tentativa (Espada ou Palavra), cada jogador escolhe:

- **Firme (sem dados).** Conte como acertos metade dos dados que você rolaria, arredondando para baixo: Sentinela (2 dados) = 1, Guardião (3) = 1, Vigia-Mor (4) = 2. Cartas que dão "+1 dado" entram na conta. Você sabe o resultado antes de jogar.
- **Ousado (com dados).** Role os d20 da Vigília pela tabela. Cada 20 natural é uma **Façanha**: +1 de Prestígio (no solo, +1 de Esperança). Se ainda faltar, você pode **Insistir**: role de novo os dados que erraram. Se nenhum acertar, **Revés**: −1 de Prestígio (no solo, −1 de Vida).

Níveis com a regra nova. Com 3 jogadores: Aprendiz, Rei-Cinza na 8ª (43 a 49%); **Normal, Rei-Cinza na 9ª (35 a 41%)**; Pesadelo, Rei-Cinza na 8ª e 1 Distrito caído derrota (23 a 32%). No solo: Aprendiz, 2 Vultos por rodada a partir da 3ª (40 a 45%); **Normal, a partir da 2ª (32 a 36%)**; Pesadelo, desde a 1ª (22 a 25%).

| 3 jogadores, Normal | Cidade vence | Cada jogador Firme | Cada jogador Ousado |
| --- | --- | --- | --- |
| Todos Firme | 41% | 33% | – |
| 2 Firme, 1 Ousado | 37 a 39% | 33 a 34% | 33 a 35% |
| 1 Firme, 2 Ousado | 37 a 38% | 33 a 34% | 33 a 34% |
| Todos Ousado | 35% | – | 33% |

Leitura: dá para vencer sem rolar nenhum dado, e o Ousado não é punido nem favorecido na disputa de Prestígio. A mesa que rola tudo é um pouco mais difícil: é o preço da emoção. Duas versões falharam no teste: Revés tirando Vida no jogo de 3 derrubava a cidade inteira (6 a 26%), e Façanha valendo acerto extra deixava o Ousado forte demais (até 49% de vitórias). Falta dar um efeito para quem joga Firme nas cartas que só fazem sentido rolando (O Sinal Verde, Palavra Mansa).

## Em teste: Duelo de d20 (terceiro estilo, 03/12/2026)

Pedido do autor: dados contra dados, com o inimigo rolando também e o maior d20 vencendo, e mais formas de rolar mais dados, inspiradas no Andromeda's Edge. Nesse jogo, todos rolam ao mesmo tempo (até os inimigos) e vence o maior dado único; empate passa para o próximo dado. Naves, desenvolvimentos e energia gasta somam dados, com teto de 6. A mira rola de novo os resultados baixos, e quem perde ganha uma operação tática ([rulebook no RulesPal](https://rulespal.com/andromedas-edge/rulebook), lido em 03/12/2026).

O Duelo é o terceiro jeito de atacar, ao lado do Firme e do Ousado:

1. **Seus dados:** os d20 da Vigília (2, 3 ou 4), mais cartas e melhorias com "+1 dado" e Auxílio de outro jogador, mais **1 dado comprado por 1 Crédito** por Duelo. Máximo de 6.
2. **Mira:** cada Reforço jogado dá 1 de Mira. Role de novo, uma vez, cada dado seu que mostrar 5 × Mira ou menos.
3. **O Vulto rola** d20 iguais ao nível (1 a 3). O Rei-Cinza rola 3.
4. **Compare o maior dado** de cada lado; empate passa para o próximo; se esgotar, vence quem tem mais dados; se ainda empatar, ninguém vence.
5. **Venceu:** 1 acerto na trilha. Com um 20 natural, **Façanha**: +1 de Prestígio (solo: +1 Esperança).
6. **Perdeu:** nenhum acerto, **Revés** de −1 Prestígio (no solo, só o contra-ataque normal) e **Consolo**: 1 carta do descarte volta para a mão.

| 3 jogadores, Normal | Cidade vence | Firme | Ousado | Duelo |
| --- | --- | --- | --- | --- |
| Todos no Duelo | 34 a 35% | – | – | 33% |
| 2 Firme, 1 Duelo | 37 a 39% | 34 a 35% | – | 31 a 33% |
| 1 Firme, 2 Duelo | 36 a 37% | 37% | – | 32% |
| 1 de cada | 35 a 37% | 35% | 32 a 33% | 32 a 33% |

Solo, Duelo o jogo todo: Aprendiz 42 a 44%, Normal 37%, Pesadelo 32%.

Leitura: os três estilos se misturam sem quebrar a cidade. O Duelo fica de 2 a 5 pontos atrás do Firme. Ficaram de fora: comprar dados à vontade e contar 1 acerto por dado acima do Vulto (cidade 76%, Duelo 45% contra 9% do Firme); comprar até 2 dados ou +1 dado pela Muralha (Duelo 35 a 36% contra 27 a 30% do Firme).

## Decisões em aberto

O que precisa ser decidido antes de escrever as cartas, com a proposta atual de cada uma:

| Decisão | Proposta atual | Como testar |
| --- | --- | --- |
| Equilíbrio entre Espada e Palavra nos Vultos | Os dois | Ver se o baralho "diplomata" cresce tão rápido quanto o "guerreiro" |
| Faces do dado e dados por degrau da Vigília | Espada, Espada, Confiança, Valor, Urgência, Estrela da Manhã; 2, 3 ou 4 dados | Ver se a Palavra não fica difícil demais só pelo dado |
| Ações por rodada | 3 (Tríade), 4 nos degraus altos da Vigília | Medir o tempo de turno com 4 jogadores |
| Mandar Vulto hostil para a cidade | Escolha de quem não venceu | Ver se alguém sempre empurra o problema para os outros |
| Tamanho do Relógio | 8 rodadas | Partida de 4 jogadores deve durar de 60 a 90 minutos |
| Vida base do Rei-Cinza | A calibrar | Ele deve cair em cerca de metade das partidas bem jogadas |
| Limiares de elementos (os poderes inatos da Origem) | Ficam, conferidos na fase de Tempo | Fica se os jogadores montam a rodada pensando neles; sai se ninguém lembra de conferir |
| Melhor Argumento | 1 ficha de Voto por jogador, +1 Prestígio | Fica se a mesa vota pelo argumento; sai se virar política ou atrasar o Mercado |
| Sleeve de dois lados transparente | Sim, com recorte lateral para as melhorias | Protótipo físico com sleeves comuns e cartas cortadas |

**Próximo passo:** fechar estas nove decisões num teste de papel e, depois, escrever as cartas: baralho inicial, Ofícios por degrau da Vigília, Vultos (com Espada, Palavra e a objeção de cada um), Preceitos, Espólios, Invasão e Rei-Cinza.

## Simplificação do protótipo

Regra de corte: fica o que tem peso na história ou que é divertido de jogar. O resto sai.

**Cortado do jogo:**

- **Lastro.** Descartar carta por Crédito competia com o Investir e não contava história. O Crédito vem do Investir, de Vultos, de Apoios que falham, de Selos e de negócios.
- **Contratos com validade** (a regra antiga da Interação). A Palavra Dada, com os selos de cera, já faz esse papel.
- **Intriga.** Era um segundo jeito de sabotar ao lado do Ardil. Ficou só o Ardil.
- **Rancor.** Outro marcador para lembrar, com efeito pequeno. Quem é atrapalhado já ganha 1 Prestígio.
- **Cartas de Cerco.** A zona vermelha do Relógio já faz as ondas crescerem.
- **Teto de movimento** como regra de jogo. Virou regra de design: nenhuma carta é impressa com mais de 2 num ícone.

**Simplificado:**

- **Resistência Forte e Fraca** virou só a objeção impressa no Vulto, lida na voz do Vulto. Ficam a Inclinação e a voz do Vulto.
- **Suspeita** tem um efeito só: no fim, −1 Prestígio por Suspeita acima de 2.
- **Torres:** 3 tipos (Espada, Defesa e a que negocia), sem encaixes, pagas só em Crédito.
- **Alcance:** 3 valores, Aqui, Vizinho e Qualquer.
- **Aval do Distrito:** só para fechar Cliente de Selo.
- **Mercado e Conselho** viraram só Mercado.

## Pesquisa: o que deixa o Arkham Horror LCG divertido

O Arkham Horror: The Card Game (Fantasy Flight, 2016) é o jogo de cartas cooperativo e narrativo mais próximo do Arcvalion. A pesquisa juntou o blog de design da designer M.J. Newman, os livros de regras e críticas de jogadores. O que eles apontam como a fonte da diversão, e o que isso pede do Arcvalion:

| O que diverte no Arkham | Por quê | No Arcvalion hoje | O que fazer |
| --- | --- | --- | --- |
| **Empenhar cartas no teste.** Antes de puxar a ficha do saco, você descarta cartas da mão para somar ícones ao teste | Cria a decisão entre "ganância e covardia" (Shut Up & Sit Down): gastar a mão para garantir ou guardar e arriscar. Errar por 1 vira um momento da mesa inteira | Só o Apoio dos outros faz isso. Você mesmo não empenha cartas | **Testar o Empenho** (proposta 1, abaixo) |
| **Saco do caos com ficha de identidade.** Cada investigador tem a própria ficha Elder Sign, com efeito só dele | A sorte vira parte do personagem. A dificuldade se ajusta trocando fichas do saco | O dado tem a face Estrela, igual para todos | **Estrela da Origem** (proposta 2) |
| **Relógio duplo.** O baralho de Ato anda com os jogadores; o de Agenda anda com o mal (Desgraça). Quem chega primeiro decide o final | A pressão é visível a cada rodada, e terminar pelo Ato dá um final melhor que terminar pela Agenda | Só o Relógio de Guerra conta. A Esperança dá cartas de ajuda, mas não corre contra ele | **Esperança como corrida** (proposta 3) |
| **Inimigo que prende.** Inimigo engajado trava o seu avanço; um inimigo que você não vence nem foge é "injusto de propósito" | Cada inimigo novo pesa nas 3 ações. O medo vem de ficar preso, não de perder vida | Vultos na estrada e Acampados pressionam o Distrito, não o mercador | Avaliar depois do primeiro teste |
| **Palavras-chave mudam a história.** O mesmo inimigo 4/4/1 com Retaliar você evita; com Caçador, ele vem atrás de você | Uma palavra no cartão muda a decisão da mesa sem nova regra | Os Vultos têm Inclinação (Hostil, Disposto, Fera, Nobre), que já faz isso na Palavra | Manter a Inclinação. Não criar mais palavras-chave agora |
| **Fraquezas no baralho.** Todo investigador carrega um defeito que aparece na pior hora | "Ninguém é perfeito": o defeito conta a história do personagem | O Vício do Temperamento já faz isso | Manter. Calibrar para nenhum Vício ser muito pior que os outros (crítica comum ao Arkham) |
| **Campanha com cicatrizes.** Resoluções gravam fatos no diário, dão experiência e trauma que segue para o próximo cenário | O que aconteceu importa depois. Falhar não encerra a campanha, só a deixa mais difícil | O Modo campanha guarda carta melhorada, Vigília, Dívidas e Distritos danificados | Manter. Escrever 2 ou 3 finais do Rei-Cinza que mudam o próximo cerco |
| **Identidade do investigador.** Regras próprias de baralho, papel na mesa (luta, pista, apoio) e uma habilidade que guia o baralho | Cada personagem se sente diferente e tem o seu lugar no grupo | As 4 Origens têm baralho e habilidade, mas o papel de cada uma não está escrito | Dar a cada Origem um papel e 1 carta assinatura. Rever o Lastreador, cujo nome vinha do Lastro (cortado) |
| **Final com reviravolta.** A designer diz que não gosta de terminar um cenário só gastando pistas: o fim precisa de um clímax | O fim é a lembrança que a mesa leva | O Rei-Cinza tem dois caminhos (Espada ou rendição pela Palavra) | Manter. Garantir que a rendição seja uma cena (a voz do Vulto vale para ele) |
| **Não é cruel.** O inimigo sempre acerta, mas você sempre tem um turno para reagir | A punição é imprevisível, mas justa, então ninguém se sente perseguido | A estrada mostra a onda chegando, e as cartas Rápidas agem antes da Invasão | Manter. É o mesmo princípio |

**O que os críticos reclamam no Arkham** (e o Arcvalion deve evitar): partida longa, cerca de uma hora por jogador; poucas opções de baralho no começo; algumas fraquezas muito piores que outras; e a primeira campanha curta demais para o preço da caixa.

**As três propostas, em ordem de impacto:**

1. **Empenho.** Antes de rolar os dados de uma tentativa, você pode descartar cartas da mão que tenham o ícone do caminho. Cada ícone empenhado soma 1. Empenhar não gasta ação, mas a carta vai para o descarte, e a mão não se renova sozinha. É a decisão mais divertida do Arkham e conversa com o Apoio: quem apoia empenha a carta de outro jeito, pagando ação.
2. **Estrela da Origem.** A face Estrela do dado continua valendo qualquer ícone da Palavra e, além disso, dispara uma vez por rodada um efeito pequeno da sua Origem (o Arauto olha o próximo Vulto, o Selador ganha 1 de Urgência num Cliente de Selo…). A sorte passa a ter a cara do personagem, sem peça nova.
3. **Esperança como corrida.** Se a Esperança chegar a 12 antes de o Relógio encher, o Rei-Cinza entra sem Fortificação e a rendição pela Palavra pede 1 ícone a menos de cada tipo. A mesa passa a correr contra o Relógio, como o Ato contra a Agenda.

As três entraram nas regras do jogo base: o Empenho em "Como enfrentar um Vulto" (limitado a 1 carta depois da simulação), a Estrela da Manhã no dado e a corrida na Esperança. O teste continua com dados, sem saco: um saco para montar (bag building) traria componente e fase novos para fazer o que a Estrela da Manhã já faz.

**Fontes:** [Behind the Curtain – Scenarios](https://www.goodreads.com/author_blog_posts/20759308-behind-the-curtain-scenarios), [Behind the Curtain – Enemies](https://www.goodreads.com/author_blog_posts/20638679-behind-the-curtain-enemies) e [Behind the Curtain – Investigators](https://www.goodreads.com/author_blog_posts/21172640-behind-the-curtain-investigators-part-i), de M.J. Newman; [Shut Up & Sit Down](https://www.shutupandsitdown.com/?p=3199); [livro de regras](https://images-cdn.fantasyflightgames.com/filer_public/0e/d0/0ed09507-1705-47ed-a630-cd15885cabb0/ahc100_rulebook-web.pdf); [Fantasy Flight, Arkham Nights 2016](https://www.fantasyflightgames.com/en/news/2016/9/28/curse-of-the-rougarou/); críticas da [Meeple Mountain](https://www.meeplemountain.com/reviews/arkham-horror-the-card-game-revised-edition/) e da [Tabletop Gaming](https://www.tabletopgaming.co.uk/?p=609).

## Plano: o Reino da Luz e o Reino das Trevas

O tema religioso entra velado. A história se lê como fantasia arturiana e batalha espiritual; quem conhece a Bíblia reconhece as alusões, e quem não conhece joga do mesmo jeito. Nenhuma carta cita versículo nem nome sagrado. Isso também mantém o jogo usável em treinamentos de empresa.

### As fontes (todas em domínio público)

| Fonte | O que ela traz | Como entra no Arcvalion |
| --- | --- | --- |
| *A Guerra Santa* (John Bunyan, 1682) | Uma cidade, a Alma-Humana, sitiada por um príncipe das trevas; o inimigo entra pelos portões dos sentidos | Valderren é a cidade-alma. Os 4 Distritos ganham nome de portão (Portão do Ouvido, do Olho, da Boca, do Coração) |
| *O Peregrino* (Bunyan, 1678) | A Feira da Vaidade, o Atoleiro do Desânimo, o caminho estreito | A fase de Mercado vira a Feira, onde a tentação negocia. Vícios com esses nomes |
| Lendas do Graal (Chrétien de Troyes, Malory) | O Rei Pescador ferido, a terra devastada, e a cura que vem de fazer **a pergunta certa** | O Rei-Cinza reina sobre a terra devastada. A rendição pela Palavra começa com uma pergunta, como numa venda |
| Távola Redonda, espada na pedra, Mordred | A mesa sem cabeceira, a espada que só o escolhido tira, o traidor da corte | A mesa de negócios sem primeiro jogador fixo. O Cavaleiro Negro e o modo Véu, com alianças ocultas |
| A armadura de Efésios 6 | Cinto, couraça, calçado, escudo, elmo e espada | As 6 famílias de Espólios. Quem tiver as 6 no baralho ganha +3 Prestígio no fim |
| O mensageiro retido (Daniel 10) | A batalha invisível que atrasa a resposta | A Vigília: a Esperança correndo contra o Relógio |
| Parábolas dos talentos e dos trabalhadores da última hora | Multiplicar o que foi confiado; quem chega por último recebe o mesmo | A Origem Mordomo e a regra de Redenção |

**Os nomes.** O Reino da Luz é **a Coroa da Aurora**; o Reino das Trevas é **o Véu de Cinza**, do Rei-Cinza. Acima de tudo está **o Rei que Voltará**, ausente da mesa: ele nunca vira peça, carta nem número, só narrativa ("rei que foi e que será", como dizem de Artur).

### Três modos de jogo

| Modo | Quem joga | Como se vence |
| --- | --- | --- |
| **Aurora** (o jogo atual) | Todos pela Luz | A cidade caiu: todos perdem. O Rei-Cinza caiu ou se rendeu: vence quem tiver mais Prestígio (cada Aliado vale 1) |
| **Confronto** (times abertos) | Luz contra Trevas; as Trevas jogam com o Rei-Cinza | A Luz vence se o Rei-Cinza cair ou se render; as Trevas vencem com qualquer derrota coletiva. Em cada time, o de maior placar é o Campeão |
| **Véu** (alianças ocultas) | Cada um recebe uma Aliança secreta, e qualquer um pode ser recrutado no meio da partida | A cidade caiu: as Trevas vencem. O Rei-Cinza caiu: o Concílio elege o Representante, e vence o reino a que ele pertence |

**Quantos jogam pelas Trevas no Confronto:** 3 ou 4 jogadores, 1; 5 ou 6 jogadores, 2.

### Como joga o Reino das Trevas

As Trevas usam as mesmas cartas, pelo outro lado. A frente do sleeve é o mercador; o verso é o Vulto. O jogador das Trevas joga as cartas da mão pelo verso, soltando os Vultos na cidade. Ele tem as mesmas 3 ações:

- **Soltar:** jogue uma carta pelo verso. O Vulto dela entra no Campo, na estrada do Distrito que você escolher. Custa as ações impressas na carta.
- **Insuflar** (1 ação): 1 Fortificação num Vulto na estrada.
- **Sussurro:** o Ardil das Trevas. Funciona como o Ardil, mas em vez de Suspeita dá Corrupção a quem joga.
- **Tentar:** as Trevas sentam à mesa de negócios como todos e podem oferecer Crédito para a Luz não defender um Distrito. Aceitar não é proibido. É tentação, e custa 2 Suspeita a quem aceita.

**O placar das Trevas é a Corrupção:** 1 por Vulto seu que devasta um Distrito, 1 por Cinza que vai para o Rei-Cinza, 2 por mercador da Luz caído.

**Os limites das Trevas:** não atacam mercadores direto, não olham as Brumas dos outros e não podem ser o único a decidir a voz do Vulto. Nesse caso, quem julga se a resposta tratou a objeção é o jogador da Luz à esquerda. Com Trevas na mesa, cada Explorar traz 1 Vulto a menos por jogador das Trevas, porque eles soltam os seus.

**Redenção no Confronto.** Na mesa de negócios, um jogador da Luz pode fazer uma proposta de Redenção a um jogador das Trevas. Se ele aceitar, troca de lado, devolve a Corrupção e recebe Prestígio igual ao do jogador da Luz com menos Prestígio (os trabalhadores da última hora). Quem o trouxe ganha 3 Prestígio. Cada jogador pode ser redimido uma vez por partida. É o treino de negociação mais difícil do jogo: convencer quem joga contra você. No modo Véu, a troca de lado acontece em segredo (veja abaixo).

### Converter aliados

Vencer uma pessoa pela **Palavra** a traz para o seu lado: a carta vai para a sua mão como sempre, e você ganha **1 ficha de Aliado**. Pela Espada a pessoa é derrubada, não convencida, e não vira Aliado. A exceção é o Caído: vencê-lo pela Espada liberta a pessoa, e ela se junta a você (1 Aliado). Criaturas da Cinza nunca viram Aliado. Fechar um Cliente de Selo também traz 1 Aliado, e a rendição do Rei-Cinza traz 3 a quem a conseguir.

- Os Aliados são os irmãos que você trouxe para o seu lado, os seus **companheiros**. No modo Véu, cada Aliado é 1 voto a mais no Concílio Final. Nos modos Aurora e Confronto, cada Aliado vale 1 Prestígio no fim.
- **Aliado não se vende.** Fichas de Aliado não entram em negócio, troca nem pagamento. Dá para prometer o voto com a Palavra Dada, mas não para entregar a ficha.
- O jogo passa a pagar a Palavra três vezes: em Esperança, em Aliados e no fim, em voto.

### Modo Véu: alianças ocultas (inspirado no Feed the Kraken)

**O que aprendemos com o Feed the Kraken** (Funtails, de 5 a 11 jogadores):

- Os papéis são secretos, e a maioria é de marinheiros honestos. Os piratas se conhecem desde o começo; os marinheiros, não.
- O que mantém a dúvida é a decisão secreta de cada rodada: capitão e imediato descartam cartas de navegação escondidos, e ninguém sabe quem mandou o navio para o lado errado.
- A terceira facção, o Culto, cresce no meio da partida. Quando sai a carta de Levante do Culto, todos fecham os olhos, o Líder toca o punho de um jogador, e ele passa a jogar pelo Culto. Quem já foi revistado não pode ser convertido.
- A Revista à Cabine deixa o capitão ver em segredo a lealdade de alguém, e ele pode mentir sobre o que viu.
- Os críticos elogiam o progresso visível do navio, raro em jogos de papel oculto, e a conversão, que muda as alianças no meio do jogo. Reclamam da complexidade e dos jogadores eliminados ou calados, que ficam esperando a próxima partida.

**As Alianças.** Cada jogador recebe em segredo uma carta de Aliança, Luz ou Trevas, e guarda as duas cartas de Aliança: a que vale fica virada para baixo à sua frente, e a outra fica na mão. Um jogador de cada reino recebe também a carta de **Líder**: o **Guardião do Cálice** (Luz) e o **Cavaleiro Negro** (Trevas).

| Jogadores | Luz | Trevas |
| --- | --- | --- |
| 4 | 3 (um é o Guardião) | 1 (o Cavaleiro Negro) |
| 5 | 3 (um é o Guardião) | 2 (um é o Cavaleiro Negro) |
| 6 | 4 (um é o Guardião) | 2 (um é o Cavaleiro Negro) |

Com 3 jogadores não há Véu: o segredo não se sustenta. No começo, todos fecham os olhos, e só as Trevas abrem para se reconhecer. A Luz não sabe quem é Luz, nem quem é o seu Guardião.

**Recrutar: as duas facções convertem.** O baralho de Invasão tem 2 cartas de **Eclipse**, e o baralho de Esperança tem 2 cartas de **Alvorada**. Elas podem sair a qualquer momento da partida:

1. Saiu um Eclipse ou uma Alvorada: todos fecham os olhos e estendem o punho fechado para o centro.
2. No Eclipse, o Cavaleiro Negro abre os olhos e toca o punho de um jogador. Na Alvorada, quem faz isso é o Guardião do Cálice.
3. O jogador tocado abre os olhos por um instante, vê quem o tocou e troca em segredo a sua carta de Aliança pela do outro reino. Se ele já era daquele reino, só finge que trocou.
4. Todos abrem os olhos. Ninguém diz nada sobre o que aconteceu.

Ninguém converte um Líder nem um jogador que passou por Discernimento. O Guardião não sabe quem é Luz, então pode tocar alguém da própria Luz e desperdiçar a Alvorada. Esse erro alimenta a dedução.

**Discernimento** (a Revista à Cabine). Quem fecha um Cliente de Selo pode olhar, em segredo, a carta de Aliança de um jogador. Pode contar a verdade ou mentir. Quem passou por Discernimento fica imune a conversões.

**Onde as Trevas escondidas agem.** As Trevas precisam de jogadas que ninguém consiga atribuir a elas, como o descarte secreto do Feed the Kraken:

- **A Urna da Vigília.** Na fase de Tempo, cada jogador põe em segredo uma ficha na urna: Luz ou Sombra. Embaralhe e revele. Cada Luz dá +1 Esperança; cada Sombra tira 1 Esperança e dá +2 de Vida ao Rei-Cinza. Ninguém sabe quem pôs a Sombra.
- **A escolha da Vigia.** Quem tem o marcador de Vigia olha as 2 cartas do topo do baralho de Invasão e escolhe qual entra. Ninguém vê a outra.
- **O Ardil.** Qualquer um pode usar o Ardil para competir por Prestígio. Um Ardil não prova que alguém é das Trevas.

**O Concílio Final.** Quando o Rei-Cinza cai ou se rende, a cidade escolhe o seu **Representante**, aquele que tira a espada da pedra:

1. Cada jogador tem 30 segundos (a ampulheta pela metade) para dizer por que deve ser o Representante, ou por que outra pessoa deve ser. É o último pitch da partida.
2. Contagem até 3, e todos apontam ao mesmo tempo. Cada jogador vale 1 voto, mais 1 por Aliado. Ninguém vota em si mesmo.
3. O mais votado é o Representante. Empate: mais Aliados, depois mais Prestígio.
4. O Representante revela a sua Aliança, e **vence o reino dele**: todos os jogadores daquele reino ganham, com a Aliança que tiverem no fim. Dentro do reino vencedor, quem tiver mais Prestígio é o Campeão.

Se a cidade cair antes, não há Concílio: as Trevas vencem. Por isso as Trevas escondidas têm dois caminhos: derrubar a cidade ou ser eleitas no fim. A Luz precisa vencer o Rei-Cinza **e** descobrir em quem confiar.

**O que não copiamos do Feed the Kraken:** navio, capitão, motim e armas, o sacrifício ao Kraken e a eliminação de jogadores. Ninguém sai da partida nem fica calado; quem foi convertido continua jogando, só que pelo outro reino.

### Outras adições com o tema

- **A Vigília.** A corrida da Esperança vira acender os faróis da cidade. Se chegar a 12 antes do Relógio, **o Cálice aparece** e enfraquece o Rei-Cinza.
- **A pergunta do Cálice.** Para começar a rendição do Rei-Cinza pela Palavra, o jogador precisa fazer em voz alta uma pergunta de sondagem a quem interpreta o chefe ("O que você teme perder se esta guerra continuar?"). Perguntar antes de propor é a primeira lição de vendas.
- **Origens com papel e sabor arturiano.** O Arauto descobre (informação), o Selador convence (Palavra e Selos), o Lapidário forja (melhorias) e o **Mordomo**, no lugar do Lastreador, multiplica: na fase de Tempo, cada 3 Crédito guardados rendem 1, até 2 por rodada (os talentos).
- **O Eremita**, no lugar de Merlin. Nas lendas do Graal, são os eremitas que explicam as visões aos cavaleiros. Ele pode ser um Notável ou uma carta de Esperança.

### Alegorias sutis: aprender com Lewis sem copiar Nárnia

C.S. Lewis não escreveu Nárnia como alegoria ponto a ponto. Ele chamava de "suposição": como seria se o Rei se mostrasse num outro mundo? A criança lê uma aventura; o adulto que conhece a Bíblia reconhece o sacrifício, a traição perdoada, o inverno que derrete. Copiamos a **técnica**, não os elementos: Nárnia ainda tem direito autoral, e um leão, um guarda-roupa ou uma mesa de pedra entregariam a referência de Nárnia, não a da Bíblia.

**As três camadas.** Todo símbolo do Arcvalion precisa passar nas três:

1. **Quem não sabe nada** joga normalmente. O símbolo é só uma boa regra ou uma boa imagem.
2. **Quem conhece a Bíblia** reconhece a alusão e sorri.
3. **Nenhuma carta explica.** Nenhum nome sagrado e nenhum versículo citado; o texto de ambientação pode ecoar uma passagem com palavras próprias, nunca a regra.

**Os símbolos**, cada um com uma regra ou uma imagem. Poucos e bem escolhidos, como Lewis fazia:

| Símbolo no jogo | O que o jogador vê | O que quem conhece reconhece |
| --- | --- | --- |
| **O Resgate** | Outro mercador cai no lugar de quem ia cair, uma vez por partida. Fica fora uma rodada e volta na terceira, contando a da queda, com a Vida cheia e 1 Aliado (regra em Fim de jogo) | O substituto que morre no lugar do culpado e volta ao terceiro dia |
| **A Dívida paga por outro** | Qualquer jogador pode quitar a Dívida de outro (3 Crédito). Quem pagou ganha 1 Aliado; quem recebeu não fica devendo nada e não pode devolver o pagamento | A graça: a dívida cancelada que não se paga de volta |
| **Vestes Novas** | A Superação é uma capa branca de sleeve que cobre a carta de Vício. O Vício continua no baralho, mas a capa diz o que a carta faz agora | As vestes sujas trocadas por vestes brancas (Zacarias 3, Apocalipse 7) |
| **O Fruto Dourado** | Na Feira (Mercado) há sempre um espaço com uma melhoria forte e barata demais. Quem compra leva também uma carta de Dívida para o fundo das Brumas | A tentação do Éden: o que parece bom agora e cobra depois |
| **A Estrela da Manhã** | A face Estrela do dado se chama Estrela da Manhã. É a única que serve a qualquer caminho da Palavra | O título do Rei em Apocalipse 22; a ajuda que não depende do seu mérito |
| **O Renovo** | O brasão da Coroa da Aurora é um tronco cortado com um broto novo, sob uma coroa | O renovo do tronco de Jessé (Isaías 11) |
| **O Rei que Voltará** | Nunca aparece. Deixa sinais: a Estrela, o broto, pegadas na neve nas cartas de Esperança | O Rei ausente que promete voltar. Ele não é peça nem número |
| **O inverno cinzento** | Enquanto o Rei-Cinza reina, a arte da cidade é cinza. As cartas de Esperança mostram o degelo: um pássaro, água correndo, uma flor | A terra devastada que se cura; a primavera que vem com o Rei |
| **As cinzas e a coroa oca** | O Rei-Cinza usa uma coroa vazia por dentro. O Cavaleiro Negro carrega um espelho rachado | O pó e a cinza de Gênesis 3; o orgulho e o pai da mentira |
| **Os números** | 3 ações (a Tríade), 12 de Esperança para o Cálice aparecer, Relógio de 8 segmentos | Três em um; as doze tribos e os doze; o oitavo dia, o recomeço |
| **O anel do filho** | No Confronto, quem é redimido recebe a ficha de Anel, que vale 1 Aliado | O filho pródigo recebido com anel e festa (Lucas 15) |
| **O Pastor e o rebanho** | Vencer pela Palavra traz a pessoa para o seu lado; ela entra na sua mão e caminha com você | Pescadores de homens; a ovelha trazida de volta |

**Como escrever o texto de ambientação.** Uma frase curta, em itálico, no pé da carta, com palavras próprias. Exemplos:

- Na carta de Resgate: *"Alguém precisava ficar no portão. Ele ficou."*
- Na Alvorada: *"O inverno não sabia que já tinha perdido."*
- No Fruto Dourado: *"Tão bonito. Tão barato. Tão cedo."*
- Nas Vestes Novas: *"Ninguém lavou aquela capa. Ela foi trocada."*

**O que não usar de Nárnia:** leão como símbolo do Rei, guarda-roupa ou porta para outro mundo, mesa de pedra, feiticeira do inverno eterno, doce encantado, animais falantes como centro da história e qualquer nome ou frase dos livros. A técnica é livre; os elementos não.

### O que evitar

- **Nada sagrado com números.** Deus, Cristo, o Espírito, anjos e santos não viram carta, peça nem estatística. Nenhum versículo como efeito de carta nem citado ao pé da letra. O texto de ambientação pode ecoar uma passagem com palavras próprias (veja Alegorias sutis).
- **Nada de ocultismo prático.** Sem rituais, invocações, pentagramas, tarô, sigilos ou tabuleiro de "conversar com espíritos". As Trevas tentam, enganam e corrompem; não fazem feitiço. Nenhum herói usa magia.
- **Nomes reais de anjos e demônios** (Miguel, Lúcifer, Belzebu e outros). Todos os nomes são inventados.
- **Trevas atraentes demais.** A arte e o texto não glamourizam o mal. A vitória das Trevas é local e passageira: no Modo campanha, ela abre um cerco de resgate.
- **Luz e trevas ligadas a pessoas reais.** Nada de associar as Trevas a cor de pele, povo, religião ou grupo real. As Trevas são espíritos e escolhas.
- **Fazer alguém interpretar blasfêmia.** A voz do Vulto é objeção de negócio ("o preço está alto"), nunca fala contra a fé.
- **Um contra todos sem freio.** Sem eliminação de jogador e com a proporção acima, para as Trevas não virarem saco de pancada nem dono da partida.
- **Copiar obras modernas.** Nada de Nárnia, Tolkien, *Este Mundo Tenebroso* (Frank Peretti), filmes arturianos ou jogos de traidor que já existem, como o *Shadows over Camelot* e o *Feed the Kraken*. Do Feed the Kraken vem só a ideia geral (papéis ocultos, conversão de olhos fechados, olhar a lealdade de alguém); as regras do Véu são próprias, apoiadas na negociação, nos Aliados e no Concílio.
- **Bag building.** Fica de fora: o dado com a Estrela da Manhã já faz o trabalho.

### Ordem de teste

1. Modo Aurora com o Reforço, a Estrela da Manhã, a Vigília e o Resgate. Medir quantas vezes por partida alguém resgata (meta: 1 ou 2) e se a mão aguenta 2 reforços por tentativa.
2. Confronto com 4 jogadores (3 Luz, 1 Trevas). Medir se as Trevas vencem cerca de 4 em cada 10 partidas, se quem joga pelas Trevas se diverte e se alguém foi redimido.
3. Modo Véu com 5 jogadores. Medir quanto tempo levam os olhos fechados (meta: menos de 20 segundos por conversão), se o Concílio elege as Trevas em cerca de 3 a 4 de cada 10 partidas em que o Rei-Cinza cai, e se quem foi convertido continuou se divertindo.

## Expansão futura: o Conselho das Casas

A alocação de trabalhadores para desbloquear poderes sai do primeiro protótipo. Ela pede um tabuleiro próprio, com espaços de efeito, no estilo do Uprising. Volta numa segunda fase, se os testadores acharem o jogo base interessante. O que estava desenhado fica guardado aqui:

- **Trabalhadores:** peões contratados por Crédito (3 o primeiro, +1 a cada novo, até 5 por jogador), alocados no Conselho em ordem de Prestígio, do menor para o maior.
- **Trilhas das seis Casas:** 6 degraus cada. Os degraus 2, 4 e 6 liberavam uma habilidade permanente; 4 e 6 também davam Prestígio. Cada degrau tinha vagas limitadas (1 a mais que o número de jogadores, até 4).
- **Selo e trilha:** fechar o Selo de uma Casa dava uma vaga reservada na trilha dela.
- **Torres com gente:** cada torre custava 1 trabalhador e tinha 2 encaixes para melhorias de torre.

| Casa | Selo | Para que serviria a trilha |
| --- | --- | --- |
| Vhalden | Trigo | Sustento: recuperar vida, aumentar o máximo de vida |
| Corwen | Água | Controle das Brumas: olhar e reordenar os próximos Vultos, mover um Vulto entre Distritos vizinhos |
| Therion | Forja | Combate: +Força, Espólios mais baratos |
| Lenmark | Ouro | Economia: Crédito extra, juros sobre Crédito não gasto |
| Druvar | Lanças | Defesa da cidade: erguer Defesas nos distritos, +Defesa |
| Sevrin | Chama | Legitimidade: Prestígio, limpar Suspeita, enfrentar o Vício, Preceitos mais baratos |
