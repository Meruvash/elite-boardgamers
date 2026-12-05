# Arcvalion: o que a sessão do jogo fez e o que está em cada lugar

Registro da sessão do jogo digital (ramo `claude/arcvalion-roguelite-web`). É o par do registro da sessão de gráficos (`prototipos/arcvalion/graficos/ENTREGA_AO_JOGO.md`, na main). Atualizado a cada publicação.

**Versão no ar:** 20261205-083839 — https://eliteboardgamers.com.br/jogar/arcvalion-553aded5/

## Protocolo entre as sessões (decisão do autor, 05/12/2026)

"É muito importante que vocês tenham uma comunicação muito grande. Tudo que você fizer aqui, comunica para a outra sessão. Tudo que ela fizer, você lê para não ter trabalho duplicado. Tudo que for publicado aqui seja avisado lá e tudo que for feito lá seja avisado aqui."

1. **A cada publicação do jogo**, a sessão do jogo manda à sessão de gráficos: o número da versão, o que mudou na tela, as funções e classes do `index.html` que mudaram e o que entrou do trabalho dela. Também atualiza este arquivo.
2. **A cada entrega da sessão de gráficos**, ela manda à sessão do jogo o que mudou e atualiza o `ENTREGA_AO_JOGO.md`.
3. **Antes de começar qualquer trabalho visual**, a sessão do jogo lê o `ENTREGA_AO_JOGO.md` e os últimos commits de `prototipos/arcvalion/graficos/` na main e no ramo `claude/arquivalho-graphics-improvements-nmr6ml`. A sessão de gráficos lê este arquivo e os últimos commits do ramo do jogo.
4. **Divisão do trabalho:** a sessão de gráficos desenha e testa os efeitos e o acabamento visual, no laboratório e na prévia. A sessão do jogo cuida das regras, do motor, dos textos e da integração no jogo publicado. Mudança visual feita pela sessão do jogo passa antes pela de gráficos ("tudo bonito, sem caixa preta nem fonte feia").
5. **O que vai para o jogo:** só o que o autor aprovou. A camada de ambiente da prévia espera a aprovação dele.
6. **A sessão de arte** (`claude/card-game-deck-building-prototype-gx3959`) continua recebendo os pedidos de arte e as mudanças de regra para o manual de mesa.

## Publicado hoje pela sessão do jogo (05/12/2026)

| Versão | O que mudou |
|---|---|
| 20261205-005545 | Chefes: o modo Batalha ou Audiência é escolhido pela 1ª carta e só troca com 4 cartas seguidas do outro tipo; aviso de Confunde/Ameaça no chefe |
| 20261205-012145 | Energia que cresce (3 no 1º turno, +1 por turno, até 7); 8 cartas de custo 4 a 7 no motor; Favor das Casas (aba Casas no Acampamento) |
| 20261205-032357 | Rendição pelo medo (a Ameaça pode convencer); barras do chefe visíveis em telas baixas |
| 20261205-033107 | As 8 cartas de custo 4 a 7 com arte nas ofertas; chefes +5 de Vida por Profundeza |
| 20261205-034720 / 034929 | Auditoria de clareza: aviso sobre o alvo em palavras (`previaBadge`), modo "O que é?" (`EXPLICA`, `explicaLigar`, `.explica-*`), textos sem abreviação, Descida sem Relógio/Prestígio/Suspeita; Rendição em 20% nos Vultos e nenhuma nos chefes |
| 20261205-040007 | 50 ícones de clareza em `img/ic_<id>.png`; cartas do render geral |
| 20261205-041704 | Etapas 1 e 2 da sessão de gráficos (`fx.js` e as 13 trocas do `aplicar_fx.py`); placas de pergaminho no lugar das caixas pretas (`.prev`, `.int`, `.explica-bolha`) |
| 20261205-042202 | Carta voando em dobro corrigida (o `voar()` monta a cópia com uma imagem só) |
| 20261205-043231 | Revisão da sessão de gráficos: itens 9, 10 e 11 do `ENTREGA_AO_JOGO.md` (placa do alvo sobre o texto do Vulto, intenções em pergaminho envelhecido, "O que é?" com `FX.foco` e ponta); `fx.js` da main. Ajustes: small da placa em 14 px; em tela baixa a placa fica no alto; a bolha não sai da tela |
| 20261205-050431 | Itens 1 a 8 do `ENTREGA_AO_JOGO.md`, aprovados pelo autor ("aprovei tudo que eu vi aqui até agora", repassado pela sessão de gráficos): mão em leque, compra saindo das Brumas, descarte ao encerrar, recompensa revelada por raridade, barra de vida com rastro, dados que ensinam, Vulto saindo da Névoa e ambiente. `fx.js` da main 24f2877. Ajuste: o descarte animado fica desligado no treino, porque o roteiro do Corvo espera o resumo do turno na hora (o tutorial travava em 600 px) |
| 20261205-050730 | O rodapé do título diz se os efeitos ligaram no aparelho (ou se o "Reduzir movimento" os desligou, ou se não carregaram) |
| 20261205-051537 | A prévia inteira no jogo: `aplicar_fx.py` e `lab/fx.js` da main c99fc12 rodados sobre a base 043231 (30 trocas; as 2 de estilo, que se encaixam no `<style id="fx-clareza">`, foram postas depois do estilo principal). Entram os itens 12 a 18: trilhas da Palavra subindo, Vulto convencido com letreiro, dados da Palavra com ícone, faixa de resultado nova (`fxResultadoHTML`), camadas do fx.js abaixo das mensagens (`FX.Z = 45`), faixa fechando ao encerrar e compra saindo da pilha certa. Reaplicados por cima: `!P.treino` no descarte e o diagnóstico de efeitos no título |
| 20261205-052735 | Rede de proteção do `fx.js` (main ec92872, seção 2e): um efeito que falhe no aparelho some sozinho sem travar a jogada. Os dois `animate` diretos do `index.html` (voo antigo e rastro da barra de vida) também ficaram dentro de try/catch |
| 20261205-053428 | Estrada nunca vazia: se o turno começa sem Vulto e sem chefe, a próxima onda chega na hora (`estradaNuncaVazia` no motor, passo `explorar`); sem cartas para virar Vulto, entra o chefe ou a luta termina. Imagem de vitória e de derrota recortada na cabeça e no portão (`img.fimimg[src$=...]`), até chegar a arte larga pedida à sessão de arte |
| 20261205-053640 | Telas de vitória e de derrota com as imagens largas da sessão de arte (`img/mesa/vitoria_larga.webp` e `derrota_larga.webp`, 1600x900, commit f5a63d9); "Você caiu no Coração da Névoa" no lugar de "em O Coração" |
| 20261205-061713 | Cenas do tabuleiro hexagonal (seção 2f do ENTREGA_AO_JOGO.md, main 3a721c8), aprovadas pelo autor: o fim do turno vira cena no tabuleiro, no lugar do resumo, e as mudanças relevantes do meio do turno também viram cena. `tabuleiro.js` novo, 5 trocas do `aplicar_fx.py`. No treino e com "Reduzir movimento", fica o resumo |
| 20261205-063150 | Decisões do autor: Atordoado único (no lugar de Desnorteado, Atordoado e Apavorado; `atordoar()` no motor); bairro com um número só (Defesa fixa entra na vida, ataque tira losangos igual ao Ataque, Defesa das cartas vira losangos dourados `.integ i.ouro`; `escudoBairro`); lutas mais longas (+2 ondas, de 2,6 para 3,8 turnos); 1º chefe +12 de Vida (jogador novo vence 40%); chefes +3 por Profundeza (era 5; tudo no máximo 36%) |
| 20261205-064119 | Código organizado: o `index.html` (2.539 linhas) virou 56 linhas, mais `estilo.css` e nove `tela_*.js` por assunto (base, luta, explica, treino, som, folhas, acampamento, descida, jornada). Nenhuma linha de lógica mudou (remontar os arquivos dá o original). Os blocos `#fx-resultado` e `#fx-cartas` seguem no `index.html` |
| 20261205-065501 | Defeito achado pelo autor: os acampados paravam de atacar quando não vinha onda ao Portão. Agora atacam o bairro deles todo fim de turno (passo `devastar` com o texto "Os acampados atacam o X"); se o bairro já caiu, atacam o jogador (`golpearMercador`, tipo `ataque`). `intencao(P).acamp` traz o dano previsto, e o aviso embaixo dos acampados (`.acint`) mostra "No fim do turno, atacam o X: −N". Teste novo `teste_acampados.js` |
| 20261205-070458 | Bairros sem a caixa de Defesa (arte da sessão de arte, 061be5c, tamanho `mao`). `tabuleiro.js` da main 0e1688c (ritmo .72 e +450 ms por frase, artigo dos bairros, letra de 14 px no mínimo, defesa em dourado) e `prot: d.defTemp || 0` na `fxFoto()` (tela_som.js). **Ganchos `window.ARC_GANCHOS`** (tela_base.js, função `gancho()`): `depoisDoRender` (começo do `fxDepois`), `antesDoFimDoTurno` (antes do `M.fimDoTurno`), `fimDoTurno(ctx, passos)` (começo do `abrirResumo`; se algum devolver Promise, o jogo espera, não abre o resumo e faz o mesmo que o fecharInvasao), `antesDoVoo(ctx, cartaEl, alvoEl)` (no `jogar`), `noImpacto(ctx, {flutua, el})` (começo do `fxImpacto`), `aoVencer(ctx, vulto ou 'rei', 'espada'/'palavra'/'rendicao')` (começo do `posTentativa`). ctx = { P, M, U, Som, render }; cada gancho roda em try/catch. As trocas antigas seguem no lugar até a sessão de gráficos migrar |
| 20261205-072443 | Pedido do autor: mais mapas, subchefes, eventos e histórias. **Subchefes** (kit/cartas.py SUBCHEFES, 2 por Profundeza, 10 habilidades novas no motor: cova, dobre, anzol, mare, etiqueta, eco, corte, seiva, decreto, veu): a fileira inteira do andar 3 do mapa é do subchefe (laje `.dl.sub`, rótulo "Subchefe", aparece na Névoa); a luta é como a Elite, com Palavra e sem Audiência. **Eventos de lugar** (`eventos_lugar.js`, 4 por Profundeza, com aposta `sorte`) somados aos do guardião. **6 aberturas da Descida e 15 entradas de lugar** novas, que já entram (só texto). **Mapa temático por Profundeza**: `lugarDaFase()`, `data-lugar` na `.mesa`, fundo `img/descida/mesa_<lugar>.webp` e `TAB.chao = img/descida/chao_<lugar>.webp` (a lista vem de `KIT_DADOS.mapas_arte`). Subchefes, eventos de lugar e mapas só aparecem quando a arte chegar. Testes novos: `teste_subchefes.js`, `teste_eventos_lugar.js` |
| 20261205-073056 | Cenas do tabuleiro só pelos ganchos: `tabuleiro.js` da main 82c08d6 (com `TAB.foto` e os ganchos depoisDoRender, antesDoFimDoTurno e fimDoTurno; acampados na cena; "Próximo alvo: você"). Apagados `fxFoto`, `fxVigia`, o `setTimeout(fxVigia, 0)` e o bloco do `TAB.invasao` no `abrirResumo`; as 5 TROCAS_TABULEIRO não valem mais. O `tela_base.js` completa o `window.ARC_GANCHOS` que já existe (o tabuleiro.js carrega antes), em vez de criar outro |
| 20261205-073316 | `tabuleiro.js` da main 765a27b: o chão da cena usa `TAB.chao` (o mapa de cada Profundeza, quando a arte chegar). O ar animado por lugar (`ambiente.js`) e o destaque do subchefe (`subchefe.css`) aguardam a aprovação do autor |
| 20261205-083009 | Os 10 mapas da sessão de arte (aa12fbe) em `img/descida/mesa_<lugar>.webp` e `chao_<lugar>.webp`. O chão do tabuleiro troca por fase e aparece bem. O fundo da luta (`mesa_<lugar>`, inline na `.mesa.playmat`) quase não aparece: a imagem é vertical (1170x2532), com o tema no alto e no pé e o centro escuro, e o `cover` numa mesa mais larga mostra só o centro; além disso, a superfície roxa da mesa fica por cima. Pedido de solução à sessão de gráficos |
| 20261205-083839 | As 20 ilustrações dos eventos de lugar (sessão de arte, a59c880 e 5254f63) em `img/eventos/<id>.webp`: os eventos entram no sorteio de cada Profundeza. Na opção com aposta, a linha pequena do botão diz "Metade das vezes dá sorte." |

## Estrutura do código da tela (desde a 20261205-064119)

- `index.html`: só o esqueleto, as fontes, os blocos de estilo `#fx-resultado` e `#fx-cartas` e a lista de scripts.
- `estilo.css`: o estilo principal.
- `tela_base.js` (ajudantes, ícones, cartas) → `tela_luta.js` (mesa, jogada, aviso do alvo, faixa, fim do turno) → `tela_explica.js` ("O que é?") → `tela_treino.js` (tutorial) → `tela_som.js` → `tela_folhas.js` (folhas e Audiência) → `tela_acampamento.js` (título e Acampamento) → `tela_descida.js` → `tela_jornada.js` (Jornada e o `render()` de arranque, por último).
- São scripts comuns, carregados em ordem: o que é declarado no topo de um vale para os outros. O código que roda na hora (não dentro de função) só pode usar o que veio antes.

## Estado dos itens da prévia (do `ENTREGA_AO_JOGO.md`)

- **No jogo:** 1 a 18 (9 a 11 na 043231; 1 a 8 na 050431; tudo refeito a partir do script na 20261205-051537).
- **Defeito em aberto:** em 600 px de altura, a carta ampliada da seleção cobre a última linha da placa do Vulto de baixo (o revide). Pedido de solução enviado à sessão de gráficos.
