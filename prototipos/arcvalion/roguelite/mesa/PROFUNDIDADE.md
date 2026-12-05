# Profundidade: o que cada mecânica faz hoje, o que falta e o plano em etapas (04/12/2026)

Pedido do autor: "As cartas de espólio e as cartas de preceito ainda não estão fazendo brilhar o jogo. Tá faltando profundidade. As próprias cartas do jogo também. Quero uma pesquisa para resolver todos esses pontos em relação a cada uma das mecânicas, mantendo a dificuldade próxima a 35%. E quero que os recursos da lore original, representados por cada uma das casas, possam ser obtidos durante a partida e usados para melhorar o personagem pelas mecânicas de roguelike. Vamos separar em etapas e para cada etapa a gente faz uma atualização."

## 1. O diagnóstico em poucas linhas

1. **Os Preceitos só somam número.** Os 8 dão +ícone de Palavra ou +dado. Nenhum muda como a carta joga. Dos 14 Espólios, 4 também são só número.
2. **As cartas quase não conversam entre si.** O motor tem 73 efeitos diferentes para 66 cartas, e a maioria serve a uma carta só. Não existe palavra-chave compartilhada, então uma carta raramente "pede" outra.
3. **41 das 66 cartas custam 1.** A Escada (custo crescente) é a nossa mecânica de sequência, mas só há 15 cartas de custo 2 e 2 de custo 3 para subir os degraus.
4. **O Crédito é a moeda de tudo e só se gasta no Mascate.** Aliados só servem na Audiência. Esperança e Prestígio não saem da luta. Sobra pouca decisão de economia.
5. **As seis Casas e as seis matérias-primas do documento original não existem no jogo digital.** Aparecem só no nome de 4 Vultos. Vhalden, Corwen, Therion e Sevrin não aparecem em lugar nenhum.
6. **A Palavra não dá nada que a Espada não dê**, fora o Aliado. Confundir e Ameaçar (feitos hoje) foram o primeiro passo para os dois caminhos se cruzarem.

## 2. Como a pesquisa foi feita

- **O jogo:** inventário tirado do código (`motor_mesa.js`, `descida.js`, `legado.js`, `kit/cartas.py`) e dos documentos, com contagens rodadas no motor.
- **A lore original:** `prototipos/arcvalion/SISTEMA_DO_JOGO.md` (linhas 735-779 e 1255-1271) e `kit/cartas.py` (linhas 300-313). O "Guia do Jogador" que o documento cita não está no repositório.
- **Outros jogos:** 41 páginas abertas em 04/12/2026, listadas na seção 7. São princípios de gênero, sem copiar jogo nenhum.
- **Ressalva:** as frases entre aspas das fontes vieram de extração automática de texto. Antes de publicar alguma como citação literal, é preciso conferir na página.

## 3. Mecânica por mecânica

Em cada linha: como está, o problema, o que as fontes dizem e a proposta. Os códigos F1 a F41 são as fontes da seção 7.

### 3.1 Espada e Palavra (os dois caminhos)

- **Hoje:** 40 cartas de Espada e 26 de Palavra. Espada zera a Vida. Palavra enche Urgência, Confiança e Valor, e o Valor só conta com a Urgência cheia. Convencer dá um Aliado. Desde hoje, Palavra em Vulto ferido confunde e Espada em Vulto que ouvia ameaça (só em Vultos, não em chefes).
- **Problema:** fora o Aliado, convencer e derrubar pagam quase igual. Um baralho só de Espada funciona, porque criatura e Elite só caem pela Espada.
- **Fontes:** em Griftlands, o baralho que você usa se fortalece e o designer aponta o risco de o outro ficar para trás; matar ou poupar gera bônus e penalidades diferentes (F15, F17). Vaccarino: se dá para vencer ignorando uma parte do jogo, conserte a estrutura antes de mexer em carta (F27, F28).
- **Proposta:** a Palavra passa a ser o caminho que traz **matéria-prima das Casas** (seção 4), e os líderes das Casas só se ganham conversando, como manda o documento original. Cartas novas que usam Confuso e Ameaça como gatilho.

### 3.2 Dados

- **Hoje:** d20 com faces Espada (1 a 7), Confiança (8 a 10), Valor (11 a 13), Urgência (14 a 16) e Estrela (17 a 20). São 2 dados, que sobem a 3 e 4 com a Vigília.
- **Problema:** o jogador não tem como agir sobre o dado. Só uma melhoria rara dá +1 dado.
- **Proposta:** poucos efeitos de manipular dado (rolar de novo 1 dado, guardar uma face), em Espólios e em uma matéria-prima. Entra na Etapa 3, junto com as palavras-chave.

### 3.3 Elo, Escada, Combo, Embalo, Corrente

- **Hoje:** Elo (mesmo ícone, −1 de custo), Escada (custo maior que o da carta anterior, +1 por degrau, até 3), Combo (+1 por carta já jogada, até +2), Embalo (+1 de energia a cada 2 Vultos vencidos), Corrente (3 Elos: +1 carta).
- **Problema:** com 41 cartas de custo 1, a Escada quase nunca passa do degrau 1. O Combo premia jogar muitas cartas baratas, o oposto da Escada, e ganha sempre.
- **Fontes:** Rosewater: uma mecânica "linear" (que pede cartas do mesmo tema) só funciona se a oferta tiver densidade do tema (F24, F25).
- **Proposta:** equilibrar a curva de custo das cartas oferecidas (mais custo 2 e 3 que valham o degrau) e dar a cada mecânica uma carta de recompensa clara ("se esta for o 3º degrau…", "se fechou a Corrente…").

### 3.4 Guarda, Defesa e revide

- **Hoje:** Guarda segura o revide e parte do golpe do chefe no turno. 7 cartas dão Defesa.
- **Problema:** defesa é só "levar menos". O arquétipo "defesa que vira ataque" existe em 4 cartas da expansão e em nenhum Espólio ou melhoria.
- **Proposta:** Preceitos e Espólios que gastam Guarda ("gaste 2 de Guarda: +2 de Espada") e uma matéria-prima (Madeira dos Druvar) ligada a defesa.

### 3.5 As 66 cartas

- **Hoje:** 21 comuns, 17 incomuns, 8 raras e 20 iniciais ou Ofícios. Arquétipos que existem de fato: Escada, defesa que vira ataque, ataque em área, Elo, muitas cartas no turno, Crédito, Palavra e Audiência, Sangue, anti-Fortificação.
- **Problema:** 73 chaves de efeito, quase todas de uso único. O jogador precisa ler cada carta do zero, e as cartas não se reconhecem.
- **Fontes:** Rosewater, "New World Order": a carta comum precisa de um uso óbvio, e a profundidade fica na combinação (F26). "Lenticular design": a carta simples que o jogador experiente lê de outro jeito (F23). LocalThunk limitou cada coringa de Balatro a quatro linhas e 20 palavras (F11).
- **Proposta:** reunir os efeitos em 6 a 8 **palavras-chave** com ícone (por exemplo: Confunde, Ameaça, Guarda, Esgota, Volta, Sem pena), e escrever cartas "pagadoras" para cada arquétipo. Mexe em texto impresso, então depende da sessão de arte e da regra "carta e jogo iguais".

### 3.6 Espólios (14) e Preceitos (8)

- **Hoje:** cada carta tem um encaixe de cima (Espólio) e um de baixo (Preceito). Espólios: 4 só de número, 10 de comportamento (Guarda ao jogar, comprar carta, subir degrau, energia ao vencer, custo −1, cura, Elo livre, voltar à mão). Preceitos: os 8 dão +ícone ou +dado de Palavra. O sorteio da Descida não separa os dois tipos e a tela chama ambos de "Espólio". O verso (o que o Vulto ganha) não pesa na escolha.
- **Problema:** o Preceito é sempre a mesma decisão: ponha na melhor carta de Palavra. O documento fala em 28 Leis no Guia do Jogador; só 8 foram escritas.
- **Fontes:** Monster Train: 2 upgrades por carta (F13). Wildfrost: até 3 amuletos, permanentes, e os amaldiçoados ocupam vaga (F18). Griftlands: a carta evolui pelo uso e o jogador escolhe entre dois caminhos (F15, F16).
- **Proposta (Etapa 1):**
  1. **Preceitos de comportamento.** Cada Preceito mantém o ícone que dá e ganha uma regra curta ligada à negociação. Exemplos a calibrar: "se a Urgência já está cheia, +1 Valor"; "Ameaçar com esta carta não tira Confiança"; "Confundir com esta carta dá +1"; "ao convencer, compre 1 carta"; "o primeiro ícone desta carta vale em dobro num Vulto novo".
  2. **Oferta separada e nome certo.** Baú oferece 1 Espólio, 1 Preceito e 1 à escolha; a tela diz "Preceito" quando é Preceito.
  3. **Bifurcação.** No Santuário, um Espólio ou Preceito já encaixado pode ser **forjado** em uma de duas versões (uma numérica, uma de comportamento).
  4. **O verso passa a contar na Descida.** Hoje a carta melhorada deixa o Vulto dela mais forte só na mesa física. Decisão do autor: vale também no digital?

### 3.7 Melhorias passivas da Descida (18)

- **Hoje:** 12 com Bronze, Prata e Ouro (todas numéricas) e 6 raras que mudam regra (Degrau de Ouro, Eco da Névoa, Coroa de Brasa…). Raras saem em cerca de 2% das ofertas.
- **Problema:** com as raras raríssimas (pedido do autor), o jogador vive só das numéricas, que não criam plano de jogo.
- **Fontes:** em Slay the Spire, a relíquia de chefe é escolhida entre três e as comuns são sorteadas; cada origem (elite, baú, loja, evento) tem a sua faixa de raridade (F6, F3). Giovannetti: o combo forte é bem-vindo, o infinito é o que se corta (F1, F3).
- **Proposta (Etapa 5):** uma camada intermediária de melhorias "de plano" (fracas em número, mas que apontam um arquétipo), a escolha de 1 entre 3 garantida depois de cada guardião, e cada tipo de sala com a sua faixa.

### 3.8 A Descida, o Mascate e o Crédito

- **Hoje:** salas de luta, Elite, Baú, Mascate, Santuário, Mistério, Fenda e guardião. O Crédito compra cartas (3, 5, 8), melhorias (6 a 16), Espólios (4 a 8), cura e remoção, tudo no Mascate.
- **Problema:** uma moeda só, um lugar só. Não há motivo de rota além de "tem Mascate no caminho?".
- **Fontes:** em Hades cada moeda tem o seu sumidouro, e a recompensa de chefe é fixa por região (F29, F30, F31). Em Darkest Dungeon são três relíquias ligadas a lugar e construção, uma coringa, e câmbio com perda (F37).
- **Proposta:** as matérias-primas das Casas (seção 4), cada uma com fonte e sumidouro próprios, e o Crédito como coringa.

### 3.9 Aliados, Esperança, Prestígio

- **Hoje:** Aliados só votam na Audiência (até 3). Esperança e Prestígio zeram a cada luta e não compram nada na Descida.
- **Proposta:** o documento original já dá a resposta: "cada Aliado posto numa Casa sua soma +1" de produção, no máximo 2 por Casa (`SISTEMA_DO_JOGO.md`, linha 775). Aliado passa a trabalhar numa Casa.

### 3.10 Dificuldade

- **Metas do autor:** cerca de 35% com tudo no máximo, 40% com sequência perfeita.
- **O que o robô mede hoje:** 7% a 13% com tudo no máximo. O robô joga mal e oscila, e a base antiga de 33% não se repete mais; a causa não foi achada.
- **Referência de fora:** o Mega Crit publicou 9% de vitória no nível base do primeiro Slay the Spire e 16% no nível base do segundo, em partidas reais (F8). Os 71% de Balatro e 47% de Hades são fração de contas que venceram ao menos uma vez, outra medida (F12, F35).
- **Proposta (Etapa 6):** o jogo passa a guardar no aparelho a taxa de vitória real e, para cada carta, Espólio e melhoria, quantas vezes foi escolhida e em quantas vitórias estava. É o método que o Mega Crit descreve (F1). Com isso a calibragem para 35% deixa de depender do robô.

## 4. As Casas e as matérias-primas

### 4.1 O que o documento original define

`SISTEMA_DO_JOGO.md`, linhas 735-779:

| Casa | Selo | Matéria-prima | Papel no documento |
|---|---|---|---|
| Vhalden | Trigo | Grão | Acumular. Banquete (5 Grão): Esperança e 3 de Vida |
| Corwen | Água | Sal | Gastar. Olhar e reordenar as Brumas; o Sal que sobra vira Grão |
| Therion | Forja | Ferro | Desconto. Vale 2 Crédito ao pagar Espólios |
| Lenmark | Pena | Pergaminho | Desconto forte. Vale 3 Crédito ao pagar Preceitos e Ofícios |
| Druvar | Lanças | Madeira | Desconto. Torres e Defesas; 2 Madeira recuperam 1 de Integridade |
| Sevrin | Chama | Cera | Acumular. Vigília (5 Cera): Esperança ou tirar Suspeita |

Regras do documento que servem direto ao roguelite:

- "O líder de cada Casa é um Cliente de Selo. A Espada não fecha selo: ninguém ganha a confiança de uma Casa à força."
- O selo rende 1 matéria-prima por rodada, e 2 no dia do acordo.
- Sem a Casa, a matéria-prima custa 3 Crédito no mercado, "caro de propósito".
- Cada Aliado posto numa Casa soma +1 de produção, até 2 por Casa.

### 4.2 O que o documento não define (decisões do autor)

- Os líderes de cada Casa. Só há dois nomes soltos: "Lorde Aldric, Mestra Brida…".
- A história, o brasão e o lema de cada Casa.
- Qual bairro é de qual Casa. Há coincidências (Forja e Therion, Celeiro e Vhalden, Muralha e Druvar), mas nenhuma linha afirma.
- Se a "Guilda" da lore da Descida é uma das Casas, a união delas ou outra coisa.
- Custos em matéria-prima: nenhuma carta ou melhoria tem.
- Divergência: o selo dos Lenmark é "Pena" em três lugares e "Ouro" em um (linha 1269).

### 4.3 Proposta para o jogo digital

Seis matérias-primas ganhas dentro da Descida, cada uma com fonte previsível e um uso que deixa o personagem mais forte até o fim da partida. O Crédito continua, como coringa.

| Matéria-prima | De onde vem | No que se gasta (até o fim da Descida) |
|---|---|---|
| **Ferro** (Therion) | Vultos vencidos pela Espada sob a Forja; Elites | **Afiar** uma carta de Espada (+1 permanente, até 2 vezes); paga Espólios |
| **Pergaminho** (Lenmark) | Pessoas convencidas; cobradores e coletores dos Lenmark | **Redigir** uma carta de Palavra (+1 ícone permanente); paga Preceitos |
| **Madeira** (Druvar) | Lutas vencidas sem perder bairro; salas sob a Muralha | **Escorar**: +1 de Guarda no começo de toda luta; recuperar um bairro |
| **Grão** (Vhalden) | Salas sob o Celeiro e os campos; Santuário | **Banquete** (5 Grão): cura e +Vida máxima; sustenta Aliados |
| **Cera** (Sevrin) | Dilemas resolvidos; Mistérios | **Selo de cera**: abre um 3º encaixe numa carta; Vigília (5 Cera): +1 carta na mão inicial |
| **Sal** (Corwen) | Rio de Cinza; Baús | **Provisão**: ver os próximos Vultos antes da luta e rolar de novo 1 dado por luta; o Sal que sobra no fim do andar vira Grão |

Como isso segue as fontes:

- **Uma moeda, um sumidouro** (F29, F31): cada matéria-prima compra um tipo de coisa.
- **Ligada a lugar e com câmbio ruim** (F37, e o próprio documento): cada andar rende mais de uma matéria-prima; no Mascate, 3 Crédito compram 1.
- **Recurso que aumenta o que o jogador consegue fazer** (F41): nenhuma delas é só pontuação.
- **Limiares** (F38, F39): Banquete e Vigília pedem 5, como no documento.
- **A Palavra ganha um prêmio próprio** (F15): Pergaminho e os Selos só vêm conversando.

**Os Selos das Casas (Etapa 4).** Em cada Descida aparecem 3 das 6 Casas. O líder é um encontro de Palavra numa sala própria. Fechar o acordo dá o Selo: 2 da matéria-prima na hora e +1 depois de cada luta. Cada Aliado pode ser posto numa Casa com Selo (+1, até 2 por Casa). Pela Espada não se fecha Selo.

**Onde gastar.** Uma tela nova, a **Oficina do Arauto**, aberta no Santuário e no Mascate, com as seis matérias-primas e o que cada uma compra.

## 5. As etapas

Cada etapa é uma atualização publicada, com teste de regras, fotos em 844, 660 e 600 e medição de dificuldade antes e depois.

| Etapa | O que entra | Arte necessária | Risco para a dificuldade |
|---|---|---|---|
| **0 (feita hoje)** | Confundir e Ameaçar; lição nova no Treino; letra grande no tutorial; história por andar | marcador "Confuso" pedido | pequeno |
| **1. Espólios e Preceitos** | Preceitos de comportamento; oferta separada e nome certo na tela; forjar em bifurcação no Santuário | re-render dos 8 Preceitos e dos Espólios que mudarem de texto | médio: Preceitos ficam mais fortes; compenso no preço e na oferta |
| **2. Matérias-primas** | As 6 matérias-primas, as fontes, a Oficina do Arauto, câmbio no Mascate | 6 ícones e a tela da Oficina | alto: é poder novo; entra com custo e eu subo a Vida dos guardiões se preciso |
| **3. Cartas e palavras-chave** | 6 a 8 palavras-chave com ícone; cartas pagadoras por arquétipo; mais cartas de custo 2 e 3; cartas que usam Confuso e Ameaça; manipular dado | cartas novas e re-render das que mudarem | médio |
| **4. Selos das Casas** | 3 Casas por Descida, líderes como encontros de Palavra, Aliados trabalhando nas Casas | 6 líderes, 6 brasões | médio |
| **5. Melhorias de plano** | Camada intermediária de melhorias; 1 entre 3 garantida por guardião; faixa por tipo de sala | ilustrações das melhorias novas | médio |
| **6. Medir e calibrar** | Registro local de vitória e de escolha por carta, Espólio e melhoria; ajuste fino para 35% | nenhuma | é a etapa que corrige as outras |

Recomendo a ordem acima, com uma exceção: a parte de **registro** da Etapa 6 (guardar as estatísticas no aparelho) deve entrar já na Etapa 1, para termos número real desde o começo.

## 6. Decisões que só o autor pode tomar

1. **Carta física igual ao jogo.** As Etapas 1 e 3 mudam texto impresso de Preceitos, Espólios e cartas. Vale mudar a carta física junto?
2. **Líderes das Casas.** Quem são (nome, Casa, objeção)? O documento só cita "Lorde Aldric" e "Mestra Brida".
3. **A Guilda.** É uma das seis Casas, o conselho delas, ou outra instituição?
4. **Bairro de cada Casa.** Posso assumir Forja e Therion, Celeiro e Vhalden, Muralha e Druvar, Mercado e Lenmark?
5. **Selo dos Lenmark:** Pena ou Ouro?
6. **O verso das melhorias** (o Vulto da carta fica mais forte) vale no digital?
7. **Chefes:** Confundir e Ameaçar valem contra eles?
8. **Meta de dificuldade:** 35% é medido em partidas reais de quem já maximizou o Acampamento?

## 7. Fontes (todas consultadas em 04/12/2026)

| ID | Fonte | Data |
|---|---|---|
| F1 | [Game Developer, entrevista com Giovannetti e Yano sobre dados e balanceamento](https://www.gamedeveloper.com/design/how-i-slay-the-spire-i-s-devs-use-data-to-balance-their-roguelike-deck-builder) | 27/02/2018 |
| F3 | [Game Developer, Road to the IGF: Slay the Spire](https://www.gamedeveloper.com/disciplines/road-to-the-igf-mega-crit-games-i-slay-the-spire-i-) | 22/01/2020 |
| F6 | [Slay the Spire Wiki, Relics](https://slaythespire.wiki.gg/wiki/Relics) | sem data |
| F8 | [Mega Crit, The Neowsletter, maio de 2026](https://megacrit.com/news/2026-5-22-neowsletter-issue-22/) | 22/05/2026 |
| F11 | [Game Informer, entrevista com LocalThunk](https://www.gameinformer.com/interview/2024/03/21/balatro-was-almost-called-joker-poker-and-other-details-from-its-creator) | 21/03/2024 |
| F12 | [Steam, conquistas globais de Balatro](https://steamcommunity.com/stats/2379780/achievements) | dia da consulta |
| F13 | [Steam, página de Monster Train](https://store.steampowered.com/app/1102190) | 21/05/2020 |
| F15 | [PlayStation Blog, Kevin Forbes (Klei) sobre Griftlands](https://blog.playstation.com/?p=349595) | 28/05/2021 |
| F16 | [Gamepressure, guia de Griftlands](https://www.gamepressure.com/griftlands/folding-a-deck-of-cards/z4c7c7) | sem data |
| F17 | [Klei, página de Griftlands](https://www.klei.com/games/griftlands) | sem data |
| F18 | [Wildfrost Wiki, Cursed Charms](https://wildfrostwiki.com/Cursed_Charms) | sem data |
| F23 | [Mark Rosewater, Lenticular Design](https://magic.wizards.com/en/news/making-magic/lenticular-design-2014-12-15) | 15/12/2014 |
| F24 | [Mark Rosewater, Come Together](https://magic.wizards.com/en/news/making-magic/come-together-2003-10-06-0) | 06/10/2003 |
| F25 | [Mark Rosewater, Nuts & Bolts #12](https://magic.wizards.com/en/news/making-magic/nuts-bolts-12-part-1-limited-mechanics-2020-03-09) | 09/03/2020 |
| F26 | [Mark Rosewater, New World Order](https://magic.wizards.com/en/news/making-magic/new-world-order-2011-12-05) | 05/12/2011 |
| F27 | [Donald X. Vaccarino, The Secret History of Dominion](https://dominionstrategy.com/2013/06/24/the-secret-history-of-dominion/) | 24/06/2013 |
| F28 | [Dominion Strategy, entrevista com Vaccarino, parte II](https://dominionstrategy.com/2012/12/21/interview-with-donald-x-vaccarino-part-ii-dominion/) | 21/12/2012 |
| F29 | [Supergiant, notas da atualização Welcome to Hell](https://www.supergiantgames.com/blog/hades-welcome-to-hell-update-patch-notes/) | 03/12/2019 |
| F30 | [Kotaku, o fim de jogo de Hades](https://kotaku.com/everything-you-need-to-know-about-hades-endgame-1845239105) | 01/10/2020 |
| F31 | [Fextralife, Hades: Artifacts](https://hades.wiki.fextralife.com/Artifacts) | sem data |
| F35 | [Steam, conquistas globais de Hades](https://steamcommunity.com/stats/1145360/achievements) | dia da consulta |
| F37 | [Darkest Dungeon Wiki, Heirlooms](https://darkestdungeon.wiki.gg/wiki/Heirlooms) | sem data |
| F38 | [Dire Wolf, diário de design de Dune: Imperium – Uprising](https://news.direwolfdigital.com/dune-imperium-uprising-design-diary-1/) | 17/08/2023 |
| F39 | [Rulespal, transcrição do manual de Dune: Imperium](https://rulespal.com/dune-imperium/rulebook) (o PDF oficial deu erro) | sem data |
| F41 | [Leder Games, diário de design de Root](https://ledergames.com/blogs/news/root-designer-diary-2-rats-let-s-get-rowdy) | 05/02/2021 |

A lista completa das 41 páginas abertas, com o que cada uma diz e o que não foi possível verificar, está em `PESQUISA_PROFUNDIDADE_FONTES.md`. O inventário completo do jogo e a transcrição das Casas estão em `INVENTARIO_MECANICAS.md`.

## 8. Coisas a corrigir que o inventário achou

- O texto do Rei-Cinza diz "não perde mais de 8 por turno"; o código usa 5.
- `kit/cartas.py` ainda guarda listas antigas de Preceitos e Espólios com textos e custos diferentes dos que o jogo usa.
- Um comentário em `descida.js` diz que a Elite dá Espólio; o prêmio de luta só entrega melhorias passivas.

## 9. Decisões do autor (04/12/2026) e o que já entrou

Respostas do autor:

- "Carta física pode pedir pra gerar." As etapas podem mudar texto impresso; a outra sessão refaz as cartas.
- "A Guilda dos mercadores é outra coisa, independente das Famílias, mas faz negócios com elas porque toda cidade precisa dos recursos."
- "As Famílias têm boa parte do controle sobre os Bairros e pode haver representantes das famílias neles."
- "Você propõe os líderes das casas."
- Confundir e Ameaçar: precisam combar em cartas consecutivas, sem parar em 3; um bom combo pode deixar a luta até 10% mais fácil; valem para chefes, com regra diferente para o Imortal. Feito: ver `INTERPRETACOES.md`, "Misturar, segunda versão".

### Etapa 1, primeira parte (publicada)

- **Os 8 Preceitos mudam como a carta joga** (`PRECEITO` em `motor_mesa.js`; texto em `kit/espolios_expansao.py`). O ícone impresso continua valendo.

| Preceito | Continua dando | Regra nova |
|---|---|---|
| A Porta Aberta | +1 Confiança | Primeira carta neste alvo: +1 dado |
| O Fio de Ariadne | +1 Confiança, +1 dado | Ao convencer com esta carta, compre 1 carta |
| O Peso do Silêncio | +1 Urgência, +1 dado | Ameaçar com esta carta não tira Confiança |
| O Sinal Verde | +1 ícone à escolha | Passa pelo cadeado: o Valor conta sem a Urgência cheia |
| A Sombra do Vizinho | +2 Urgência | A Urgência que sobrar desta carta vira Valor |
| O Caminho Desenhado | +1 Valor, +1 Urgência | Confiança do alvo já cheia: +2 ícones à escolha |
| O Alívio Vendido | +2 Valor | Ao convencer com esta carta, recupere 2 de Vida |
| A Acusação Honesta | +2 Confiança | Ao Confundir com esta carta, +2 de Confuso |

- **Cruzar os encaixes.** Um Preceito numa carta de Espada passa a servir: quando a carta Ameaça, os ícones do Preceito entram na conversa. Um Espólio de Espada numa carta de Palavra também: quando a carta Confunde, o +Espada dele soma no Confuso. Antes, o encaixe "errado" não fazia nada.
- **Oferta com os dois tipos.** Toda oferta de 2 ou mais traz pelo menos 1 Espólio e 1 Preceito.
- **Registro de uso** (adiantado da Etapa 6): o aparelho guarda em quantas Descidas cada carta, Espólio, Preceito e melhoria esteve e em quantas houve vitória (`L.uso` em `legado.js`). Ainda não há tela para ver.
- **Medição (robô, 400 Descidas, tudo no máximo):** 33% de vitória, contra 38% antes dos Preceitos novos. O robô não sabe usar Preceito, e agora recebe um em toda oferta. A diferença está dentro do que ele oscila.

Falta da Etapa 1: forjar um Espólio ou Preceito em duas versões no Santuário, e a decisão sobre o verso (o Vulto da carta ficar mais forte).

### Líderes das Casas (proposta)

| Casa | Matéria-prima | Bairro onde manda | Líder proposto | Como negocia |
|---|---|---|---|---|
| Vhalden | Grão | Celeiro e os campos | **Lorde Aldric Vhalden**, o Celeireiro | Objeção de Prazo: "A colheita não espera a sua lanterna." |
| Therion | Ferro | Forja | **Mestre Ordan Therion**, mestre-ferreiro | Objeção de Preço: "Ferro bom se paga antes." |
| Druvar | Madeira | Muralha | **Capitã Harla Druvar**, das Lanças | Objeção de Confiança: "Arauto promete. Quem segura a Muralha sou eu." |
| Lenmark | Pergaminho | Mercado | **Dama Isolde Lenmark**, a Escrivã-mor | Objeção de Autoridade: "Está escrito? Então não existe." |
| Corwen | Sal | O cais e os poços (sem bairro; tem representante no Mercado) | **Mestra Brida Corwen**, a Salineira | Objeção de Preço: "Sal conserva. Promessa, não." |
| Sevrin | Cera | Os braseiros de todos os bairros | **Guardiã Maelle Sevrin**, a Cereira | Objeção de Autoridade: "O fogo é da cidade. Eu só não deixo apagar." |

"Lorde Aldric" e "Mestra Brida" são os dois nomes que o documento original já citava; a Casa de cada um foi escolha minha. A Casa Sevrin (selo: Chama) fica ligada aos braseiros da lore da Descida, que são o que segura a Névoa. A Guilda dos Mercadores, que emprega o Arauto, compra de todas elas e não manda em nenhuma.

## 10. Etapa 2 (publicada em 04/12/2026): matérias-primas das Casas e a Oficina do Arauto

O autor aprovou os líderes e mandou seguir com a forja e a Etapa 2.

### De onde vem cada matéria-prima (`MP`, `MP_GANHO`, `MP_GUARDIAO` em `descida.js`)

| Matéria-prima | Casa | Como se ganha |
|---|---|---|
| Ferro | Therion | +1 na luta em que você vence 2 ou mais Vultos pela Espada; +1 por Elite |
| Pergaminho | Lenmark | +1 por Pessoa convencida na luta (até 2) |
| Madeira | Druvar | +1 na luta vencida sem perder nenhum bairro |
| Grão | Vhalden | +2 em cada Santuário |
| Sal | Corwen | +1 em cada Baú, +2 em cada Fenda |
| Cera | Sevrin | +1 por dilema resolvido |

O guardião vencido dá mais 2 da Casa do bairro dele: Carpideira e Senhora do Meio-Dia, Grão; Barqueiro, Sal; Baba Yaga, Ferro; Cavaleiro Verde, Madeira; Koschei, Cera; Arawn, Pergaminho. No Mascate, 3 de Crédito compram 1 de qualquer uma (o "caro de propósito" do documento original).

### O que cada uma compra (`OFICINA`)

A Oficina abre tocando na barra das matérias-primas, em qualquer tela da Descida. Tudo vale até o fim da Descida.

| Obra | Custo | Efeito |
|---|---|---|
| Forjar: Afiada | 3 Ferro | Uma carta de Espada ganha +1 de Espada |
| Forjar: Leve | 3 Ferro | Uma carta de Espada custa 1 a menos na primeira vez em cada luta |
| Redigir: Clara | 3 Pergaminho | Uma carta de Palavra ganha +1 ícone à escolha |
| Redigir: Breve | 3 Pergaminho | Uma carta de Palavra custa 1 a menos na primeira vez em cada luta |
| Escorar | 4 e depois 6 de Madeira (máximo 2) | +1 de Guarda no começo de todo turno |
| Banquete | 5 Grão | Recupera 6 de Vida e dá +2 de Vida máxima |
| Provisão | 2 Sal | +3 de Óleo |
| Rastro de sal | 3 Sal | Na próxima luta, +1 dado em toda tentativa |
| Vigília | 4 e depois 6 de Cera (máximo 2) | +1 carta na mão inicial de cada luta |

**A forja em duas versões** (o que faltava da Etapa 1) ficou aqui: cada carta pode ser forjada uma vez, e o jogador escolhe entre a versão de número (Afiada, Clara) e a de ritmo (Leve, Breve). A carta forjada mostra a etiqueta no pé.

### O que ficou de fora, com o motivo

- **Selo de cera (3º encaixe numa carta).** A carta tem dois entalhes desenhados; um terceiro pede moldura nova. A Cera ficou com a Vigília por enquanto.
- **Ferro e Pergaminho valendo desconto ao pagar Espólios e Preceitos** (regra do documento). Gastaria a matéria-prima sem o jogador pedir; fica para quando o Mascate tiver um botão de "pagar com".
- **O Sal que sobra virar Grão** (regra do documento). Não entrou.
- Os Selos das Casas e os Aliados trabalhando nelas são a Etapa 4.

### Medição (robô, 400 Descidas, tudo no máximo)

Com a Oficina, 37% a 38% de vitória; sem ela, a mesma faixa. O robô faz em média 15 obras por Descida e mesmo assim quase não muda de resultado: ele cai nos guardiões das Profundezas 4 e 5, onde +1 de Espada em algumas cartas pesa pouco na mão dele. Para uma pessoa a Oficina deve valer mais. O registro de uso no aparelho é o que vai dizer.

## 11. Etapa 3 (cartas prontas no motor, esperando a arte): "Sangue Frio e Língua Afiada"

Fonte: `kit/cartas_etapa3.py`. Teste: `teste_etapa3.js`. As 12 cartas já funcionam no motor, mas ficam fora do jogo até a arte chegar (regra do autor).

O que o conjunto resolve (seções 3.3 e 3.5): sobe a curva de custo, para a Escada ter degraus; dá cartas que pagam por Confundir, Ameaçar, Elo, Escada e Guarda; e deixa o jogador agir sobre os dados. Os Vultos do verso são gente das Casas nos bairros.

| Carta | Custo | Tipo | Raridade | Efeito | Vulto do verso |
|---|---|---|---|---|---|
| Isca | 1 | Palavra | comum | +1 Confiança. Se Confundir, +1 de Confuso a mais | Peixeira dos Corwen |
| Punho na Mesa | 1 | Espada | comum | Espada +2. Se Ameaçar, +1 Urgência a mais | Capataz dos Vhalden |
| Mão Firme | 1 | Espada | comum | Espada +1. Role 2 dados a mais | Vespa de Cinza |
| Avanço em Linha | 2 | Espada | comum | Espada +3. +1 de Guarda por carta já jogada no turno (até 3) | Javali do Aterro |
| Palavra Pesada | 2 | Palavra | comum | +2 Urgência. Role 1 dado a mais | Cereira dos Sevrin |
| Meias Verdades | 2 | Palavra | incomum | +2 ícones à escolha. Se Confundir, +2 de Confuso a mais | Escrivão dos Lenmark |
| Golpe Certeiro | 2 | Espada | incomum | Espada +3. Se o alvo está Confuso, o Confuso vale em dobro | Coruja de Fuligem |
| Ultimato | 2 | Espada | incomum | Espada +4. Se Ameaçar, não tira Confiança e a Urgência que sobra vira Valor | Lanceira dos Druvar |
| Elo Final | 2 | Espada | incomum | Espada +3. Com 2 Elos já feitos no turno, +3 | Cão de Guarda Perdido |
| Trato Fechado | 2 | Palavra | incomum | +2 Valor. Ao convencer com ela, +3 Crédito e compre 1 carta | Feitor do Cais |
| Cerco Paciente | 3 | Espada | rara | Espada +5. Nela, cada degrau da Escada vale +2 | Golem de Escora |
| Discurso na Praça | 3 | Palavra | rara | +2 Urgência, +2 Confiança e +2 Valor | Ferreira dos Therion |

Curva de custo das 78 cartas com este conjunto: custo 0, 8; custo 1, 44; custo 2, 22; custo 3, 4 (antes: 8, 41, 15, 2).

**Palavras-chave.** Confundir, Ameaçar, Guarda, Escada e Elo aparecem em negrito e com o mesmo nome em todas as cartas novas. Refazer as 66 cartas antigas com ícones de palavra-chave ficou de fora: é um re-render do kit inteiro e merece decisão própria do autor.

**Medição (robô, 400 Descidas, tudo no máximo):** 37% sem as cartas e 31% com elas. O robô não monta combo: para ele as cartas que dependem de sequência são cartas mais fracas no baralho. É o resultado esperado de um conjunto feito para premiar quem joga a sequência certa, e a medida real vem do registro de uso.

### Etapa 3, complemento: cinco cartas de custo 0 (04/12/2026)

Pedido do autor: "Faltaram cartas de custo 0, e uma hora o jogo vai precisar de cartas de custo 4, 5, 6 e 7. Para o momento preciso de cartas de custo 0. Tu reparou que não existe nenhuma carta de Palavra de custo 0?"

Conferido no kit: havia 8 cartas de custo 0 e só 2 eram de Palavra (Troco Miúdo e Meia Palavra), as duas de oferta; nenhuma no baralho inicial. Entram 5, das quais 3 de Palavra. Total do conjunto: 17 cartas.

| Carta | Custo | Tipo | Raridade | Efeito | Vulto do verso |
|---|---|---|---|---|---|
| Cumprimento | 0 | Palavra | comum | +1 Confiança. Se for a primeira carta do turno, +1 ícone à escolha | Menino de Recados |
| Deixa no Ar | 0 | Palavra | comum | +1 Urgência. A próxima carta do turno faz Elo com qualquer ícone | Aguadeira dos Corwen |
| Carta na Manga | 0 | Palavra | incomum | +2 ícones à escolha. Esgota | Jogador de Dados |
| Empurrão | 0 | Espada | comum | Espada +1. Ganhe 1 de Guarda | Bode de Cinza |
| Provocação | 0 | Espada | incomum | Espada +1. Se Ameaçar, +2 Urgência a mais | Gralha de Fuligem |

Curva das 83 cartas com o conjunto inteiro: custo 0, 13 (5 de Palavra); custo 1, 44; custo 2, 22; custo 3, 4.

**Custos 4 a 7 (para depois).** Hoje o turno tem 3 de energia, e o que passa disso vem do Embalo, da Brasa e de melhorias. Uma carta de custo 4 ou mais só é jogável com energia acumulada ou com descontos (Elo, Leve, Bainha Oleada). Antes de criar essas cartas é preciso decidir de onde vem a energia para elas: energia que cresce ao longo da luta, energia guardada de um turno para o outro, ou cartas que ficam mais baratas a cada turno na mão.

## 12. Energia que cresce e cartas de custo 4 a 7 (05/12/2026)

Decisão do autor: "Energias pros custos mais elevados aumenta a cada turno."

- **A regra.** No 1º turno de cada luta, 3 de energia. A cada turno seguinte, +1, até 7 (`RAMPA` e `energiaDoTurno` em `motor_mesa.js`). Energia que sobra não passa de um turno para o outro. No treino a energia fica em 3, porque as lições contam com esse número. O resumo do turno avisa quando a energia sobe.
- **As cartas.** Antes não havia carta de ação acima de custo 3. Entram 8, duas de cada custo de 4 a 7, em `kit/cartas_custo_alto.py`: Brado da Muralha e Assembleia no Mercado (4), Malho do Mestre-Ferreiro e Promessa Diante de Todos (5), Carga dos Lanceiros e Palavra do Conselho (6), Golpe Decisivo e O Grande Acordo (7). Todas usam efeitos que o motor já tinha (Espada em todos os Vultos, ícones à escolha, compra, dados a mais, Confuso em dobro, Guarda, Crédito ao convencer). Só entram nas ofertas depois que a arte chegar (pedido enviado à sessão de arte em 05/12).
- **Medição (robô, 300 Descidas, tudo no máximo; pouco confiável):** sem a energia crescente, 26%; com ela, 30%. O ganho é pequeno porque a maioria das lutas acaba em 1 ou 2 turnos e, contra chefe, cada carta a mais leva revide.

## 13. O Favor das Casas (05/12/2026)

Decisão do autor: "quero o favor das casas" (resposta à proposta da Oficina permanente, seção 9 do relatório de 05/12).

**A regra.** Toda matéria-prima **ganha** numa Descida, gasta ou não, soma no Favor da Casa dela, para sempre. O câmbio do Mascate não conta. O Favor sobe sozinho, por degraus; não se compra nada. Fica na aba **Casas** do Acampamento, com o retrato e o brasão de cada líder aprovado, e o fim da Descida avisa os degraus novos (`CASAS_FAVOR`, `FAVOR_PONTOS`, `favorNivel` em `legado.js`; `fav` em `descida.js`).

| Degrau | Todas as Casas |
|---|---|
| 1. Conhecido | No Mascate, 1 da matéria-prima da Casa custa 2 de Crédito em vez de 3 |
| 2. Freguês | As obras dessa matéria-prima na Oficina custam 1 a menos (mínimo 1) |

| Casa | 3. Regra da Casa | 4. Selo da Casa |
|---|---|---|
| Therion (Ferro) | Têmpera: a forja Afiada dá +2 de Espada | Começa com o Golpe de Guarda já forjado Afiado |
| Lenmark (Pergaminho) | Letra firme: a redação Clara dá +2 ícones | Começa com a Palavra Mansa já redigida Clara |
| Druvar (Madeira) | Escorar pode ser feito 3 vezes | A Muralha tem +1 de Integridade |
| Vhalden (Grão) | Banquete cura 9 e dá +3 de Vida máxima | Toda luta vencida cura 1 de Vida |
| Corwen (Sal) | Salga: obra nova, 2 de Sal viram 1 de Grão (regra do documento original) | O Rastro de sal vale 2 lutas |
| Sevrin (Cera) | Vigília pode ser feita 3 vezes | +4% de Vultos de Brasa |

**Pontos por degrau.** Uma Descida rende de 3 a 6 de Sal e de Grão, de 6 a 13 de Ferro, de 8 a 15 de Madeira e de Pergaminho, de 5 a 9 de Cera (robô, 200 Descidas sem Legado e 200 com tudo no máximo). Os degraus foram postos para o 1º chegar por volta da 3ª Descida e o Selo por volta da 60ª, em toda Casa: Ferro 25/100/250/500; Pergaminho 35/140/350/700; Madeira 35/130/330/650; Grão e Sal 15/60/150/300; Cera 20/80/200/400.

**Calibragem (robô, 800 Descidas por medida, tudo no máximo).** A primeira versão passava da meta: 39% a 41%. Medindo por partes, o Selo de Druvar (então +1 de Integridade em **todos** os bairros) valia sozinho cerca de 9 pontos, e o de Vhalden (então cura 2 por luta) cerca de 5. O de Druvar ficou só na Muralha, o bairro da Casa, e o de Vhalden caiu para 1. Também saiu o "começa a Descida com 1 de cada matéria-prima" do degrau 1, trocado pelo desconto no câmbio, que amplia opção sem dar poder de saída. Resultado final: sem Favor, 26% a 30%; com o Favor inteiro, 36%. O robô sorteia por conta própria além da semente (a mesma configuração já deu 28% e 34%), então diferenças de 3 pontos não querem dizer nada.

**Fontes da ideia de gênero** (consultadas em 04 e 05/12/2026; as mesmas do relatório de 05/12): Hades na [Wikipedia](https://en.wikipedia.org/wiki/Hades_(video_game)) e a fala de Greg Kasavin na [Game Developer](https://www.gamedeveloper.com/design/how-supergiant-weaves-narrative-rewards-into-i-hades-i-cycle-of-perpetual-death), 13/02/2020; Dead Cells na [Wikipedia](https://en.wikipedia.org/wiki/Dead_Cells) e a fala de Sébastien Bénard no [PlayStation Blog](https://blog.playstation.com/archive/2018/01/25/gorgeous-rogue-lite-action-platformer-dead-cells-is-battling-onto-ps4-this-year/), 25/01/2018.

### 12.1 As 8 cartas entram no jogo (05/12/2026)

A arte chegou (sessão de arte, commit 07b85bc: mão, mesa, versos e leitura). As cartas passaram a sair nas ofertas raras.

**Calibragem (robô, 800 Descidas por medida, tudo no máximo; pouco confiável).** Com as 8 nas ofertas, a vitória foi de 36% para 44–45%. Tirar as 4 de Palavra subiu para 53% (o robô joga mal a Palavra, e sem elas as de Espada saem mais); tirar as 8 voltou a 36%. Baixar o dano das 4 de Espada (+6→+5, +9→+7, +8→+7, +12→+10) não mudou nada (46–47%): a força não está no número da carta, e sim em ter onde gastar a energia que sobrava nos turnos 4 e 5, que é o objetivo da regra. Por isso o dano voltou ao impresso e a compensação foi no inimigo: **os chefes ganham +5 de Vida por Profundeza** (`VIDA_PROF` em `descida.js`; era 0). Medidas: +2, 39%; +3, 41%; +4, 36% e 37%; +5, 36% e 37%; +6, 33%.
