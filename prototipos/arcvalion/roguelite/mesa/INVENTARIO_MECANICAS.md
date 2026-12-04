# Arcvalion: inventário do jogo digital e das Casas da lore original

Levantamento feito por leitura do repositório em 04/12/2026 (nada foi editado). Caminhos relativos a `/home/user/elite-boardgamers/prototipos/arcvalion/`. Abreviações: `motor` = `roguelite/mesa/motor_mesa.js`; `descida` = `roguelite/mesa/descida.js`; `legado` = `roguelite/mesa/legado.js`; `audiencia` = `roguelite/mesa/audiencia.js`; `SISTEMA` = `SISTEMA_DO_JOGO.md`; `cartas.py` = `kit/cartas.py`. As contagens de cartas e efeitos foram tiradas rodando o próprio `motor_mesa.js` e `dados_kit.js` com Node.

Aviso de leitura: o motor guarda dois jogos. Um é o Teste 1 solo do jogo de mesa (fases Crescimento, Rápidas, Invasão, Lentas, Mercado, Tempo). O outro é o "Ritmo roguelite" (`REGRAS.ritmo`, `motor:27`), que é o que a Descida e a Partida rápida usam (`index.html:1746` e `descida:1138` passam `ritmo: true`). Onde as duas regras diferem, o texto diz qual vale na Descida.

---

# RELATÓRIO A — As mecânicas que existem hoje no jogo digital

## A1. A luta

### Energia (ações), mão e compra

| Item | Onde | Como funciona |
|---|---|---|
| Energia por turno | `motor:27` (`ritmo.acoes: 3`), `novaRodada` `motor:220` | 3 por turno. Não acumula de um turno para o outro (é reposta em `novaRodada`). Teto de 12 (`acoesMax: 12`). |
| Energia extra | `vencer` `motor:623`; `novaRodada` | Embalo: +1 a cada 2 Vultos vencidos no mesmo turno (`embaloCada: 2`). Vulto de Brasa: +1 (`brasaAcao: 1`). Primeira Faísca (Legado) no 1º turno; Fôlego de Guerra (melhoria) nos 1 a 3 primeiros turnos; Coroa de Brasa; Corrente Dourada; Espólio Cinto de Couro Cru; cartas Fôlego (`acao`) e Golpe e Recuo (`vit_acao`). |
| Mão inicial | `motor:27` (`maoInicial: 5`), `novaPartida` `motor:174` | 5 cartas, mais `maoExtra` (Mão Cheia do Legado e Mão Rápida da Descida). No jogo de mesa: 3. |
| Compra no fim do turno | `reabastecer` `motor:1096` | A mão inteira vai para o descarte (`descartaMao: true`), menos cartas com `fica` (Palavra Guardada). Depois compra do descarte embaralhado até 5 (`compra: [5,5,5]`, `fonte: 'descarte'`); se o descarte acabar, das Brumas. |
| "Compre 1 carta" | `comprar` `motor:121` | 1 carta ao acaso do descarte; sem descarte, do topo das Brumas. |
| Brumas | `tirarDasBrumas`, `subirVigilia` `motor:1013` | O baralho com o Vulto para cima. Quando acaba, o descarte vira as novas Brumas e a Vigília sobe 1. |
| Custo das cartas | `custoBase`/`custoDe` `motor:80-93` | Custo impresso (0 a 3), menos Bainha Oleada (−1), menos desconto de turno (Voz do Arauto), menos 1 se fizer Elo. Carta "pronta" (Brasa) custa 0 no turno. |
| Baralho inicial | `baralhoInicial` `motor:166` | 10 cartas: as 10 iniciais menos o Vício, mais um 2º Golpe de Guarda (`golpe_de_guarda_2`). |

### Espada x Palavra

| Item | Onde | Como funciona |
|---|---|---|
| Dois caminhos | `tentar` `motor:317` | Cada carta tem `cam` E (Espada), P (Palavra) ou EP (escolhe). Espada: soma o valor `E` da carta e 1 por dado com face Espada, contra a Vida do Vulto. Palavra: soma ícones C (Confiança), V (Valor), U (Urgência) e "qualquer" (Estrela), contra o que o Vulto pede em cada um. O progresso fica marcado no Vulto. |
| O Portão do Valor | `motor` no bloco de Palavra de `tentar` (comentário "Portão: Urgência primeiro") | Urgência e Confiança entram direto. O Valor só conta quando a Urgência pedida está cheia; antes disso, o Valor da jogada se perde (aviso "Portão: o Valor não conta"). O ícone "qualquer" preenche na ordem U, C e, com a Urgência cheia, V. |
| Criatura x Pessoa | `vultoDaCarta` `motor:144`; `cartas.py:7-18` | Criatura da Cinza: sem Palavra, só Espada. Pessoa: tem Palavra e a objeção; pela Espada tem +2 de Vida e vencer custa 1 Prestígio. São 33 Criaturas e 33 Pessoas nos versos das 66 cartas. |
| Caído | `invasao` `motor:877` (passo 2) | A Pessoa que chega ao Portão sem ser atendida vira Caído: perde a Palavra, o progresso zera, Ataque +1. Vencer um Caído dá +1 Aliado. |
| Vencer | `vencer` `motor:623` | A carta do verso vai para a sua mão. +1 Prestígio. Esperança: +1 pela Espada, +2 pela Palavra. Espada: o Crédito impresso (+1, +2 ou +3) e, se criatura, 1 baú de Espólio (raro se o Vulto é nível 3). Palavra: o ganho social impresso e +1 Aliado. |
| Falhar | `falhar` `motor:763` | Espada: no Ritmo só pune quando o golpe somou 3 ou menos (`ganhoSemPena: 3`): −1 de Vida, ou −2 se o Vulto tem Ataque 4+ ou é o chefe. Palavra: +1 Suspeita. Cartas com `sem_pena` não punem. |
| Trocar de caminho | `tentar` `motor:317`; `MISTURA` `motor:756` | Ver "Confundir e Ameaçar". Contra o chefe, trocar de caminho zera o progresso. |

### Dados

| Item | Onde | Como funciona |
|---|---|---|
| Faces do d20 | `face` `motor:17` | 1 a 7 Espada (35%), 8 a 10 Confiança (15%), 11 a 13 Valor (15%), 14 a 16 Urgência (15%), 17 a 20 Estrela da Manhã (20%, vale qualquer ícone da Palavra; na Espada não vale nada). |
| Quantos dados | `REGRAS.dados` `motor:23` | Pela Vigília: Sentinela 2, Guardião 3, Vigia-Mor 4. Cada luta da Descida começa em Sentinela (a Descida não passa `vigilia`). |
| Dados extras | `melDados`, `tentar` | +1 Elmo Rachado (Espada); +1 O Fio de Ariadne e +1 O Peso do Silêncio (Palavra); +1 Sorte do Mercador (rara); +1 Palavra Mansa na 1ª tentativa naquele Vulto. |
| Estrela da Manhã | `tentar` | A 1ª Estrela do turno mostra o próximo Vulto das Brumas. |
| Estilo Dados x Firme | `tentar` (`P.estilo`), `index.html:1735-1736` | Opção na tela inicial. Firme: metade dos dados (para baixo) vira acerto sem rolar; na Palavra viram ícones "qualquer". Com 2 dados, 1 acerto certo. |

### Combos: Elo, Corrente, Escada, Combo, Embalo, Brasa

| Mecânica | Onde | Como funciona |
|---|---|---|
| Elo | `eloDe` `motor:86`, `ELO_MAX` `motor:92`, `registrarElo` `motor:114` | A carta que tem um ícone em comum (E, C, M, U) com a carta jogada logo antes custa 1 a menos. Até 3 Elos por turno (+ Elo Longo do Legado, + Elo de Aço). Carta de custo 0 não gasta o Elo, mas passa os ícones. |
| Corrente | `registrarElo` `motor:114` | Fechar o máximo de Elos do turno: +1 carta. Com a rara Corrente Dourada, também +1 de energia. |
| Escada | `ESCADA_MAX` `motor:98`, `degrauDe` `motor:99` | Vale o custo impresso. Custo maior que a carta anterior sobe 1 degrau; igual mantém; menor recomeça. Até 3 degraus. Cada degrau dá +1 de Espada ou +1 ícone que falta. Com Degrau de Ouro, +2 por degrau. |
| Combo | `comboDe` `motor:541` | Cada carta já jogada no turno dá +1 à próxima tentativa (Espada ou ícone que falta), até +2 (`comboMax: 2`). Hora da Coragem tira o teto no turno. |
| Embalo | `vencer` `motor:623` | A cada 2 Vultos vencidos no mesmo turno, +1 de energia. |
| Vulto de Brasa | `marcarBrasa` `motor:143` | 4% dos Vultos (`brasaChance: 0.04`, +2% por nível de Brasa Viva) entram com brasa. Vencê-lo: +1 de energia e a carta volta "pronta" (custo 0 no turno). |

### Guarda, Defesa, revide

| Mecânica | Onde | Como funciona |
|---|---|---|
| Defesa do Distrito | `devastar` `motor:990` | Defesa base (1; Muralha 2) + Defesa temporária do turno + permanente + 2 por torre Muralha Reforçada. O Devastar tira Integridade = Ataque − Defesa. |
| Guarda | `tentar` (bloco `defBonus`), `golpearMercador` `motor:872` | No Ritmo, toda Defesa que a carta dá ao Distrito vira também Guarda do mercador naquele turno. A Guarda absorve o revide dos Vultos ponto por ponto. Fontes: 7 cartas com Defesa (chave `defBonus`), 3 Espólios de Guarda, Escudo Velho (Legado), Escudo de Ferro (melhoria). |
| Guarda contra chefe | `golpearChefe` `motor:862` | O golpe do chefe nunca é 0 (mínimo 1). A Guarda segura no máximo a metade do golpe (arredondada para baixo). Com Muralha Viva (`guarda_cheia`), segura o golpe inteiro menos 1. |
| Revide dos Vultos | `revideDe` `motor:851`, `invasao` passo 0 | Todo Vulto que você atacou no turno e continua de pé bate no fim do turno: Ataque − 1 (mínimo 1), + Densidade, − Pele Grossa/Sangue Frio. |
| Revide do chefe | `revideRei` `motor:840`, `tentar` | Na Descida, cada carta que acerta o chefe sem derrubá-lo leva na hora 1 de dano (+1 na Densidade 2+). |
| Golpe do chefe | `invasao` `motor:877` | Todo turno o chefe da Descida ataca a cidade (o Distrito com mais Integridade) e ataca você com o Ataque dele (uma vez por cabeça, no Zmei). Há uma trava que garante o golpe. |
| Ira | `inicioDoTurnoChefe` `motor:841` | Chefe: +1 de Ataque a cada 3 turnos na mesa (`ira: 3` em `descida:1134`); Elite: a cada 2 (padrão). O Rei-Cinza não tem Ira. |
| Espinhos | `tentar`, `golpearMercador` | Carta Espinhos da Muralha: quem bater em você no turno perde 2 de Vida. |

### Distritos, estrada, ondas, Fortificação

| Mecânica | Onde | Como funciona |
|---|---|---|
| Os 4 Distritos em jogo | `REGRAS.distritosTeste` `motor:31`; `cartas.py:190-199` | Celeiro, Mercado, Forja, Muralha. Integridade 4 no Ritmo (3 na mesa). Outros 4 existem nos dados, fora do jogo (`teste: False`): Porto, Templo, Cais, Banco. |
| Bônus | `cartas.py:191-194`; `fimDoTurno` `motor:265`; `tentar`; `precoMel` | Celeiro: quem começa o turno ali recupera 1 de Vida. Mercado: 1 vez por rodada, melhoria 1 Crédito mais barata (só vale na fase Mercado do jogo de mesa). Forja: a 1ª Espada do turno feita ali ganha +1. Muralha: Defesa 2 em vez de 1. |
| Quando um Distrito cai | `devastar` `motor:990` | Perde o bônus e as torres, +1 Cinza (cada Cinza dá ao chefe que entrar +2 Vida e +1 Ataque, `entraChefe` `motor:1082`). Na Descida, cada queda tira 3 de Vida do mercador (`danoQueda: 3`). Mercador presente num Distrito que perde Integridade: −1 de Vida. |
| Derrota | `checar` `motor:1137` | Vida 0; na Descida, todos os 4 Distritos caídos. Fora da Descida: 3 Distritos caídos ou 4 de Cinza. |
| Distrito aguenta | `devastar` | Devastar com dano 0 dá +1 Esperança. |
| Estrada | `invasao` passo 5 | Três casas: Campo, Muralha, Portão. A cada turno a onda anda uma casa. No Portão ela devasta o Distrito da carta de Invasão e acampa nele. |
| Ondas (Explorar) | `invasao` passo 4; `NIVEIS` `motor:34` | Cada turno entra uma onda nova no Campo com 1 Vulto; 2 Vultos a partir do turno 3 (Aprendiz), 2 (Normal) ou 1 (Pesadelo). Na Descida: 3 ondas por luta (4 do andar 3 em diante), +1 se você chegou sem Óleo (`descida:1131-1137`). Duas ondas já começam na estrada (`ondasIniciais: 2`). |
| Cartas de Invasão | `cartas.py:184-189` | 8 cartas, 2 por Distrito. 4 sem efeito e 4 com: Fome no Celeiro (−1 Integridade a mais), Boatos no Mercado (onda chega com 1 Fortificação), Fornalha Apagada (torres da Forja não disparam), Aríete na Muralha (+1 de Ataque por Vulto no Devastar). |
| Fortificação | `invasao` passo 3; `vidaV`/`atkV`/`palV` `motor:156-163` | Onda parada na Muralha ganha 1 Fortificação por Vulto: +2 Vida, +1 Ataque, +1 no primeiro ícone de Palavra exigido. Golpe de Guarda tira 1 em vez de bater; Golpe do Caçador, Grito de Guerra, Martelo de Cerco e a Esperança "Água Correndo" tiram. |
| Guarda do chefe | `guardaAberta` `motor:306` | O chefe só pode ser atacado sem Vultos na estrada (no Ritmo, os Acampados não contam). |
| Torres | `REGRAS.torres` `motor:30`, `construirTorre` `motor:1055` | Balestra (3), Muralha Reforçada (2), Tenda de Parlamento (3); 2 Bastiões por Distrito. Só se constroem na fase Mercado, que o turno direto pula (`RITMO.md:22`): na Descida não aparecem. |

### Relógio, Vigília, Esperança, Prestígio, Crédito, Aliados, Suspeita, Vício

| Mecânica | Onde | Como funciona |
|---|---|---|
| Relógio de Guerra | `tempo` `motor:1069` | +1 por turno, 8 segmentos. Fora da Descida, o Rei-Cinza entra com o Relógio cheio ou com 3 de Cinza; nos 2 últimos segmentos cada onda traz 1 Vulto a mais. Na Descida o chefe já está na mesa desde o 1º turno (`entrarChefeJa`), então o Relógio só conta turnos. |
| Vigília | `subirVigilia` `motor:1013` | Sentinela, Guardião, Vigia-Mor. Sobe cada vez que as Brumas acabam. Dá +1 dado por degrau. Recomeça em Sentinela a cada luta. |
| Esperança | `ganharEsperanca` `motor:1025`, `revelarEsperanca` `motor:1031` | A cada 4 pontos revela 1 das 6 cartas: Degelo (pula o próximo Explorar), Água Correndo (tira Fortificações de 1 onda), Pássaro na Janela (+2 Integridade), Broto na Neve (+3 Vida e 1 carta), Pegadas na Neve (mostra 3 Invasões), Sino ao Longe (a onda do Portão volta à Muralha). Não passa de uma luta para a outra. |
| Prestígio | `vencer`, `placar` `motor:1195` | +1 por Vulto vencido, −1 por lutar com Pessoa, +5 por rendição do chefe. Placar da partida rápida = Prestígio + Crédito ÷ 2 − Suspeita acima de 2. Na Descida aparece na barra, mas `concluirLuta` (`descida:1148`) não o leva adiante: não compra nada. |
| Crédito | ver A6 | A moeda da partida. |
| Aliados | `vencer`; `resolverAudiencia` `motor:1120`; `audiencia:167` | +1 por Pessoa convencida, +1 por Caído libertado, +1 por chefe convencido; dilemas e Legado também dão. Único uso: votos na Audiência (no máximo 3 contam). Passam de luta para luta. |
| Suspeita | `falhar` | +1 por falha na Palavra. Só pesa no placar da partida rápida. Não passa para a Descida. |
| Vício | `baralhoInicial` `motor:166`; `EF.vicio_medo_de_insistir` | "Medo de Insistir" existe no código (na mão, −1 dado em Palavra enquanto falta Urgência), mas foi tirado do baralho inicial digital. Não há outro Vício. |
| Reforço | `reforcoDe` `motor:127`, `tentar` | O motor aceita até 2 cartas da mão como Reforço (somam o "+N" do Apoio impresso, sem custo). `ESPOLIOS.md:9` registra que o jogo web não usa Reforço. |

### Confundir e Ameaçar (MISTURA)

`MISTURA = { confusoMax: 3, iconesPorConfuso: 2, danoPorUrgencia: 2, perdeConfianca: 1 }` (`motor:756`), `misturaDe` logo abaixo. Vale só para Vultos, não para chefes.

- **Confundir:** carta de Palavra num Vulto que já levou dano de Espada. Ela não avança a Palavra; o Vulto fica "confuso": a próxima Espada nele ganha +1 a cada 2 ícones jogados (mínimo +1, máximo +3 acumulado).
- **Ameaçar:** carta de Espada num Vulto que já tem progresso de Palavra. Ela não fere: dá +1 de Urgência a cada 2 de dano (mínimo 1) e tira 1 de Confiança. Pode fechar a Palavra.
- Nenhuma das duas zera o progresso nem sofre a pena de falha. Trégua Armada (`troca`) e Duas Línguas (`troca_sem_zerar`) convertem o progresso de um caminho no outro.

## A2. As cartas

### Contagens (66 cartas, todas com arte)

| Corte | Números |
|---|---|
| Por origem | 10 iniciais; 6 Ofícios de Guardião; 4 Ofícios de Vigia-Mor; 46 de Oferta (30 de `cartas.py` e 16 da expansão "Degraus e Muralhas", `kit/cartas_expansao.py`) |
| Por tipo (molde) | 40 de Espada; 26 de Palavra (uma delas, Duas Línguas, é EP: joga nos dois caminhos). Não há um terceiro tipo em jogo: o único "outro" é o Vício, fora do baralho |
| Por raridade (campo `rar`, só as de Oferta) | 21 comuns; 17 incomuns; 8 raras; 20 sem raridade (iniciais e Ofícios). Na Descida, Guardião conta como incomum e Vigia-Mor como rara (`descida:104-108`): para oferta são 21 comuns, 23 incomuns, 12 raras |
| Por custo | 8 de custo 0; 41 de custo 1; 15 de custo 2; 2 de custo 3 |
| Tipo x custo | Espada: 6 / 24 / 9 / 1. Palavra: 2 / 17 / 6 / 1 |
| Tipo x raridade | Espada: 13 comuns, 12 incomuns, 5 raras. Palavra: 8, 5, 3 |
| Velocidade | 57 Rápidas, 9 Lentas (no Ritmo não importa: `faseLivre`) |
| Alcance | 55 Aqui, 7 Vizinho, 4 Qualquer (no Ritmo não importa: `alcanceLivre`) |
| Vultos no verso | 33 Criaturas, 33 Pessoas. Níveis: 19 de 1 fraco, 13 de 1 forte, 13 de 2 fraco, 9 de 2 forte, 6 de 3 fraco, 6 de 3 forte |
| Objeção das 33 Pessoas (campo `tipo`) | Confiança 11; Preço 10; Autoridade 8; Prazo 3; "Urgência" 1 (Pastor sem Rebanho; os outros usam "Prazo") |

### O dicionário EF: cada chave de efeito e quantas cartas a usam

`EF` em `motor:46`. As 20 primeiras cartas estão escritas à mão; as 46 de Oferta entram pelo campo `efx` de cada carta (`motor:72`). São 67 entradas (66 cartas + o Vício).

| Chave | Cartas | O que faz |
|---|---|---|
| `cam` | 66 | Caminho: E 40, P 25, EP 1 |
| `E` | 41 | Valor de Espada da carta |
| `ic` | 23 | Ícones de Palavra (C, V, U; `CU` = C ou U à escolha; `T` = qualquer) |
| `defBonus` | 7 | Defesa no Distrito e Guarda no turno |
| `max` | 7 | Teto de um bônus variável |
| `sem_pena` | 4 | Não perde Vida se não vencer (Ataduras, Parede de Escudos, Espinhos da Muralha, Muralha Viva) |
| `credJogar` | 3 | Crédito ao jogar (Bolsa de Viagem +2, Troco Miúdo, Bolsa Cheia) |
| `se_jogou` | 3 | Condição "se já jogou carta de tal tipo no turno" (Corte Duplo, Pergunta Certa, Ameaça Velada) |
| `esgota` | 3 | A carta sai até o fim da luta (Fôlego, Hora da Coragem, Ataduras) |
| `fortEmVez` | 2 | Tira 1 Fortificação em vez de bater (os 2 Golpes de Guarda) |
| `vitEsp` | 2 | +1 Esperança ao vencer (Investida, Aperto de Mão no Portão) |
| `olhar` | 2 | Olhar Brumas ou Invasão (Ouvir nas Tavernas, Mapa das Brumas) |
| `cura` | 2 | Recupera Vida (Escudo da Muralha, Ataduras) |
| `se_credito` | 2 | Condição "se tem N de Crédito" (Promessa de Pão, Moeda no Chão) |
| `E_por` | 2 | Espada por unidade contada (Fúria Crescente, Pedras do Caminho) |
| 1 carta cada | — | `move` (Investida); `troca` (Trégua Armada); `dadoPrimeiro` (Palavra Mansa); `naoDevasta` (O Espelho do Amanhã); `vitCred` (Proposta Selada); `vitTiraFort` (Grito de Guerra); `tiraFortAntes` (Golpe do Caçador); `soPortao` e `vitInteg` (Carga ao Portão); `compra` (Estocada Rápida); `E_se` (Corte Duplo); `ic_se` (Pergunta Certa); `E_mais` (Ameaça Velada); `acao` (Fôlego); `proxima` (Escudo Erguido); `ic_mais` (Promessa de Pão); `combo_conta` (Lenha na Fogueira); `por_jogada` (Fúria Crescente); `qualquer_por_jogada` (Boa Prosa); `vit_acao` e `vit_compra` (Golpe e Recuo); `turno_moeda_cred` (Bolsa Cheia); `qualquer` e `troca_sem_zerar` (Duas Línguas); `segundo_alvo` (Fogo Cruzado); `cresce_ao_vencer` (Lâmina Faminta); `turno_desconto` (Voz do Arauto); `combo_sem_teto` (Hora da Coragem); `tira_toda_fort` e `E_se_fort` (Martelo de Cerco); `perde_vida` (Sangue Quente); `fica` (Palavra Guardada); `se_primeira_compra` (Olhar Firme); `por_descarte` (Pedras do Caminho); `compra_se` (Moeda no Chão); `vit_segundo_alvo` (Carga de Cavalaria); `ataque_menos` e `se_pessoa_ic` (Desarmar); `qualquer_por_descarte` (Coro da Taverna); `opcional` (Sangria); `por_vida_faltando` (Fúria do Sangue); `qualquer_por_credito` (Acordo de Ouro); `elo_livre` (Finta); `coringa` (Meia Palavra); `cura_se_guarda` (Ataduras); `def_se_guarda` (Parede de Escudos); `E_por_guarda` (Contragolpe); `espinhos` (Espinhos da Muralha); `E_por_degrau` (Degrau por Degrau); `segura_escada` (Mudança de Passo); `se_ferido` (Golpe de Misericórdia); `qualquer_por_degrau` (Argumento em Três Tempos); `guarda_cheia` (Muralha Viva); `todos` (Tempestade de Aço); `por_custos` (Mestre de Armas); `se_degrau` e `E_degrau` (Machado do Carrasco); `vit_aliado` e `vit_cura` (Juramento Público); `efeito` (o Vício) |

Leitura: são 73 chaves distintas, e 58 delas servem a uma única carta. Não há palavras-chave compartilhadas no sentido de um card game (uma palavra impressa que várias cartas repetem). As famílias repetidas de fato são: Defesa/Guarda (7), sem pena (4), Crédito ao jogar (3), condição de tipo já jogado (3), esgota (3).

### Arquétipos que existem de fato

| Arquétipo | Peças que se combinam | Fonte |
|---|---|---|
| Escada (custo crescente) | Finta, Meia Palavra (coringa), Degrau por Degrau, Mudança de Passo, Argumento em Três Tempos, Mestre de Armas, Machado do Carrasco; Espólio Botas de Estrada; rara Degrau de Ouro | campo `linha: escada`; `CARTAS_NOVAS.md` |
| Defesa que vira ataque | Parede de Escudos, Escuta Paciente, Contragolpe, Espinhos da Muralha, Muralha Viva, Ataduras, Carroças, Escudo da Muralha; Espólios de Guarda; Escudo Velho; Escudo de Ferro; Escudo Espelhado | campo `linha: defesa` |
| Ataque em área e finalização | Golpe de Misericórdia, Tempestade de Aço, Fogo Cruzado, Carga de Cavalaria, Machado do Carrasco; Lâmina Afiada; Aspecto do Espadachim | campo `linha: ataque` |
| Elo (corrente de ícones) | qualquer sequência com ícone em comum; Finta; Espólio Anel de Guilda; Elo Longo; Elo de Aço; Corrente Dourada | `COMBO.md` |
| Muitas cartas no turno | Fúria Crescente, Boa Prosa, Lenha na Fogueira, Hora da Coragem, Fôlego, Estocada Rápida, Golpe e Recuo; Eco da Névoa; Coroa de Brasa | chaves `por_jogada`, `combo_*`, `acao`, `compra` |
| Crédito | Bolsa de Viagem, Troco Miúdo, Bolsa Cheia, Proposta Selada, Promessa de Pão, Moeda no Chão, Acordo de Ouro; Cinto de Fivela de Bronze; Bolsa Funda; Aspecto do Mascate | chaves `credJogar`, `se_credito`, `qualquer_por_credito` |
| Palavra e Audiência | as 26 cartas de Palavra; os 8 Preceitos; Língua de Prata; Aspecto do Negociante; Nomes Lembrados e Voz Firme; Juramento Público (+1 Aliado) | — |
| Sangue | Sangue Quente, Sangria, Fúria do Sangue | chaves `perde_vida`, `opcional`, `por_vida_faltando` |
| Anti-Fortificação | Golpe de Guarda, Golpe do Caçador, Grito de Guerra, Martelo de Cerco | chaves `fort*` |
| Mistura Espada + Palavra | Confundir e Ameaçar; Trégua Armada, Duas Línguas, Ameaça Velada, Pergunta Certa, Corte Duplo | `MISTURA`, `se_jogou` |

### Tabela das 66 cartas

| # | Carta | Origem | Rar. | Custo | Ícones (elem) | Molde | Efeito (texto digital) | EF no código | Vulto no verso (família, nível, Vida/Ataque, Palavra) |
|---|---|---|---|---|---|---|---|---|---|
| 1 | Golpe de Guarda | inicial | — | 1 | E | espada | Espada +2 contra 1 Vulto. Se ele tiver Fortificação, remova 1 em vez de somar. | {"cam":"E","E":2,"fortEmVez":true} | Batedor de Cinza (Criatura da Cinza, 1f, 7/2, sem Palavra) |
| 2 | Investida | inicial | — | 2 | EE | espada | Mova-se para um Distrito vizinho. Espada +4 contra 1 Vulto lá. Se vencer, +1 Esperança. | {"cam":"E","E":4,"move":true,"vitEsp":1} | Saqueador de Celeiro (Pessoa, 1F, 9/2, C2 V2 U2) |
| 3 | Carroças em Barricada | inicial | — | 1 | E | espada | Espada +2 contra 1 Vulto. O Distrito onde você está ganha +2 Defesa neste turno. | {"cam":"E","E":2,"defBonus":2} | Mercenário sem Soldo (Pessoa, 1F, 9/2, C1 V3 U2) |
| 4 | Trégua Armada | inicial | — | 1 | C | palavra | Palavra: +1 ícone à escolha em 1 Pessoa. Se ela estava na Espada, passa para a Palavra sem perder o progresso. | {"cam":"P","ic":{"T":1},"troca":true} | Sentinela de Cinza (Criatura da Cinza, 1F, 8/3, sem Palavra) |
| 5 | Palavra Mansa | inicial | — | 1 | C | palavra | Palavra: +1 Confiança ou +1 Urgência em 1 Vulto. No primeiro avanço nele, role 1 dado a mais. | {"cam":"P","ic":{"CU":1},"dadoPrimeiro":1} | Lobo da Fumaça (Criatura da Cinza, 1f, 7/2, sem Palavra) |
| 6 | O Espelho do Amanhã | inicial | — | 1 | UU | palavra | Palavra: +2 Urgência em 1 Vulto. Se a Urgência completar, ele não devasta nesta rodada. | {"cam":"P","ic":{"U":2},"naoDevasta":true} | Desertor Assustado (Pessoa, 1f, 8/1, C2 V1 U2) |
| 7 | Proposta Selada | inicial | — | 2 | MM | palavra | Palavra: +2 Valor em 1 Vulto. Portão: só conta com a Urgência cheia. Se vencer, +2 Crédito. | {"cam":"P","ic":{"V":2},"vitCred":2} | Cobrador dos Lenmark (Pessoa, 1F, 9/2, C2 V2 U2) |
| 8 | Ouvir nas Tavernas | inicial | — | 1 | CU | palavra | Olhe as 3 próximas cartas das suas Brumas e reordene ou olhe a próxima Invasão. +1 Confiança em 1 Vulto. | {"cam":"P","ic":{"C":1},"olhar":"brumas_ou_invasao"} | Contrabandista (Pessoa, 1f, 8/1, C2 V2 U1) |
| 9 | Bolsa de Viagem | inicial | — | 0 | EM | espada | Espada +1 contra 1 Vulto. Ganhe 2 Crédito. | {"cam":"E","E":1,"credJogar":2} | Arauto do Rei-Cinza (Pessoa, 1f, 8/1, C2 V1 U2) |
| 10 | Golpe de Guarda | inicial | — | 1 | E | espada | Espada +2 contra 1 Vulto. Se ele tiver Fortificação, remova 1 em vez de somar. | {"cam":"E","E":2,"fortEmVez":true} | Sombra do Medo (Criatura da Cinza, 1f, 7/2, sem Palavra) |
| 11 | Lâmina de Aluguel | guardiao | — | 1 | EE | espada | Espada +3 contra 1 Vulto. | {"cam":"E","E":3} | Serpente do Poço (Criatura da Cinza, 2f, 8/3, sem Palavra) |
| 12 | Grito de Guerra | guardiao | — | 2 | EE | espada | Espada +4 contra 1 Vulto. Se vencer, cada outro Vulto no mesmo Distrito perde 1 Fortificação. | {"cam":"E","E":4,"vitTiraFort":1} | Enxame de Gafanhotos (Criatura da Cinza, 2F, 9/4, sem Palavra) |
| 13 | Escudo da Muralha | guardiao | — | 1 | E | espada | Espada +2 contra 1 Vulto. O Distrito onde você está ganha +3 Defesa neste turno e você recupera 2 de Vida. | {"cam":"E","E":2,"defBonus":3,"cura":2} | Gigante de Cinza (Criatura da Cinza, 2F, 10/4, sem Palavra) |
| 14 | Conversa ao Pé do Fogo | guardiao | — | 1 | CC | palavra | Palavra: +2 Confiança e +1 Urgência em 1 Vulto. | {"cam":"P","ic":{"C":2,"U":1}} | Coletor dos Lenmark (Pessoa, 2f, 10/2, C3 V2 U2) |
| 15 | A Promessa Cumprida | guardiao | — | 2 | MU | palavra | Palavra: +2 Urgência e +2 Valor em 1 Vulto. A Urgência conta primeiro (portão). | {"cam":"P","ic":{"U":2,"V":2}} | Filho que Partiu (Pessoa, 2f, 10/2, C3 V1 U3) |
| 16 | Mapa das Brumas | guardiao | — | 1 | CU | palavra | Olhe as 3 próximas cartas das suas Brumas e ponha 1 no fundo. Depois, +1 Confiança e +1 Urgência em 1 Vulto. | {"cam":"P","ic":{"C":1,"U":1},"olhar":"brumas_fundo"} | Sargento Druvar Faminto (Pessoa, 2F, 11/3, C3 V2 U3) |
| 17 | Golpe do Caçador | vigiamor | — | 1 | EE | espada | Remova 1 Fortificação do Vulto. Depois, Espada +4 contra ele. | {"cam":"E","E":4,"tiraFortAntes":1} | Cavaleiro Sem Rosto (Criatura da Cinza, 3f, 10/4, sem Palavra) |
| 18 | Carga ao Portão | vigiamor | — | 2 | EEM | espada | Espada +5 contra 1 Vulto no Portão ou Acampado. Se vencer, o Distrito recupera 1 de Integridade. | {"cam":"E","E":5,"soPortao":true,"vitInteg":1} | Serpe Alada (Criatura da Cinza, 3F, 11/5, sem Palavra) |
| 19 | A Palavra do Caçador | vigiamor | — | 1 | CUM | palavra | Palavra: +2 Confiança, +1 Urgência e +1 Valor em 1 Vulto (portão no Valor). | {"cam":"P","ic":{"C":2,"U":1,"V":1}} | Capitã dos Mercenários (Pessoa, 3f, 12/3, C3 V3 U3) |
| 20 | Aperto de Mão no Portão | vigiamor | — | 2 | UUM | palavra | Palavra: +2 Urgência e +2 Valor em 1 Vulto. Se completar, +1 Esperança. | {"cam":"P","ic":{"U":2,"V":2},"vitEsp":1} | Cavaleiro Exilado (Pessoa, 3F, 13/4, C4 V3 U3) |
| 21 | Estocada Rápida | oferta | comum | 0 | E | espada | Espada +1 contra 1 Vulto. Compre 1 carta. | {"cam":"E","E":1,"compra":1} | Cão de Cinza (Criatura da Cinza, 1f, 6/2, sem Palavra) |
| 22 | Corte Duplo | oferta | comum | 1 | EE | espada | Espada +2 contra 1 Vulto. Se você já jogou outra carta de Espada neste turno, Espada +4 em vez disso. | {"cam":"E","E":2,"se_jogou":"espada","E_se":4} | Lobo das Brumas (Criatura da Cinza, 1F, 7/3, sem Palavra) |
| 23 | Pergunta Certa | oferta | comum | 1 | C | palavra | Palavra: +1 Confiança em 1 Vulto. Se você já jogou uma carta de Espada neste turno, +2 Confiança e +1 Urgência em vez disso. | {"cam":"P","ic":{"C":1},"se_jogou":"espada","ic_se":{"C":2,"U":1}} | Desertor de Cinza (Pessoa, 1f, 8/1, C2 V1 U2) |
| 24 | Ameaça Velada | oferta | comum | 1 | E | espada | Espada +2 contra 1 Vulto. Se você já jogou uma carta de Palavra neste turno, Espada +2 a mais. | {"cam":"E","E":2,"se_jogou":"palavra","E_mais":2} | Menino da Ponte (Pessoa, 1F, 9/2, C2 V2 U2) |
| 25 | Fôlego | oferta | comum | 0 | EU | espada | Espada +1 contra 1 Vulto. Ganhe 1 ação. Esgota. | {"cam":"E","E":1,"acao":1,"esgota":true} | Fogo-Fátuo (Criatura da Cinza, 1f, 6/2, sem Palavra) |
| 26 | Troco Miúdo | oferta | comum | 0 | MM | palavra | Palavra: +1 Valor em 1 Vulto. Ganhe 1 Crédito. | {"cam":"P","ic":{"V":1},"credJogar":1} | Corvo Agourento (Criatura da Cinza, 1f, 6/2, sem Palavra) |
| 27 | Escudo Erguido | oferta | comum | 1 | E | espada | Espada +1 contra 1 Vulto. O Distrito ganha +2 Defesa neste turno. A próxima carta de Espada neste turno ganha Espada +2. | {"cam":"E","E":1,"proxima":{"molde":"espada","E":2},"defBonus":2} | Viúva do Moinho (Pessoa, 1f, 8/1, C2 V1 U2) |
| 28 | Promessa de Pão | oferta | comum | 1 | CM | palavra | Palavra: +1 Confiança e +1 Valor em 1 Vulto. Se você tem 5 Crédito ou mais, +1 Urgência. | {"cam":"P","ic":{"C":1,"V":1},"se_credito":5,"ic_mais":{"U":1}} | Mendiga da Encruzilhada (Pessoa, 1f, 8/1, C2 V1 U2) |
| 29 | Lenha na Fogueira | oferta | comum | 1 | U | palavra | Palavra: +2 Urgência em 1 Vulto. Conta como 2 cartas para o Combo. | {"cam":"P","ic":{"U":2},"combo_conta":2} | Ferreiro sem Freguesia (Pessoa, 1F, 9/2, C2 V2 U2) |
| 30 | Fúria Crescente | oferta | incomum | 1 | EE | espada | Espada +2 contra 1 Vulto, e +1 para cada carta de Espada que você já jogou neste turno. | {"cam":"E","E":2,"por_jogada":"espada","E_por":1} | Lobisomem (Criatura da Cinza, 2F, 9/4, sem Palavra) |
| 31 | Boa Prosa | oferta | incomum | 1 | CU | palavra | Palavra: +1 ícone à escolha em 1 Vulto para cada carta que você já jogou neste turno (até +3). | {"cam":"P","qualquer_por_jogada":1,"max":3} | Juiz Comprado (Pessoa, 2F, 11/3, C3 V2 U3) |
| 32 | Golpe e Recuo | oferta | incomum | 1 | E | espada | Espada +3 contra 1 Vulto. Se vencer, ganhe 1 ação e compre 1 carta. | {"cam":"E","E":3,"vit_acao":1,"vit_compra":1} | Lavadeira da Noite (Criatura da Cinza, 2f, 8/3, sem Palavra) |
| 33 | Bolsa Cheia | oferta | incomum | 1 | MM | palavra | Palavra: +1 Valor em 1 Vulto. Ganhe 2 Crédito. Até o fim do turno, cada carta com Moeda que você jogar dá +1 Crédito. | {"cam":"P","ic":{"V":1},"turno_moeda_cred":1,"credJogar":2} | Moleiro Endividado (Pessoa, 2f, 10/2, C2 V2 U3) |
| 34 | Duas Línguas | oferta | incomum | 1 | EC | palavra | Escolha: Espada +3 ou Palavra: +2 ícones à escolha em 1 Vulto. Trocar de caminho com esta carta não zera o progresso. | {"cam":"EP","E":3,"qualquer":2,"troca_sem_zerar":true} | Capitão do Porto (Pessoa, 2f, 10/2, C3 V1 U3) |
| 35 | Fogo Cruzado | oferta | incomum | 2 | EE | espada | Espada +3 contra 1 Vulto e Espada +2 contra outro Vulto da mesma onda ou do mesmo Distrito. | {"cam":"E","E":3,"segundo_alvo":2} | Kikimora (Criatura da Cinza, 2f, 8/3, sem Palavra) |
| 36 | Lâmina Faminta | oferta | rara | 1 | EE | espada | Espada +3 contra 1 Vulto. Cada vez que vencer um Vulto, esta carta ganha Espada +1 até o fim da partida. | {"cam":"E","E":3,"cresce_ao_vencer":1} | Mula sem Cabeça (Criatura da Cinza, 3f, 10/4, sem Palavra) |
| 37 | Voz do Arauto | oferta | rara | 2 | CUM | palavra | Palavra: +2 Confiança e +2 Urgência em 1 Vulto. Até o fim do turno, suas cartas de Palavra custam 1 ação a menos. | {"cam":"P","ic":{"C":2,"U":2},"turno_desconto":{"molde":"palavra","n":1}} | Magistrada dos Lenmark (Pessoa, 3F, 13/4, C3 V3 U4) |
| 38 | Hora da Coragem | oferta | rara | 1 | EU | espada | Espada +2 contra 1 Vulto. Até o fim do turno, o Combo não tem teto: cada carta jogada dá +1 na próxima tentativa. Esgota. | {"cam":"E","E":2,"combo_sem_teto":true,"esgota":true} | O Vigia dos Mil Olhos (Criatura da Cinza, 3F, 11/5, sem Palavra) |
| 39 | Martelo de Cerco | oferta | comum | 1 | EE | espada | Espada +2 contra 1 Vulto. Se ele tiver Fortificação, remova todas e Espada +2 a mais. | {"cam":"E","E":2,"tira_toda_fort":true,"E_se_fort":2} | Rato das Criptas (Criatura da Cinza, 1f, 6/2, sem Palavra) |
| 40 | Sangue Quente | oferta | comum | 0 | E | espada | Perca 2 de Vida. Espada +3 contra 1 Vulto. | {"cam":"E","E":3,"perde_vida":2} | Gato Preto da Viela (Criatura da Cinza, 1F, 7/3, sem Palavra) |
| 41 | Palavra Guardada | oferta | comum | 1 | C | palavra | Palavra: +2 Confiança em 1 Vulto. Fica. | {"cam":"P","ic":{"C":2},"fica":true} | Coveiro Bêbado (Pessoa, 1f, 8/1, C2 V1 U2) |
| 42 | Olhar Firme | oferta | comum | 1 | U | palavra | Palavra: +2 Urgência em 1 Vulto. Se for a primeira carta do turno, compre 1 carta. | {"cam":"P","ic":{"U":2},"se_primeira_compra":1} | Vendedora de Velas (Pessoa, 1f, 8/1, C2 V1 U2) |
| 43 | Pedras do Caminho | oferta | comum | 1 | E | espada | Espada +1 contra 1 Vulto, e +1 para cada carta de Espada no seu descarte (até +4). | {"cam":"E","E":1,"por_descarte":"espada","E_por":1,"max":4} | Sapo de Cinza (Criatura da Cinza, 1f, 6/2, sem Palavra) |
| 44 | Moeda no Chão | oferta | comum | 1 | EM | espada | Espada +2 contra 1 Vulto. Se você tem 5 Crédito ou mais, compre 1 carta. | {"cam":"E","E":2,"se_credito":5,"compra_se":1} | Aprendiz Fugido (Pessoa, 1F, 9/2, C2 V2 U2) |
| 45 | Carga de Cavalaria | oferta | incomum | 2 | EE | espada | Espada +6 contra 1 Vulto. Se vencer, outro Vulto da mesma onda leva Espada +2. | {"cam":"E","E":6,"vit_segundo_alvo":2} | Cavalo d’Água (Criatura da Cinza, 2F, 9/4, sem Palavra) |
| 46 | Desarmar | oferta | incomum | 1 | EC | espada | Espada +2 contra 1 Vulto, e ele tem −2 de Ataque até o fim do turno. Se for uma Pessoa, também +1 Confiança. | {"cam":"E","E":2,"ataque_menos":2,"se_pessoa_ic":{"C":1}} | Velha do Pântano (Pessoa, 2F, 11/3, C3 V2 U3) |
| 47 | Coro da Taverna | oferta | incomum | 1 | CU | palavra | Palavra: +1 Confiança e +1 Urgência em 1 Vulto, e +1 ícone à escolha para cada carta de Palavra no seu descarte (até +3). | {"cam":"P","ic":{"C":1,"U":1},"qualquer_por_descarte":"palavra","max":3} | Agiota das Criptas (Pessoa, 2f, 10/2, C2 V2 U3) |
| 48 | Sangria | oferta | incomum | 1 | E | espada | Espada +2 contra 1 Vulto. Depois, se quiser, perca 1 de Vida e compre 2 cartas. | {"cam":"E","E":2,"opcional":{"perde_vida":1,"compra":2}} | Nixe do Poço (Criatura da Cinza, 2f, 8/3, sem Palavra) |
| 49 | Fúria do Sangue | oferta | rara | 1 | EE | espada | Espada +2 contra 1 Vulto, e +1 para cada 2 de Vida que faltam a você (até +6). | {"cam":"E","E":2,"por_vida_faltando":2,"max":6} | Draugr (Criatura da Cinza, 3F, 11/5, sem Palavra) |
| 50 | Acordo de Ouro | oferta | rara | 2 | MMC | palavra | Palavra: +1 ícone à escolha em 1 Vulto para cada 3 Crédito que você tem (até +4). O Crédito não é gasto. | {"cam":"P","qualquer_por_credito":3,"max":4} | Duquesa sem Herdeiros (Pessoa, 3f, 12/3, C3 V3 U3) |
| 51 | Finta | oferta (exp.) | comum | 0 | E | espada | Espada +1 contra 1 Vulto. A próxima carta que você jogar neste turno faz Elo com qualquer ícone (custa 1 a menos). | {"cam":"E","E":1,"elo_livre":true} | Rato de Cinza (Criatura da Cinza, 1f, 6/2, sem Palavra) |
| 52 | Meia Palavra | oferta (exp.) | comum | 0 | C | palavra | Palavra: +1 Confiança em 1 Vulto. Coringa: esta carta sempre sobe 1 degrau da Escada, e a Escada continua do custo da carta anterior. | {"cam":"P","ic":{"C":1},"coringa":true} | Aprendiz de Escriba (Pessoa, 1f, 8/1, C2 V1 U2) |
| 53 | Ataduras | oferta (exp.) | comum | 0 | EC | espada | Espada +1 contra 1 Vulto. Recupere 1 de Vida, ou 3 se você tem Guarda. Esgota. Sem pena se não vencer. | {"cam":"E","E":1,"cura":1,"cura_se_guarda":3,"esgota":true,"sem_pena":true} | Curandeira da Vila (Pessoa, 1f, 8/1, C2 V1 U2) |
| 54 | Parede de Escudos | oferta (exp.) | comum | 1 | E | espada | Espada +1 contra 1 Vulto. O Distrito ganha +2 Defesa neste turno. Se você já tinha Guarda, +3 Defesa a mais. Sem pena se não vencer. | {"cam":"E","E":1,"def_se_guarda":3,"sem_pena":true,"defBonus":2} | Besouro de Ferrugem (Criatura da Cinza, 1F, 7/3, sem Palavra) |
| 55 | Escuta Paciente | oferta (exp.) | comum | 1 | CU | palavra | Palavra: +1 Confiança e +1 Urgência em 1 Vulto. O Distrito ganha +2 Defesa neste turno. | {"cam":"P","ic":{"C":1,"U":1},"defBonus":2} | Pastor sem Rebanho (Pessoa, 1F, 9/2, C2 V2 U2) |
| 56 | Contragolpe | oferta (exp.) | incomum | 1 | E | espada | Espada +1 contra 1 Vulto, e +1 para cada ponto de Guarda que você tem agora (até +6). | {"cam":"E","E":1,"E_por_guarda":1,"max":6} | Javali de Brasa (Criatura da Cinza, 2f, 8/3, sem Palavra) |
| 57 | Espinhos da Muralha | oferta (exp.) | incomum | 1 | E | espada | Espada +1 contra 1 Vulto. O Distrito ganha +2 Defesa neste turno. No fim deste turno, cada Vulto ou chefe que bater em você perde 2 de Vida (não cai por isso). Sem pena se não vencer. | {"cam":"E","E":1,"espinhos":2,"sem_pena":true,"defBonus":2} | Ouriço de Cinza (Criatura da Cinza, 1F, 7/3, sem Palavra) |
| 58 | Degrau por Degrau | oferta (exp.) | incomum | 1 | EE | espada | Espada +1 contra 1 Vulto. Cada degrau da Escada vale +2 nesta carta, em vez de +1. | {"cam":"E","E":1,"E_por_degrau":1} | Cabra do Penhasco (Criatura da Cinza, 1F, 7/3, sem Palavra) |
| 59 | Mudança de Passo | oferta (exp.) | incomum | 1 | EU | espada | Espada +1 contra 1 Vulto. A próxima carta que você jogar neste turno não recomeça a Escada, mesmo que custe menos. | {"cam":"E","E":1,"segura_escada":true} | Dançarina da Feira (Pessoa, 2f, 10/2, C2 V2 U3) |
| 60 | Golpe de Misericórdia | oferta (exp.) | comum | 2 | EE | espada | Espada +3 contra 1 Vulto. Se ele já foi ferido neste turno, Espada +4 a mais. | {"cam":"E","E":3,"se_ferido":4} | Urso da Fuligem (Criatura da Cinza, 2f, 8/3, sem Palavra) |
| 61 | Argumento em Três Tempos | oferta (exp.) | incomum | 2 | CUM | palavra | Palavra: +1 Confiança, +1 Urgência e +1 Valor em 1 Vulto. Cada degrau da Escada vale +2 ícones nesta carta, em vez de +1. | {"cam":"P","ic":{"C":1,"U":1,"V":1},"qualquer_por_degrau":1} | Juiz Deposto (Pessoa, 2F, 11/3, C3 V2 U3) |
| 62 | Muralha Viva | oferta (exp.) | incomum | 2 | EC | espada | Espada +2 contra 1 Vulto. O Distrito ganha +4 Defesa neste turno. Neste turno a sua Guarda segura o golpe do chefe inteiro, menos 1 (em vez da metade). Sem pena se não vencer. | {"cam":"E","E":2,"guarda_cheia":true,"sem_pena":true,"defBonus":4} | Golem de Entulho (Criatura da Cinza, 2F, 9/4, sem Palavra) |
| 63 | Tempestade de Aço | oferta (exp.) | incomum | 2 | EE | espada | Espada +2 contra 1 Vulto e Espada +2 contra cada outro Vulto na estrada. | {"cam":"E","E":2,"todos":2} | Enxame de Cinza (Criatura da Cinza, 2f, 8/3, sem Palavra) |
| 64 | Mestre de Armas | oferta (exp.) | rara | 2 | EE | espada | Espada +2 contra 1 Vulto, e +2 para cada custo diferente entre as cartas que você já jogou neste turno (até +6). | {"cam":"E","E":2,"por_custos":2,"max":6} | Capitão Aposentado (Pessoa, 3f, 12/3, C3 V3 U3) |
| 65 | Machado do Carrasco | oferta (exp.) | rara | 3 | EEE | espada | Espada +5 contra 1 Vulto. No degrau 3 da Escada (o mais alto), Espada +6 a mais. | {"cam":"E","E":5,"se_degrau":3,"E_degrau":6} | Touro de Cinza (Criatura da Cinza, 3f, 10/4, sem Palavra) |
| 66 | Juramento Público | oferta (exp.) | rara | 3 | CUM | palavra | Palavra: +2 Confiança, +2 Urgência e +1 Valor em 1 Vulto. Se convencer, ganhe 1 Aliado a mais e recupere 2 de Vida. | {"cam":"P","ic":{"C":2,"U":2,"V":1},"vit_aliado":1,"vit_cura":2} | Arauto Banido (Pessoa, 3F, 13/4, C4 V3 U3) |

## A3. Espólios e Preceitos (as melhorias que se encaixam numa carta)

Fontes: `cartas.py:319-338` (`MELHORIAS`, 18 itens), `kit/espolios_expansao.py:4-9` (4 Espólios novos) e `kit/espolios_expansao.py:13-20` (texto digital de 6 antigos). No motor: `MEL` (`motor:71`), `ESP` (`motor:78`), `melSoma`, `melDados`, `melDefesa`, `vultoDaCarta` (`motor:144`).

São **22**: 14 Espólios (encaixe superior) e 8 Preceitos (encaixe inferior). Custo impresso: 2 a 4.

| # | Nome | Tipo | Custo | Encaixe | Efeito (texto no jogo) | Frente (fr) | Vulto ganha (vu) | Raro? | Efeito especial no código (ESP) | Origem |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | Lâmina do Ferreiro | Espólio | 3 | sup | +1 Espada nesta carta. | [["+1","E"]] | V | não | — | cartas.py |
| 2 | Lâmina Dentada | Espólio | 4 | sup | +2 Espada nesta carta. Raro. | [["+2","E"]] | A | sim | — | cartas.py |
| 3 | Escudo de Carvalho | Espólio | 2 | sup | Ao jogar esta carta, ganhe 2 de Guarda. | [["+2","S"]] | V | não | {"guarda":2} | cartas.py |
| 4 | Escudo de Ferro Batido | Espólio | 3 | sup | +1 Espada e, ao jogar, 1 de Guarda. Raro. | [["+1","E"],["+1","S"]] | A | sim | {"guarda":1} | cartas.py |
| 5 | Elmo Rachado | Espólio | 2 | sup | +1 dado nas tentativas de Espada com esta carta. | [["+1","D"]] | V | não | — | cartas.py |
| 6 | Elmo de Vigia | Espólio | 3 | sup | +1 Espada. Na primeira vez em cada turno que jogar esta carta, compre 1 carta. Raro. | [["+1","E"],["","O"]] | A | sim | {"compra":1} | cartas.py |
| 7 | Couraça Amassada | Espólio | 3 | sup | Ao jogar esta carta, ganhe 3 de Guarda. | [["+3","S"]] | V | não | {"guarda":3} | cartas.py |
| 8 | Botas de Estrada | Espólio | 2 | sup | Esta carta sempre sobe 1 degrau da Escada, seja qual for o custo. | [["+1","R"]] | A | não | {"coringa":true} | cartas.py |
| 9 | Cinto de Couro Cru | Espólio | 2 | sup | Quando esta carta vencer um Vulto, ganhe 1 de energia. | [["+1","F"]] | V | não | {"vitAcao":1} | cartas.py |
| 10 | Cinto de Fivela de Bronze | Espólio | 3 | sup | +1 Crédito toda vez que você jogar esta carta. Raro. | [["+1","G"]] | V | sim | — | cartas.py |
| 11 | A Porta Aberta | Preceito | 2 | inf | +1 Confiança. Ao jogar, olhe a próxima carta das suas Brumas. (Guia, Lei 8) | [["+1","C"],["","O"]] | C | não | — | cartas.py |
| 12 | O Fio de Ariadne | Preceito | 3 | inf | +1 Confiança e +1 dado nas tentativas de Palavra. (Guia, Lei 9) | [["+1","C"],["+1","D"]] | C | não | — | cartas.py |
| 13 | O Peso do Silêncio | Preceito | 2 | inf | +1 Urgência e +1 dado nas tentativas de Palavra. (Guia, Lei 12) | [["+1","U"],["+1","D"]] | U | não | — | cartas.py |
| 14 | O Sinal Verde | Preceito | 2 | inf | +1 ícone da Palavra, do tipo que você escolher. (Guia, Lei 13) | [["+1","T"]] | U | não | — | cartas.py |
| 15 | A Sombra do Vizinho | Preceito | 3 | inf | +2 Urgência. (Guia, Lei 19) | [["+2","U"]] | U | não | — | cartas.py |
| 16 | O Caminho Desenhado | Preceito | 3 | inf | +1 Valor e +1 Urgência. (Guia, Lei 20) | [["+1","M"],["+1","U"]] | M | não | — | cartas.py |
| 17 | O Alívio Vendido | Preceito | 3 | inf | +2 Valor. O Valor só conta com a Urgência cheia. (Guia, Lei 21) | [["+2","M"]] | M | não | — | cartas.py |
| 18 | A Acusação Honesta | Preceito | 3 | inf | +2 Confiança. (Guia, Lei 23) | [["+2","C"]] | C | não | — | cartas.py |
| 19 | Bainha Oleada | Espólio | 4 | sup | Esta carta custa 1 a menos (mínimo 0). Raro. | [["−1","A"]] | A | sim | {"custo":-1} | espolios_expansao.py |
| 20 | Amuleto de Ervas | Espólio | 3 | sup | Quando esta carta vencer um Vulto, recupere 2 de Vida. | [["+2","H"]] | V | não | {"vitCura":2} | espolios_expansao.py |
| 21 | Anel de Guilda | Espólio | 3 | sup | Esta carta faz Elo com qualquer carta jogada antes dela. | [["","L"]] | V | não | {"elo":true} | espolios_expansao.py |
| 22 | Gancho de Ferro | Espólio | 4 | sup | Na primeira vez que você jogar esta carta em cada luta, ela volta para a sua mão. Raro. | [["","V"]] | A | sim | {"volta":true} | espolios_expansao.py |

Notas da tabela:

- "Raro" é só a palavra "Raro." no texto; não existe campo de raridade. A Descida trata como raro o que tem "Raro" no texto ou custo 4 ou mais (`espRaro`, `descida:1196`): 6 Espólios (Lâmina Dentada, Escudo de Ferro Batido, Elmo de Vigia, Cinto de Fivela de Bronze, Bainha Oleada, Gancho de Ferro). No sorteio pesam metade (`sortearEsp`, `descida:1198`).
- Coluna "Vulto ganha" (`vu`): V = +1 Vida, A = +1 Ataque, C/M/U = +1 no ícone de Palavra. Preceito no verso de uma Criatura vale +1 Vida (`REGRA_ENCAIXE`, `cartas.py:340`).
- O código ainda guarda três comportamentos antigos além do texto digital: Botas de Estrada sobem o Alcance (`alcanceDe`), Cinto de Couro Cru soma +1 como Reforço (`reforcoDe`), e os ícones "S" dos escudos contam como Defesa ao falhar na Espada (`melDefesa`). A Porta Aberta e o Elmo de Vigia mostram a próxima carta das Brumas ou da Invasão (`olharMel`).
- `cartas.py:209-230` tem ainda listas antigas `PRECEITOS` e `ESPOLIOS` com textos e custos diferentes (por exemplo O Alívio Vendido a 4). O jogo usa `MELHORIAS`, não essas.

### Espólio x Preceito: a diferença real

| | Espólio | Preceito |
|---|---|---|
| Regra de mesa (`SISTEMA:31-34`) | "fortalecem combate e defesa; atrás, o Vulto fica mais difícil de derrubar" | "(os 28 do Guia do Jogador): fortalecem negociação; atrás, o Vulto fica mais difícil de convencer" |
| Encaixe (`cartas.py:314-315`) | superior (`enc='sup'`) | inferior (`enc='inf'`) |
| O que dá na frente | Espada, Guarda, dado de Espada, Crédito, compra, custo, cura, Elo, repetição | Só ícones de Palavra (C, M, U, T) e dado de Palavra |
| O que dá ao Vulto do verso | +1 Vida ou +1 Ataque | +1 Confiança, Valor ou Urgência (+1 Vida se o verso é Criatura) |
| No código | Os 10 de `ESP` (`motor:78`) têm lógica própria; os de número passam por `melSoma`/`melDados` | Nenhum tem lógica própria além de `melSoma`, `melDados` (2 deles) e `olharMel` (1) |
| Quantos | 14 | 8 (o documento fala em 28 no Guia; só 8 foram escritos: Leis 8, 9, 12, 13, 19, 20, 21 e 23) |
| Onde se ganha | Baú do mapa, Fenda, Mascate, alguns eventos e dilemas | Nos mesmos lugares: `sortearEsp` (`descida:1198`) sorteia de `D.melhorias` inteiro, sem separar por tipo. A tela chama os dois de "Espólio" no título e só o rótulo do painel distingue (`index.html`, `melHTML`) |

Fora isso, o código trata os dois igual: cada carta tem um encaixe `sup` e um `inf`, e cada melhoria só entra no seu (`encaixar`, `descida:1190`). Uma carta pode ter 1 Espólio e 1 Preceito. O único filtro por tipo é o baú de Vulto da partida rápida (`abrirBau`, `motor:714`), que só oferece Espólios.

## A4. Melhorias passivas da Descida

`MELS` em `descida:143-162`; regras em `oferecerMel` (`descida:170`) e `pegarMel` (`descida:184`); design em `MELHORIAS.md`. Valem em todas as lutas da Descida e não se encaixam em carta. São **18**: 12 com níveis e 6 raras.

| Melhoria | Bronze | Prata | Ouro | Efeito |
|---|---|---|---|---|
| Coração de Carvalho | +4 | +7 | +10 | Vida máxima (e cura o mesmo valor na hora) |
| Escudo de Ferro | +1 | +2 | +3 | Guarda no começo de todo turno |
| Lâmina Afiada | +2 | +3 | +4 | Dano da 1ª carta de Espada de cada turno |
| Língua de Prata | +1 | +2 | +3 | Ícones na 1ª carta de Palavra de cada turno |
| Fôlego de Guerra | 1º turno | 2 primeiros | 3 primeiros | +1 de energia nesses turnos de cada luta |
| Mão Rápida | +1 | +2 | +3 | Cartas na 1ª mão de cada luta |
| Sangue Frio | −1 | −2 | −3 | Revide dos Vultos |
| Couro Grosso | −1 | −2 | −3 | Ataque do chefe no fim do turno (mínimo 1) |
| Bolsa Funda | +2 | +3 | +4 | Crédito por luta vencida |
| Mãos de Curandeiro | 2 | 3 | 4 | Cura ao vencer cada luta |
| Elo de Aço | +1 | +2 | +3 | Elos por turno |
| Lanterna de Latão | +3 | +5 | +7 | Óleo máximo (e enche a lanterna) |

| Rara (nível único) | Efeito |
|---|---|
| Coroa de Brasa | O 1º Vulto vencido em cada turno dá +1 de energia |
| Eco da Névoa | A 1ª carta de ataque de cada turno volta para a mão |
| Degrau de Ouro | A Escada vale +2 por degrau |
| Corrente Dourada | Fechar a Corrente dá +1 de energia, além da carta |
| Escudo Espelhado | O chefe perde 2 de Vida toda vez que ataca você |
| Sorte do Mercador | +1 dado em toda tentativa |

Regras:

- Sempre 3 opções diferentes. A que você já tem aparece um nível acima.
- Sorte por opção (`descida:170-183`), com q = qualidade da fonte + 0,5 × Profundeza (qualidade 0 baú e Mascate; 1 Santuário, eventos e baú de Elite ou chefe; 2 Fenda): rara 1,5% + 1% × q; Ouro 0,5% + 1% × q; Prata até 12% + 6% × q; o resto Bronze.
- Preço no Mascate (`PRECO_MEL`, `descida:164`): Bronze 6, Prata 10, Ouro 15, Rara 16.

## A5. A Descida

### Estrutura

| Item | Onde | Como funciona |
|---|---|---|
| Profundezas | `PROF` `descida:11-36` | 5: As Criptas sob Valderren; O Rio de Cinza; Os Salões Afundados; A Floresta sem Sol; O Coração da Névoa (sempre o Rei-Cinza). |
| Mapa | `gerarMapa` `descida:217`; `ANDARES = 7`, `COLS = 4` | Grade de 7 andares × 4 colunas: andar 0 a entrada, 1 a 5 as salas, 6 a câmara do chefe. Só se anda para baixo: reto ou nas duas diagonais (2 ou 3 opções). Não se volta. |
| Pesos das salas | `PESOS` `descida:209` | Luta 36, Mistério 18, Elite 11, Passagem 10, Baú 9, Santuário 8, Mascate 8. Elite e Mascate só do andar 2 em diante. Garantias: 1 Santuário no andar 4 ou 5; no máximo 2 Mascates; 1 ou 2 Fendas escondidas em Passagens (+1 por Mapa dos Esconderijos). |
| Começo | `nova` `descida:111`; `VIDA_MAX = 16` | Vida 16, Crédito 0, Óleo 10 de 15, 0 Aliados, baralho de 10. A Vida passa de luta para luta e volta ao máximo depois de cada chefe. |

### Óleo, lanterna, Névoa, desvendar

`OLEO = { corredor: 2, inicial: 10, max: 15, passo: 1, clarear: 2, luta: 1, elite: 2, bau: 2, santuario: 5, mascatePreco: 2, mascateQtd: 3, desvendar: 0.7 }` (`descida:81`).

- Cada passo gasta 1 de Óleo e a lanterna mostra o "rastro" das salas logo abaixo (garras = luta, marcas fundas = elite, brilho de metal = baú, tilintar = Mascate, calor de brasa = Santuário, eco = Mistério, silêncio = Passagem ou Fenda) (`RASTRO`, `descida:75`).
- **Clarear** (2 de Óleo): revela as salas alcançáveis dos 2 andares de baixo. É o único jeito de ver uma Fenda (`clarear`, `descida:258`).
- **Sem Óleo:** você anda no escuro e a luta seguinte tem 1 onda a mais (`encontroDe`, `descida:1131`).
- **Ganha Óleo:** Passagem +2; luta vencida +1; Elite +2; Baú +2; Santuário +5 (se escolher reabastecer); Mascate +3 por 2 de Crédito (1 vez por visita); eventos.
- **Desvendar:** ao chegar ao chefe, conta a fração de salas reveladas ou iluminadas. Com 70% ou mais, vencer o chefe dá 3 cartas raras para escolher, +6 de Crédito e +2 Pedras da Névoa (`concluirLuta`, `descida:1148`). Cada 10% vale 1 Memória (`noChefe`, `descida:1088`).

### Tipos de sala (`NO`, `descida:62-73`; `entrar`, `descida:1090`)

| Sala | O que dá |
|---|---|
| Luta | 3 ondas (4 do andar 3 em diante). Prêmio: 3 de Crédito, +1 Óleo, +1 Pedra, 1 carta à escolha entre 3, mais os baús de luta (1 por Criatura vencida pela Espada; `cartas.py:10`, `motor:623`), abertos um depois do outro, cada um com 3 melhorias passivas à escolha (`index.html:1931-1932`). |
| Elite | Profundezas 2 a 4: uma criatura de lenda com 1 onda; só cai pela Espada. Profundezas 1 e 5: 4 ondas de Vultos com +1 de Fortificação. Prêmio: 6 de Crédito, +2 Óleo, +3 Pedras, +1 Chave, carta com raridade melhor e +1 baú com sorte melhor. |
| Mascate | Loja (abaixo). |
| Santuário | Uma de três: Descansar (+4 de Vida, +2 por nível do Poço de Água Limpa); Forjar (1 melhoria passiva de 3, qualidade 1); Reabastecer (+5 de Óleo). |
| Baú | +2 Óleo, +2 Pedras, 1 melhoria passiva de 3 e depois 1 Espólio ou Preceito de 3 para encaixar. |
| Mistério | O dilema da Profundeza, se ainda falta um; senão um evento comum. |
| Passagem | Sem luta: +2 de Óleo. |
| Fenda | +3 de Crédito, +3 Pedras, 1 carta rara sorteada que entra direto no baralho, 1 melhoria passiva de 3 (qualidade 2) e 1 Espólio de 3. |
| Chefe | O guardião da Profundeza, já na mesa desde o 1º turno, com 1 onda de Vultos. Prêmio: 10 de Crédito, Vida cheia, +2 Chaves, carta com raridade melhor, baú com sorte melhor. |

### Mascate (`entrar` `descida:1090`; `precoCarta` `descida:1192`; `PRECO_MEL` `descida:164`; `precoEsp` `descida:1197`)

| Vende | Quantidade | Preço em Crédito |
|---|---|---|
| Cartas | 3 (1 sempre rara; +1 por nível da Barraca do Mascate) | comum 3, incomum 5, rara 8 (−1 por nível de Faro do Mascate, mínimo 1) |
| Melhorias passivas | 3 | Bronze 6, Prata 10, Ouro 15, Rara 16 |
| Espólios e Preceitos | 2 | o dobro do custo impresso: 4, 6 ou 8 |
| Cura | 1 vez por visita | +5 de Vida por 4 |
| Tirar 1 carta do baralho | 1 vez por visita | 4 (o baralho não desce de 6 cartas) |
| Óleo | 1 vez por visita | +3 por 2 |

### Chefes (guardiões) e Elites

Sorteio por dificuldade com a semente da partida: `DIF_PROF = [1, 2, 2, 3, null]`, `DIF_ELITE = [null, 2, 3, 3, null]` (`descida:54`). Números de `cartas.py:245-296`.

| Chefe | Dif. | Vida / Ataque | Palavra (C/V/U) | Resistência na Audiência | Habilidade |
|---|---|---|---|---|---|
| A Carpideira da Névoa | 1 | 20 / 3 | 3/3/5 | 5 | Lamento: com Vulto na estrada, recupera 2 de Vida por turno. Pranto: na metade da Vida, recupera 6 e chama 2 Vultos |
| A Senhora do Meio-Dia | 1 | 18 / 3 | 3/2/5 | 5 | Encerrou o turno com energia sobrando: −2 de Vida. A cada 3 turnos, ataca em dobro |
| O Barqueiro sem Rosto | 2 | 26 / 4 | 5/5/5 | 6 | Pedágio: 1 Crédito por turno (sem Crédito, 1 de Vida). Leva 1 carta da sua mão por turno; devolve ao cair |
| A Baba Yaga | 2 | 24 / 4 | 5/5/3 | 6 | Turno com Palavra: ataca −2; sem: +2. Na metade da Vida recupera 8; depois, +2 por turno sem Palavra |
| O Cavaleiro Verde | 3 | 33 / 4 | 6/5/6 | 7 | Tirou 9+ de Vida dele num turno: o próximo ataque vem com +3. Na 1ª queda, levanta com metade da Vida |
| Koschei, o Imortal | 3 | 30 / 4 | 5/6/6 | 7 | Pela Espada não cai até você completar uma trilha de Palavra. Não perde mais de 9 de Vida por turno |
| Arawn, Rei do Outro Mundo | 3 | 32 / 4 | 6/6/5 | 7 | Solta 1 Cão Branco (3/2) quando não há um na estrada; os Cães ganham +1 de Ataque por turno |
| O Rei-Cinza (final) | — | 20 / 4 | 3/4/4 | 9 | Três fases: ao cair renasce com 16 de Vida e +1 de Ataque; na metade dessa Vida, cada carta que você joga custa 1 de Vida e ele não perde mais de 5 por turno (`tetoRei`: 25% da Vida) |

| Elite | Dif. | Vida / Ataque | Habilidade |
|---|---|---|---|
| O Vodianói | 2 | 16 / 3 | Se você não ganhou Defesa no turno, −2 de Vida a mais |
| Twrch Trwyth, o Javali-Rei | 3 | 20 / 4 | Na metade da Vida sai da mesa por 1 turno e deixa 2 Javalis (4/2) |
| O Zmei de Três Cabeças | 3 | 19 / 2 | Ataca 3 vezes por turno; perde uma cabeça a cada 7 de dano |
| O Nuckelavee | 3 | 18 / 3 | No fim de cada turno, −2 de Vida que a Defesa não segura |

Observação: o texto do Rei-Cinza em `descida:33` diz "não perde mais de 8 por turno", e o código calcula 25% de 20 = 5 (`motor:838`). A Densidade 2+ soma +5 de Vida aos chefes.

### A Audiência (negociar com o chefe)

`audiencia:21-150`, `resolverAudiencia` `motor:1120`, `index.html:1370`.

- Completar a trilha de Palavra do chefe não o vence: abre a Audiência.
- Ele faz 3 objeções, uma por eixo (Confiança, Valor, Urgência). O jogador responde falando ou digitando. Cada resposta vale 0, 1 ou 2 por palavras-tema reconhecidas (menos de 4 palavras = 0).
- Votos = Aliados (no máximo 3) + as 3 notas. Precisa igualar a Resistência, que vai de 5 a 9, menos Voz Firme, mais ou menos os efeitos dos dilemas.
- Convenceu: o chefe vira Aliado (+1), +5 Prestígio, e dá um poder até o fim da Descida. Recusou: você perde Vida igual ao Ataque dele e a trilha de Palavra volta à metade.

| Chefe convencido | Poder |
|---|---|
| Carpideira | Cada Pessoa convencida dá +1 Aliado a mais |
| Barqueiro | Na próxima Profundeza, os 3 primeiros passos não gastam Óleo |
| Senhora do Meio-Dia | +2 de Vida máxima |
| Baba Yaga | Na próxima Profundeza, as salas dos 2 andares de baixo aparecem sem névoa |
| Cavaleiro Verde | 1 vez por luta, o golpe que deixaria você com 0 deixa com 1 |
| Koschei | Na próxima luta, a Vida não cai abaixo de 1 até o fim do 2º turno |
| Arawn | No início de cada luta, 2 de dano no Vulto mais à frente |
| Rei-Cinza | A Descida termina em vitória pela Palavra |

### Dilemas e eventos

| Item | Onde | Números |
|---|---|---|
| Dilemas | `DILEMAS` `descida:280`, `MAIS_DILEMAS` `descida:460`; `LORE.md:79-90` | 56: 7 por guardião (8 guardiões). Cada Profundeza sorteia 2. O 1º abre a Profundeza; o 2º está na 1ª sala de Mistério, ou na porta do chefe. Sempre 3 opções; a 3ª é não se meter. |
| Efeitos de um dilema | `aplicarEf` `descida:1211`, `aplicarEvento` `descida:1223` | Na hora: Crédito, Vida, Vida máxima, Óleo, Aliados, melhoria, Espólio, carta rara, tirar carta. Depois: uma consequência volta 1 a 3 salas adiante (todas vencem na porta do chefe). No chefe: Vida, Ataque e Resistência na Audiência sobem ou descem. |
| Eventos comuns por andar | `ANDAR` `descida:904` | 40: 5 por guardião, sem repetir. Usam 6 moldes fixos de efeito (`T1` a `T6`, `descida:898-903`). |
| Eventos genéricos | `EVENTOS` `descida:85-98` | 6: A Lanterna Esquecida (+4 Óleo, ou 1 melhoria, ou +3 Vida); O Eco de um Vulto (tirar 1 carta, ou −2 Vida e +3 Crédito); Inscrições na Parede (1 de 3 cartas, ou +4 Crédito); O Mercador que Não Envelhece (−3 Vida e 1 carta rara, ou nada); A Pedra Fria (−3 Crédito e +5 Vida, ou 1 Espólio e −1 Vida); O Poço sem Fundo (tirar 1 carta e +2 Crédito, ou nada). |
| Aberturas | `ABERTURAS` `descida:892`; `ANDAR[...].aberturas` | 4 textos de abertura da Descida; 3 por guardião para cada Profundeza. |

## A6. Moedas e recursos hoje

### Dentro da partida (somem quando a Descida acaba)

| Recurso | Começa | Como se ganha | Em que se gasta ou o que faz |
|---|---|---|---|
| Vida | 16 (máximo 16) | Santuário +4; Mascate +5 por 4; chefe vencido enche; Celeiro +1; Mãos de Curandeiro; Fôlego (Legado); cartas e Espólios de cura; eventos | Perde em revide, golpe de chefe, falha, queda de Distrito (−3), dilemas. Zero = fim da Descida |
| Vida máxima | 16 | Coração de Carvalho; Coração Endurecido; Sombra do Meio-Dia; Lembrança nível 3 | Dilemas podem tirar até −3 de uma vez (piso de 5) |
| Crédito | 0 (+4 por nível de Bolsa Herdada) | Luta 3, Elite 6, chefe 10; +6 por desvendar 70%; Fenda +3; Vultos vencidos pela Espada (+1 a +3 impresso); ganhos sociais; cartas de Crédito; Bolsa Funda; Aspecto do Mascate; dilemas e eventos | Só no Mascate (cartas 3/5/8, melhorias 6/10/15/16, Espólios 4/6/8, cura 4, tirar carta 4, Óleo 2); alguns dilemas e eventos cobram; o Barqueiro cobra 1 por turno |
| Óleo | 10 (máximo 15) | Passagem +2, luta +1, Elite +2, Baú +2, Santuário +5, Mascate +3 | 1 por passo; 2 por Clarear |
| Energia | 3 por turno | Embalo, Brasa, cartas, melhorias | Jogar cartas; não acumula |
| Aliados | 0 | Pessoa convencida, Caído libertado, chefe convencido, dilemas, Legado | Votos na Audiência (até 3) |
| Esperança | 0 a cada luta | +1 Espada, +2 Palavra por Vulto vencido; Distrito que aguenta | A cada 4, uma carta de Esperança. Não sai da luta |
| Prestígio | 0 a cada luta | +1 por Vulto; +5 por rendição | Só placar da partida rápida |
| Suspeita | 0 a cada luta | Falha na Palavra | Só placar da partida rápida |
| Integridade dos Distritos | 4 cada, a cada luta | Carga ao Portão, Pássaro na Janela | Cai no Devastar |
| Cinza | 0 a cada luta | +1 por Distrito caído | Fortalece o chefe |
| Baralho | 10 cartas | 1 de 3 depois de cada luta; Mascate; Fenda; eventos | Tirar carta: Mascate (4) e eventos |
| Melhorias passivas | 0 | Baú, baú de luta, Santuário, Fenda, Mascate, eventos | — |
| Espólios e Preceitos | 0 | Baú do mapa, Fenda, Mascate, eventos | — |

### Entre partidas (ficam no Acampamento; `localStorage`, chave `arc_legado`)

| Moeda | Como se ganha (por Descida) | Em que se gasta |
|---|---|---|
| Memórias | `memoriasDa` `legado:137`: 5 por descer; 1 por Vulto; 2 por luta; 5 por Elite; 12 por chefe (+6 se convencido); 4 por Fenda; 1 a cada 10% desvendado em cada chefe; 20 por Descida completa. Tudo × Densidade (1 / 1,5 / 2 / 2,5). +10 uma vez pelo Treino (`index.html:1114`) | Fogueira dos Nomes; e, junto com outra moeda, Obras, Aspectos e Lembranças |
| Pedras da Névoa | `MOEDAS` `descida:131`: +1 por luta, +2 por Baú, +3 por Elite, +3 por Fenda, +2 pelo prêmio de desvendar; Profecias | Obras |
| Chaves de Ferro | +1 por Elite; +2 por chefe vencido, +1 a mais se convencido (`ganhoDoChefe` `descida:133`); Profecias | Abrir fileiras 2 (40) e 3 (120) da Fogueira; cada versão alternativa (50); refazer a Fogueira (1); subir Lembranças (35 e 90) |
| Cinza Fria | +1 por chefe convencido; +1 por chefe vencido da Profundeza 3 em diante; +3 pelo Rei-Cinza (+3 se convencido); Profecias | Aspectos (13, 26, 40, 53, 66 por nível) |

O que se ganha fica mesmo se a Descida terminar em derrota. Renda medida pelo robô (`LEGADO.md`, tabela "A renda medida"): começo 82 Memórias, 11,7 Pedras, 4,6 Chaves, 1,35 Cinza Fria por Descida; meio 121 / 17,1 / 7,5 / 2,5; fim 192 / 26,8 / 12,4 / 5,3.

## A7. Legado / Acampamento (`legado.js`)

### A Fogueira dos Nomes (Memórias) — 9 talentos, 39 níveis, 6.850 Memórias no total

| Talento (fileira) | Efeito por nível | Versão alternativa | Custos em Memórias |
|---|---|---|---|
| Coração Endurecido (1) | +1 de Vida máxima | Fôlego: +1 de Vida ao vencer cada luta | 15, 30, 50, 75, 110, 170, 240, 320, 420, 530 |
| Bolsa Herdada (1) | +4 de Crédito no começo | Faro do Mascate: cartas 1 mais baratas | 10, 30, 65, 125, 225 |
| Lanterna Maior (1) | +2 de Óleo no começo e no máximo | Pés Leves: +1 passo sem gastar Óleo por Profundeza | 10, 30, 65, 125, 225 |
| Nomes Lembrados (2) | +1 Aliado no começo | Voz Firme: o chefe resiste 1 a menos na Audiência | 20, 55, 125, 240, 390 |
| Escudo Velho (2) | +1 de Guarda por turno | Pele Grossa: revide dos Vultos −1 | 55, 210, 560 |
| Primeira Faísca (2) | +1 de energia no 1º turno | Mão Cheia: +1 carta na 1ª mão | 70, 250, 630 |
| Brasa Viva (3) | +2% de Vultos de Brasa | Elo Longo: +1 Elo por turno | 20, 55, 125, 240, 390 |
| Carta Herdada (3) | Começa com 1 carta rara sorteada | Baralho Enxuto: começa sem 1 carta fraca (2º Golpe de Guarda; depois Ouvir nas Tavernas) | 55, 350 |
| A Última Lanterna (3) | 1 vez por Descida, ao cair, levanta com metade da Vida | não tem | 140 |

Chaves: fileira 2 custa 40, fileira 3 custa 120 (`FILAS`, `legado:15`); cada versão alternativa 50 (`legado:35`); refazer a Fogueira 1 Chave e devolve as Memórias (`legado:36`).

### As Obras (Pedras + Memórias) — 6 obras, 10 níveis, 3.440 Pedras e 3.755 Memórias

| Obra | Efeito | Pedras | Memórias |
|---|---|---|---|
| Mesa de Mapas | +1 carta para escolher nos prêmios de luta | 390 | 560 |
| Poço de Água Limpa | Santuário cura +2 por nível | 130, 290, 520 | 140, 280, 490 |
| Barraca do Mascate | +1 carta à venda por nível | 195, 455 | 210, 420 |
| Prensa de Óleo | +1 de Óleo por luta, por nível | 160, 390 | 170, 365 |
| Tocheiro | 1 Clarear de graça por Profundeza | 325 | 420 |
| Mapa dos Esconderijos | +1 Fenda por Profundeza | 585 | 700 |

### Os Aspectos (Cinza Fria + Memórias) — 3, cinco níveis cada, 1 equipado por Descida

| Aspecto | Efeito |
|---|---|
| Espadachim | A 1ª Espada de cada turno ganha +1 (+2 no nível 3, +3 no nível 5) |
| Negociante | A 1ª Palavra de cada turno ganha +1 ícone que falta (+2 no nível 3, +3 no nível 5) |
| Mascate | +2 de Crédito por luta vencida, por nível |

Custo por nível: Cinza Fria 13, 26, 40, 53, 66; Memórias 140, 280, 490, 770, 1.120 (`legado:54`). Os três no máximo: 594 Cinza Fria e 8.400 Memórias.

### As Lembranças — 8 (7 guardiões e o Rei-Cinza), 1 equipada por Descida

Nível 1 ao convencer o chefe na Audiência: o poder dele desde o começo. Nível 2 (35 Chaves e 210 Memórias): +1 Aliado. Nível 3 (90 Chaves e 560 Memórias): +2 de Vida máxima. A do Rei-Cinza: +6 de Crédito e +1 Aliado no começo (`descida:123`). O cinto verde, como Lembrança, segura 1 vez por Descida.

### Densidade da Névoa (`DENSIDADE`, `legado:62`) — 4 níveis, cada um se abre ao vencer no anterior

| Nível | Efeito | Multiplicador de Memórias |
|---|---|---|
| 0 Névoa rala | Normal | ×1 |
| 1 Névoa densa | Todo Vulto +1 de Ataque | ×1,5 |
| 2 Névoa sufocante | E chefes +5 de Vida; revide +1 | ×2 |
| 3 Coração da Névoa | E todo Vulto +1 de Fortificação; −3 de Óleo e −2 de Vida máxima no começo | ×2,5 |

### Profecias (`PROFECIAS`, `legado:72`) — 22 objetivos

Descer pela 1ª vez (2 Chaves); vencer uma Elite (5 Pedras); chegar à Profundeza 3 (3 Chaves) e à 5 (5 Chaves); achar 10 Fendas (15 Pedras); vencer 300 Vultos (20 Pedras); vencer o Rei-Cinza (5 Cinza) e 5 vezes (10 Cinza); convencer cada um dos 7 guardiões (4 Chaves cada) e o Rei-Cinza (8 Cinza); vencer com cada um dos 3 Aspectos (5 Cinza cada); vencer nas Densidades 1 (5 Chaves), 2 (10 Chaves) e 3 (10 Cinza).

### Custo para maximizar tudo (`LEGADO.md`, "Os custos foram recalibrados")

Memórias 25.165; Pedras 3.440; Chaves 1.560; Cinza Fria 594. Com a renda média (130, 18, 8 e 3 por Descida), cada moeda leva cerca de 191 a 198 Descidas.

## A8. Metas e números de balanceamento documentados

| Meta ou medição | Valor | Fonte |
|---|---|---|
| Diretriz vigente do autor | Maximizar o Acampamento leva cerca de 200 Descidas; com tudo no máximo, vencer o Rei-Cinza fica perto de 40%, e esse é o teto | `roguelite/mesa/LEGADO.md:3-7`; `legado.js:8` |
| Diretriz anterior | 35% com o Legado completo ("substituída") | `LEGADO.md:7`; `DESCIDA.md:155-161` |
| Meta das cartas novas | "quem joga a sequência perfeita sobe de 35% para 40% de vitória; a dificuldade de quem joga normal fica igual" | `CARTAS_NOVAS.md:3` |
| Limpar a estrada num turno | Meta de cerca de 10%; medido 15,7% a 17,4% com Embalo a cada 2 e Brasa | `COMBO.md` ("O pedido do editor" e "Medição") |
| Vultos de Brasa | 4% | `COMBO.md`; `motor:27` |
| Robô, última medição (chefes com Vida ×1,5) | Tudo no máximo: cerca de 7% de Descidas completas; antes da mudança, 19% | `DESCIDA.md:247` |
| Robô, com as melhorias Bronze/Prata/Ouro | Tudo no máximo 33%; sem nada no Acampamento cerca de 1%; sem as melhorias novas, 5% | `MELHORIAS.md`, "Medição rápida" |
| Robô, cartas novas | 13% a 14% sem; 21% na 1ª versão; 19% na publicada | `CARTAS_NOVAS.md`, "Medição rápida" |
| Robô, Espólios | 19% antes; 13% com Espólio no lugar de uma melhoria (descartado); 20% na versão publicada | `ESPOLIOS.md`, "Dificuldade" |
| Robô, Acampamento 2.0 | Tudo no máximo 20% a 25%; melhorias antigas completas 1%; sem Legado 0% | `LEGADO.md:166-168` |
| Robô, ajuste para 35% | Legado completo 36% (600 Descidas); metade 4%; sem Legado 0% | `DESCIDA.md:161` |
| Robô, Elo e Escada | Com o Elo: 4,0 cartas por turno (antes 3,3); Legado completo 38% depois da revisão do Elo e 37% com a Escada | `COMBO.md` |
| Densidade (medição antiga) | Legado completo: Densidade 0 91%, 1 76%, 2 65%, 3 15% | `LEGADO.md:85-88` |
| Partida rápida (turno direto) | Robô: 44% partida rápida, 27% Aprendiz, 20% Normal, 18% Pesadelo | `RITMO.md:54-57` |
| Teste 1 solo do jogo de mesa | Robô vence 27% a 28% (Dados e Firme); a simulação antiga em Python dava 52% a 53% | `INTERPRETACOES.md:80`; `kit/resultado_simulacao.txt` |
| Jogo de mesa, níveis | 3 jogadores: Aprendiz 43 a 49%, Normal 35 a 41%, Pesadelo 23 a 32%. Solo: 40 a 45%, 32 a 36%, 22 a 25% | `SISTEMA:991` |
| Jogo de mesa, um Vulto | "um Vulto do mesmo nível do mercador cai até a 2ª tentativa"; Sentinela contra nível 1 fraco: 47% (Espada) e 41% (Palavra) na 1ª | `SISTEMA:124`, `SISTEMA:169-178` |
| Negociação à mesa | Pelo menos 3 negócios por rodada com 4 jogadores; nenhuma rodada com mais de 12 minutos | `SISTEMA:690` |
| Teto de movimento | Nenhuma carta nem melhoria impressa com mais de 2 num mesmo ícone | `SISTEMA:345` |

Em todas as medições os documentos avisam que o robô joga pior que uma pessoa e que o teste do autor decide.

---

# RELATÓRIO B — Os recursos e as Casas da lore original

## B1. Onde está o "documento"

- O documento que define as Casas e os recursos dentro do repositório é `SISTEMA_DO_JOGO.md` ("Arcvalion: sistema do jogo v0.2", datado de 2 de dezembro de 2026), nas seções "As Casas e as matérias-primas" (linha 735), "Proposta em teste: Economia das Casas" (linha 758) e "Expansão futura: o Conselho das Casas" (linha 1255).
- Esse documento cita várias vezes um documento anterior, o **"Guia do Jogador"** (um RPG): `SISTEMA:33` ("os 28 do Guia do Jogador"), `SISTEMA:126` ("De onde vêm os números (o Guia do Jogador)"), `SISTEMA:411`, `SISTEMA:694`, `SISTEMA:706` ("O Conselho dos Selos do Guia"). **O Guia do Jogador não está no repositório**: não encontrado em nenhuma pasta (busca por nome de arquivo e por conteúdo). `SISTEMA:381` cita também um script `referencias/mageknight/familias.py`, que também não está no repositório.
- Fora de `prototipos/arcvalion/`, a palavra "Arcvalion" só aparece em arquivos de `docs/como-jogar/` do site, sem relação com a lore.

## B2. O que o documento define: as seis Casas e as seis matérias-primas

Transcrição literal de `SISTEMA_DO_JOGO.md:735-756`:

> ### As Casas e as matérias-primas
>
> Além do Crédito, o jogo tem **seis matérias-primas**, uma para cada Casa de Valderren. O Crédito continua sendo o dinheiro de tudo (cartas novas, Notáveis, negócios); a matéria-prima entra nas melhorias e nos efeitos. Cada custo pede no máximo um tipo de matéria-prima, para o jogo continuar simples.
>
> | Casa | Selo | Matéria-prima | Para que serve |
> | --- | --- | --- | --- |
> | Vhalden | Trigo | **Grão** | Recuperar Vida; manter Aliados |
> | Corwen | Água | **Sal** | Provisões para as Brumas: olhar e reordenar Vultos, explorar 1 Vulto a mais |
> | Therion | Forja | **Ferro** | Melhorias de Espada e Espólios |
> | Lenmark | Pena | **Pergaminho** | Melhorias de Palavra e contratos |
> | Druvar | Lanças | **Madeira** | Torres, Defesas e barricadas nos Distritos |
> | Sevrin | Chama | **Cera** | Preceitos, limpar Suspeita, selos de cera extras |
>
> **Como se conquista o selo.** O líder de cada Casa é um Cliente de Selo. Para levar o selo é preciso fechar um acordo com ele, pela regra de Cliente de Selo (trilha de conversa, aval do Distrito, quem chegar primeiro leva). A Espada não fecha selo: ninguém ganha a confiança de uma Casa à força. Cada Casa tem um dono só.
>
> **Coleta.** No início de cada rodada, cada selo que você tem rende 1 da matéria-prima daquela Casa. No dia em que fecha o acordo, você recebe 2.
>
> **Casas na partida.** Entram tantas Casas quanto os Clientes de Selo da tabela de preparação (3 a 5), sorteadas. Como nem toda matéria-prima tem dono e cada uma só tem um, quem precisa de Ferro sem ter a Forja negocia com quem tem. Quem não consegue negociar compra 1 matéria-prima no mercado por 3 Crédito: caro de propósito, para a mesa de negócios valer mais.
>
> **Componentes:** 6 selos de Casa (ficha grande com o brasão) e 20 fichas de cada matéria-prima, à vista de todos (o Crédito continua atrás da tela).

Transcrição literal de `SISTEMA_DO_JOGO.md:762-777` (a proposta em teste, com um papel para cada matéria-prima):

> | Casa | Matéria-prima | Papel | Uso |
> | --- | --- | --- | --- |
> | Therion | Ferro | Desconto (como o aço) | Vale 2 Crédito ao pagar Espólios e a torre Balestra |
> | Druvar | Madeira | Desconto (como o aço) | Vale 2 Crédito ao pagar torres; 2 Madeira: um Distrito recupera 1 de Integridade |
> | Lenmark | Pergaminho | Desconto forte (como o titânio) | Vale 3 Crédito ao pagar Preceitos e ao recrutar Ofícios |
> | Vhalden | Grão | Acumular (como as plantas) | Banquete, 5 Grão: +1 Esperança e cada mercador no Distrito escolhido recupera 3 de Vida |
> | Sevrin | Cera | Acumular (como o calor) | Vigília, 5 Cera: +2 Esperança, ou tire 2 de Suspeita |
> | Corwen | Sal | Gastar ou transformar (como a energia) | 1 Sal: olhe e reordene 3 Brumas; 2 Sal: Chame das Brumas sem gastar o Crescimento. Na Coleta, o Sal que sobrou conserva o Grão: cada 1 vira 1 Grão |
>
> **Por que é temático:** o ferro da forja barateia a guerra, a madeira das lanças levanta torres, o pergaminho barateia contratos e quem você contrata; o grão e as velas da vigília são o que dá esperança a uma cidade sitiada; e o sal conserva o grão, como a energia do Terraforming Mars vira calor.
>
> **Produção.** O selo da Casa dá produção 1 daquela matéria-prima. Cada Aliado posto numa Casa sua soma +1, no máximo 2 Aliados por Casa. Assim os Aliados, que eram só fichas, ganham um uso: trabalhar nas Casas. Na Coleta, no começo da rodada, cada um recebe a sua produção. Sem a Casa, a matéria-prima custa 3 Crédito no Mercado, e o desconto só vale no tipo certo.
>
> **Teste 2 (solo):** entram 3 Casas sorteadas; você começa com o selo de uma delas; as outras duas fecham vencendo o líder da Casa (uma Pessoa de nível 2) pela Palavra. As 10 cartas (6 Casas e 4 de regra) estão no kit, depois das do Teste 1.

Os mesmos dados estão em código, em `kit/cartas.py:300-313` (`CASAS` e `ECONOMIA`):

```
CASAS=[
 ('Therion','Forja','Ferro','Desconto','Vale <b>2 Crédito</b> ao pagar Espólios e a torre Balestra.'),
 ('Druvar','Lanças','Madeira','Desconto','Vale <b>2 Crédito</b> ao pagar torres. <b>2 Madeira:</b> um Distrito recupera 1 de Integridade.'),
 ('Lenmark','Pena','Pergaminho','Desconto','Vale <b>3 Crédito</b> ao pagar Preceitos e ao recrutar Ofícios.'),
 ('Vhalden','Trigo','Grão','Acumular','<b>Banquete (5 Grão):</b> +1 Esperança e cada mercador no Distrito escolhido recupera 3 de Vida.'),
 ('Sevrin','Chama','Cera','Acumular','<b>Vigília (5 Cera):</b> +2 Esperança, ou tire 2 de Suspeita.'),
 ('Corwen','Água','Sal','Consumir','<b>1 Sal:</b> olhe as 3 próximas cartas das suas Brumas e reordene. <b>2 Sal:</b> Chame das Brumas sem gastar o Crescimento. Na Coleta, o Sal que sobrou conserva o Grão: cada 1 vira 1 Grão.'),
]
```

A terceira versão, a mais antiga, está em `SISTEMA_DO_JOGO.md:1264-1271` ("para que serviria a trilha" de cada Casa, no Conselho das Casas, que saiu do primeiro protótipo):

> | Casa | Selo | Para que serviria a trilha |
> | --- | --- | --- |
> | Vhalden | Trigo | Sustento: recuperar vida, aumentar o máximo de vida |
> | Corwen | Água | Controle das Brumas: olhar e reordenar os próximos Vultos, mover um Vulto entre Distritos vizinhos |
> | Therion | Forja | Combate: +Força, Espólios mais baratos |
> | Lenmark | Ouro | Economia: Crédito extra, juros sobre Crédito não gasto |
> | Druvar | Lanças | Defesa da cidade: erguer Defesas nos distritos, +Defesa |
> | Sevrin | Chama | Legitimidade: Prestígio, limpar Suspeita, enfrentar o Vício, Preceitos mais baratos |

A página de apresentação do protótipo (`index.html:231-241`) repete as seis, com um ícone SVG desenhado no próprio HTML para cada selo e uma cor: Vhalden `#b58a2a`, Corwen `#2c5f7a`, Therion `#5a5f66`, Lenmark `#5b3b7a`, Druvar `#3d5e34`, Sevrin `#a3361f`. Texto de `index.html:233`: "Seis Casas mandam na economia da cidade. Para levar o selo de uma Casa, você precisa fechar um acordo com o líder dela, e a força não serve: ninguém ganha a confiança de uma Casa à espada. Com o selo na mão, a Casa entrega a matéria-prima dela a você no começo de toda rodada." E `index.html:242`: "Cada Casa tem um dono só. Precisa de Ferro e não tem a Forja? Vai ter que negociar com quem tem."

### Resumo das seis Casas

| Casa | Selo | Matéria-prima | Uso (v. "matérias-primas") | Papel (v. "Economia das Casas") | Trilha (v. "Conselho") |
|---|---|---|---|---|---|
| Vhalden | Trigo | Grão | Recuperar Vida; manter Aliados | Acumular: Banquete com 5 | Sustento |
| Corwen | Água | Sal | Olhar e reordenar as Brumas | Gastar ou transformar; a sobra vira Grão | Controle das Brumas |
| Therion | Forja | Ferro | Melhorias de Espada e Espólios | Desconto: vale 2 Crédito em Espólios e Balestra | Combate |
| Lenmark | Pena (na tabela do Conselho: "Ouro") | Pergaminho | Melhorias de Palavra e contratos | Desconto forte: vale 3 Crédito em Preceitos e Ofícios | Economia |
| Druvar | Lanças | Madeira | Torres, Defesas, barricadas | Desconto: vale 2 Crédito em torres | Defesa da cidade |
| Sevrin | Chama | Cera | Preceitos, limpar Suspeita, selos de cera | Acumular: Vigília com 5 | Legitimidade |

## B3. A relação das Casas com o mercador

| Ponto | Trecho | Fonte |
|---|---|---|
| Os líderes das Casas são os "Clientes de Selo" | "**Clientes de Selo** (Lorde Aldric, Mestra Brida…) são os líderes das Casas. Não estão nas Brumas: ficam no tabuleiro da cidade e são disputados por todos. São o encontro completo do Guia do Jogador, com trilhas de conversa de 0 a 6, Cadeia do Selo, Impulso e limiar. Fechar um Selo dá o selo da Casa (a matéria-prima dela em toda Coleta; ver "As Casas e as matérias-primas") e Prestígio." | `SISTEMA:411` |
| Só se negocia; não se luta | "A Espada não fecha selo: ninguém ganha a confiança de uma Casa à força." | `SISTEMA:748` |
| Precisa de aval | "Fechar um Cliente de Selo exige o aval da maioria dos mercadores no Distrito" (só você: automático; 2 ou 3: 1 aval; 4 a 6: 2 avais). "Sem aval, você pode pagar um **Notável** (2 Crédito ao banco)" | `SISTEMA:592-600` |
| Disputa | "os Clientes de Selo são de quem chegar primeiro. Dois mercadores podem trabalhar o mesmo Cliente; fecha quem completar o limiar, e o outro perde o progresso." | `SISTEMA:495` |
| Contratos Conjuntos | "Alguns Clientes de Selo trazem o ícone de dupla: só fecham com dois mercadores somando ícones." | `SISTEMA:617` |
| Selo não dá Crédito | "Os selos das Casas não dão Crédito: dão matéria-prima na Coleta." | `SISTEMA:415` |
| A Origem do personagem liga-se a uma Casa | "**Origem** (Arauto, Lapidário, Lastreador, Selador) ... Dá uma habilidade fixa ligada a uma Casa (o Arauto olha o próximo Vulto; o Selador fecha Selos com 1 a menos de Urgência…)" | `SISTEMA:699` |
| Objeção de Autoridade cita a Casa | "“Preciso consultar a Casa.”"; "“Não é comigo, fale com os Lenmark.”"; "“A Casa não deixa…” *(mas é preço)*" | `SISTEMA:678`, `SISTEMA:682`, `SISTEMA:683` |
| Os quatro tipos de objeção e o recurso que os contorna | Preço: 1 Crédito a mais ou 1 carta. Prazo: 1 ficha de Ação. Confiança: 1 selo de cera. Autoridade: aval de outro jogador ou 1 Notável | `SISTEMA:606-611` |
| Status no protótipo | "**Fica fora do Teste 1:** Casas e matérias-primas, Clientes de Selo, negociação à mesa, Ardil e Modo Honra. Uma camada por vez." | `SISTEMA:834`; `kit/README.md:42`; `roguelite/mesa/INTERPRETACOES.md:76` |

O módulo guardado de negociação (`negociacao/modulo_necessidades/cartas.js`) tem uma categoria "Casas" com 4 Pedidos (Vaga Cedida, Apresentação, Favor da Casa, Mesma Bandeira, linhas 26-29) e a Necessidade "Herança dos Druvar" (linha 45: "Subir na trilha da **Casa Druvar** numa vaga cedida por outro jogador.").

## B4. O que o documento NÃO define

Não encontrado em nenhum arquivo do repositório:

1. **Os nomes dos líderes de cada Casa e a qual Casa pertencem.** Só existem dois nomes, "Lorde Aldric" e "Mestra Brida", seguidos de reticências, sem dizer de que Casa são (`SISTEMA:411`).
2. **A história de cada Casa**: origem, brasão descrito, lema, relações entre elas, rivalidades. Só há o nome, o selo (uma palavra) e a matéria-prima.
3. **O Distrito de cada Casa.** O documento não liga Casa a Distrito. Há coincidências de nome (o selo "Forja" de Therion e o Distrito Forja; o selo "Trigo" de Vhalden e o Celeiro; "Lanças" de Druvar e a Muralha), mas nenhuma linha afirma a ligação.
4. **A Casa de cada Origem.** `SISTEMA:699` diz que a Origem tem "uma habilidade fixa ligada a uma Casa", sem dizer qual Casa é a do Arauto, do Lapidário, do Lastreador ou do Selador.
5. **As cartas dos Clientes de Selo**: trilhas, objeções e recompensas de cada líder não foram escritas. O Teste 2 diz só "o líder da Casa (uma Pessoa de nível 2)".
6. **Os seis Notáveis**: `README.md:8` cita "os 6 Notáveis" como fichas; nomes e ligação com as Casas não estão em texto (`negociacao/fichas.html` só os desenha).
7. **O que é a "Guilda".** A lore da Descida fala em "a Guilda" como a instituição que errou e escondeu (`roguelite/mesa/LORE.md:58`: "A Guilda não chamou a Névoa; ela errou, escondeu e lucrou, e cada erro abriu uma porta.") e que emprega o jogador (`descida.js:283`: "E é a Guilda que paga você."; `descida.js:896`: "A Guilda entrega a cada Arauto uma lanterna, um frasco de óleo e nenhuma explicação."). Nenhum arquivo diz se a Guilda é uma das seis Casas, a união delas ou outra coisa. `LORE.md` não cita nenhuma das seis Casas pelo nome.
8. **Custos em matéria-prima.** Nenhuma carta, melhoria ou torre tem custo em Grão, Sal, Ferro, Pergaminho, Madeira ou Cera. A regra só diz que "a matéria-prima entra nas melhorias e nos efeitos" e dá o valor de desconto.
9. **O Guia do Jogador** em si (as 28 Leis, o Conselho dos Selos, a Cadeia do Selo, o Impulso): citado, ausente.

Há também uma divergência interna: o selo dos Lenmark é "Pena" em `SISTEMA:744`, `cartas.py:303` e `index.html:238`, e "Ouro" em `SISTEMA:1269`.

## B5. Onde as Casas já aparecem no jogo digital

Só em nomes e falas de Vultos. Nenhuma Casa, selo ou matéria-prima é mecânica no jogo digital: `motor_mesa.js`, `descida.js`, `legado.js` e `audiencia.js` não têm nenhuma ocorrência de Vhalden, Corwen, Therion, Lenmark, Druvar ou Sevrin. As listas `CASAS` e `ECONOMIA` de `cartas.py` não são exportadas por `roguelite/mesa/gerar_dados.py` para `dados_kit.js`.

| Onde | O quê | Fonte |
|---|---|---|
| Vulto Pessoa | Cobrador dos Lenmark (verso de Proposta Selada, nível 1 forte, objeção de Preço: "Dívida é dívida. Quem paga a minha?"; social: a próxima melhoria custa 1 Crédito a menos; Caído: Cobrador da Cinza) | `cartas.py:37`; `dados_kit.js:232` |
| Vulto Pessoa | Coletor dos Lenmark (verso de Conversa ao Pé do Fogo, nível 2 fraco, Preço: "Quanto você ganha nisso?"; +2 Crédito; Caído: Usurário Cinzento) | `cartas.py:53`; `dados_kit.js:469` |
| Vulto Pessoa | Magistrada dos Lenmark (verso de Voz do Arauto, nível 3 forte, Autoridade: "Assine aqui, e Valderren será sua. No papel."; +1 Esperança e a próxima melhoria custa 2 a menos; Caído: Juíza da Cinza) | `cartas.py:135`; `dados_kit.js:1430` |
| Vulto Pessoa | Sargento Druvar Faminto (verso de Mapa das Brumas, nível 2 forte, Prazo: "A tropa não come promessa."; +1 Defesa permanente num Distrito; Caído: Saqueador Druvar) | `cartas.py:57`; `dados_kit.js:547` e `560` |
| Casas sem nenhum Vulto | Vhalden, Corwen, Therion e Sevrin não aparecem em nenhuma carta | busca em `cartas.py`, `cartas_expansao.py`, `dados_kit.js` |
| Campo `fam` | Família do Vulto: 'Criatura da Cinza' ou 'Pessoa' (não é a Casa) | `cartas.py:13` e `18` |
| Campo `tipo` | O tipo da objeção da Pessoa: Preço, Prazo, Confiança ou Autoridade (as quatro fichas de Objeção de `SISTEMA:606-611`). No motor o campo não tem efeito: não é lido em `motor_mesa.js` | `cartas.py:14-18` |
| Campo `social` | O ganho de vencer a Pessoa pela Palavra; lido por expressões regulares em `aplicarSocial` | `motor:741` |
| Distritos | Celeiro, Mercado, Forja, Muralha em jogo; Porto, Templo, Cais, Banco só nos dados | `cartas.py:190-199` |
| Parada "Guilda" da Jornada | "Escolha 1 de 2 Ofícios" (modo Jornada, anterior à Descida); arte `jornada_guilda.webp` | `roguelite/mesa/jornada.js` (`PARADAS`); `roguelite/mesa/img/mesa/` |
| Espólio "Anel de Guilda" | Faz Elo com qualquer carta | `kit/espolios_expansao.py:7` |

### As 33 Pessoas e a objeção de cada uma

| Pessoa (Vulto) | Carta da frente | Nível | Objeção (campo obj) | Tipo (campo tipo) | Ganho social (campo social) | Caído |
|---|---|---|---|---|---|---|
| Saqueador de Celeiro | Investida | 1F | “Meus filhos comem o que eu levo.” | Preço | +1 Esperança e 1 Aliado | Saqueador Cinzento |
| Mercenário sem Soldo | Carroças em Barricada | 1F | “Sem soldo, sem espada.” | Preço | +1 Crédito e 1 Aliado | Mercenário da Cinza |
| Desertor Assustado | O Espelho do Amanhã | 1f | “Ninguém vai me proteger lá dentro.” | Confiança | Olhe as 3 próximas cartas das suas Brumas e 1 Aliado | Desertor Cinzento |
| Cobrador dos Lenmark | Proposta Selada | 1F | “Dívida é dívida. Quem paga a minha?” | Preço | A próxima melhoria custa 1 Crédito a menos e 1 Aliado | Cobrador da Cinza |
| Contrabandista | Ouvir nas Tavernas | 1f | “O que eu ganho ficando do seu lado?” | Preço | Olhe a próxima carta de Invasão e 1 Aliado | Contrabandista Cinzento |
| Arauto do Rei-Cinza | Bolsa de Viagem | 1f | “O Rei-Cinza já venceu. Eu só cheguei antes.” | Autoridade | +1 Esperança e 1 Aliado | Voz do Rei-Cinza |
| Coletor dos Lenmark | Conversa ao Pé do Fogo | 2f | “Quanto você ganha nisso?” | Preço | +2 Crédito e 1 Aliado | Usurário Cinzento |
| Filho que Partiu | A Promessa Cumprida | 2f | “Meu pai não vai me receber.” | Confiança | +1 Esperança e todos no Distrito recuperam 2 de Vida e 1 Aliado | Filho Perdido |
| Sargento Druvar Faminto | Mapa das Brumas | 2F | “A tropa não come promessa.” | Prazo | +1 Defesa permanente num Distrito e 1 Aliado | Saqueador Druvar |
| Capitã dos Mercenários | A Palavra do Caçador | 3f | “Quem paga mais leva a minha espada.” | Preço | +1 Defesa em 2 Distritos até o fim da onda e 1 Aliado | Senhora da Guerra |
| Cavaleiro Exilado | Aperto de Mão no Portão | 3F | “Já traí um rei. Por que você confiaria em mim?” | Confiança | Vira companheiro: +1 Espada em toda carta sua enquanto ele estiver na mão e 1 Aliado | Cavaleiro da Cinza |
| Desertor de Cinza | Pergunta Certa | 1f | “Se eu voltar, me enforcam.” | Confiança | Olhe os 3 próximos Vultos das Brumas e 1 Aliado | Carrasco de Cinza |
| Menino da Ponte | Ameaça Velada | 1F | “Vocês só aparecem quando querem alguma coisa.” | Confiança | Pegue 1 carta do descarte e ganhe 1 Crédito e 1 Aliado | Ladrão das Brumas |
| Viúva do Moinho | Escudo Erguido | 1f | “Ninguém veio quando o moinho queimou.” | Confiança | +1 Esperança e 1 Aliado | Carpideira das Brumas |
| Mendiga da Encruzilhada | Promessa de Pão | 1f | “Pão hoje. Promessa é para quem já comeu.” | Preço | +1 Esperança e 1 Aliado | Fome Cinzenta |
| Ferreiro sem Freguesia | Lenha na Fogueira | 1F | “Ninguém compra ferro de quem perdeu a guerra.” | Confiança | +2 Crédito e 1 Aliado | Ferreiro da Cinza |
| Juiz Comprado | Boa Prosa | 2F | “A lei é de quem paga a vela.” | Autoridade | +2 Crédito e 1 Aliado | Juiz da Cinza |
| Moleiro Endividado | Bolsa Cheia | 2f | “O moinho é do banco. Eu sou só o barulho.” | Preço | +2 Crédito e 1 Aliado | Moleiro Cinzento |
| Capitão do Porto | Duas Línguas | 2f | “O porto fecha ao pôr do sol. Para todos.” | Prazo | Olhe as 3 próximas cartas das suas Brumas e 1 Aliado | Capitão da Cinza |
| Magistrada dos Lenmark | Voz do Arauto | 3F | “Assine aqui, e Valderren será sua. No papel.” | Autoridade | +1 Esperança e a próxima melhoria custa 2 Crédito a menos e 1 Aliado | Juíza da Cinza |
| Coveiro Bêbado | Palavra Guardada | 1f | “Enterro gente boa todo dia. Por que ajudar você?” | Confiança | +1 Esperança e 1 Aliado | Coveiro da Cinza |
| Vendedora de Velas | Olhar Firme | 1f | “Vela acesa não espanta a Névoa. Mas vende.” | Preço | +1 Crédito e 1 Aliado | Vela Apagada |
| Aprendiz Fugido | Moeda no Chão | 1F | “Meu mestre me batia. Você vai bater também?” | Confiança | Compre 1 carta e 1 Aliado | Aprendiz da Cinza |
| Velha do Pântano | Desarmar | 2F | “Já vi três reis caírem. Você é só o quarto erro.” | Autoridade | +1 Esperança e recupere 3 de Vida e 1 Aliado | Velha da Cinza |
| Agiota das Criptas | Coro da Taverna | 2f | “Os mortos também devem. E pagam juros.” | Preço | +3 Crédito e 1 Aliado | Agiota da Cinza |
| Duquesa sem Herdeiros | Acordo de Ouro | 3f | “Tudo o que é meu morre comigo. Inclusive você.” | Prazo | +1 Esperança e +3 Crédito e 1 Aliado | Duquesa da Cinza |
| Aprendiz de Escriba | Meia Palavra | 1f | “Eu só copio o que me mandam.” | Confiança | Olhe a próxima Invasão e 1 Aliado | Escriba de Cinza |
| Curandeira da Vila | Ataduras | 1f | “Remédio eu tenho. Falta quem mereça.” | Confiança | Recupere 2 de Vida e 1 Aliado | Envenenadora de Cinza |
| Pastor sem Rebanho | Escuta Paciente | 1F | “Levaram as ovelhas. Depois levaram o cão.” | Urgência | +1 Esperança e 1 Aliado | Pastor de Cinza |
| Dançarina da Feira | Mudança de Passo | 2f | “Dancei para reis. Para a Cinza eu não danço.” | Autoridade | Compre 1 carta e 1 Aliado | Dançarina de Cinza |
| Juiz Deposto | Argumento em Três Tempos | 2F | “Julguei homens melhores que você.” | Autoridade | +1 Esperança e 1 Crédito e 1 Aliado | Juiz de Cinza |
| Capitão Aposentado | Mestre de Armas | 3f | “Ensinei a Guarda inteira. Ninguém me ouviu.” | Autoridade | Compre 2 cartas e 1 Aliado | Capitão de Cinza |
| Arauto Banido | Juramento Público | 3F | “Eu anunciei a queda de três casas. A sua é a quarta.” | Autoridade | +1 Esperança e 2 Crédito e 1 Aliado | Arauto de Cinza |

## B6. Ícones que já existem

### `roguelite/mesa/img/` — 24 ícones `ic_*.png` e 1 de Óleo

| Arquivo | Representa |
|---|---|
| `ic_acao.png` | Ação / energia |
| `ic_alcance.png` | Alcance |
| `ic_ataque.png` | Ataque do Vulto |
| `ic_carta.png` | Carta |
| `ic_confianca.png` | Confiança |
| `ic_credito.png` | Crédito |
| `ic_dado.png` | Dado |
| `ic_defesa.png` | Defesa |
| `ic_espada.png` | Espada |
| `ic_esperanca.png` | Esperança |
| `ic_estrela_da_manha.png` | Estrela da Manhã |
| `ic_facanha.png` | Façanha |
| `ic_fortificacao.png` | Fortificação |
| `ic_integridade.png` | Integridade do Distrito |
| `ic_mira.png` | Mira |
| `ic_muralha.png` | Muralha |
| `ic_olhar.png` | Olhar |
| `ic_prestigio.png` | Prestígio |
| `ic_reforco.png` | Reforço (na luta, usado também para Aliados) |
| `ic_reves.png` | Revés |
| `ic_urgencia.png` | Urgência |
| `ic_valor.png` | Valor |
| `ic_vida.png` | Vida |
| `ic_vigilia.png` | Vigília |
| `nevoa/ic_oleo.webp` | Óleo |

A lista dos 24 e os prompts estão em `arte/PROMPTS_ICONES.md` (pedido de 03/12/2026).

### `roguelite/kit_web/`

Só um arquivo com prefixo `ic_`: `kit_web/descida/ic_oleo.webp`. As outras pastas trazem artes, não ícones de recurso: `melhorias_descida/` (as 18 melhorias passivas em Bronze, Prata, Ouro e Rara, mais molduras), `descida/` (salas, rastros, lajes), `ficha/` (d20, torres, brinquedos da playmat, paradas da Jornada), `jogo/` e `mao/` (cartas), `tela/` (fundos).

### O que não existe

- **Nenhum ícone das seis matérias-primas** (Grão, Sal, Ferro, Pergaminho, Madeira, Cera) e **nenhum selo ou brasão de Casa** em `mesa/img` nem em `kit_web`. Os únicos desenhos dos seis selos são os SVG escritos à mão em `index.html:235-240` (a página de apresentação, fora do jogo).
- **Nenhum ícone próprio** para Memórias, Pedras da Névoa, Chaves de Ferro, Cinza Fria, Aliados ou Suspeita. A tela usa `ic_reforco` para Aliados e `ic_olhar` para Suspeita (`roguelite/mesa/index.html:641`).
- As fichas de Objeção (Preço, Prazo, Confiança, Autoridade), os selos de cera e os 6 Notáveis existem só como imagem de folha em `negociacao/fichas_negociacao.png`, desenhada por `negociacao/fichas.html`.
