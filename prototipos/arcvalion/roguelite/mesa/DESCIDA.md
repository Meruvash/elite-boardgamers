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

## Chefes sorteados por dificuldade (pedido do autor, 04/12/2026)
- **Sorteio:** a cada partida, o guardião de cada Profundeza é sorteado entre os chefes da dificuldade dela, com a semente da partida (a mesma semente dá os mesmos chefes):
  - Profundeza 1: dificuldade 1;
  - Profundeza 2: dificuldade 2;
  - Profundeza 3: dificuldade 3.
- **Rei-Cinza:** fica fora do sorteio. É sempre a luta final, logo depois do guardião da Profundeza 3, e mantém Vida 20, Ataque 4 e Palavra C3 V4 U4.
- **Na mesa física:** embaralhe os chefes de cada dificuldade e tire um por Profundeza.

| Dificuldade | Chefe | Vida/Ataque | Palavra | Regra |
| --- | --- | --- | --- | --- |
| 1 | A Carpideira da Névoa | 13/3 | C2 V2 U3 | Lamento: com Vulto na estrada, recupera 2 de Vida por turno |
| 1 | A Senhora do Meio-Dia | 12/3 | C2 V1 U3 | Pergunta do meio-dia: encerrar o turno com ação sobrando custa 2 de Vida |
| 2 | O Barqueiro sem Rosto | 17/4 | C3 V3 U3 | Pedágio: 1 Crédito por turno; sem Crédito, 1 de Vida |
| 2 | O Vodianói | 18/4 | não negocia | Afoga: quando ataca, se você não ganhou Defesa no turno, −2 de Vida a mais |
| 3 | Twrch Trwyth, o Javali-Rei | 22/5 | não negocia | Fuga: na 1ª vez que chega à metade da Vida, sai da mesa por 1 turno e deixa 2 Javalis (4 de Vida, 2 de Ataque, só Espada) |
| 3 | O Zmei de Três Cabeças | 21/2 ×3 | não negocia | Três cabeças: ataca 3 vezes; a cada 7 de dano sofrido, perde uma cabeça |
| 3 | O Nuckelavee | 20/4 | não negocia | Bafo negro: −2 de Vida no fim de todo turno, e a Defesa não segura |

- **Chefes que não negociam:** só caem pela Espada. O jogo não deixa jogar Palavra neles, e não há Audiência.
- **Audiência da Senhora do Meio-Dia:** ganhou roteiro próprio (`audiencia.js`). Resistência 5. Convertida, dá +2 de Vida máxima pelo resto da Descida.
- **Câmara no mapa da Névoa:** a câmara do chefe troca conforme o sorteio (campo `sala`).
- **Medição** (simulador, robô): sem Legado, 2% de Descidas completas (3 de 150); com o Legado completo, 68% (41 de 60). Sempre 4 lutas de chefe até o fim.
