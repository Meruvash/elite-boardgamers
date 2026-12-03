# Prompts dos ícones das cartas (pedido de 03/12/2026)

O ícone é gerado por IA. O número (+1, +2, 3...) quem põe é o código, em cima ou ao lado do ícone. Por isso nenhum prompt pede número nem letra.

## Como gerar

1. Gere em quadrado 1:1 (1024 × 1024).
2. Cada prompt já começa pela paleta e termina no bloco de estilo dos ícones (abaixo), igual para todos, para o conjunto sair coerente.
3. O fundo é verde chapado #00FF00: o código recorta o verde e deixa o ícone transparente.
4. Gere 2 ou 3 de cada e traga o melhor. Se puder, gere todos na mesma conversa, para o traço não mudar.
5. Teste de leitura: o ícone precisa ser reconhecido a 6 mm na carta impressa. Se precisar apertar os olhos, está detalhado demais.

## Folha única com os 25 espaços (use este, um prompt só)

Gere em quadrado 1:1, na maior resolução que o gerador der. O Claude recorta cada ícone da grade, tira o fundo verde e salva um arquivo por símbolo. Se algum sair errado, gere de novo só aquele com o prompt individual mais abaixo.

```text
Color palette: each icon keeps its own small palette as listed below, all sharing the same thick black outline; the background is flat pure green #00FF00 everywhere.

A sprite sheet of 24 tabletop card game icons arranged in a perfectly regular grid of 5 columns and 5 rows, each icon centered in its own equal square cell with wide empty green gutters between cells, no grid lines drawn, no frames, no labels. Read left to right, top to bottom:
Row 1: (1) a short broad sword pointing up, steel grey with dark leather grip; (2) two hands clasping in a handshake, teal blue #2f7f99 and bone white; (3) a small balance scale with one coin on the lower pan, ochre gold #a07a1c; (4) an hourglass with almost all sand at the bottom, deep violet #5e4890 and bone white sand; (5) a small dawn star with four long and four short rays rising over a thin flat horizon line, pale yellow and bone white.
Row 2: (6) a twenty-sided die at a three-quarter angle with no numbers, bone white with one teal face; (7) a numberless twenty-sided die with a burst of short straight golden rays behind it; (8) a numberless twenty-sided die split in two by a jagged crack, ash grey and rust brown; (9) an aiming ring, one thick circle with four short notches and a dot in the center, muted teal; (10) a round wooden shield with an iron rim and plain iron boss, oak brown and iron grey.
Row 3: (11) one worn boot print followed by two smaller fading footprints toward the upper right, road ochre and sage green; (12) a single open almond-shaped eye lifting the corner of a face-down card, bone white and slate blue; (13) two stacked offset plain cards with a bold upward chevron on the top one, sage green; (14) one plain card held upright between two simplified fingers, muted plum back; (15) a clenched fist raised upward in geometric planes, bright copper.
Row 4: (16) a single thick old coin with a plain rim and a small square hole in the center, warm bronze; (17) a laurel wreath closed by a small knot at the bottom, deep gold and ivory; (18) a small hand-held lantern with one steady flame, soft amber; (19) a simple stylized heart of two rounded lobes, dark crimson #6e1b1b with one white highlight; (20) three parallel claw slashes from upper right to lower left with ember-colored edges, soot black #3a3027.
Row 5: (21) a jagged spiked ring of dark stone armor plates, ash grey with a thin ember line; (22) a short section of city wall with three square battlements, pale limestone and slate grey; (23) a tiny cluster of three houses with pitched roofs, terracotta and limestone; (24) a tall narrow stone watchtower with a small fire burning at its top, slate grey and ember orange; (25) empty green cell.

Every icon the same size, the same thick black outline and the same line weight, so the set looks coherent. Hand-cut woodcut and ink emblem style, two or three flat matte colors plus black, a little paper grain inside the shapes only, strong simple silhouettes that read at 6 millimeters, no thin lines, no gradients, no glow, no 3D, no shadows on the background, no photorealism. No text, no letters, no numbers anywhere, no watermark, no signature, no real religious symbols, no crosses, no pentagrams, no hexagrams, no logos.
```

---

## Bloco de estilo dos ícones (colar como está, no fim de cada prompt)

```text
Single game icon, one bold emblem centered with generous margin, flat solid pure green #00FF00 background filling the whole square, no shadow on the background, no frame, no border, no circle behind the emblem. Hand-cut woodcut and ink emblem style, thick confident black outline, two or three flat matte colors plus black, one small paper-grain texture inside the shapes only, strong simple silhouette that reads at 6 millimeters, no thin lines, no gradients, no glow, no 3D, no photorealism. Part of a coherent set of tabletop card game icons with the same line weight and the same black outline. No text, no letters, no numbers, no watermark, no signature, no real religious symbols, no crosses, no pentagrams, no hexagrams, no logos.
```

---

## Ataque e as trilhas da Palavra

### 1. Espada (acerto de Espada, dano do mercador)
```text
Color palette: steel grey blade with a pale bone-white edge highlight and a dark leather grip; no red. A short broad sword pointing up at a slight diagonal, simple crossguard, the blade wide enough to read at small size. [bloco de estilo]
```

### 2. Confiança (trilha da Palavra)
```text
Color palette: teal blue #2f7f99 with bone white; no gold, no red. Two open hands clasping in a firm handshake seen from the side, simplified into two interlocking shapes. [bloco de estilo]
```

### 3. Valor (trilha da Palavra)
```text
Color palette: ochre gold #a07a1c with dark brown; no blue, no red. A small balance scale with two pans, the left pan slightly lower holding one round coin, simple triangular stand. [bloco de estilo]
```

### 4. Urgência (trilha da Palavra)
```text
Color palette: deep violet #5e4890 with bone white sand; no gold, no red. An hourglass with almost all the sand in the lower bulb, tilted a few degrees, simple flat frame top and bottom. [bloco de estilo]
```

### 5. Estrela da Manhã (vale qualquer ícone da Palavra)
```text
Color palette: pale dawn yellow and bone white over a thin violet horizon line; no red. A small dawn star with four long rays and four short rays rising just above a thin flat horizon line, the star's center a plain round dot. [bloco de estilo]
```

## Dados e o Duelo

### 6. Dado (+1 dado)
```text
Color palette: bone white faces with black ink edges and one muted teal face; no red. A single twenty-sided die seen at a three-quarter angle, its triangular faces drawn as flat shapes with thick outlines and no numbers on any face. [bloco de estilo]
```

### 7. Façanha (20 natural no Duelo, Ousado)
```text
Color palette: warm gold and bone white with black; no red. A twenty-sided die with no numbers on its faces, cracked open by a burst of short straight rays coming out from behind it, like a small explosion of light. [bloco de estilo]
```

### 8. Revés (o dado falhou ao insistir)
```text
Color palette: ash grey and dull rust brown with black; no bright colors. A twenty-sided die with no numbers on its faces, split in two by a jagged crack, one half slightly fallen away. [bloco de estilo]
```

### 9. Mira (rolar de novo os dados baixos)
```text
Color palette: muted teal and bone white with black; no red. A simple archer's aiming ring: one thick circle with four short notches at top, bottom, left and right, and a small dot in the center. [bloco de estilo]
```

## Defesa, alcance e cartas

### 10. Defesa (tira dano do golpe do Vulto)
```text
Color palette: weathered oak brown and iron grey with black; no red. A round wooden shield with an iron rim and a plain iron boss in the center, seen from the front, no emblem painted on it. [bloco de estilo]
```

### 11. Alcance (Aqui, Vizinho, Qualquer)
```text
Color palette: dusty road ochre and sage green with black; no red. A single worn boot print followed by two smaller footprints fading toward the upper right, showing distance. [bloco de estilo]
```

### 12. Olhar (olhe a próxima carta)
```text
Color palette: bone white and slate blue with black; no red. A single open almond-shaped eye seen from the front, simple round iris, the eye half-lifting the corner of a plain face-down card behind it. [bloco de estilo]
```

### 13. Reforço (soma quando a carta é Reforço)
```text
Color palette: sage green and bone white with black; no red. Two plain playing cards stacked and offset, the top one with a small bold upward chevron arrow over its face, no symbols or letters on the cards. [bloco de estilo]
```

### 14. Carta (pegue ou descarte 1 carta)
```text
Color palette: bone white card with a muted plum back and black; no red. One plain card held upright between two simplified fingers, its back showing only a faint swirl of mist, no letters or symbols. [bloco de estilo]
```

### 15. Ação (custa 1 ação)
```text
Color palette: bright copper and bone white with black; no red. A clenched fist raised upward, simplified into strong geometric planes, seen from the front. [bloco de estilo]
```

## Economia e pontos

### 16. Crédito (dinheiro do mercador)
```text
Color palette: warm bronze and dark brown with black; no blue, no red. A single thick old coin seen slightly at an angle, its face showing only a plain raised rim and a small square hole in the center, no portrait, no letters. [bloco de estilo]
```

### 17. Prestígio (pontos de vitória)
```text
Color palette: deep gold and ivory with black; no red. A laurel wreath of simple leaves closed at the bottom by a small knot, empty in the middle. [bloco de estilo]
```

### 18. Esperança (cura e cartas de Esperança)
```text
Color palette: soft lantern amber and bone white with a dark plum surround; no red. A small hand-held lantern with a single steady flame inside, plain iron frame and ring handle on top. [bloco de estilo]
```

## O Vulto e o Distrito

### 19. Vida (Vida do Vulto e do mercador)
```text
Color palette: dark blood crimson #6e1b1b with bone white highlight and black. A simple stylized heart shape made of two rounded lobes, slightly asymmetric, one small white highlight, no veins, no anatomical detail. [bloco de estilo]
```

### 20. Ataque (dano que o Vulto causa)
```text
Color palette: soot black #3a3027 and dull ember orange with bone white; no bright red. Three parallel claw slashes cutting diagonally from upper right to lower left, thick and tapered, with ember-colored edges. [bloco de estilo]
```

### 21. Fortificação (o Vulto ficou mais forte ao avançar)
```text
Color palette: ash grey and soot black with a thin ember orange line; no red. A jagged spiked collar of dark stone plates closing into a ring, like armor growing in layers, empty center. [bloco de estilo]
```

### 22. Muralha (tira 2 de dano do Distrito)
```text
Color palette: pale limestone and slate grey with black; no red. A short section of city wall with three square battlements on top and a few large stone blocks, seen from the front. [bloco de estilo]
```

### 23. Integridade do Distrito
```text
Color palette: warm terracotta roofs and limestone walls with black; no red. A tiny cluster of three houses with pitched roofs huddled together, the middle one taller, seen from the front. [bloco de estilo]
```

---

### 24. Vigília (o degrau do mercador: Sentinela, Guardião, Vigia-Mor)
```text
Color palette: slate grey stone and ember orange fire with black; no red. A tall narrow stone watchtower seen from the front, with a small steady fire burning in a brazier at its top. [bloco de estilo]
```

O degrau (Sentinela, Guardião ou Vigia-Mor) aparece com o número de 1 a 3 ao lado da torre, posto pelo código.
