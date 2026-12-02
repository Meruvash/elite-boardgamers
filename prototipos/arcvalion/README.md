# Arcvalion: The Deckbuilding Game — arquivos do protótipo

Arquivos de protótipo; não fazem parte do site.

- `arcvalion_explicacao.mp4`: vídeo vertical (9:16), 1min34, com narração e legendas em português, explicando por alto como o jogo funciona (02/12/2026).
- `cartas/arauto_10_cartas_final.png`: as 10 cartas iniciais do Arauto, com o custo de ação nas faixas de Apoio e Ardil.
- `negociacao/`: as cartas de negociação.
  - `folha_pedido.png`: 24 Pedidos abertos.
  - `folha_necessidade.png`: 12 Necessidades secretas.
  - `folha_objecao.png`: 24 Objeções (Preço, Prazo, Confiança e Autoridade).
  - `folha_versos.png`: os 6 versos dos baralhos.
  - `cartas.js`: o texto de todas as cartas. `folha.html` desenha as folhas e `shot.js` gera os PNG (`node shot.js`, com Playwright).
