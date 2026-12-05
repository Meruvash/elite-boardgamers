# Textos curtos das cartas (05/12/2026)

Pedido do autor: "pesquisa uma referência e gera a lista de textos". Motivo: feedback de um jogador ("menos texto e mais iconografia, ou textos mais curtos e maiores"). A lista também está em `kit/textos_curtos.py` (`TEXTO_CURTO` e `NOTA`).

**Resultado:** nas 92 cartas com arte, a mediana caiu de 17 para 9 palavras, o máximo de 37 para 12, e nenhuma passa de 12 (antes, 75 passavam).

## A referência: como os jogos consagrados escrevem

| Jogo | Palavras por carta | Exemplos literais | Fonte |
| --- | --- | --- | --- |
| Slay the Spire | cerca de 6 | "Deal 6 damage." (Strike); "Deal 9 damage. Draw 1 card." (Pommel Strike); "Lose 6 HP. Gain 2 energy. Draw 3 cards. Exhaust." (Offering) | slaythespire.wiki.gg/wiki/Ironclad_Cards |
| Hearthstone | cerca de 7 | "Deal 6 damage." (Fireball); "Deathrattle: Draw a card." (Loot Hoarder) | hearthstone.wiki.gg |
| Marvel Snap | cerca de 8 | "On Reveal: Add another Sentinel to your hand."; "Ongoing: Your total Power is doubled at this Location." | dexerto.com (01/07/2024) |
| Balatro | 2 a 10 | "+4 Mult"; "+8 Mult if played hand contains a Pair" | balatrowiki.org/w/Jokers |
| Monster Train 2 | 3 a 13 | "Sweep. Slay: +3 Attack." | bloxodes.com/wiki/monster-train-2/cards |
| Aeon's End (mesa) | 10 a 16 | "Cast: Deal 3 damage. If you have 3 or less life, gain 1 life." | rulespal.com |

Os digitais ficam entre 6 e 8 palavras; o de mesa, o mais longo. Nenhum estúdio publicou guia formal de texto; as falas que existem são da Blizzard: "easy to understand on the first read" (Mike Donais) e "we don't have to include super rules-lawyer-sounding verbose text" (Chadd Nervigg), em outof.games. A Second Dinner troca palavra ambígua por patch ("activate" virou "repeat", 25/06/2024, shacknews.com).

## As regras que a lista segue

1. **Palavra-chave e número, nada mais:** "Espada 3.", "Palavra: 2 Confiança." (o "+4 Mult" do Balatro, o "Deal 6 damage" do Slay the Spire). Sai "contra 1 Vulto": o alvo é o Vulto que você toca, como no Strike.
2. **Ordem fixa:** Espada ou Palavra primeiro, depois Defesa, Guarda, Crédito e compra, e a palavra de regra no fim ("Esgota.", "Fica.", "Sem pena."), como o "Exhaust." do Slay the Spire.
3. **Poucos rótulos, sempre iguais, antes de dois-pontos** (o "On Reveal:" do Snap): **Vitória:** (o "Slay:" do Monster Train; vale para os dois caminhos, Espada e Palavra), **Após Espada:**, **Após Palavra:**, **Primeira do turno:**, **Se Ameaçar:**, **Se Confundir:**.
4. **Ícones sempre na mesma ordem:** Confiança, Urgência, Valor.
5. **A explicação vai para o glossário da carta ampliada, não para a carta** (palavra-chave em negrito com explicação ao tocar, como no Hearthstone e no Slay the Spire). Duas palavras-chave novas: **Espinhos N** e **Guarda cheia**.
6. **Sem herança da mesa:** saem Distrito, Esperança, Brumas, Invasão e "devasta" (item 1a do PLANO_FEEDBACK). "+N Defesa" fica, sem "no Distrito onde você está": é a Defesa do bairro (losangos dourados).
7. **Regra geral não se repete na carta:** a nota do "portão" da Urgência sai das 3 cartas que a traziam.
8. **No máximo 12 palavras** (o teto do plano); a meta é a faixa do Slay the Spire e do Snap.

## A lista

Entre parênteses, o número de palavras. Na última coluna, o que muda além do texto ou pede conferência no motor.

| Carta | Texto atual | Texto novo | Nota |
| --- | --- | --- | --- |
| Golpe de Guarda | Espada +2 contra 1 Vulto. Se ele tiver Fortificação, remova 1 em vez de somar. (15) | **Espada 2. Se Fortificado: tira 1 Fortificação em vez disso.** (10) |  |
| Investida | Mova-se para um Distrito vizinho. Espada +4 contra 1 Vulto lá. Se vencer, +1 Esperança. (15) | **Espada 4. Vitória: compre 1 carta.** (6) | Sai "mova-se para um Distrito vizinho" e "+1 Esperança" (herança da mesa, 1a). No lugar: Vitória: compre 1 carta. |
| Carroças em Barricada | Espada +2 contra 1 Vulto. O Distrito onde você está ganha +2 Defesa neste turno. (15) | **Espada 2. +2 Defesa.** (4) |  |
| Trégua Armada | Palavra: +1 ícone à escolha em 1 Pessoa. Se ela estava na Espada, passa para a Palavra sem perder o progresso. (21) | **Palavra: 1 ícone. Troca de Espada para Palavra sem zerar.** (10) |  |
| Palavra Mansa | Palavra: +1 Confiança ou +1 Urgência em 1 Vulto. No primeiro avanço nele, role 1 dado a mais. (18) | **Palavra: 1 Confiança ou 1 Urgência. +1 dado.** (8) | "No primeiro avanço nele, role 1 dado a mais" vira "+1 dado" (o motor já aplica no primeiro avanço). |
| O Espelho do Amanhã | Palavra: +2 Urgência em 1 Vulto. Se a Urgência completar, ele não devasta nesta rodada. (15) | **Palavra: 2 Urgência. Se completar a Urgência: ele não ataca.** (10) | "Não devasta" vira "não ataca" (mesmo efeito, palavra do digital). |
| Proposta Selada | Palavra: +2 Valor em 1 Vulto. Portão: só conta com a Urgência cheia. Se vencer, +2 Crédito. (17) | **Palavra: 2 Valor. Vitória: +2 Crédito.** (6) | Sai a nota "Portão: só conta com a Urgência cheia": é regra geral da Palavra, não da carta. |
| Ouvir nas Tavernas | Olhe as 3 próximas cartas das suas Brumas e reordene ou olhe a próxima Invasão. +1 Confiança em 1 Vulto. (20) | **Palavra: 1 Confiança. Compre 1 carta.** (6) | Sai "olhe as Brumas ou a próxima Invasão" (1a). No lugar: compre 1 carta. |
| Bolsa de Viagem | Espada +1 contra 1 Vulto. Ganhe 2 Crédito. (8) | **Espada 1. +2 Crédito.** (4) |  |
| Golpe de Guarda | Espada +2 contra 1 Vulto. Se ele tiver Fortificação, remova 1 em vez de somar. (15) | **Espada 2. Se Fortificado: tira 1 Fortificação em vez disso.** (10) |  |
| Lâmina de Aluguel | Espada +3 contra 1 Vulto. (5) | **Espada 3.** (2) |  |
| Grito de Guerra | Espada +4 contra 1 Vulto. Se vencer, cada outro Vulto no mesmo Distrito perde 1 Fortificação. (16) | **Espada 4. Vitória: os outros Vultos perdem 1 Fortificação.** (9) |  |
| Escudo da Muralha | Espada +2 contra 1 Vulto. O Distrito onde você está ganha +3 Defesa neste turno e você recupera 2 de Vida. (21) | **Espada 2. +3 Defesa. Cure 2.** (6) |  |
| Conversa ao Pé do Fogo | Palavra: +2 Confiança e +1 Urgência em 1 Vulto. (9) | **Palavra: 2 Confiança, 1 Urgência.** (5) |  |
| A Promessa Cumprida | Palavra: +2 Urgência e +2 Valor em 1 Vulto. A Urgência conta primeiro (portão). (14) | **Palavra: 2 Urgência, 2 Valor.** (5) | Idem: sai "a Urgência conta primeiro (portão)". |
| Mapa das Brumas | Olhe as 3 próximas cartas das suas Brumas e ponha 1 no fundo. Depois, +1 Confiança e +1 Urgência em 1 Vulto. (22) | **Palavra: 1 Confiança, 1 Urgência. Compre 1 carta.** (8) | Sai "olhe as 3 próximas das Brumas e ponha 1 no fundo" (1a). No lugar: compre 1 carta. |
| Golpe do Caçador | Remova 1 Fortificação do Vulto. Depois, Espada +4 contra ele. (10) | **Tira 1 Fortificação. Espada 4.** (5) |  |
| Carga ao Portão | Espada +5 contra 1 Vulto no Portão ou Acampado. Se vencer, o Distrito recupera 1 de Integridade. (17) | **Espada 5, só no Portão. Vitória: o bairro recupera 1.** (10) | "Recupera 1 de Integridade" vira "o bairro recupera 1" (1 losango, regra de 05/12). |
| A Palavra do Caçador | Palavra: +2 Confiança, +1 Urgência e +1 Valor em 1 Vulto (portão no Valor). (14) | **Palavra: 2 Confiança, 1 Urgência, 1 Valor.** (7) | Idem: sai "(portão no Valor)". |
| Aperto de Mão no Portão | Palavra: +2 Urgência e +2 Valor em 1 Vulto. Se completar, +1 Esperança. (13) | **Palavra: 2 Urgência, 2 Valor. Vitória: +2 Crédito.** (8) | Sai "+1 Esperança" (1a). No lugar: Vitória: +2 Crédito. |
| Estocada Rápida | Espada +1 contra 1 Vulto. Compre 1 carta. (8) | **Espada 1. Compre 1 carta.** (5) |  |
| Corte Duplo | Espada +2 contra 1 Vulto. Se você já jogou outra carta de Espada neste turno, Espada +4 em vez disso. (20) | **Espada 2. Após Espada: Espada 4.** (6) |  |
| Pergunta Certa | Palavra: +1 Confiança em 1 Vulto. Se você já jogou uma carta de Espada neste turno, +2 Confiança e +1 Urgência em vez disso. (24) | **Palavra: 1 Confiança. Após Espada: 2 Confiança, 1 Urgência.** (9) |  |
| Ameaça Velada | Espada +2 contra 1 Vulto. Se você já jogou uma carta de Palavra neste turno, Espada +2 a mais. (19) | **Espada 2. Após Palavra: Espada 4.** (6) |  |
| Fôlego | Espada +1 contra 1 Vulto. Ganhe 1 ação. Esgota. (9) | **Espada 1. +1 energia. Esgota.** (5) |  |
| Troco Miúdo | Palavra: +1 Valor em 1 Vulto. Ganhe 1 Crédito. (9) | **Palavra: 1 Valor. +1 Crédito.** (5) |  |
| Escudo Erguido | Espada +1 contra 1 Vulto. O Distrito ganha +2 Defesa neste turno. A próxima carta de Espada neste turno ganha Espada +2. (22) | **Espada 1. +2 Defesa. A próxima Espada ganha +2.** (9) |  |
| Promessa de Pão | Palavra: +1 Confiança e +1 Valor em 1 Vulto. Se você tem 5 Crédito ou mais, +1 Urgência. (18) | **Palavra: 1 Confiança, 1 Valor. Com 5 Crédito: +1 Urgência.** (10) |  |
| Lenha na Fogueira | Palavra: +2 Urgência em 1 Vulto. Conta como 2 cartas para o Combo. (13) | **Palavra: 2 Urgência. Conta 2 no Combo.** (7) |  |
| Fúria Crescente | Espada +2 contra 1 Vulto, e +1 para cada carta de Espada que você já jogou neste turno. (18) | **Espada 2, +1 por Espada já jogada no turno.** (9) |  |
| Boa Prosa | Palavra: +1 ícone à escolha em 1 Vulto para cada carta que você já jogou neste turno (até +3). (19) | **Palavra: 1 ícone por carta já jogada no turno (até 3).** (11) |  |
| Golpe e Recuo | Espada +3 contra 1 Vulto. Se vencer, ganhe 1 ação e compre 1 carta. (14) | **Espada 3. Vitória: +1 energia, compre 1 carta.** (8) |  |
| Bolsa Cheia | Palavra: +1 Valor em 1 Vulto. Ganhe 2 Crédito. Até o fim do turno, cada carta com Moeda que você jogar dá +1 Crédito. (24) | **Palavra: 1 Valor. +2 Crédito. Neste turno, cada Moeda dá +1 Crédito.** (12) |  |
| Duas Línguas | Escolha: Espada +3 ou Palavra: +2 ícones à escolha em 1 Vulto. Trocar de caminho com esta carta não zera o progresso. (22) | **Espada 3 ou Palavra: 2 ícones. Troca de caminho sem zerar.** (11) |  |
| Fogo Cruzado | Espada +3 contra 1 Vulto e Espada +2 contra outro Vulto da mesma onda ou do mesmo Distrito. (18) | **Espada 3. Espada 2 em outro Vulto.** (7) |  |
| Lâmina Faminta | Espada +3 contra 1 Vulto. Cada vez que vencer um Vulto, esta carta ganha Espada +1 até o fim da partida. (21) | **Espada 3. Cada vitória: +1 nesta carta até o fim da Descida.** (12) | "Até o fim da partida" vira "até o fim da Descida" (é o que a partida é no digital). |
| Voz do Arauto | Palavra: +2 Confiança e +2 Urgência em 1 Vulto. Até o fim do turno, suas cartas de Palavra custam 1 ação a menos. (23) | **Palavra: 2 Confiança, 2 Urgência. Neste turno, Palavra custa 1 a menos.** (12) |  |
| Hora da Coragem | Espada +2 contra 1 Vulto. Até o fim do turno, o Combo não tem teto: cada carta jogada dá +1 na próxima tentativa. Esgota. (24) | **Espada 2. Neste turno, o Combo não tem teto. Esgota.** (10) |  |
| Martelo de Cerco | Espada +2 contra 1 Vulto. Se ele tiver Fortificação, remova todas e Espada +2 a mais. (16) | **Espada 2. Tira toda Fortificação; se tirou, Espada 4.** (9) |  |
| Sangue Quente | Perca 2 de Vida. Espada +3 contra 1 Vulto. (9) | **Perca 2 de Vida. Espada 3.** (6) |  |
| Palavra Guardada | Palavra: +2 Confiança em 1 Vulto. Fica. (7) | **Palavra: 2 Confiança. Fica.** (4) |  |
| Olhar Firme | Palavra: +2 Urgência em 1 Vulto. Se for a primeira carta do turno, compre 1 carta. (16) | **Palavra: 2 Urgência. Primeira do turno: compre 1 carta.** (9) |  |
| Pedras do Caminho | Espada +1 contra 1 Vulto, e +1 para cada carta de Espada no seu descarte (até +4). (17) | **Espada 1, +1 por Espada no descarte (até +4).** (9) |  |
| Moeda no Chão | Espada +2 contra 1 Vulto. Se você tem 5 Crédito ou mais, compre 1 carta. (15) | **Espada 2. Com 5 Crédito: compre 1 carta.** (8) |  |
| Carga de Cavalaria | Espada +6 contra 1 Vulto. Se vencer, outro Vulto da mesma onda leva Espada +2. (15) | **Espada 6. Vitória: Espada 2 em outro Vulto.** (8) |  |
| Desarmar | Espada +2 contra 1 Vulto, e ele tem −2 de Ataque até o fim do turno. Se for uma Pessoa, também +1 Confiança. (23) | **Espada 2. Ele tem −2 de Ataque neste turno. Pessoa: +1 Confiança.** (12) |  |
| Coro da Taverna | Palavra: +1 Confiança e +1 Urgência em 1 Vulto, e +1 ícone à escolha para cada carta de Palavra no seu descarte (até +3). (24) | **Palavra: 1 Confiança, 1 Urgência, +1 por Palavra no descarte (até 3).** (12) |  |
| Sangria | Espada +2 contra 1 Vulto. Depois, se quiser, perca 1 de Vida e compre 2 cartas. (16) | **Espada 2. Pode perder 1 de Vida para comprar 2 cartas.** (11) |  |
| Fúria do Sangue | Espada +2 contra 1 Vulto, e +1 para cada 2 de Vida que faltam a você (até +6). (18) | **Espada 2, +1 a cada 2 de Vida perdida (até +6).** (11) |  |
| Acordo de Ouro | Palavra: +1 ícone à escolha em 1 Vulto para cada 3 Crédito que você tem (até +4). O Crédito não é gasto. (22) | **Palavra: 1 ícone a cada 3 Crédito (até 4). Não gasta.** (11) |  |
| Finta | Espada +1 contra 1 Vulto. A próxima carta que você jogar neste turno faz Elo com qualquer ícone (custa 1 a menos). (22) | **Espada 1. A próxima carta faz Elo com qualquer ícone.** (10) |  |
| Meia Palavra | Palavra: +1 Confiança em 1 Vulto. Coringa: esta carta sempre sobe 1 degrau da Escada, e a Escada continua do custo da carta anterior. (24) | **Palavra: 1 Confiança. Coringa: sempre sobe 1 degrau da Escada.** (10) |  |
| Ataduras | Espada +1 contra 1 Vulto. Recupere 1 de Vida, ou 3 se você tem Guarda. Esgota. Sem pena se não vencer. (21) | **Espada 1. Cure 1, ou 3 com Guarda. Esgota. Sem pena.** (11) |  |
| Parede de Escudos | Espada +1 contra 1 Vulto. O Distrito ganha +2 Defesa neste turno. Se você já tinha Guarda, +3 Defesa a mais. Sem pena se não vencer. (26) | **Espada 1. +2 Defesa, ou +5 com Guarda. Sem pena.** (10) | Soma explícita: +2, e +3 a mais com Guarda = +5. |
| Escuta Paciente | Palavra: +1 Confiança e +1 Urgência em 1 Vulto. O Distrito ganha +2 Defesa neste turno. (16) | **Palavra: 1 Confiança, 1 Urgência. +2 Defesa.** (7) |  |
| Contragolpe | Espada +1 contra 1 Vulto, e +1 para cada ponto de Guarda que você tem agora (até +6). (18) | **Espada 1, +1 por Guarda (até +6).** (7) |  |
| Espinhos da Muralha | Espada +1 contra 1 Vulto. O Distrito ganha +2 Defesa neste turno. No fim deste turno, cada Vulto ou chefe que bater em você perde 2 de Vida (não cai por isso). Sem pena se não vencer. (37) | **Espada 1. +2 Defesa. Espinhos 2. Sem pena.** (8) | Palavra-chave nova "Espinhos N": no fim do turno, quem bater em você perde N de Vida (não cai por isso). |
| Degrau por Degrau | Espada +1 contra 1 Vulto. Cada degrau da Escada vale +2 nesta carta, em vez de +1. (17) | **Espada 1. Cada degrau da Escada vale +2 nesta carta.** (10) |  |
| Mudança de Passo | Espada +1 contra 1 Vulto. A próxima carta que você jogar neste turno não recomeça a Escada, mesmo que custe menos. (21) | **Espada 1. A próxima carta não recomeça a Escada.** (9) |  |
| Golpe de Misericórdia | Espada +3 contra 1 Vulto. Se ele já foi ferido neste turno, Espada +4 a mais. (16) | **Espada 3. Se ele já foi ferido no turno: Espada 7.** (11) |  |
| Argumento em Três Tempos | Palavra: +1 Confiança, +1 Urgência e +1 Valor em 1 Vulto. Cada degrau da Escada vale +2 ícones nesta carta, em vez de +1. (24) | **Palavra: 1 Confiança, 1 Urgência, 1 Valor. Degrau da Escada vale +2.** (12) |  |
| Muralha Viva | Espada +2 contra 1 Vulto. O Distrito ganha +4 Defesa neste turno. Neste turno a sua Guarda segura o golpe do chefe inteiro, menos 1 (em vez da metade). Sem pena se não vencer. (34) | **Espada 2. +4 Defesa. Guarda cheia contra o chefe. Sem pena.** (11) | Palavra-chave "Guarda cheia": neste turno a Guarda segura o golpe do chefe inteiro, menos 1. |
| Tempestade de Aço | Espada +2 contra 1 Vulto e Espada +2 contra cada outro Vulto na estrada. (14) | **Espada 2 em todos os Vultos.** (6) |  |
| Mestre de Armas | Espada +2 contra 1 Vulto, e +2 para cada custo diferente entre as cartas que você já jogou neste turno (até +6). (22) | **Espada 2, +2 por custo diferente jogado no turno (até +6).** (11) |  |
| Machado do Carrasco | Espada +5 contra 1 Vulto. No degrau 3 da Escada (o mais alto), Espada +6 a mais. (17) | **Espada 5. No degrau 3 da Escada: Espada 11.** (9) |  |
| Juramento Público | Palavra: +2 Confiança, +2 Urgência e +1 Valor em 1 Vulto. Se convencer, ganhe 1 Aliado a mais e recupere 2 de Vida. (23) | **Palavra: 2 Confiança, 2 Urgência, 1 Valor. Vitória: +1 Aliado, cure 2.** (12) |  |
| Isca | Palavra: +1 Confiança em 1 Vulto. Se Confundir, +1 de Confuso a mais. (13) | **Palavra: 1 Confiança. Se Confundir: +1 Confuso.** (7) |  |
| Meias Verdades | Palavra: +2 ícones à escolha em 1 Vulto. Se Confundir, +2 de Confuso a mais. (15) | **Palavra: 2 ícones. Se Confundir: +2 Confuso.** (7) |  |
| Golpe Certeiro | Espada +3 contra 1 Vulto. Se ele está Confuso, o Confuso vale em dobro nesta carta. (16) | **Espada 3. Confuso vale dobrado nesta carta.** (7) |  |
| Punho na Mesa | Espada +2 contra 1 Vulto. Se Ameaçar, +1 Urgência a mais. (11) | **Espada 2. Se Ameaçar: +1 Urgência.** (6) |  |
| Ultimato | Espada +4 contra 1 Vulto. Se Ameaçar, não tira Confiança e a Urgência que sobra vira Valor. (17) | **Espada 4. Se Ameaçar: não tira Confiança; Urgência que sobra vira Valor.** (12) |  |
| Cerco Paciente | Espada +5 contra 1 Vulto. Nesta carta, cada degrau da Escada vale +2. (13) | **Espada 5. Cada degrau da Escada vale +2 nesta carta.** (10) |  |
| Elo Final | Espada +3 contra 1 Vulto. Se você já fez 2 Elos neste turno, +3. (14) | **Espada 3. Com 2 Elos no turno: Espada 6.** (9) |  |
| Avanço em Linha | Espada +3 contra 1 Vulto. Ganhe 1 de Guarda para cada carta já jogada neste turno (até 3). (18) | **Espada 3. +1 Guarda por carta já jogada no turno (até 3).** (12) |  |
| Mão Firme | Espada +1 contra 1 Vulto. Role 2 dados a mais. (10) | **Espada 1. +2 dados.** (4) |  |
| Palavra Pesada | Palavra: +2 Urgência em 1 Vulto. Role 1 dado a mais. (11) | **Palavra: 2 Urgência. +1 dado.** (5) |  |
| Trato Fechado | Palavra: +2 Valor em 1 Vulto. Ao convencer com esta carta, ganhe 3 Crédito e compre 1 carta. (18) | **Palavra: 2 Valor. Vitória: +3 Crédito, compre 1 carta.** (9) |  |
| Discurso na Praça | Palavra: +2 Urgência, +2 Confiança e +2 Valor em 1 Vulto. (11) | **Palavra: 2 Confiança, 2 Urgência, 2 Valor.** (7) |  |
| Cumprimento | Palavra: +1 Confiança em 1 Vulto. Se esta for a primeira carta do turno, +1 ícone à escolha. (18) | **Palavra: 1 Confiança. Primeira do turno: +1 ícone.** (8) |  |
| Deixa no Ar | Palavra: +1 Urgência em 1 Vulto. A próxima carta que você jogar neste turno faz Elo com qualquer ícone (custa 1 a menos). (23) | **Palavra: 1 Urgência. A próxima carta faz Elo com qualquer ícone.** (11) |  |
| Carta na Manga | Palavra: +2 ícones à escolha em 1 Vulto. Esgota. (9) | **Palavra: 2 ícones. Esgota.** (4) |  |
| Empurrão | Espada +1 contra 1 Vulto. Ganhe 1 de Guarda. (9) | **Espada 1. +1 Guarda.** (4) | No efx, def_:1 vira Defesa do bairro, mas o texto antigo e o novo dizem Guarda. Conferir qual vale. |
| Provocação | Espada +1 contra 1 Vulto. Se Ameaçar, +2 Urgência a mais. (11) | **Espada 1. Se Ameaçar: +2 Urgência.** (6) |  |
| Brado da Muralha | Espada +6 contra 1 Vulto e Espada +3 em todos os outros Vultos na estrada. (15) | **Espada 6. Espada 3 em todos os outros.** (8) |  |
| Assembleia no Mercado | Palavra: +4 ícones à escolha em 1 Vulto. Compre 1 carta. (11) | **Palavra: 4 ícones. Compre 1 carta.** (6) |  |
| Malho do Mestre-Ferreiro | Espada +9 contra 1 Vulto. Nesta carta, cada degrau da Escada vale +2. (13) | **Espada 9. Cada degrau da Escada vale +2 nesta carta.** (10) |  |
| Promessa Diante de Todos | Palavra: +3 Urgência, +2 Confiança e +2 Valor em 1 Vulto. Ao convencer com esta carta, compre 1 carta. (19) | **Palavra: 2 Confiança, 3 Urgência, 2 Valor. Vitória: compre 1 carta.** (11) |  |
| Carga dos Lanceiros | Espada +8 contra 1 Vulto e Espada +4 em todos os outros Vultos na estrada. Ganhe 3 de Guarda. (19) | **Espada 8. Espada 4 em todos os outros. +3 Guarda.** (10) | Mesmo caso do Empurrão: def_ (bairro) ou Guarda? |
| Palavra do Conselho | Palavra: +3 Urgência, +3 Confiança e +3 Valor em 1 Vulto. Role 2 dados a mais. (16) | **Palavra: 3 Confiança, 3 Urgência, 3 Valor. +2 dados.** (9) |  |
| Golpe Decisivo | Espada +12 contra 1 Vulto. Se ele está Confuso, o Confuso vale em dobro. Ganhe 4 de Guarda. (18) | **Espada 12. Confuso vale dobrado. +4 Guarda.** (7) | Mesmo caso do Empurrão: def_ (bairro) ou Guarda? |
| O Grande Acordo | Palavra: +4 Urgência, +4 Confiança e +4 Valor em 1 Vulto. Ao convencer com esta carta, ganhe 5 Crédito e compre 2 cartas. (23) | **Palavra: 4 Confiança, 4 Urgência, 4 Valor. Vitória: +5 Crédito, compre 2.** (12) |  |
| O Monge Estudioso | Escolha: Espada +3 ou Palavra: +3 ícones à escolha em 1 Vulto. Compre 1 carta. Tem os quatro ícones: faz Elo com qualquer carta. (24) | **Espada 3 ou Palavra: 3 ícones. Compre 1 carta. Elo com tudo.** (12) |  |

## Fora desta lista

- As faixas de Apoio e Ardil e o verso dos Vultos ficam como estão; se o autor quiser, entram na mesma regra numa segunda leva.
- As cartas sem arte (que ainda não aparecem no jogo) recebem o texto curto quando a arte chegar.
