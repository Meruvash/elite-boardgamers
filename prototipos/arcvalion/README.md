# Arcvalion: The Deckbuilding Game — arquivos do protótipo

Arquivos de protótipo; não fazem parte do site.

- `arcvalion_explicacao.mp4`: vídeo vertical (9:16), 1min34, com narração e legendas em português, explicando por alto como o jogo funciona (02/12/2026).
- `cartas/arauto_10_cartas_final.png`: as 10 cartas iniciais do Arauto, com o custo de ação nas faixas de Apoio e Ardil.
- `negociacao/`: a negociação do jogo base, só com fichas.
  - `fichas_negociacao.png`: fichas de Objeção (Preço, Prazo, Confiança, Autoridade e o verso), fichas de Ação (disponível e gasta), ficha de Voto, selos de cera nas 6 cores e os 6 Notáveis.
  - `ficha_de_pitch.png`: a Ficha de Pitch (frente) e o Guia de Objeções (verso).
  - `fichas.html` desenha as duas imagens e `shot_fichas.js` gera os PNG (`node shot_fichas.js`, com Playwright).
  - `modulo_necessidades/`: as 24 cartas de Pedido e as 12 de Necessidade, fora do jogo base e guardadas para um módulo futuro. O arquivo `cartas.js` ainda traz o texto das antigas cartas de Objeção, hoje substituídas pelas fichas.
