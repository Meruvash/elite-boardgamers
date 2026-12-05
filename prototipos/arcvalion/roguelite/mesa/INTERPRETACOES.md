# Playtest digital do Teste 1 solo: o que foi implementado e o que é interpretação

O jogo de navegador agora segue as regras do jogo de mesa, para servir de playtest (decisão do editor, 03/12/2026).

- **Regras:** `SISTEMA_DO_JOGO.md` (v0.2), "Kit do Teste 1 (solo)" e o "pacote das 4" regras aprovado em 03/12/2026.
- **Cartas:** `kit/cartas.py`, convertido por `mesa/gerar_dados.py` em `mesa/dados_kit.js`. Mudou uma carta em `cartas.py`? Rode o gerador de novo.
- **Motor:** `mesa/motor_mesa.js`. A tela (`mesa/index.html`) e o robô de teste (`mesa/simular_mesa.js`) usam as mesmas funções.

## Implementado como está escrito

- **Preparação:**
  - Celeiro, Mercado, Forja e Muralha em anel, com Integridade 3, Defesa 1 (a Muralha tem Defesa 2) e 2 Bastiões;
  - 8 cartas de Invasão, Relógio de 8 rodadas e reserva de 4 de Cinza;
  - Vida 10, Sentinela com 2 d20, 3 cartas na mão e 7 nas Brumas;
  - mercado de 6 melhorias abertas.
- **A rodada:** Crescimento (Recolher 2, Investir +2 ou Chamar das Brumas e mover 1); Rápidas; Invasão; Lentas; Mercado; Tempo. São 3 ações por rodada, e cada carta só se joga na sua fase (Rápida antes da Invasão, Lenta depois).
- **A tentativa:**
  1. jogue 1 carta e some os ícones dela;
  2. reforce com até 2 cartas da mão, sem gastar ação;
  3. role os d20 da Vigília: 1 a 7 é Espada, 8 a 10 Confiança, 11 a 13 Valor, 14 a 16 Urgência e 17 a 20 Estrela da Manhã.

  O progresso fica de uma rodada para a outra, e trocar de caminho zera. Portão: o Valor só conta com a Urgência cheia. Falhar na Espada tira 1 de Vida, ou 2 contra Ataque 4 ou mais e contra o Rei-Cinza (pacote, regra 4). Falhar na Palavra dá +1 de Suspeita.
- **Alcance:** Aqui, Vizinho ou Qualquer, contado a partir do Distrito do mercador. As Botas de Estrada sobem um passo.
- **Famílias:**
  - a Criatura só se vence pela Espada;
  - a Pessoa aceita os dois caminhos;
  - a Pessoa que chega ao Portão sem ser atendida vira Caído: só Espada, Ataque +1 e o nome de Caído;
  - quem vence um Caído o liberta e ganha 1 Aliado.
- **Vencer um Vulto:** a carta volta para a mão, com +1 de Prestígio e +2 de Esperança pela Palavra ou +1 pela Espada, mais a recompensa do caminho.
- **A Invasão:**
  1. as torres disparam (a Balestra dá 2 de dano e não alcança a Serpe Alada; a Tenda dá +1 na Palavra; a Muralha Reforçada dá +2 de Defesa);
  2. Devastar: a onda do Portão soma o Ataque com o dos Acampados do Distrito, contra a Defesa;
  3. Construir: a onda da Muralha ganha 1 Fortificação;
  4. Explorar: chega 1 Vulto, ou 2 nas 2 últimas rodadas do Relógio;
  5. a estrada anda;
  6. o Rei-Cinza devasta o Distrito com mais Integridade.

  Os efeitos das 4 cartas de Invasão com efeito também valem.
- **Fortificação:** +2 de Vida, +1 de Ataque e +1 ícone (repete o primeiro ícone exigido).
- **Distrito caído:** perde o bônus e as torres e dá +1 de Cinza ao Rei.
- **Derrota:** 3 Distritos caídos, a reserva de Cinza acabou ou o mercador chegou a Vida 0.
- **Brumas vazias:** você sobe na Vigília; primeiro completa a mão até o limite do novo degrau, e o resto do descarte vira as Brumas novas (pacote, regra 1).
- **Fim da rodada:** você escolhe cartas do descarte até ter 4, 5 ou 6 na mão, conforme a Vigília (pacote, regra 2).
- **O Rei-Cinza:**
  - entra quando o Relógio enche ou com 3 de Cinza, e a partir daí o Explorar para (pacote, regra 3);
  - Vida 12, +2 por Cinza e +2 por degrau de Vigília; Ataque 4, +1 por Cinza;
  - Guarda: não pode ser atacado enquanto houver Vulto na estrada ou Acampado;
  - rende-se pela Palavra com Confiança 3, Valor 4 e Urgência 4.
- **Esperança:** a cada 4, revela uma carta de Esperança. Chegar a 12 antes do Relógio encher é a corrida: o Rei-Cinza entra mais fraco.
- **Mercado:**
  - melhorias de 2 a 5 de Crédito: o Espólio vai no encaixe superior, o Preceito no inferior, e o Preceito no verso de uma Criatura vale +1 de Vida;
  - torres de 2 ou 3 de Crédito;
  - recrutar Ofício custa 1 ação e 3 de Crédito no Guardião ou 4 no Vigia-Mor; a carta entra no fundo das Brumas.
- **As 20 cartas de mercador:** cada uma faz o que diz a sua frente em `cartas.py`, e cada melhoria faz o que diz a sua face.
- **Placar:** Prestígio, mais o Crédito dividido por 2, menos a Suspeita acima de 2.

## INTERPRETAÇÃO (o texto deixa dúvida: confirmar com o editor)

1. **Mão inicial:** "3 escolhidas pela Origem" não diz quais são; as 3 são sorteadas.
2. **Reforço na Palavra:** "soma o número de Apoio" foi lido como +1 ou +2 do ícone que faltar (como a Estrela). Um Apoio que fala em dados dá dados extras. "Falhou: sem penalidade" tira a penalidade. "+2 Defesa" protege ao falhar na Espada.
3. **Recompensa da Criatura, "sempre 1 Espólio":** o jogador pega de graça um Espólio aberto no mercado, na fase de Mercado.
4. **Lutar com Pessoa "custa 1 Prestígio":** o custo é cobrado quando ela é vencida pela Espada (+1 por vencer, −1 pelo custo).
5. **Chamar das Brumas:** o Vulto chamado fica Acampado no Distrito do mercador, e depois o mercador pode mover 1 Distrito.
6. **Dano ao mercador no Devastar:** ele toma 1 de Vida se estiver no Distrito e se o Devastar tirar Integridade.
7. **Acampados:** só atacam quando uma onda chega ao Portão daquele Distrito ("atacam em todo Devastar daquele Distrito").
8. **Trégua Armada:** troca o caminho levando o progresso ponto a ponto. A Espada vira ícones na ordem Urgência, Confiança, Valor; os ícones viram Espada.
9. **O Rei-Cinza entra sem Fortificação.** Ganhar a corrida da Esperança tira 1 ícone de cada tipo da rendição.
10. **Cartas de Esperança e ganhos sociais que pedem escolha:** o jogo escolhe o alvo mais ameaçado e avisa qual foi.
11. **Serpe Alada, "ataca qualquer Distrito":** ainda não implementado. Ela devasta o Distrito da onda dela, e só a regra de as torres não a alcançarem vale.
12. **Estrela da Manhã:** uma vez por rodada mostra o próximo Vulto das Brumas (o efeito de Origem do Arauto).
13. **Torres:** o dano da Balestra conta como progresso de Espada no Vulto. Trocar de caminho zera esse dano, como zera o progresso.
14. **Vício: Medo de Insistir na mão:** tira 1 dado de toda tentativa de Palavra enquanto ainda faltar Urgência.

## Fora do Teste 1 (como manda o kit)

Fica fora: Casas e matérias-primas, Clientes de Selo, negociação à mesa, Ardil, Modo Honra, limiares de elementos da Origem, Dívida e Resgate. O estilo Firme está como opção, marcado "em teste".

## Primeiros achados do robô (500 partidas, 03/12/2026; o robô é guloso e joga mal)

- Vence 27 a 28% das partidas, tanto rolando dados quanto no Firme. A simulação antiga em Python, que ignorava o alcance, as torres e o tipo dos ícones, dava 52 a 53%.
- **O alcance pesa muito.** O mercador só anda pelo Chamar das Brumas e pela Investida; com o resto ele fica parado, e as cartas "Aqui" não alcançam o Vulto.
- **O Rei-Cinza pode ficar inofensivo.** Duas Muralhas Reforçadas dão Defesa 5 a um Distrito, contra Ataque 5 do Rei. Sem Vultos chegando, a partida se arrasta. Em 1 de cada 3 partidas o robô não terminou em 30 rodadas.
- Como reproduzir: `node mesa/simular_mesa.js 500 dados`.

## Jornada (roguelite por cima)

A proposta, os números e uma correção no Sino ao Longe estão em `mesa/JORNADA.md`.

## Ritmo roguelite (variante do digital, ligada por padrão)

Monstros desde a 1ª rodada, mão de 5, energia, Combo, alcance livre e carta nova a cada vitória. Proposta e números em `mesa/RITMO.md`. Para jogar o kit sem mudança, escolha "Regras do kit" na tela inicial.

## Misturar Espada e Palavra no mesmo Vulto (04/12/2026)

Pedido do autor: "usar a palavra precisa servir pra algo quando o inimigo já tiver recebido dano: confundir o inimigo, aumentando potencialmente o dano da próxima carta de dano. E usar dano em alguém que já está sendo persuadido pela palavra deve servir para ameaçar, aumentando a urgência do inimigo mas diminuindo a confiança."

Antes, trocar de caminho zerava o progresso. Agora, em Vultos (`MISTURA` em `motor_mesa.js`):

- **Confundir.** Carta de Palavra num Vulto que já tem dano: o dano fica e a Palavra não avança. O Vulto fica Confuso: a próxima carta de Espada nele ganha +1 para cada 2 ícones de Palavra obtidos (fixos e dados, arredondando para cima, mínimo +1). Acumula até +3 e some quando uma Espada o usa.
- **Ameaçar.** Carta de Espada num Vulto que já tem progresso de Palavra: não fere e não zera. Cada 2 de dano que a carta daria viram +1 Urgência (arredondando para cima, mínimo +1), e o Vulto perde 1 Confiança. Se isso completar a Palavra, ele é convencido.
- Nenhuma das duas pune por "não vencer". O Vulto atingido e de pé revida no fim do turno, como sempre.
- Vulto sem progresso nenhum: a carta só define o caminho, como antes. Trégua Armada e Duas Línguas continuam convertendo o progresso.
- **Chefes ficaram na regra antiga** (trocar de caminho zera), porque Koschei, a Baba Yaga e a Audiência dependem dela. Decisão do autor pendente.
- Mesa física: a regra é a mesma, com um marcador "Confuso +N" sobre o Vulto.

## Misturar, segunda versão: sequência e chefes (04/12/2026)

Decisão do autor: "A mecânica do confundir e ameaçar precisa combar: o uso de cartas consecutivas dá benefícios. Confundir apenas 3 e parar aí não dá a sensação que eu quero. Um bom combo de ameaça ou confundir pode deixar a luta até 10% mais fácil. Confundir e ameaçar servem para os chefes, com ressalva do Imortal, que tem que ter regra diferente para preservar a mecânica."

**Confundir em sequência (sem teto).** Cada Confundir no mesmo alvo, no mesmo turno, soma +1 a mais que o anterior (o 2º dá +1 extra, o 3º dá +2 extra). A Espada seguinte gasta todo o Confuso como bônus, e:
- gastou 3 ou mais: **Desnorteado**, o alvo não revida (o Vulto, neste turno; o chefe, esse golpe);
- gastou 5 ou mais: **Atordoado**, você ganha +1 de energia.

**Ameaçar em sequência.** Só a 1ª Ameaça do turno em cada alvo custa 1 de Confiança. Da 2ª em diante, a Urgência que sobra vira Valor (o cadeado já está aberto). Na 3ª: **Apavorado**, o Vulto não ataca, não anda e não revida neste turno; contra chefe, você ganha 2 de Guarda.

**Chefes.** Nos chefes que conversam, Espada e Palavra andam juntas: nenhuma zera a outra. A mistura entra como bônus: Palavra num chefe ferido avança a conversa e também o confunde (1 de Confuso a cada 2 ícones que entraram, arredondando para baixo); Espada num chefe que já ouvia fere e também ameaça (1 de Urgência a cada 2 de dano, arredondando para baixo). A primeira versão de hoje travava o jogador: uma carta de Palavra no chefe fazia toda Espada seguinte só ameaçar, sem ferir. Por isso mudou.

**Koschei, o Imortal.** Os dois caminhos também andam juntos nele, mas ele não se confunde nem se ameaça: quem guardou a morte longe do corpo não tem medo. A regra do ovo fica igual: complete uma trilha de Palavra para a Espada poder derrubá-lo.

**Medição (robô, 400 Descidas, tudo no máximo; o robô é pouco confiável):** sem a mistura, 28% de vitória; com a mistura, 38%. A diferença é de 10 pontos, o teto pedido. Antes de hoje o robô marcava 8% a 13%: ele trocava de caminho no chefe e zerava o próprio progresso. Com os caminhos juntos no chefe isso acabou.

Números em `MISTURA` (`motor_mesa.js`): `desnorteado: 3`, `atordoado: 5`, `sobraViraValor: 2` (a partir da 2ª Ameaça), `apavorado: 3`, `guardaApavorado: 2`.

## Chefes: BATALHA ou AUDIÊNCIA, e a troca com 4 cartas (05/12/2026)

Decisão do autor: "caso alguém queira mudar a opção inicial, que era usar a espada contra o chefe e lutar, e passar a usar a palavra para ter uma audiência, essa pessoa precisa gastar 4 cartas consecutivas. Aí ninguém faz isso sem querer. Só troca de batalha para audiência e de audiência para batalha quem tiver certeza."

Isto substitui o parágrafo **Chefes** da seção anterior.

- A primeira carta jogada num chefe que conversa escolhe o modo: Espada abre a **BATALHA**, Palavra abre a **AUDIÊNCIA**. O modo fica escrito na carta do chefe.
- Na BATALHA, carta de Palavra não avança a conversa: só **Confunde** (a próxima Espada bate mais). Na AUDIÊNCIA, carta de Espada não fere: só **Ameaça** (sobe a Urgência, custa Confiança).
- Para trocar de modo, jogue **4 cartas seguidas do outro tipo** no chefe. As três primeiras Confundem ou Ameaçam como sempre e a carta mostra "troca 1/4, 2/4, 3/4". Na quarta o modo vira e o Confuso acumulado se apaga. Uma carta do tipo do modo atual no meio zera a contagem.
- O progresso do modo antigo (dano ou barras) fica guardado: quem volta não recomeça do zero.
- **O Imortal** é a exceção: nele Espada e Palavra andam juntas, sem modo e sem mistura, porque a mecânica dele depende das duas.
- Vultos comuns e Elites não mudam.

Causa do "não funciona no chefe" (achado em 05/12): a carta do chefe não mostrava o aviso de Confunde/Ameaça antes de jogar nem a etiqueta CONFUSO, e pela regra antiga a confusão no chefe valia metade e muitas vezes arredondava para zero. Agora a carta do chefe mostra o modo, o aviso e a etiqueta.

Medição (robô, 400 Descidas, tudo no máximo; pouco confiável): 27%. O robô não sabe trocar de modo de propósito; a leitura real é do jogador.

## Rendição pelo medo: a Ameaça também pode convencer (05/12/2026)

Decisão do autor: "a ameaça no jogo tem que ter uma possibilidade de convencer o inimigo e fazer tipo uma vitória pelas cartas de palavra usando as cartas vermelhas de ameaça. A chance tem que ser pequena, mas tem que existir."

- Toda Ameaça que não fecha o acordo rola uma chance de **Rendição pelo medo**: 3% na 1ª Ameaça do turno naquele alvo, 6% na 2ª seguida, 9% na 3ª, até 12%. Se a Urgência já estava cheia antes do golpe, +2%.
- Rendeu: as três barras enchem e conta como convencido pela Palavra. O Vulto vira Aliado e deixa a carta, com Prestígio, Esperança e ganho social, como numa conversa bem-sucedida.
- Chefe na Audiência: um terço da chance, até 4%. Rendido, conta como convencido na Audiência. **O Rei-Cinza e Koschei nunca se rendem** (o Rei-Cinza é o fim da Descida; em Koschei, Espada e Palavra andam juntas, sem Ameaça).
- A prévia da carta mostra a chance ("· 6% de render") antes de jogar, e o aviso da jogada diz "Rendeu-se!".
- No tutorial o sorteio fica desligado, para a lição roteirizada não mudar; a lição de Misturar explica a regra numa frase.
- Na mesa física: role 1d20 depois da Ameaça; rende com 1 (5%), ou com 1 a 2 a partir da 2ª Ameaça seguida no mesmo alvo (proposta para a sessão de arte; a chance exata do digital não cabe num d20).

Medição (robô, 800 Descidas, tudo no máximo; pouco confiável): com 4% por Ameaça e teto de 15%, 38% a 39%; baixei para 3% e teto de 12%: 34% a 37%.

### Rendição, revisão do autor (05/12/2026)

"A chance do inimigo render, caso ele seja um vulto, pode ser de 20%. Os chefes, é melhor que não tenha rendição." Agora: toda Ameaça num Vulto que não fecha o acordo tem 20% de rendição, sempre igual (sem escalar com a sequência). Chefes nunca se rendem. Medição (robô, 800 Descidas, tudo no máximo): 34% e 35%.
