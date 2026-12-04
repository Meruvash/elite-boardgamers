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

## Molduras (o jogo já usa as do jogo físico; estas são as versões que faltam)

Desde 03/12/2026 as cartas do jogo seguem o padrão do jogo físico. As molduras são montadas por `roguelite/arte_jogo/molduras.py` a partir de:
- carta de ação: `arte/cartas/visual_codex/moldura_espada.png` (a vermelha). As de Guarda (azul), Palavra (verde) e Técnica (roxa) foram **recoloridas por código**, provisórias;
- carta de Vulto: **recortada da carta pronta do Vigia dos Mil Olhos** (`arte/cartas/vigia_dos_mil_olhos.jpg`), com a arte furada e os textos apagados. Fica um leve borrão onde havia texto.

C. **Moldura vazia de Vulto** em PNG, no mesmo padrão do Vigia (pentágono de nível, faixa do nome com selo, escudo da Vida e medalhão do Ataque vazios, faixa de tipo, quadro de regra, Recompensa e Palavra, rodapé), com a janela da arte em magenta, como a `moldura_espada.png`.
D. **Molduras de ação próprias para Guarda, Palavra e Técnica** (ou Escudo, Palavra e Mercador, se for esse o padrão do impresso), no formato da `moldura_espada.png` (magenta na arte, verde nas abas). As finais `espada_c.png`, `palavra_c.png`, `mercador_c.png` e `vulto_c.png` citadas em `ferramentas/encaixes.py` não estão no repositório; se existirem, basta subir que o script usa.
E. **Aba de melhoria cheia** (a ponta da carta de melhoria que aparece no encaixe), para quando o jogo tiver melhorias.

## Prioridade alta (menu e escolha de herói)

1. **Retratos em pé dos 3 heróis** (Lâmina, Arauto, Mercador), proporção 3:4 (ex.: 900×1250), mesmo estilo das ilustrações atuais. Hoje o jogo recorta as artes deitadas (720×480) e perde metade da cena. Serve também para a carta de herói impressa.
2. **Logotipo ARCVALION pintado/gravado** em PNG com fundo transparente (latão envelhecido, brasa por trás), mais a linha "A Estrada". Hoje o logo é fonte (Cinzel Decorative) com degradê.
3. ~~Moldura de carta~~: resolvido com a moldura do jogo físico (ver Molduras acima).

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

## Mesa digital (playtest do Teste 1 e Jornada): pedido de 03/12/2026

As cartas do kit já chegaram (frentes, versos, Rei-Cinza e melhorias, commit 8f53a38). O que ainda é texto na tela, por ordem de prioridade:

1. **Cartas de Invasão (8)**, frente na moldura que a sessão das cartas escolher, com uma caixa livre para o jogo marcar a onda. Ids: fumaca_no_celeiro, fome_no_celeiro, saque_no_mercado, boatos_no_mercado, brasas_na_forja, fornalha_apagada, escadas_na_muralha, ariete_na_muralha.
2. **Distritos (4 do Teste 1)**, como peça de tabuleiro (paisagem, cerca de 3:2), com as caixas de Integridade, Defesa e 2 Bastiões livres: celeiro, mercado, forja, muralha.
3. **Cartas de Esperança (6)**: degelo, agua_correndo, passaro_na_janela, broto_na_neve, pegadas_na_neve, sino_ao_longe.
4. **Tabuleiro de fundo em pé** (1170×2532, tela de iPhone): a estrada de 3 espaços (Campo, Muralha, Portão) no alto e a cidade de Valderren embaixo, escura no centro para os componentes ficarem legíveis por cima.
5. **Torres (3)**: Balestra, Muralha Reforçada, Tenda de Parlamento. Fichas redondas ou quadradas, fundo transparente, 256 px.
6. **Jornada**:
   - as 5 paradas do mapa em medalhão redondo, fundo transparente, 256 px: Ferreiro, Guilda, Mercado da Estrada, Taverna, Poço Fundo;
   - um fundo de mapa em pé (1170×2532), uma estrada que sobe entre ruínas.
7. **Verso das Brumas** (a pilha de compra) e um **verso de Invasão**.
8. **Telas de vitória e de derrota** do Trecho, em pé.

Formato: webp, com o manifesto e as caixas em fração, como em kit_web.

## Playmat da luta, no estilo de mesa física (pedido de 03/12/2026, depois da pesquisa do Hearthstone em mesa/PESQUISA_HEARTHSTONE.md)

Hoje a moldura é feita por código: madeira escura com friso de latão, e o sino e o braseiro são desenhos simples em SVG. O que falta:
1. **Moldura da playmat em pé** (1170×2000, PNG com o miolo transparente): borda de madeira escura entalhada, com cantos de latão, e uma lanterna acesa num canto, que dá a luz quente. É só a borda, sem nada por cima da área de jogo.
2. **Superfície da mesa** (1170×2000): couro ou feltro escuro e gasto, com a estrada pintada de leve. Pode reaproveitar o tabuleiro, escurecido no meio.
3. **Brinquedos de canto** (256 px, fundo transparente, 2 ou 3 estados cada):
   - sino da Muralha: parado, balançando e rachado;
   - braseiro: aceso, faiscando e apagado;
   - corvo no Portão: pousado e voando.

## Sons próprios do Arcvalion (pedido de 03/12/2026)

Hoje a luta toca o pacote Kenney (CC0, sons genéricos de jogo de tabuleiro) e mais 3 sons sintetizados com ZzFX: sino, braseiro e estrondo. O usuário pediu sons feitos para o jogo.

**Licença:** só CC0 ou outra licença que permita jogo comercial fechado. Se usar o ElevenLabs, confira se o plano permite uso comercial e anote a fonte e a data.

**Formato:** mp3 de 44,1 kHz, curtos, com volume igualado, mais um manifesto com nome, duração, licença e fonte.

1. Carta: pegar ou selecionar, jogar (voar até o alvo) e devolver à mão (quando um Vulto é vencido).
2. Espada: golpe leve, golpe forte e golpe que vence. Palavra: a conversa que avança e o acordo fechado.
3. Dados: d20 rolando e caindo na madeira. Um "brilho" para a Estrela da Manhã.
4. Vultos: um grunhido curto para quando chegam (Explorar), um para Criatura e outro para Pessoa, e um som de derrota do Vulto.
5. Invasão: sino grave da Muralha, onda devastando, Distrito caindo (pedra e madeira), Fortificação (metal).
6. Rei-Cinza: entrada, golpe e queda.
7. Prêmios: abrir o baú, a recompensa de carta e o Crédito (moedas).
8. Telas: vitória e derrota (de 3 a 5 s), e o clique dos botões.
9. Ambiente em laço: o vento da estrada, uma taverna abafada para o mapa da Jornada e uma música curta de luta (60 a 90 s, em laço).

## Dados d20 na tela (pedido de 03/12/2026)

Hoje o d20 é um desenho em SVG feito em código, colorido pela face que caiu.

1. **d20 em pé** (256 px, fundo transparente), um por cor de face:
   - Espada (1 a 7): vermelho;
   - Confiança (8 a 10): azul;
   - Valor (11 a 13): dourado;
   - Urgência (14 a 16): roxo;
   - Estrela da Manhã (17 a 20): marfim.

   A face da frente fica lisa, para o jogo escrever o número.
2. **4 quadros de giro** do d20 neutro, para a animação de rolar.
3. **Sons:** d20 rolando na madeira (cerca de 1 s) e caindo, em 3 variações. Já constam na lista de sons acima.

## Cartas de oferta no jogo (03/12/2026)

As 30 cartas de oferta (`kit/cartas.py`, lista `OFERTA`) já estão no motor, nos prêmios e no Mascate. Enquanto a arte não chega, o jogo mostra a frente em texto e o Vulto do verso num painel provisório.

Falta o render pelo `kit_web`, igual ao das cartas iniciais:
- frente (`<id>.webp`) e verso de Vulto (`<id>_vulto.webp`) nos tamanhos `mao`, `jogo` e `alta`;
- as caixas de Vida, Ataque e marcas de cada verso no `manifesto.json`.

Quando chegarem, a mesa copia os arquivos para `mesa/cartas/` e tira a carta da lista sem arte (`COM_IMG` no `index.html`).

## Descida pela Névoa: o mapa novo (pedido de 04/12/2026)

O plano está em `mesa/DESCIDA_NEVOA.md`. O mapa vira uma grade de lajes cobertas de Névoa, com 4 colunas e 7 andares, que a lanterna revela.

O estilo é o mesmo das cartas e das aberturas da Descida. Nenhuma peça leva texto. Fica fora: cruz, pentagrama, hexagrama, altar e qualquer símbolo religioso.

1. **Laje de Névoa:** a sala ainda escondida.
   - Quadrada, 512×512.
   - Pedra escura de cima, coberta por névoa cinza-violeta densa.
   - Três variações, para o mapa não ficar repetido.
2. **Salas reveladas:** quadradas, 512×512, vistas de cima em leve perspectiva, com chão de pedra.
   - corredor vazio;
   - luta: rastros e sombras de Vultos;
   - luta difícil: ossos e marcas de garras fundas;
   - baú de ferro;
   - mascate: banca num nicho;
   - santuário: fogueira e lanternas penduradas, **sem altar**;
   - mistério: porta entreaberta com luz estranha;
   - Fenda secreta: rachadura na parede com brilho dourado;
   - escada que desce;
   - câmara do chefe, uma por profundeza: Criptas (Carpideira), Rio de Cinza (Barqueiro), Coração da Névoa (Rei-Cinza).
3. **Rastros:** ícones de pista, 256×256, fundo transparente, no mesmo traço dos ícones `ic_*`.
   - pegadas com garras;
   - marcas fundas;
   - brilho de metal;
   - moedas;
   - brasa;
   - eco (ondas de som).
4. **Peão do jogador:** o mercador visto de cima, segurando a lanterna acesa. 256×256, fundo transparente.
5. **Brilho do chefe:** olhos ou silhueta vistos através da névoa, para a laje do fundo. 512×512, fundo transparente.
6. **Névoa em camada:** textura de névoa transparente que se repete sem emenda, 1024×1024. É usada na animação da névoa se abrindo.
7. **Ícone de Óleo:** frasco de óleo de lanterna, no traço dos ícones `ic_*`. 256×256, fundo transparente.
8. **Corte da masmorra:** um fundo por profundeza, em pé, 1170×2532, onde a grade de lajes fica por cima. Pode partir das aberturas que já existem.
9. **Sons (CC0, como os outros):** névoa se abrindo (um sopro), passo na pedra, lanterna acendendo e lanterna falhando.

Formato e nomes: tudo em `kit_web/descida/` com um `manifesto_nevoa.json`. Nomes sugeridos: `laje_nevoa_1..3`, `sala_corredor`, `sala_luta`, `sala_elite`, `sala_bau`, `sala_mascate`, `sala_santuario`, `sala_misterio`, `sala_fenda`, `sala_escada`, `sala_chefe_criptas`, `sala_chefe_rio`, `sala_chefe_coracao`, `rastro_*`, `peao_lanterna`, `chefe_brilho`, `nevoa_camada`, `ic_oleo`, `corte_criptas`, `corte_rio`, `corte_coracao`.
