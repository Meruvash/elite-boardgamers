# Pedidos de arte para o jogo de navegador (para a sessão que tem o Codex)

Anotado em 03/12/2026 pela sessão do jogo web. Nada aqui foi gerado nesta sessão.
Toda arte precisa servir também ao jogo impresso (decisão do editor). Tema religioso velado: nada de cruz, pentagrama, hexagrama nem nome real de anjo ou demônio.

## Inventário: o jogo já roda com a arte que existe (conferido em 03/12/2026)

- **34 cartas do herói**: todas têm ilustração (`web/img/c_<id>.jpg`). Nenhuma falta para jogar.
  Corte, Estocada, Varrida, Golpe Pesado, Aparar, Grito de Guerra, Investida, Lâmina Dupla, Fúria Rubra, Escudo de Carvalho, Execução, Palavra Mansa, Promessa, Prazo, Argumento, Escuta, Cajado, Juramento, Clamor, Abrigo, Sermão, Eco, Moeda, Contrato, Lâmina Contratada, Suborno, Bolsa Pesada, Muralha Paga, Besta de Repetição, Mercenário, Barril de Pólvora, Escudeiro Pago, Agiota, Lucro Rápido.
- **15 criaturas do bestiário** (os inimigos do jogo desde 03/12/2026): todas têm arte, trazida de `arte/monstros/bestiario/` e reduzida para `web/img/vulto_<id>.jpg` (480×720).
- **Faltam 2 cartas que as criaturas põem em jogo** (hoje com arte provisória, itens A e B abaixo).
- Os 6 Vultos antigos (Cinzento, Uivante, Sentinela Oca, Brutamontes, Lobo de Cinza, Vigia) saíram da estrada; ficam só para comparação no simulador.
- **3 heróis**: têm arte, mas deitada (item 1).
- **24 ícones**: completos.

## Urgente (criaturas do bestiário)

A. **Javali** (cria do Twrch Trwyth): carta de inimigo, retrato 2:3 como as do bestiário. Hoje usa a arte do próprio Twrch Trwyth.
B. **Pesadelo** (carta que a Kikimora põe no seu descarte; custo 1, não faz nada, some ao ser jogada): ilustração de carta quadrada como as do herói (`c_<id>.jpg`, 360×360). Hoje é um recorte da arte da Kikimora.

## Prioridade alta (menu e escolha de herói)

1. **Retratos em pé dos 3 heróis** (Lâmina, Arauto, Mercador), proporção 3:4 (ex.: 900×1250), mesmo estilo das ilustrações atuais. Hoje o jogo recorta as artes deitadas (720×480) e perde metade da cena. Serve também para a carta de herói impressa.
2. **Logotipo ARCVALION pintado/gravado** em PNG com fundo transparente (latão envelhecido, brasa por trás), mais a linha "A Estrada". Hoje o logo é fonte (Cinzel Decorative) com degradê.
3. **Moldura de carta em PNG** (frente da carta, com janela da arte transparente), em 4 cores de tipo (Golpe, Guarda, Palavra, Técnica). A mesma moldura serve no impresso.

## Prioridade média (luta)

4. ~~Lobo de Cinza~~ e 5. ~~Uivante~~: não precisam mais (saíram da estrada; as criaturas do bestiário entraram no lugar).
6. Verso de carta (para a pilha de compra e o descarte na tela; serve no impresso).
7. Fundo do cenário em 2 ou 3 camadas separadas (céu/castelo, ruínas laterais, chão), para dar profundidade com movimento. Hoje é uma imagem só.

## Para quando o jogo crescer (ainda não bloqueia nada)

8. Cenários das outras lutas (hoje as 4 lutas usam a mesma estrada até o Portão). Um por trecho: estrada, ponte ou ruína, frente do Portão.
9. Tela de vitória e de derrota (uma ilustração cada; hoje é texto sobre o cenário).
10. Ícone do jogo (para a tela inicial do celular).

## Já resolvido sem arte nova
- Brasas, cinzas, névoa, luz do Portão e grão: feitos por código (PixiJS, GSAP, CSS).
- Cantos ornamentais e divisores: SVG feito à mão no código.
