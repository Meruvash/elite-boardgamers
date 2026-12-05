# Arcvalion: plano de melhorias gráficas e de animação

Sessão responsável: "Melhorias gráficas Arquivalho" (05/12/2026). Pesquisa, protótipo de cada etapa em `lab/` e entrega à sessão que constrói o jogo ("Arcvalion: jogo de navegador"). Com a sessão de cartas e arte ("Protótipo de jogo de cartas deck building") esta sessão combina só o que precisa de imagem ou de som novo.

## Como o jogo está hoje (diagnóstico)

- Tudo é HTML/CSS. A tela inteira é redesenhada com `innerHTML` a cada mudança (`render()`), e por isso as cartas "teleportam": um elemento some e outro nasce no lugar.
- 31 `@keyframes` em CSS, 1 animação em JS (`voar`, 360 ms), nenhum canvas e nenhuma partícula.
- O tremor da tela é fixo (450 ms, a mesma força para golpe leve e queda de chefe). O número de dano é um só (`.flut`, 30 px, igual para −1 e −20). A barra de vida pula direto para o valor novo.
- Ao arrastar, quem segue o dedo é um clone da carta, e não uma seta até o alvo.
- O som é bom (37 mp3 CC0 com variações), mas sai sem variação de altura e nem sempre no quadro do impacto.
- O GSAP 3.15 está na pasta `vendor/`, mas não é carregado.

## Critério: como os jogos de referência resolvem

Os números abaixo vêm do código do **Slay the Spire** (Java decompilado) e do **Balatro** (Lua), lidos pela pesquisa. Os dois são proprietários: estudamos as fórmulas e as reescrevemos, sem copiar nenhum arquivo. Também entram as palestras "Juice it or lose it" (Jonasson e Purho, 2012), "The Art of Screenshake" (Nijman, 2013) e "Juicing Your Cameras With Math" (Eiserloh, GDC 2016).

| Problema | Como o mercado faz | O que adotamos |
|---|---|---|
| Mão em tela estreita | StS: leque de 25° com 5 cartas e 50° com 10, vizinhas empurradas 0,4 carta. Balatro: ~11,5° no total, carta escolhida sobe 0,2 da altura | `FX.leque`: arco de até ±14°, pontas descendo 26 px; a carta tocada sobe 46 px com escala 1,32 |
| Mirar o alvo | StS: seta curva (Bézier com 20 pontos), que fica maior e muda de cor sobre alvo válido | `FX.seta`: chevrons ao longo da curva, com o ponto de controle do StS; a seta fica dourada e 1,25× sobre alvo válido |
| Peso do golpe | Nijman: "sleep" de ~20 ms. StS: alvo recua 20 px em 0,3 s. Hearthstone: tremor proporcional ao ataque | `FX.impacto`: hit-stop de 60 a 110 ms com clarão branco, empurrão e volta com mola |
| Tremor de tela | Eiserloh: trauma de 0 a 1 que se acumula; tremor = trauma² × ruído; rotação além de deslocamento | `FX.trauma(q)`: até 14 px e 2,2°, some em ~0,6 s. Golpe leve quase não treme, chefe sacode |
| Número de dano | StS: 1,2 s, escala grande que encolhe, deriva lateral e gravidade. Balatro: tamanho cresce com o valor | `FX.numero`: tamanho de 30 a 64 px conforme o valor, salto em arco, cor por tipo (dano, Palavra, ouro, cura) |
| Barra de vida | StS: a barra amarela espera 1,2 s e depois desce | `FX.barra`: o fantasma claro espera 0,6 s e desce em 0,5 s; cura sem atraso |
| Balanço da carta | Balatro `juice_up`: escala e rotação oscilam e morrem em 400 ms | `FX.juice(el, q)`: 0,05 ao tocar, 0,4 no padrão, 0,7 ao pontuar |
| Vida parada | Balatro: cada carta respira fora de fase | `FX.respirar`: Vultos sobem 2 px e crescem 1% em ~3 s |
| Carta viajando | StS: carta vai ao descarte ou ao monte por lerp | `FX.voar`: arco de Bézier com antecipação (afunda antes de sair) e giro na direção do voo |
| Continuidade ao redesenhar | GSAP Flip / técnica FLIP | `FX.flipAntes(raiz)` antes do `render()` e `fim()` depois: cada `[data-uid]` desliza da posição antiga até a nova |
| Recompensa | Marvel Snap, N3TWORK ("Choreographed Emotion"): comum rápida, rara com suspense, som subindo, pausa, impacto | `FX.revelar(carta, raridade)`: a rara segura 380 ms, brilha em ouro, solta partículas e dá um tremor leve |
| Ritmo | StS: Fast Mode. Balatro: 0,5×, 1×, 2× e 4×, e acelera sozinho em cadeias longas | `FX.velocidade` (1 ou 2) divide todos os tempos |
| Acessibilidade | Balatro: "reduced motion" desliga tudo; tremor regulável de 0 a 100 | Todos os efeitos respeitam `prefers-reduced-motion` e `FX.semMovimento` |
| Som | Balatro: altura sorteada entre 0,9 e 1,1. Regra: o som toca no quadro do impacto | Variação de ±6% no laboratório; o golpe sai quando a carta chega (300 ms de 380) |

## Bibliotecas e recursos livres (licenças conferidas em 05/12/2026)

**Stack escolhida, a menor possível:**
1. **`fx.js` próprio (MIT, ~10 KB, sem dependências)**: Web Animations API e um canvas de partículas. Cobre a Etapa 1 inteira e não traz risco de licença.
2. **GSAP 3.15.1** (já está no `vendor/`): fica para as Etapas 3 e 4, onde as timelines longas compensam (turno do inimigo, chefes). A licença "Standard No Charge" da Webflow permite uso comercial e inclui todos os plugins (Flip, MotionPath, CustomEase, CustomWiggle, Physics2D, SplitText, Draggable, Inertia). Só proíbe usar o GSAP em ferramenta visual de animação que concorra com a Webflow. Não é open source: é preciso manter o cabeçalho `@license`.
3. **Howler e ZzFX**: já estão no jogo, ambos MIT.

**Recursos (sem imagem gerada por IA):**
- Kenney Particle Pack (CC0): 80 texturas de faísca, fumaça, brilho e traço de golpe. Kenney Casino Audio, Impact Sounds, UI Audio e RPG Audio (CC0).
- Brackeys VFX Bundle (CC0): flipbooks de efeito, combina com arte pintada.
- Screaming Brain Studios (CC0): texturas de ruído para névoa e máscara de dissolução.
- webgl-noise (Ashima/stegu, MIT): ruído GLSL para névoa procedural, se um dia formos para WebGL.
- game-icons.net (CC BY 3.0): exige crédito por autor.
- Freesound: só CC0 ou CC BY. Sonniss GDC: royalty-free, proibido redistribuir os sons soltos.
- Referências MIT para estudar ou usar: yoannchb-pro/card3d (tilt 3D), 3d-dice/dice-box (dados 3D no navegador), canvas-confetti (ISC, 6 KB).

**Não usar o código (só ideias):** simeydotme/pokemon-cards-css (GPL-3.0), oskarrough/slaytheweb (AGPL-3.0), Theatre.js Studio (AGPL), LYGIA (Prosperity, não comercial), shaders do Shadertoy sem licença explícita (o padrão é CC BY-NC-SA), Spine/pixi-spine (licença paga), Mixkit (licença não confirmada para jogos), packs de pixel art (destoam da arte pintada).

**Descartados por peso:** PixiJS (~290 KB), Three.js, Rive (~490 KB com WASM), Lottie, Motion e anime.js (duplicariam o GSAP).

## Padrões da sessão de cartas e arte (recebidos em 05/12/2026)

- Cores por família: Palavra azul-safira e prata (~#2f6fd6), Espada carmesim e ferro, Mercador dourado, Névoa roxa; Casas: Vhalden #b58a2a, Corwen #2c5f7a, Therion #5a5f66, Lenmark #5b3b7a, Druvar #3d5e34, Sevrin #a3361f. As partículas e números do `fx.js` seguem essas cores (a Palavra já foi trocada para azul).
- Ícones: usar os "símbolos de clareza" (`roguelite/kit_web/icones/clareza/`, no ramo do jogo) nas animações: vermelho Espada, azul Palavra, verde cura, dourado recursos, roxo Névoa e chefe, cinza neutro.
- Lore: braseiros nos pilares e lanternas seguram a Névoa (`roguelite/mesa/LORE.md`). Isso serve de base para a Etapa 4 (as luzes empurram a névoa).
- Proibido nos efeitos: cruz, pentagrama, hexagrama e auréola.
- Som: só CC0 ou CC BY, com crédito na tela de créditos. ElevenLabs só para voz.
- O autor joga no **iPhone, no Safari**: toda etapa é testada no WebKit (Playwright) antes de ir ao jogo.
- Sobre imagens geradas por IA: a sessão de arte diz que no Arcvalion elas são aprovadas pelo autor. Esta sessão não gera imagens; efeitos são código e texturas CC0.

Cartas com tratamento especial (entram nas Etapas 2 e 5):
- **Raras:** brilho próprio (reflexo que acompanha o dedo, gradiente cônico escrito do zero).
- **Exclusiva** ("O Monge Estudioso", medalhão "EXCLUSIVA · 1 de 7"): reflexo dourado no medalhão e entrada especial ao ser comprada.
- **Custo 4 a 7** ("Golpe Decisivo", "O Grande Acordo" e outras): golpes de clímax com `forca` máxima, hit-stop longo, tremor 0,8 e, na Palavra, onda azul.
- **Versão de leitura** (`kit_web/leitura/<id>.webp`): a carta da mão cresce até a versão de leitura com FLIP (as duas imagens se cruzam no meio), sem corte seco.

## Etapas (cada uma você testa e aprova antes da próxima)

Cada etapa tem duas entregas: (a) o **laboratório** (`lab/`), onde você compara "Antes" e "Depois" com o mesmo material; (b) a **versão do jogo** com a etapa integrada, publicada pela sessão do jogo.

### Etapa 1: impacto e mão (pronta no laboratório)
- Mão em leque; tocar ergue a carta; segurar amplia com inclinação que segue o dedo.
- Seta curva de alvo no lugar do clone que segue o dedo.
- Carta voando em arco até o alvo; o golpe sai no quadro da chegada.
- Hit-stop, clarão, faíscas, tremor por trauma, número de dano proporcional, barra com fantasma, `juice` no alvo.
- Vulto vencido se desfaz em névoa roxa; chefe com tremor máximo e brasas.
- Compra em sequência a partir do monte; descarte voando para a pilha.
- Ouro com contador girando e moedas; recompensa com revelação por raridade.
- Botão de velocidade 1×/2×; tudo respeita "reduzir movimento".

**Para aprovar:** abra o laboratório no celular, jogue cartas nos Vultos, aperte "Antes (como está)" e compare.

### Etapa 2: continuidade e leitura (pronta no laboratório, `lab/etapa2.html`; guia em `INTEGRACAO_ETAPA2.md`)
- `FX.flipAntes()` envolvendo cada `render()` da mesa e da mão: nenhuma carta teleporta.
- Intenção do Vulto (ataca, fortifica) entra com pop e pulsa no turno dele.
- Pilhas de compra e descarte com contagem animada; embaralhar o descarte de volta com cartas voando.
- Energia: as bolinhas acendem uma a uma; gastar faz a bolinha voar até a carta.
- Raras com brilho que segue o dedo; Exclusiva com medalhão aceso e faíscas douradas.
- Custo 4 a 7: golpe de clímax (vinheta, onda de choque, hit-stop longo).
- Segurar a carta: cresce até a versão de leitura, com as duas artes se cruzando.

### Etapa 3: o turno dos Vultos na mesa (a maior melhoria de clareza; ver `CLAREZA_E_BELEZA.md`)
Hoje o fim do turno vira um painel de texto por cima da mesa, e o jogador não vê quem fez o quê. Na Etapa 3, a lista de passos do `M.fimDoTurno(P)` passa a ser **tocada na mesa, um passo de cada vez**, e o painel vira um resumo curto no fim.
- Antes do turno deles: as intenções ganham número de ordem (①②③) e o bairro-alvo de cada uma fica marcado com contorno vermelho.
- Cada Vulto que age: o resto da mesa escurece a 50%; ele recua 6 px, avança até o bairro e o golpe sai dele. O bairro perde os losangos um a um, com hit-stop e número. Se cair, desmorona com poeira e tremor.
- "Fica mais forte": o ícone de fortificação carimba o Vulto e os números de Vida e Ataque pulsam em verde.
- A estrada anda: os Vultos deslizam Campo → Muralha → Portão (FLIP) e os novos sobem da Névoa.
- Chefe: faixas de cinema, nome em Cinzel dourado, golpe com o mesmo tocador.
- Tocar na tela pula só o passo atual; o modo rápido corta os tempos pela metade sem juntar passos.
- Dados ensinam a regra: os que não contam ficam cinza e encolhem; sobre cada um que conta aparece "+1"; os "+1" voam até o Vulto como o golpe.
- A origem pisca antes do efeito: Elo, Escada, Corrente, Embalo, torres e melhorias pulsam antes de o número mudar.

### Etapa 4: ambiente vivo e beleza (mapa da Descida, mesa, título e acampamento)
- Luz dos braseiros e lanternas tremulando sobre a mesa (a luz segura a Névoa, como na lore); vinheta roxa fixa nas bordas.
- Brilho âmbar de "jogável" nas cartas que dá para pagar; sombra que cresce quando a carta sobe.
- Vultos com balanço lento, brilho nos olhos e entrada subindo da Névoa.
- Névoa em 2 ou 3 camadas com paralaxe (textura de ruído CC0 rolando, sem WebGL).
- Brasas e partículas lentas no acampamento; tochas cintilando.
- Transição entre andares: a névoa fecha e abre.
- Paralaxe leve no título, seguindo a inclinação do celular.

### Etapa 5: brilho das cartas e acabamento
- Carta rara com reflexo holográfico próprio (gradiente cônico e máscara, escrito do zero; nada do pokemon-cards-css).
- Dados 3D (dice-box, MIT) no lugar dos dados 2D, se você aprovar o peso.
- Mixagem: altura sorteada em todos os sons, camadas por intensidade, abafar a música no golpe de chefe.
- Tela de créditos com as atribuições exigidas.

### Etapa 6: desempenho e qualidade
- Medir em celular modesto (meta: 60 fps no combate, sem queda abaixo de 45).
- Teto de partículas, DPR limitado a 2, laços parados quando nada se mexe (o `fx.js` já faz isso).
- Opções: velocidade 1×/2×/4×, tremor de 0 a 100, reduzir movimento.

## Prévia no próprio jogo

`previa/aplicar_fx.py` aplica os efeitos numa versão do jogo e confere cada troca (se o jogo mudar, ele diz qual trecho não bateu). Com `--unico`, gera um `index.html` só, com o `fx.js` embutido e `<base>` apontando para a versão publicada. Assim, a prévia usa as mesmas imagens, sons e servidor do jogo real. A versão atual fica em `previa/jogo/index.html` e, quando estiver na `main`, abre em `https://eliteboardgamers.com.br/prototipos/arcvalion/graficos/previa/jogo/`.

## Como a comunicação funciona

- Esta sessão manda à sessão do jogo o `fx.js` e um guia de integração por etapa (onde ligar cada chamada no `index.html`).
- A sessão do jogo integra e publica uma versão nova (o jogo já troca de versão sozinho via `versao.txt`).
- Se uma etapa precisar de textura ou som novo, esta sessão pede à sessão de cartas e arte, com a licença já conferida.
- Você aprova cada etapa no laboratório e depois no jogo.
