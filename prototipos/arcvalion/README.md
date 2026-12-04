# Arcvalion: The Deckbuilding Game — arquivos do protótipo

Arquivos de protótipo; não fazem parte do site.

## Regras de trabalho para agentes (pedido do autor, 03/12/2026)

- O jogo digital é o playtest: toda regra passa primeiro pelo celular. O que funcionar vem para a mesa; o que não funcionar sai das duas versões.
- **O digital é o cânone** (autor, 04/12/2026: "Tudo que eu fizer no digital é canon"). Toda mudança aplicada no jogo digital (texto de carta, número, regra, Espólio, Preceito) atualiza na hora o jogo físico: a fonte das cartas (`kit/cartas.py` e afins) e o manual recebem o texto digital, e as cartas impressas são geradas de novo. Cartas e Espólios antigos seguem as regras novas. Não espere confirmação para acompanhar: só avise o autor do que mudou.
- **Prévia sempre** (autor, 04/12/2026): toda arte nova vai para o autor ver, numa folha de contato enviada na conversa, assim que sai, sem esperar ele pedir.
- Dúvida de design se resolve pesquisando como os jogos de sucesso fazem (Slay the Spire, Vampire Crawlers, Balatro).
- Pergunta ao autor só com a pesquisa pronta: opções lado a lado, cada uma com o jogo que a usa e a fonte, e uma recomendação. Nunca uma pergunta solta, sem evidência.

- `arcvalion_explicacao.mp4`: vídeo vertical (9:16), 1min34, com narração e legendas em português, explicando por alto como o jogo funciona (02/12/2026).
- `cartas/arauto_10_cartas_final.png`: as 10 cartas iniciais do Arauto, com o custo de ação nas faixas de Apoio e Ardil.
- `negociacao/`: a negociação do jogo base, só com fichas.
  - `fichas_negociacao.png`: fichas de Objeção (Preço, Prazo, Confiança, Autoridade e o verso), fichas de Ação (disponível e gasta), ficha de Voto, selos de cera nas 6 cores e os 6 Notáveis.
  - `ficha_de_pitch.png`: a Ficha de Pitch (frente) e o Guia de Objeções (verso).
  - `fichas.html` desenha as duas imagens e `shot_fichas.js` gera os PNG (`node shot_fichas.js`, com Playwright).
  - `modulo_necessidades/`: as 24 cartas de Pedido e as 12 de Necessidade, fora do jogo base e guardadas para um módulo futuro. O arquivo `cartas.js` ainda traz o texto das antigas cartas de Objeção, hoje substituídas pelas fichas.
