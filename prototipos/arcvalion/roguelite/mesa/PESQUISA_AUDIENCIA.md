# A Audiência (vencer o chefe pela Palavra) e o Contra-ataque dos Vultos

Pesquisa e plano de 04/12/2026, pedidos pelo editor. Todas as fontes foram consultadas em 04/12/2026.

## O pedido
1. **Vencer o chefe pela Palavra.** Hoje a Palavra contra o chefe é só encher a trilha de ícones, e isso não agradou. A ideia original do jogo:
   - convencer o inimigo a passar para o nosso lado;
   - acumular **Aliados** (antes "pontos de luz", depois "almas");
   - cada Aliado vale 1 voto na **votação**;
   - na votação, o jogador **responde falando** às perguntas e objeções do chefe, que vêm de roteiros ligados à história;
   - no multijogador, os outros jogadores votam se ele convenceu;
   - no solo, contam os votos dos Aliados mais a avaliação da resposta dada.
2. **Retaliação.** Os inimigos precisam atacar o próprio jogador, não só a cidade, para haver risco de verdade.

## O que já existe no projeto
- `../PESQUISA_E_PLANO.md` (03/12/2026), seção "o Discurso":
  - no multijogador, o jogador fala e os outros votam;
  - no solo, o jogo transcreve e uma IA avalia.

  A inspiração é só a mecânica de conversar e votar das reuniões de Among Us.
- `../../SISTEMA_DO_JOGO.md`: convencer uma Pessoa pela Palavra, ou libertar um Caído pela Espada, dá 1 Aliado.
- **No motor digital** (`motor_mesa.js`): o Aliado já é contado (`P.aliados`), mas zera a cada luta e não aparece na tela.
- **Chefes:** os da Descida já têm a sua Palavra (Carpideira C2 V2 U3, Barqueiro C3 V3 U3, Rei-Cinza C3 V4 U4) e uma fala.

## O que pesquisamos

### Jogos que fazem algo parecido
- **Suck Up!** (Proxima): o jogador convence personagens de IA **falando no microfone** (ou digitando).
  - Elogiado pela ideia da voz.
  - Criticado pelo microfone sensível demais e por reconhecimento de voz que falha.

  Lição: precisa sempre de alternativa por texto, e o microfone não pode punir ruído.

  Fontes: [Steam](https://store.steampowered.com/app/2726370/Suck_Up/), [Know Your Meme](https://amp.knowyourmeme.com/memes/subcultures/suck-up), [itch.io](https://itch.io/post/5408050).
- **Griftlands** (Klei): a **negociação é uma batalha de cartas própria**.
  - O adversário tem "Resolve", que funciona como a vida da negociação.
  - Os argumentos ficam em volta do argumento central.
  - O adversário mostra a próxima ação.

  Lição: convencer pode ser tão tenso quanto lutar, com regras próprias. Usamos só a ideia de gênero.

  Fontes: [GameSkinny](https://www.gameskinny.com/tips/griftlands-what-are-negotiations-and-how-do-they-work/), [Wikipedia](https://en.wikipedia.org/wiki/Griftlands), [PC Gamer](https://pcgamer.com/griftlands-review).
- **Among Us** (Innersloth): primeiro há uma discussão com tempo marcado, depois a votação com tempo marcado. Vence quem tem mais votos; é possível pular, e o empate não elimina ninguém. No fim, o jogo mostra a contagem.

  Lição: tempo curto para falar e votar, e o placar mostrado no fim.

  Fontes: [Among Us Wiki, Ejection](https://among-us.fandom.com/wiki/Ejection), [Gamepressure](https://www.gamepressure.com/among-us/emergency-meeting/z4da96).
- **Slay the Spire** (Mega Crit): cada inimigo mostra um ícone com a próxima ação, a "intenção".
  - Segundo os desenvolvedores, foi isso que fez o jogo funcionar.
  - O PC Gamer premiou o design pela transparência, que dá certeza no meio do sorteio.
  - Ressalva de um jogador: só funciona se o inimigo bater forte de verdade.

  Fontes: [PC Gamer, Best Design 2019](https://www.pcgamer.com/best-design-2019-slay-the-spire), [LessWrong, resenha](https://www.lesswrong.com/posts/MEimkSwwuRgiPaZaY/review-slay-the-spire), [itch.io](https://itch.io/post/6219799).

### Como ouvir a voz no iPhone
- **Reconhecimento de voz do Safari** (`webkitSpeechRecognition`):
  - Existe no iOS desde a versão 14.5, com suporte **parcial**.
  - Precisa da Siri ligada e não funciona em app instalado na tela inicial.
  - Há relatos de o botão não fazer nada ou a permissão não aparecer.
  - É gratuito, e o áudio vai para a Apple.

  Fontes: [caniuse](https://caniuse.com/speech-recognition), [fórum Apple](https://developer.apple.com/forums/thread/775699), [WebKit bug 225298](https://bugs.webkit.org/show_bug.cgi?id=225298), [relato](https://www.technetexperts.com/ios-safari-speechrecognition-not-working/amp/).
- **Gravar e transcrever no servidor:** o site já tem um servidor na Cloudflare (`worker/`, em `api.eliteboardgamers.com.br`).
  - A Cloudflare tem o Whisper (transcrição) a cerca de **US$ 0,0005 por minuto de áudio**.
  - Tem também modelos de texto, que poderiam avaliar a resposta.
  - O plano gratuito dá 10 mil "Neurons" por dia.

  Fontes: [Whisper large v3 turbo](https://developers.cloudflare.com/workers-ai/models/whisper-large-v3-turbo), [preços do Workers AI](https://developers.cloudflare.com/workers-ai/platform/pricing/).
- **A voz do chefe:** as falas do chefe podem ser gravadas uma vez com a ElevenLabs, já ligada ao projeto e reservada para voz. Cada fala vira um mp3 fixo, sem custo a cada partida.

## A proposta

### 1. Aliados de verdade na Descida
- Cada Pessoa convencida pela Palavra, ou Caído libertado, dá **+1 Aliado**. Os Aliados **ficam** de uma luta para a outra e aparecem na barra, ao lado da Vida e do Crédito.
- Fontes extras de Aliados: eventos, a Fenda (rara) e o chefe convertido (ver abaixo).

### 2. A Audiência: vencer o chefe pela Palavra
1. **Abrir a Audiência.** Quando a trilha de Palavra do chefe se completa com as cartas, ele não cai na hora: ele **aceita ouvir**, e a Audiência começa.
2. **Três objeções.** O chefe faz 3 perguntas ou objeções, uma de Confiança, uma de Valor e uma de Urgência, escritas para a história dele. Por exemplo, a Carpideira:
   - Confiança: "Todos que vieram antes prometeram voltar. Por que eu acreditaria em você?"
   - Valor: "O que você me dá em troca do meu luto?"
   - Urgência: "Por que agora, se eu tenho a eternidade para chorar?"

   O texto aparece na tela e, quando a voz estiver gravada, também é falado.
3. **A resposta.** Você responde **falando** (botão "Falar", 30 segundos), ou **digitando**, se o microfone falhar ou se você preferir. A transcrição aparece para você conferir antes de enviar.
4. **A nota.** Cada resposta vale **0, 1 ou 2 votos**:
   - 0: não responde à objeção;
   - 1: responde à objeção;
   - 2: responde e toca no que importa para aquele chefe.
5. **A votação.**
   - Votos = **Aliados + notas das 3 respostas**.
   - Cada chefe tem uma **Resistência**, o número de votos necessário: Carpideira 5, Barqueiro 6, Rei-Cinza 8. Os números são para calibrar jogando.
   - A contagem aparece no fim, voto a voto, como na reunião de Among Us.
6. **Se convenceu:** o chefe **vira seu Aliado**. A luta acaba em vitória, e ele dá um poder fixo para o resto da Descida. Exemplo: a Carpideira convertida faz cada Pessoa da estrada começar com +1 de Confiança.
7. **Se não convenceu:** o chefe recusa. Você toma o ataque dele em Vida, a trilha de Palavra volta à metade, e você pode tentar de novo ou partir para a Espada.

**Como a nota é dada no solo (em duas etapas):**
- **Etapa 1, já e sem servidor.** Cada objeção tem uma lista de temas que contam: para a Carpideira, por exemplo, memória dos mortos, promessa de voltar, nomes, luto, consolo. Também conta se a resposta é Confiança, Valor ou Urgência. A conta é simples, transparente, e funciona offline e no iPhone.
- **Etapa 2, com o servidor do site.** Um avaliador de IA no servidor da Cloudflare (`api.eliteboardgamers.com.br`) dá a nota de 0 a 2 seguindo a mesma regra escrita, e o chefe responde com uma frase. A chave da IA fica só no servidor.

**Transcrição:**
- primeiro, a do próprio Safari, que é gratuita;
- se falhar muito, a gravação vai para o Whisper da Cloudflare;
- a opção de digitar existe sempre.

**Privacidade:** o áudio não é guardado, e a transcrição é apagada depois da nota. Antes de usar o microfone pela primeira vez, o jogo avisa.

**Multijogador (depois):**
- quem fala é um jogador; os outros ouvem e votam "convenceu" ou "não convenceu";
- votos = votos dos jogadores + Aliados de quem falou, contra a Resistência;
- a voz entre os jogadores fica fora do jogo no começo (mesma sala ou chamada no WhatsApp/Discord);
- o jogo só cuida da votação e do placar.

### 3. Contra-ataque: o Vulto bate no mercador
1. **Revide.** Todo Vulto que você atacou e **não** caiu revida no fim do seu turno, com dano igual ao Ataque dele menos 1 (mínimo 1), direto na sua Vida.
2. **O chefe bate todo turno.** Com a guarda fechada, ele bate na cidade, como hoje. Com a guarda aberta, ele bate **em você**, com o Ataque inteiro.
3. **Intenção visível.** Cada Vulto mostra no chip de intenção o que vai fazer neste turno, por exemplo "revida −2 ❤", como já aparece "avança" e "+1 Fort.".
4. **Defesa contra o golpe.** As cartas que dão Defesa ao Distrito (Carroças, Escudo da Muralha, Escudo Erguido) passam a dar também **Guarda**, que absorve o revide do turno.

## Ordem de construção sugerida
1. Contra-ataque e Aliados que ficam de uma luta para a outra (rápido, só no motor e na tela).
2. A Audiência com as 3 objeções de cada chefe, resposta por voz ou texto e nota pela Etapa 1.
3. A voz dos 3 chefes nas objeções: 9 falas curtas pela ElevenLabs (custa créditos de voz; pedir antes).
4. O avaliador de IA no servidor (Etapa 2): muda o servidor do site e precisa de aprovação.
5. A votação do multijogador.

## Perguntas ao editor
- Os números da Resistência (5, 6, 8) e do revide (Ataque − 1) estão bons para começar?
- Posso usar créditos da ElevenLabs para as 9 falas dos chefes?
- O avaliador de IA no servidor do site (passo 4) fica para depois de testar a Etapa 1?
