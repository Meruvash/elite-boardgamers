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
| Ofícios de Closer | 6 | Frente nova; verso com os Vultos de nível 2 já escritos, reescalados |
| Ofícios de Hunter | 4 | Frente nova; verso com os Vultos de nível 3 já escritos, reescalados |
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
- **Ofícios:** valor principal 3 a 4 no Closer e 4 a 5 no Hunter (a curva do mercador). Nenhum ícone impresso passa de 2.
- **Melhorias:** frente vale cerca de 2 pontos, verso cerca de 1 (regra do preço duplo). Custo de 2 a 5 Crédito.

## Preparação do Teste 1 (solo)

1. Mesa: Rei-Cinza no centro e os 4 Distritos do teste em anel (Integridade 3, Defesa 1, 2 Bastiões cada).
2. Embaralhe as 8 cartas de Invasão. Relógio de Guerra no 0 (8 rodadas). Cinza: reserva de 4.
3. Suas 10 cartas iniciais: 3 na mão, 7 viradas com o Vulto para cima (as Brumas). Vida 10, Posto SDR (2 d20).
4. Ofícios de Closer e de Hunter em pilhas separadas. Mercado de melhorias: 6 abertas (Preceitos e Espólios embaralhados).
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

1. **Subir de Posto não seca a mão:** quando as Brumas acabam e você sobe de Posto, primeiro complete a mão com cartas do descarte até o limite do novo Posto; o resto vira as Brumas novas.
2. **Mão volta no fim da rodada:** no fim de cada rodada, pegue do descarte até ficar com 4 cartas na mão (SDR), 5 (Closer) ou 6 (Hunter).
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

## Variantes para testar na mesa (uma por vez)

| Variante | Regra |
| --- | --- |
| A. Mão de 4 | No fim da rodada, pegue do descarte até ficar com 4 cartas na mão |
| B. Última onda | Quando o Rei-Cinza entra, o Explorar para |
| C. Guarda curta | O Rei-Cinza só fica protegido pelos Acampados, não pelas ondas na estrada |
| D. Chefe mais lento | O Rei-Cinza devasta a cada 2 rodadas |

Comece pela A, que mexe no gargalo maior. Anote em cada partida: rodadas, Vultos vencidos, cartas na mão no fim de cada rodada e em que rodada o chefe entrou.
