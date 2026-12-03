# Bibliotecas e sons de terceiros (conferido em 03/12/2026)

Regra do projeto: só MIT, CC0 ou licença que permita jogo comercial fechado. GPL e AGPL nunca entram no código.
Cada licença foi lida no arquivo LICENSE do pacote baixado do npm (cópias em `licencas/`), não na listagem do site.

## Bibliotecas em `web/vendor/`

| Biblioteca | Versão | Arquivo | Licença (onde foi lida) | Pode em jogo comercial fechado? |
|---|---|---|---|---|
| GSAP | 3.15.1 (npm, 04/11/2026) | `gsap.min.js` | GSAP Standard "No Charge" License, vigente desde 30/04/2025, alterada em 30/05/2025. O pacote não traz LICENSE; o cabeçalho do arquivo aponta para https://gsap.com/standard-license, lida em 03/12/2026. | Sim. A página diz "Commercial usage is covered under the standard license." Proíbe só ferramenta visual de animação que concorra com o Webflow, engenharia reversa para produto concorrente e remover os avisos de copyright (o cabeçalho do arquivo fica intacto). A Webflow pode mudar ou revogar a licença. Anúncio: https://webflow.com/blog/gsap-becomes-free |
| PixiJS | 7.4.3 (npm, 06/03/2025) | `pixi.min.js` | MIT (`licencas/pixi.js.txt`) | Sim. Ficou a 7.4.3 e não a 8.23.0 porque o @pixi/particle-emitter 5.0.10 exige PixiJS `>=6.0.4 <8.0.0` (peerDependencies). https://github.com/pixijs/pixijs |
| @pixi/particle-emitter | 5.0.10 (npm, 08/01/2026) | `particle-emitter.min.js` | MIT (`licencas/particle-emitter.txt`) | Sim. https://github.com/pixijs/particle-emitter |
| ZzFX (Micro) | 1.4.0 (npm, 01/10/2026) | `zzfx.micro.min.js` | MIT (`licencas/zzfx.txt`) | Sim. https://www.npmjs.com/package/zzfx |
| Howler.js (core) | 2.2.4 (npm) | `howler.core.min.js` | MIT (`licencas/howler.txt`) | Sim. https://www.npmjs.com/package/howler |
| vanilla-tilt | 1.8.1 (npm) | `vanilla-tilt.min.js` | MIT (`licencas/vanilla-tilt.txt`) | Sim. Ainda a testar no Safari do iPhone; no celular vai reagir ao toque. https://www.npmjs.com/package/vanilla-tilt |
| boardgame.io | 0.50.2 (npm, 10/11/2022) | não vai para o navegador agora; está em `roguelite/package.json` | MIT (`licencas/boardgame.io.txt`) | Sim. Só instalado para o multiplayer futuro. Última versão é de 2022. Alternativa: Colyseus (MIT, hospedagem paga), não instalada. https://boardgame.io/ |

As linhas `sourceMappingURL` foram tiradas dos arquivos minificados (os .map não vêm junto). Nada mais foi alterado.

## Sons em `web/sfx/`

Todos da Kenney, CC0 (domínio público; crédito opcional, damos mesmo assim). O site kenney.nl recusou acesso automatizado (403) em 03/12/2026, então os pacotes vieram das páginas da própria Kenney no OpenGameArt. A licença foi lida no `license.txt` de dentro de cada zip.

| Pacote | De onde | Licença lida | Sons usados |
|---|---|---|---|
| Boardgame Pack v2 | https://opengameart.org/content/boardgame-pack | `license.txt`: "CC0 License (Creative Commons Zero) … personal and commercial projects" | cardSlide1, cardSlide2, cardPlace1, dieShuffle1, dieThrow1, chipsCollide1 |
| Interface Sounds 1.0 (11/02/2020; substitui o "UI Audio", que só está no kenney.nl) | https://opengameart.org/content/interface-sounds | `License.txt`: "Creative Commons Zero, CC0 … personal, educational and commercial projects" | click_001, confirmation_002, confirmation_004, error_006, glass_001 |
| RPG Sounds | https://opengameart.org/content/50-rpg-sound-effects | `License.txt`: "License (CC0) … personal and commercial projects" | knifeSlice, knifeSlice2, chop, drawKnife1, metalPot2, handleCoins, bookFlip1 |

Os 18 sons foram normalizados (pico em −1 dB), juntados num só arquivo (`sprite.ogg` 100 KB e `sprite.m4a` 116 KB, o mesmo áudio) e marcados em `sprite.json` (nome: [início ms, duração ms]). Um arquivo só = uma requisição no iPhone. Sons que faltam (morte, vitória, derrota, golpe que cresce com o dano) saem do ZzFX, gerados por código.

## Avaliado e não usado

- **Sonniss GDC 2026** (https://gdc.sonniss.com/, licença v2.0 de 27/08/2026 em https://sonniss.com/gdc-bundle-license/): royalty-free, uso comercial sem atribuição, mas proíbe treinar IA e redistribuir os arquivos soltos. São 7,47 GB em WAV, além do espaço desta máquina. Não baixado. Se um dia entrar, os sons vão só dentro do jogo, nunca soltos no repositório público.
- **NixieFX** (https://discourse.threejs.org/t/nixiefx-browser-particle-editor-with-an-open-source-three-js-runtime/93646): o runtime é para three.js, o que somaria uma segunda biblioteca gráfica pesada. Fica o PixiJS. Não avaliado a fundo.
- **Só estudo, nunca no código:** Slay the Web (AGPL-3.0) e pokemon-cards-css (GPL-3.0).
- **Descartados por decisão:** pacote de interface da Kenney (visual de desenho animado), Godot, recriações do Balatro.
