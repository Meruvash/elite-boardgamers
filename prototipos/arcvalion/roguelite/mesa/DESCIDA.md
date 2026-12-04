# A Descida (o roguelite do Arcvalion)

**Status: proposta do editor (03/12/2026), em teste.** O modelo de progressão é o do Slay the Spire: um mapa com caminhos que se cruzam, lutas, elite, loja, descanso, eventos e um chefe ao fim. Tema e regras são do Arcvalion. Código: `descida.js`; as lutas são encontros do `motor_mesa.js`.

## História

Toda noite, Vultos sobem das masmorras sob Valderren. O mercador desce para desvendar a Névoa. São três Profundezas, e cada uma tem um guardião ligado ao lugar:

| Profundeza | Guardião | Regra do guardião |
|---|---|---|
| 1. As Criptas sob Valderren | A Carpideira da Névoa | Lamento: enquanto houver Vulto na estrada, ela recupera 2 de Vida por turno |
| 2. O Rio de Cinza | O Barqueiro sem Rosto | Pedágio: a cada turno cobra 1 Crédito; sem Crédito, cobra 1 de Vida |
| 3. O Coração da Névoa | O Rei-Cinza | Devasta o Distrito mais forte a cada 2 turnos |

Cada Profundeza abre com um texto de introdução e mostra quem espera no fundo. Cada guardião tem uma fala de entrada e um texto de vitória, e o da Profundeza 3 encerra a história.

## O mapa

São 7 andares por Profundeza, descendo. Cada sala liga a 1 ou 2 salas do andar de baixo. Tipos de sala:
- **Luta:** 3 ou 4 ondas de Vultos. Prêmio: 3 de Crédito e 1 de 3 cartas.
- **Elite** (a partir do andar 3): os Vultos têm +1 de Fortificação. Prêmio: 6 de Crédito, carta melhor e um baú.
- **Mascate:** cartas por raridade (comum 3, incomum 5, rara 8 de Crédito), melhorias, ou tirar 1 carta por 4.
- **Santuário:** descansar (+4 de Vida) ou forjar (1 de 3 melhorias de graça). O penúltimo andar é sempre um Santuário.
- **Baú:** 1 de 3 Espólios para encaixar numa carta.
- **Mistério:** 6 eventos com história e uma escolha cada, como lanterna, eco, inscrições, o mercador que não envelhece, a pedra fria ou o poço.
- **Chefe:** 3 ondas de Vultos e, depois, o guardião. Vencê-lo restaura toda a Vida e dá uma carta rara.

## O que fica com você

O baralho, as melhorias, o Crédito e a Vida (16 no máximo) passam de uma sala para a outra.

**A raridade das cartas oferecidas sobe com a profundidade:**
- **Comum:** as do baralho inicial.
- **Incomum:** as do Guardião.
- **Rara:** as do Vigia-Mor.

**Na luta da Descida:**
- Não há Relógio.
- A luta acaba quando as ondas acabam e a estrada fica limpa, ou quando o chefe cai.
- Cada Distrito que cai custa 3 de Vida, e a Descida acaba com a Vida em 0.

## Regras do digital que mudaram junto (03/12/2026)

- **Nenhuma carta inútil.** Carroças em Barricada, Escudo da Muralha e Bolsa de Viagem agora também causam dano (Espada), e a Trégua Armada virou Palavra. O Vício saiu do baralho inicial, e no lugar dele entrou um 2º Golpe de Guarda. A carta impressa ainda mostra o texto antigo; a tela mostra o novo.
- **Fim do turno como no Slay the Spire:** a mão inteira vai para o descarte e você compra 5. Antes, a mão ficava e podia travar com 5 cartas que não serviam.
- **Golpe que avança sem vencer não custa Vida.** Só custa Vida o golpe fraco, com 3 ou menos de Espada.

## Teste com o robô (necessário para calibrar)

Antes desses ajustes, as Descidas do robô morriam quase todas nas Criptas. O que drenava a Vida era a penalidade de falha a cada golpe.

**Agora:**
- **Descida:** o robô completa as 3 Profundezas em 44% das vezes (200 Descidas). Ele joga mal; quem decide é o editor jogando.
- **Partida rápida:** passou a usar o nível Normal; o robô vence 65%.

Comando: `node mesa/simular_descida.js 200`.

## Chefes definitivos e Elites (aprovados pelo autor, 04/12/2026)
- **Sorteio:** a cada partida, o guardião de cada Profundeza é sorteado entre os chefes da dificuldade dela, com a semente da partida (a mesma semente dá os mesmos chefes):
  - Profundeza 1: dificuldade 1;
  - Profundeza 2: dificuldade 2;
  - Profundeza 3: dificuldade 3.
- **Na mesa física:** separe os chefes por dificuldade, embaralhe cada monte e tire um por Profundeza. Faça o mesmo com as Elites das Profundezas 2 e 3.
- **Todo chefe é humanoide de lenda e tem Palavra:** pode cair pela Espada ou ser convencido na Audiência.
- **Rei-Cinza:** fica fora do sorteio e mantém Vida 20, Ataque 4 e Palavra C3 V4 U4. É a luta final, logo depois do guardião da Profundeza 3.

| Dificuldade | Chefe | Vida/Ataque | Palavra | Regra |
| --- | --- | --- | --- | --- |
| 1 | A Carpideira da Névoa | 13/3 | C2 V2 U3 | Lamento: com Vulto na estrada, recupera 2 de Vida por turno |
| 1 | A Senhora do Meio-Dia | 12/3 | C2 V1 U3 | Pergunta do meio-dia: encerrar o turno com ação sobrando custa 2 de Vida |
| 2 | O Barqueiro sem Rosto | 17/4 | C3 V3 U3 | Pedágio: 1 Crédito por turno; sem Crédito, 1 de Vida |
| 2 | A Baba Yaga | 16/4 | C3 V3 U2 | Tarefa: quando ataca, −2 de Ataque se você jogou carta de Palavra no turno; +2 se não jogou |
| 3 | O Cavaleiro Verde | 22/4 | C4 V3 U4 | Golpe por golpe: se você tira 6 ou mais de Vida dele num turno, o próximo ataque dele tem +3 |
| 3 | Koschei, o Imortal | 20/4 | C3 V4 U4 | A morte no ovo: pela Espada, a Vida dele não cai abaixo de 1 até você completar uma trilha de Palavra nele |
| 3 | Arawn, Rei do Outro Mundo | 21/4 | C4 V4 U3 | A matilha: no começo do turno, sem Cão Branco na estrada, entra um (Vida 3, Ataque 2, só Espada) |

- **Elites:** as criaturas de lenda não negociam (sem Palavra, só Espada). Guardam as salas de elite:
  - Profundeza 1: a elite antiga (Vultos com +1 de Fortificação);
  - Profundeza 2: o Vodianói;
  - Profundeza 3: um sorteado entre Twrch Trwyth, Zmei e Nuckelavee.
  - A Elite entra depois de 2 ondas de Vultos. O prêmio não muda: carta melhor, um baú e 6 de Crédito.

| Profundeza | Elite | Vida/Ataque | Regra |
| --- | --- | --- | --- |
| 2 | O Vodianói | 13/3 | Afoga: quando ele ataca, sem Defesa ganha no turno, −2 de Vida a mais |
| 3 | Twrch Trwyth | 16/4 | Fuga: com metade da Vida perdida, sai da mesa por 1 turno e deixa 2 Javalis (4/2) |
| 3 | O Zmei de Três Cabeças | 15/2 ×3 | Três cabeças: ataca 3 vezes; perde uma cabeça a cada 5 de dano |
| 3 | O Nuckelavee | 14/3 | Bafo negro: −2 de Vida em todo turno, a Defesa não segura |

- **Poderes ligados à lenda** (escolha do autor, 04/12/2026). No novelo, a grade não tem "2 salas vizinhas" fixas: ele revela as salas que você pode alcançar nos 2 andares abaixo, a cada passo.
- **Audiência:** todo chefe tem roteiro próprio em `audiencia.js` (3 objeções, reações, conversão e recusa). Convertido, cada um dá um poder pelo resto da Descida:

| Chefe | Resistência | Poder como Aliado |
| --- | --- | --- |
| Carpideira | 5 | cada Pessoa convencida dá +1 Aliado a mais |
| Senhora do Meio-Dia | 5 | +2 de Vida máxima |
| Barqueiro | 6 | 3 passos no mapa sem gastar Óleo |
| Baba Yaga | 6 | o novelo: na próxima Profundeza, a cada passo, as salas alcançáveis dos 2 andares de baixo aparecem sem névoa |
| Cavaleiro Verde | 7 | o cinto verde: 1 vez por luta, o golpe que te deixaria com 0 de Vida te deixa com 1 |
| Koschei | 7 | o ovo guardado: na próxima luta, a sua Vida não cai abaixo de 1 até o fim do 2º turno |
| Arawn | 7 | o Cão Branco: no início de cada luta, 2 de dano no Vulto mais à frente |
| Rei-Cinza | 8 | a Descida termina em vitória pela Palavra |

- **Leitura nossa de uma regra:** o chefe ataca a cada 2 turnos. Por isso o +3 do Cavaleiro Verde vale para o **próximo ataque** dele depois de um turno com 6 ou mais de dano, e não só para o turno seguinte (senão a regra sumiria em metade das vezes).
- **Medição** (simulador, robô, 200 Descidas; o robô responde a Audiência com nota 1 em cada objeção):
  - sem Legado, 4% de Descidas completas; com metade do Legado, 33%;
  - com o Legado completo, 80% (300 Descidas, já com o mapa novo e os poderes ligados à lenda).
  - Os chefes que mais derrubam sem Legado são Arawn (70% das lutas contra ele) e Koschei (50%). Com o Legado completo, 7% e 12%.

## Chefes mais fortes e 5 Profundezas (pedido do autor, 04/12/2026)
O retorno do playtest: os chefes estavam fracos e 3 Profundezas eram pouco. Pesquisamos os chefes do Slay the Spire (fontes e datas na conversa de 04/12/2026: The Guardian, Slime Boss, Hexaghost, Bronze Automaton, Awakened One, Time Eater e Corrupt Heart). Usamos só as ideias de gênero: revide, segunda fase, cura, golpe anunciado, roubo de carta, teto de dano por turno e dano por carta jogada.

**Para todo chefe e toda Elite:**
- ataca todo turno (antes, a cada 2);
- revida: se você acerta pela Espada e ele fica de pé, no fim do turno ele bate em você com o Ataque menos 1;
- entra depois de 2 ondas de Vultos (antes, 3).

**5 Profundezas:**

| Profundeza | Nome | Chefe sorteado | Elite |
| --- | --- | --- | --- |
| 1 | As Criptas sob Valderren | dificuldade 1 | Vultos fortificados |
| 2 | O Rio de Cinza | dificuldade 2 | Vodianói |
| 3 | Os Salões Afundados | o outro de dificuldade 2 | criatura de dificuldade 3 |
| 4 | A Floresta sem Sol | dificuldade 3 | criatura de dificuldade 3 |
| 5 | O Coração da Névoa (nível Pesadelo) | o Rei-Cinza | criatura de dificuldade 3 |

Na mesa física: o chefe não se repete na mesma Descida; as Elites também não, enquanto houver outras no monte.

**A mecânica nova de cada chefe:**

| Chefe | Mecânica nova | Inspiração de gênero |
| --- | --- | --- |
| Carpideira | Pranto: na metade da Vida, recupera 4 e chama 2 Vultos | o Slime que se divide |
| Senhora do Meio-Dia | Sol a pino: a cada 3 turnos ataca em dobro; no turno seguinte, descansa | o golpe carregado anunciado |
| Barqueiro | Moeda na boca: no começo de cada turno leva 1 carta da sua mão para o barco; todas voltam quando ele cai | os orbes que roubam carta |
| Baba Yaga | O caldeirão: na metade da Vida, recupera 6; depois, recupera 2 a cada turno sem carta de Palavra | cura no meio da luta |
| Cavaleiro Verde | A cabeça volta: na primeira vez que cai, se levanta com metade da Vida | a segunda forma |
| Koschei | Imortal: não perde mais de 8 de Vida por turno | o teto de dano por turno |
| Arawn | A caçada: os Cães Brancos na estrada ganham +1 de Ataque a cada turno | crescer com o tempo |
| Rei-Cinza | 3 fases: ao cair, renasce com 16 de Vida e +1 de Ataque; na metade dessa vida, arde: cada carta jogada custa 1 de Vida e ele não perde mais de 8 por turno | segunda forma, dano por carta e teto de dano |

**Acampamento ampliado** (a Descida rende mais Memórias): Coração Endurecido vai a 8 níveis (88, 115, 145); Escudo Velho ganha o 3º nível (85); Primeira Faísca ganha o 3º nível (95). Tudo somado: 1.206 Memórias, cerca de 13 a 15 Descidas.

**Medição (robô, 300 Descidas; o robô joga pior que uma pessoa):**

| Situação | Descidas completas | Memórias por Descida |
| --- | --- | --- |
| Sem Legado | 0% | cerca de 41 |
| Metade do Legado | 1% a 2% | cerca de 86 |
| Legado completo | cerca de 42% | cerca de 188 |

Onde o robô com o Legado completo mais cai: chefe da Profundeza 4 e o Rei-Cinza.

## Ajuste para a meta de 35% (diretriz do autor, 04/12/2026)
- **A meta:** com o Legado completo, perto de 35% de Descidas completas (detalhes em LEGADO.md).
- **Ondas antes do chefe e da Elite:** voltaram a ser 3. Antes do Rei-Cinza, na Profundeza 5, são 4.
- **A Ira fica mais rápida no fundo:** nas Profundezas 4 e 5, chefes e Elites ganham +1 de Ataque todo turno; nas Profundezas 1 a 3, a cada 2 turnos.
- **O Elo:** a carta com elo só brilha em verde na mão, sem texto (pedido do autor).

**Medição (600 Descidas, Legado completo):** 36%. Com metade do Legado, cerca de 4%; sem Legado, cerca de 0%.

## O chefe SEMPRE bate: a prova de falha (04/12/2026)
O autor chegou várias vezes à Carpideira e a outros chefes, e eles não batiam. A investigação achou três causas no código:
1. **O chefe só entrava na mesa quando as ondas de Vultos acabavam.** Até lá, ele não existia na luta.
2. **A Guarda absorvia o golpe inteiro.** O Escudo Velho mais as cartas de Defesa zeravam o ataque 3 da Carpideira.
3. **O chefe batia no bairro OU no mercador, nunca nos dois.** E a tela de fim de turno juntava o golpe do chefe na cidade com o dos Vultos.

**As regras agora (chefes e Elites da Descida):**
- O chefe (ou a Elite) está na mesa **desde o 1º turno**. As ondas de Vultos vêm junto.
- O chefe continua com Guarda: só pode ser atacado sem Vultos na estrada.
- **Todo turno**, no fim do turno, ele ataca a **cidade** (o bairro mais forte, contra a Defesa do bairro) **e ataca você**. O Zmei bate em você uma vez por cabeça.
- **A Guarda segura no máximo a metade** do golpe do chefe. Contra o revide dos Vultos, ela continua segurando tudo.
- A Senhora do Meio-Dia **não descansa** mais depois do sol a pino.
- **A única exceção** é o Twrch Trwyth no turno em que foge pelas terras (é Elite, e a tela avisa).

**As travas:**
- **No motor:** se, no fim do turno, o chefe estiver na mesa e não tiver batido em você, ele bate de qualquer jeito.
- **Teste automático (`node teste_chefes.js`):** os 8 chefes, sem Legado e com o Escudo Velho no máximo, mais as 4 Elites, passam 4 turnos. O teste confere que o chefe está na mesa no 1º turno, bate em você em todo turno (pelo menos metade do Ataque), ataca a cidade e que a sua Vida cai.
  - A versão anterior do jogo **falha nos 20 casos**; a atual passa em todos.
- **Na publicação:** o `publicar_site.py` roda esse teste antes e **cancela a publicação** se algum chefe deixar de bater.
- **Versão na tela inicial:** o número da versão aparece embaixo dos botões, para conferir que o celular não guardou uma versão antiga.

**Teste no navegador** (mapa → sala do chefe → Lutar → passar o turno sem jogar), com 40 de Vida, nos 7 chefes sorteáveis:
- Carpideira: 40 → 37 → 33 → 25.
- Baba Yaga: 40 → 31 → 21 → 11.
- Senhora do Meio-Dia: 40 → 35 → 29 → 12.
- Em todos os turnos, a tela de fim de turno mostra "atacou a cidade" e "atacou você".


## O chefe não batia nem revidava: segunda investigação (04/12/2026)
O autor voltou a relatar o chefe parado e sem revidar, mesmo depois da correção anterior. Desta vez o teste JOGA cartas no chefe, em vez de só passar turnos. Foram duas causas:
1. **O revide do chefe saía com 0 de dano para quem tinha Guarda.** O revide usava a regra dos Vultos, em que a Guarda segura tudo. Com o Escudo Velho do Acampamento, o chefe "revidava" 0.
2. **O celular continuava rodando uma versão antiga.** O jogo só conferia se havia versão nova ao carregar a página, e o Safari do iPhone mantém a aba viva por dias. Quem deixou a aba aberta seguiu jogando o código antigo, sem as correções.

**O que mudou:**
- **Revide do chefe:** sempre que você acerta o chefe (Espada ou Palavra) e ele fica de pé, ele revida no fim do turno com o Ataque inteiro. A Guarda segura no máximo a metade, e o golpe nunca é 0.
- **Trava do revide no motor:** se o chefe foi acertado e, por qualquer motivo, o revide não aconteceu, o motor força o revide.
- **Audiência recusada:** o chefe bate na hora (já era assim; agora o teste confere).
- **Na carta do chefe:** aparece "REVIDA −N" assim que você acerta. A faixa dele diz "bate em você e na cidade todo turno".
- **Versão:** o jogo confere a versão ao carregar, toda vez que a aba volta a aparecer e a cada 3 minutos.
  - Fora de uma Descida, ele pula sozinho para a versão nova.
  - No meio de uma Descida, mostra uma faixa verde: "Saiu uma versão nova do jogo. Toque aqui para atualizar".

**Teste novo (`node teste_chefes_jogando.js`):** 25 sementes × 12 chefes e Elites × 2 Legados (sem nada e com o Escudo Velho no máximo), com o robô jogando cartas no chefe. Confere 2.992 fins de turno:
- o chefe bateu no mercador e a Vida caiu;
- se foi acertado e ficou de pé, revidou e o revide tirou Vida;
- se recusou a Audiência, bateu.

Antes da correção, o teste achava 503 falhas; agora, nenhuma. A publicação roda os dois testes e é cancelada se qualquer um falhar.

**No navegador, jogando cartas** (Carpideira, Barqueiro e Koschei em 844 px; Carpideira em 600 px): em todos os turnos a tela de fim de turno mostrou "atacou você" e "atacou a cidade", e "revidou" em todo turno em que o chefe foi acertado.

## O chefe bate NA TELA, revida na hora e tem mais Vida (04/12/2026)
O autor explicou o que faltava: não havia animação do chefe batendo, o revide não aparecia na hora ("ele fica parado apanhando até morrer") e a Vida do chefe era baixa ("morre como um monstro normal"). O golpe existia no motor, mas só aparecia como uma linha de texto no resumo do fim do turno.

**Revide na hora:**
- Toda carta que acerta o chefe ou a Elite (Espada ou Palavra) e não o derruba leva um golpe de volta **imediatamente**: 1 de Vida (+1 na Densidade 2 ou mais).
- A carta do chefe mostra o selo "REVIDA −1 NA HORA".
- O revide no fim do turno deixou de existir na Descida. Na partida rápida, o Rei-Cinza continua revidando no fim do turno.

**A animação do golpe** (no revide e no ataque de todo fim de turno):
- A carta do chefe avança no meio da tela, com um corte vermelho.
- A tela treme, toca o som do golpe e aparece "−N de Vida" grande, com "revida!" ou "ataca você!".
- Dura cerca de 1,2 segundo; tocar na tela pula.
- No fim do turno, a animação vem antes do resumo.
- Com "reduzir movimento" ligado no aparelho, aparece parada.

**Vida:**
- Chefes: ×1,5. Carpideira 20, Senhora 18, Barqueiro 26, Baba Yaga 24, Cavaleiro Verde 33, Koschei 30, Arawn 32.
- Elites: ×1,25.
- A Palavra dos chefes sobe 50% (a Carpideira pede 3, 3 e 5).
- O Rei-Cinza fica com 20, porque as 3 fases já multiplicam a Vida dele.
- As regras que dependem da Vida acompanham em proporção: Pranto e Caldeirão curam 30% da Vida, o Imortal limita o dano a 30% por turno, o Cavaleiro se irrita com 25% e o Zmei perde uma cabeça a cada terço.
- A carta impressa traz os números da mesa física. O número grande na carta, a faixa do chefe e a tela da sala mostram os números do digital.

**Para a luta mais longa não ficar impossível:**
- A Ira passou a +1 de Ataque a cada 3 turnos.
- O chefe traz 1 onda de Vultos a mais, além das 2 iniciais.

**Testes:**
- `teste_chefes_jogando.js` agora confere o revide na mesma jogada: 11.400 cartas acertaram chefes sem derrubar, e todas levaram o revide com dano.
- No navegador (844 e 600 px), a animação apareceu no revide e no fim do turno, e a Vida caiu nas duas.

**Medição rápida do robô (o autor avisou que o robô joga mal; o teste dele decide):**
- Sem nada no Acampamento, passa do 1º chefe em pouco mais da metade das vezes.
- Com tudo no máximo, completa cerca de 7% das Descidas. Antes desta mudança eram cerca de 19%, contra o teto de 40%.
- Se o autor achar duro demais no fim, a primeira alavanca é a Ira.
