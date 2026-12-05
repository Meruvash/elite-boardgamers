# Ícones de clareza (pedido do autor, 05/12/2026)

"Símbolos de extrema clareza para tudo, extremamente reconhecíveis e fáceis de entender, para bater o olho e compreender cada mecânica." Meta: uma criança de 5 anos entende.

Regras: 1 ideia por símbolo, silhueta chapada e grossa, contorno escuro grosso, sem texto, letra ou número, legível a 24 px.
Cor por família: vermelho = Espada e dano; azul = Palavra e conversa; verde = cura e ganho; dourado = recursos e moedas;
roxo = Névoa e chefes; cinza = neutro. Sem cruz, pentagrama, hexagrama ou auréola; nada copiado de outro jogo.

Fluxo: `gerar.sh` (Codex, com `ref_estilo.png` como referência de estilo) → `recortar.py` (chave magenta, 512 em
`arte/icones/clareza/`, 256 e 128 em `roguelite/kit_web/icones/clareza/`). Lista em `lista.tsv` (id, família, ideia).

## Bloco de estilo (colar como está)

```text
Game UI icon, ONE single bold symbol centered on a perfectly flat pure magenta (#FF00FF) background, nothing else in the image. Chunky flat silhouette with a very thick dark charcoal outline (about 6% of the icon width) around every shape, two-tone flat fill (base color plus one darker shade for depth, one small light highlight), no gradients, no texture, no cast shadow, no background shape, no frame, no circle behind it. Simple, iconic, instantly readable at 24 pixels on a phone, like a road sign for children. No text, no letters, no numbers, no crosses, no religious symbols. The symbol fills about 80% of the canvas. Square 1024x1024.
```
