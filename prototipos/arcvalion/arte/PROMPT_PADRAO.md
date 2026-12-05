# Arcvalion: prompt padrão de arte (monstros e personagens)

Definido pelo autor do jogo em 03/12/2026. Vale para toda arte nova de monstro (Vulto, criatura da Cinza, Caído, Rei-Cinza) e de personagem (mercadores, líderes das Casas, pessoas das Brumas).

## Fluxo das ideias (pedido do autor, 03/12/2026)

Sempre que o Claude tiver uma ideia que precise de imagem, ele não gera nada: escreve o prompt exato, pronto para colar (cena, proporção, onde a moldura cobre e o bloco de estilo), e registra em `PROMPTS_PENDENTES.md`. O autor gera a imagem e traz de volta; o Claude encaixa na carta.

## Paleta de cada arte (pedido do autor, 03/12/2026)

Todo prompt começa pela frase `Color palette: ...` com a cor dominante e o acento daquela cena (a cor vem no começo: no fim, o gerador ignora). Regras:

- Se usar as artes de referência, só para o traço: elas puxam a cor para vermelho e marrom.
- Nenhum personagem com visual de herói conhecido (cabelo espetado preto, capa vermelha rasgada, braço enfaixado e dentes cerrados lembram o Guts, de Berserk).

- Coroa só no Rei-Cinza (autor, 04/12/2026): nenhum outro personagem usa coroa, nem os líderes das Casas. Nos prompts de nobre ou líder, escreva "no crown, no circlet, no tiara".
- Nenhuma arte repete a paleta dominante da anterior na mesma leva.
- Vermelho, marrom e cinza já dominam as artes de Lâmina de Aluguel e Grito de Guerra; as próximas pedem outra dominante ("no dominant red or brown").
- A luz da cena manda na paleta (aurora, meio-dia, vela, noite, névoa de enxofre), para a cor ter motivo.
- Registrar a paleta usada na tabela abaixo.

| Arte | Paleta dominante |
| --- | --- |
| Lâmina de Aluguel | vermelho, marrom e cinza |
| Grito de Guerra | vermelho, marrom e cinza |
| Escudo da Muralha | azul-ardósia e ouro pálido |
| Conversa ao Pé do Fogo | índigo e âmbar |
| A Promessa Cumprida | rosa e ocre de aurora, sombra turquesa |
| Mapa das Brumas | verde-viridiana e sépia |
| Carga ao Portão | amarelo-enxofre, preto e azul-ferro |
| A Palavra do Caçador | verde-sálvia, branco-osso e violeta |
| Aperto de Mão no Portão | terracota e sombra azul-petróleo |
| Kikimora (bestiário) | lilás e branco-osso, sombra ameixa |
| Rusalka (bestiário) | água-marinha e prata |
| Estriga (bestiário) | ocre doentio e carvão, sombra violeta |
| Cavalo-d'Água (bestiário) | azul-ardósia de tempestade e verde-alga |
| Barrete Vermelho (bestiário) | pedra cinza e azul-ferro, barrete carmim |
| Cão Negro (bestiário) | preto e névoa cinza, olhos verde-amarelos |
| Senhora do Meio-Dia (bestiário) | ouro de trigo e branco, sombra cobalto |
| Leshy (bestiário) | verde-musgo e líquen, olhos âmbar |
| Vodianói (bestiário) | verde-azulado turvo e oliva |
| Besta Ladradora (bestiário) | âmbar de outono e verde-petróleo |
| Gato de Palug (bestiário) | cinza-azulado de maresia e areia |
| Afanc (bestiário) | verde de lago e obsidiana, brilho turquesa |
| Twrch Trwyth (bestiário) | roxo de urze e marrom de turfa, prata |
| Zmei (bestiário) | jade esfumaçado e aço frio |
| Nuckelavee (bestiário) | verde-mar doentio e preto, veias amarelas |
| Vitória larga (tela de fim) | rosa e ouro de aurora, sombra turquesa |
| Derrota larga (tela de fim) | azul-ardósia frio e cinza-verde de geada, brasa morta |
| O Coveiro de Cinza (subchefe) | cinza de cinza e verde-líquen, lanterna amarela |
| A Sineira das Criptas (subchefe) | ameixa e bronze azinhavrado, vela laranja |
| A Pescadora de Rostos (subchefe) | azul-ardósia turvo e ferrugem, branco-osso |
| O Faroleiro Afogado (subchefe) | verde-mar profundo e âmbar de farol |
| O Mordomo dos Salões (subchefe) | bordô desbotado e ouro gasto, marfim |
| A Escultora de Ecos (subchefe) | branco-giz e ultramar, terracota |
| O Lenhador sem Sombra (subchefe) | verde de mata escura e aço, ouro de seiva |
| A Pastora de Raízes (subchefe) | oliva-musgo e violeta de crepúsculo |
| O Arauto do Trono (subchefe) | preto de cinza e vermelhão, pergaminho |
| A Guardiã do Véu (subchefe) | cinza-pérola e verde-petróleo, prata |
| Mapa das Criptas (mesa e chão) | branco-osso e verdete, acento de brasa apagada |
| Mapa do Rio de Cinza (mesa e chão) | cinza de cinza e turquesa, acento âmbar de lanterna |
| Mapa dos Salões Afundados (mesa e chão) | rosa empoeirado e ouro oxidado, sombra índigo |
| Mapa da Floresta sem Sol (mesa e chão) | verde-musgo e violeta, acento de seiva dourada |
| Mapa do Coração da Névoa (mesa e chão) | carvão e carmim de brasa, acento prata pálido |
| Evento de lugar: placa_trocada | dusty slate blue and parchment yellow |
| Evento de lugar: contrabandista_de_sal | salt white and smuggler indigo |
| Evento de lugar: jogo_dos_ossinhos | candle ochre and tomb moss green |
| Evento de lugar: sala_que_aperta | oppressive iron grey and spilled crimson cloth |
| Evento de lugar: pescador_de_cinza | ash silver and rust copper |
| Evento de lugar: barcos_de_papel | soft paper cream and river teal dusk |
| Evento de lugar: ponte_de_barcos | rotten wood brown-green and tarpaulin orange |
| Evento de lugar: fiscal_do_cais | bureaucratic olive and ink black with sealing-wax red |
| Evento de lugar: outro_arauto | pale bone and dying lantern blue |
| Evento de lugar: ecos_adiantados | resonant violet stone and pale gold sound waves |
| Evento de lugar: arquivo_afogado | drowned ash grey and silver seal glint |
| Evento de lugar: coluna_que_sua | dark oil black and amber lamplight |
| Evento de lugar: vulto_que_lembra | root brown and phantom pale green |
| Evento de lugar: frutas_ao_contrario | upside-down orchard emerald and glowing fruit coral |
| Evento de lugar: o_raizeiro | knotted root umber and moss gold |
| Evento de lugar: laco_de_raiz | tangled root ochre and nest glitter |
| Evento de lugar: ultima_cereira | soft beeswax gold and cold stone blue |
| Evento de lugar: porta_da_sua_rua | thick fog violet and warm kitchen yellow |
| Evento de lugar: dados_das_ruas | ghostly guild green and bone dice |
| Evento de lugar: vendedora_de_folego | misty sage and glass bottle glints |
| Acampamento (tela do Acampamento) | índigo da noite e laranja de brasa, acentos verde-musgo e prata de lua |
| Marco das Criptas (tabuleiro) | branco-osso e pedra ardósia, ferro ferrugem, brasa âmbar |
| Marco do Rio (tabuleiro) | cinza de cinza e carvão, madeira de deriva, brilho petróleo |
| Marco dos Salões (tabuleiro) | verde-azulado afogado e verdete, mármore pálido |
| Marco da Floresta (tabuleiro) | úmber e raiz preto-marrom, musgo doentio, brilho lilás |
| Marco do Coração (tabuleiro, base e coração) | preto de cinza e carvão, brilho carmim-violeta |

## Colorização rica (pedido do autor, 03/12/2026)

As 15 artes do bestiário saíram chapadas, tudo num tom só. O autor aprovou a versão repintada e pediu que toda arte nova já venha assim. Por isso, todo prompt leva três coisas.

1. A linha `Color palette: ...` no começo, como sempre.
2. Logo depois da cena, a linha `Color details: ...`, que dá uma cor própria a cada parte do corpo e da cena. Pele, cabelo ou pelo, olhos, roupa, metal, arma, chão, céu e fonte de luz: cada um com o seu matiz. Exemplos aprovados:
   - Vodianói: "skin olive green with yellow belly and dark green warty spots, eyes bulging yellow-orange, webbed hands with pink undersides, fish scales iridescent blue-green, drowned lanterns with warm amber glow".
   - Zmei: "each head a slightly different hue (emerald, teal, bronze-green), wing membranes translucent amber-red, eyes molten orange".
3. O bloco de colorização abaixo, colado sem mudar, antes do bloco de estilo.

```text
Rich, varied, multi-color palette: each part of the body and scene has its own distinct hue and value, never one flat tone. Color variation and warm/cool contrast inside each shape, colored rim light, subtle glows on eyes and light sources, atmospheric depth (cooler, lighter background, more saturated foreground), small bright color accents in the details. Keep the matte painted look with paper grain, no glossy digital rendering, no photorealism.
```

Se mesmo assim a arte sair chapada, não gere outra do zero. Mande a própria arte como base, num pedido de edição: "Keep exactly the same composition, creature, pose, characters, linework, black shadows and hand-drawn gouache style. Only recolor and enrich it: …" + `Color details` + o bloco de colorização. Os pedidos que funcionaram estão em `monstros/bestiario/prompts_cor/`.

## Imagens de referência (03/12/2026)

- `referencias/referencia_traco_pb.jpg`: 6 artes aprovadas em preto e branco, sem brasões. Use como referência de estilo em toda ilustração: passa o traço, a granulação e o tipo de personagem sem puxar a cor.
- `referencias/guia_moldura_frente.png` e `referencias/guia_moldura_vulto.png`: o desenho das molduras em blocos chapados, com a janela magenta da arte e os dois encaixes verdes na posição exata. Use como referência de estrutura (layout, composição ou "image to image") ao gerar as molduras novas.

## Como usar

1. Escreva primeiro a cena: quem é, o que está fazendo, onde está, de que ângulo.
2. Escreva a linha `Color details` (uma cor por parte) e cole o bloco de colorização rica; depois cole o bloco de estilo abaixo, sem mudar.
3. Use as artes de `monstros/` como referência de estilo quando o gerador aceitar imagem de referência.
4. Mostre o prompt e o custo ao autor antes de gastar crédito.

## Bloco de estilo (colar como está)

```text
Original neo-expressionist graphic surrealism, premium tabletop card game illustration, sophisticated hand-crafted visual language combining expressive pen-and-ink drawing, angular geometric silhouettes, metaphysical surrealism, traditional gouache painting and editorial illustration. Bold solid black shadows, deliberate chiaroscuro, controlled irregular linework, selective cross-hatching, stylized anatomy, expressive gestures, asymmetrical composition, restrained mineral color palette, matte pigments, subtle localized paper grain, impossible architecture, symbolic visual storytelling, strong negative space, selective detail, sharp graphic readability at small print sizes. Visually coherent art direction, distinctive character design, intentional imperfections, sophisticated two-dimensional illustration. Avoid photorealism, glossy digital rendering, generic fantasy concept art, excessive ornamentation, airbrush gradients, artificial bloom, unnecessary particles, plastic textures, excessive symmetry, repetitive patterns, meaningless symbols, malformed anatomy, text, watermarks and signatures.
```

## Artes de referência (pasta `monstros/`)

| Arquivo | O que mostra |
| --- | --- |
| 01_entidade_dos_olhos.png | Entidade alada gigante com anéis cheios de olhos e garras, diante de um mercador de capa vermelha nas ruínas |
| 02_quimera.png | Quimera (leão, bode, serpente e asas) sobre a muralha, lua cheia e estandarte do sol |
| 03_besta_de_chifres.png | Besta peluda de chifres e garras, rugindo nas ruínas sob lua vermelha |
| 04_rei_coroado.png | Rei de coroa pontiaguda, barba trançada, mão de garras e cetro com a lua |
| 05_carnical_das_ruinas.png | Criatura magra e descarnada escalando ruínas sob a lua, na névoa azul |

## Regras do jogo que continuam valendo na arte

- Nada de imagem que copie personagem, logotipo ou estilo reconhecível de outro jogo.
- Tema religioso velado: nada sagrado como carta, nenhum nome real de anjo ou demônio.
- Elenco variado: gente feia, gorda, velha e maltratada pela guerra também entra, não só gente bonita.
