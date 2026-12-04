# A Descida pela Névoa: plano do mapa novo (04/12/2026)

## Por que mudar
Hoje o mapa da Descida mostra todos os andares e todas as salas desde o começo, ligados por linhas. É a leitura que qualquer jogador faz do mapa de Slay the Spire. O pedido do editor: **descer numa masmorra tirando a Névoa**. A Névoa esconde o que vem pela frente, e o jogador descobre o caminho enquanto anda.

## O que pesquisamos
- **Hand of Fate** (Defiant Development, 2015): a masmorra é uma mesa de cartas viradas para baixo. Cada carta vira quando o jogador pisa nela, e cada passo custa 1 de comida. Fontes: [Wikipedia](https://www.wikipedia.org/wiki/Hand_of_Fate_(video_game)), [RPGFan](https://www.rpgfan.com/review/hand-of-fate/) e [GameSpot](https://www.gamespot.com/reviews/hand-of-fate-review/1900-6416038/), consultados em 04/12/2026.
- **Darkest Dungeon** (Red Hook, 2016): salas e corredores ficam escondidos até o grupo entrar neles. Com luz alta, o grupo tem mais chance de "batedor" e revela as salas em volta. Com luz baixa, aparecem mais perigos. Salas secretas só aparecem pelo batedor. Fontes: [Darkest Dungeon Wiki, Dungeon Map](https://darkestdungeon.wiki.gg/wiki/Dungeon_map) e [Twinfinite, salas secretas](https://twinfinite.net/guides/darkest-dungeon-find-enter-secret-rooms-how), consultados em 04/12/2026.

Não copiamos nenhum dos dois. Usamos só a ideia de gênero: **informação escondida que a luz revela, e um recurso gasto a cada passo**.

## A ideia: a Lanterna e a Névoa
1. **A masmorra é uma grade de lajes cobertas de Névoa.** Cada profundeza é um corte vertical da masmorra, com 4 colunas e 7 andares. No começo só aparecem a entrada, lá em cima, e um brilho de olhos no fundo: o chefe da profundeza, visto através da Névoa.
2. **A Lanterna ilumina as lajes vizinhas.** Uma laje vizinha à sua mostra um **rastro**, não a sala:
   - pegadas e garras: luta;
   - marcas fundas: luta difícil;
   - brilho de metal: baú;
   - tilintar de moedas: mascate;
   - calor de brasa: santuário;
   - eco: mistério.

   As lajes mais longe são só Névoa.
3. **Andar gasta Óleo.** Você anda para o lado ou para baixo, uma laje por vez, e cada passo gasta 1 de Óleo. A laje em que você pisa se revela por inteiro, com a arte da sala, e **fica revelada**. Ao fim da profundeza, a masmorra está pintada do jeito que você a descobriu.
4. **Clarear.** Por 2 de Óleo, a luz cresce por um momento e revela por inteiro as salas até 2 lajes de distância. Assim você sabe exatamente o que te espera e pode achar **Fendas**: salas secretas com prêmio bom, que só aparecem quando você clareia.
5. **Sem Óleo, a Névoa aperta.** Você continua andando, mas no escuro: não vê rastro nenhum, e cada luta ganha 1 onda de Vultos a mais. É a pressão para não ficar vagando à toa.
6. **Recompensa por desvendar.** Ao chegar à escada do chefe, quem revelou pelo menos 60% da profundeza ganha um prêmio extra, como uma carta rara ou Crédito. Explorar vale a pena, mas custa Óleo e Vida.
7. **O Óleo vem de:** baús (+2), Mascate (+3 por 2 de Crédito), santuário (Reabastecer, +5), o evento da Lanterna Esquecida (+4) e lutas vencidas (+1; elite +2).

### Por que fica diferente de Slay the Spire
- O mapa não é um grafo visível de antemão: você decide com informação parcial.
- Andar tem custo, e a luz é um recurso que você administra.
- O mapa é algo que você **descobre e pinta**: a profundeza termina como um retrato do caminho que você fez.
- Existem salas secretas que só a luz encontra.

### Números iniciais (para calibrar jogando)
- Óleo inicial: 10; máximo: 15.
- Passo: 1. Clarear: 2.
- Luta vencida: +1 de Óleo; elite: +2.
- Sem Óleo: +1 onda por luta.
- Fendas: 1 ou 2 por profundeza.
- Prêmio por revelar 60%: depois de vencer o chefe, as 3 cartas oferecidas são raras e vem +6 de Crédito.

## Arte pedida (sessão das cartas)
Os detalhes estão em `../PEDIDOS_DE_ARTE.md`, na seção "Descida pela Névoa".

## Estado (04/12/2026)
- **Já está no jogo** (`descida.js` e `index.html`, peças provisórias em CSS):
  - a grade de 4×7 lajes com Névoa;
  - os rastros;
  - o Óleo;
  - Clarear;
  - as Fendas;
  - a câmara do chefe com os olhos brilhando;
  - a luta no escuro com +1 onda;
  - o prêmio por desvendar.
- **Arte e sons:** chegaram em 04/12/2026 (`img/nevoa/` e os sons `passo_pedra`, `nevoa_abrindo`, `lanterna_acendendo`, `lanterna_falhando`).

## Revisão do playtest (04/12/2026): caminhos e explicação
O pessoal do playtest achou os ícones do mapa pouco claros, e muitas vezes o passo não tinha uma escolha que valesse a pena.
- **Caminhos à moda do Slay the Spire:** de cada sala saem 2 ou 3 caminhos, sempre para baixo (diagonal esquerda, em frente, diagonal direita). Não se anda de lado nem se volta. Em 5.000 salas medidas: metade com 2 caminhos e metade com 3, e só 3 casos com dois caminhos do mesmo tipo.
- **Escolhas diferentes:** na geração, 3 lajes vizinhas da mesma linha nunca repetem o tipo de sala.
- **Corredor virou Passagem:** sem luta, devolve 2 de Óleo. É uma escolha segura, não uma sala vazia. A Fenda continua escondida numa Passagem.
- **O que a lanterna mostra:** a laje iluminada diz o nome da sala (Luta, Elite, Baú...), com o ícone. O que já foi iluminado fica lembrado, apagado.
- **Explicação:** a linha acima do mapa diz quantos caminhos há e quanto custa o passo; o botão "? Como funciona" abre a explicação completa (abre sozinho na primeira vez); a legenda embaixo do mapa diz o que cada sala dá.
- **Desvendar:** conta toda sala que a lanterna iluminou. A meta subiu de 60% para 70% (andando ao acaso, sem Clarear, a média é 64%).
- **Medição (robô, 300 Descidas):** sem Legado 4%, Legado completo 81% (antes: 7% e 83%).
