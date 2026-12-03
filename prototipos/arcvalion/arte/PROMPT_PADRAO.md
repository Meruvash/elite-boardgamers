# Arcvalion: prompt padrão de arte (monstros e personagens)

Definido pelo autor do jogo em 03/12/2026. Vale para toda arte nova de monstro (Vulto, criatura da Cinza, Caído, Rei-Cinza) e de personagem (mercadores, líderes das Casas, pessoas das Brumas).

## Fluxo das ideias (pedido do autor, 03/12/2026)

Sempre que o Claude tiver uma ideia que precise de imagem, ele não gera nada: escreve o prompt exato, pronto para colar (cena, proporção, onde a moldura cobre e o bloco de estilo), e registra em `PROMPTS_PENDENTES.md`. O autor gera a imagem e traz de volta; o Claude encaixa na carta.

## Paleta de cada arte (pedido do autor, 03/12/2026)

Todo prompt começa pela frase `Color palette: ...` com a cor dominante e o acento daquela cena (a cor vem no começo: no fim, o gerador ignora). Regras:

- Se usar as artes de referência, só para o traço: elas puxam a cor para vermelho e marrom.
- Nenhum personagem com visual de herói conhecido (cabelo espetado preto, capa vermelha rasgada, braço enfaixado e dentes cerrados lembram o Guts, de Berserk).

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

## Imagens de referência (03/12/2026)

- `referencias/referencia_traco_pb.jpg`: 6 artes aprovadas em preto e branco, sem brasões. Use como referência de estilo em toda ilustração: passa o traço, a granulação e o tipo de personagem sem puxar a cor.
- `referencias/guia_moldura_frente.png` e `referencias/guia_moldura_vulto.png`: o desenho das molduras em blocos chapados, com a janela magenta da arte e os dois encaixes verdes na posição exata. Use como referência de estrutura (layout, composição ou "image to image") ao gerar as molduras novas.

## Como usar

1. Escreva primeiro a cena: quem é, o que está fazendo, onde está, de que ângulo.
2. Cole o bloco de estilo abaixo, sem mudar, logo depois da cena.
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
