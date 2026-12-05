# Auditoria de clareza (05/12/2026)

Pedido do autor: "Precisamos que as regras do jogo e as opções disponíveis sejam tão claras que até uma criança de 5 anos consiga entender quais são as opções e quais as consequências de jogar cada carta. A maior reclamação é que as pessoas não estão entendendo o jogo."

Limites que vêm de decisões anteriores do autor: nada de bloco de texto fixo na mesa ("as palavras fixas atrapalham", 04/12) e nada escrito por cima das cartas ("não pode descaracterizar as cartas", 04/12). Por isso a clareza vem de três lugares: o aviso sobre o alvo, o modo "O que é?" e os símbolos novos (pedidos à sessão de arte).

## O que mudou

### 1. O aviso sobre o alvo diz a consequência em palavras
Ao escolher uma carta, cada monstro que pode ser alvo mostra o que acontece se você jogar ali.

| Antes | Agora |
|---|---|
| `−2~4 0%` | **tira 2 a 4** · ainda não vence · bate de volta −1 |
| `vence!` | **tira 5** · VENCE! |
| `+2 dados` (Palavra) | **conversa** · enche as barras marcadas · ainda não convence (ou "40% de convencer") |
| `Confunde · próxima Espada +2 · sem revide` | **Confunde** · a próxima Espada nele tira +2 · ele não vai bater de volta |
| `Ameaça · +1 Urgência · −1 Confiança · 4% de render` | **Ameaça** · +1 de Urgência, −1 de Confiança · 20% de chance de ele se render |
| `troca 2/4` | troca de modo: 2 de 4 |
| no chefe: só o dano | também "bate de volta −1" |

### 2. Modo "O que é?"
O antigo "Ajuda" do topo da luta virou **"O que é?"**, e o botão também aparece na Descida e no Acampamento. Tocando nele e depois em qualquer coisa, aparece uma bolha com o nome e o que aquilo faz, em frases curtas. Nada é jogado enquanto o modo está ligado. São 60 explicações: cada número do topo, energia, Guarda, Combo, Embalo, as pilhas, o monstro, as barras da conversa, o cadeado, Confuso, revide, Batalha e Audiência, as intenções ("vai atacar", "vai andar", "fica mais forte"), o bairro e as partes dele, cada tipo de sala do mapa, Clarear, as matérias-primas, as moedas do Acampamento, o Favor. O passeio guiado antigo abre de dentro do modo.

### 3. Textos que eram código ou abreviação
- "+1 Fort." → "fica mais forte" (com o símbolo de Fortificação).
- "4 vs 1 · Celeiro −3 · CAI" → "vai atacar · Celeiro: −3 e CAI"; "aguenta" → "o bairro aguenta".
- "avança" → "vai andar".
- "NA FRENTE" → "MAIS PERTO".
- "Brumas 3 / Descarte 0" → "Brumas (comprar) 3 / Descarte (usadas) 0".
- "SENTINELA 2 dados" → "SENTINELA rola 2 dados".
- "ondas 2" → "faltam 2 ondas"; "Etapa 1: 0/3" → "faltam 3 vitórias para carta nova".
- O marcador de energia ganhou a palavra "energia".
- Mapa: "Desvendado 10% · 70% dá prêmio extra" → "Você já viu 10% do andar. Veja 70% e o chefe dá prêmio extra."; "Clarear (2)" → "Clarear: ver as salas à frente (2 de óleo)"; "Acampamento:" → "Para o Acampamento:".
- Mascate: o preço das cartas ganhou a moeda; "Comprar por 8" → "Comprar por 8 Crédito"; "Tirar 1 carta (4)" → "por 4 Crédito".

### 4. Tirado da tela o que não faz nada
Na Descida, o **Relógio de Guerra**, o **Prestígio** e a **Suspeita** apareciam, mas não mudam nada lá (só contam na luta avulsa). Saíram da tela da Descida. Continuam na luta avulsa, onde valem.

### 5. Símbolos novos (pedidos à sessão de arte)
Lista completa de cerca de 90 símbolos enviada em 05/12, com a regra de desenho (uma ideia por símbolo, silhueta chapada, legível a 24 px, cor por família: vermelho Espada, azul Palavra, verde ganho, dourado recursos, roxo Névoa). Prioridade: energia (hoje é um punho; vai virar raio), Palavra, revide, "vai andar", "vai atacar bairro", cadeado, rendição, Elo, Escada, Combo, Batalha, Audiência, Relógio. Quando chegarem, entram no jogo com os mesmos nomes de arquivo.

### 6. Símbolos de clareza no jogo (lotes 1 a 4, sessão de arte, 05/12/2026)
50 ícones entraram em `img/ic_<id>.png`. Os que já existiam com o mesmo nome (energia, espada, vida, ataque, defesa, integridade, fortificação, dado, urgência, confiança, valor, confuso, ameaça, muralha, vigília, óleo) foram trocados pela versão nova. Os novos já aparecem na tela: revide e Palavra no aviso do alvo, rendição, "vai andar" e "vai atacar" nas intenções, cadeado nas barras, Batalha e Audiência no chefe, Brumas e Descarte nas pilhas, Relógio, Combo, Embalo, Elo e Escada na dica de combo, Aliado e Suspeita no topo, e todos no modo "O que é?". O marcador de energia ganhou a palavra "energia" dentro dele.

### 7. Beleza (decisão do autor, 05/12/2026)
"Todos os efeitos de clareza precisam ser bonitos. Tudo que for feio, que não tiver estilizado, bem feito, com gráfico legal, não é pra colocar. Sempre pesquisar a sessão de melhorias gráficas para saber qual é a solução mais eficiente e mais bonita. Não quero ver janelinha preta e palavras com fonte feia."

**Regra a partir daqui:** toda mudança visual passa antes pela sessão "Melhorias gráficas Arquivalho" (`prototipos/arcvalion/graficos/` no ramo dela: `PLANO_GRAFICOS.md`, `CLAREZA_E_BELEZA.md`, `lab/`). O que não estiver no padrão não entra.

**O que mudou:**
- As caixas pretas (aviso do alvo, bolha do "O que é?", intenções dos monstros) viraram **placas de pergaminho** iguais às caixas de texto das cartas. Têm moldura dourada, título em Cinzel, texto em Source Serif e uma faixa de cor no topo: carmesim para Espada, azul-safira para Palavra.
- O aviso do alvo ficou em 2 ou 3 linhas curtas, com os ícones no lugar das palavras longas: "⚔ 2–4 · não vence · ↩ −1 ❤"; "Ameaça · +1–2 ⏳ −1 🤝 · 🏳 20%".
- Os botões do "O que é?" usam os botões dourados do jogo.
- Saiu a palavra "energia" de dentro do marcador: precisaria de letra abaixo do mínimo para caber.
- **Efeitos da sessão de gráficos integrados (Etapas 1 e 2):** `fx.js` (MIT) e as 13 trocas do `aplicar_fx.py` dela. São a carta voando em arco, a seta curva no arrasto, o tremor por trauma, o número de dano proporcional, o Vulto se desfazendo em névoa, a mão sem pular (FLIP), os números que pulsam, a energia voando até a carta, o brilho das raras e da exclusiva, o golpe de clímax nas cartas de custo 4 a 7 e o ampliar até a versão de leitura.

## O que ainda falta
- Os lotes seguintes de ícones (salas, Oficina, forjas, moedas do Acampamento, Favor) entram quando chegarem.
- Na tela de 600 px de altura, os bairros ficam atrás da mão; só aparecem rolando.
- Na tela de 600 px, a carta ampliada ainda cobre a última linha do aviso do monstro que fica mais embaixo na estrada.
- A carta impressa (texto pequeno no celular) continua sendo lida pela versão de leitura ampliada.

## Conferido
Testes do motor todos passando; robô do tutorial completa as 4 lições; auditoria de letra em 29 telas a 600 px sem nenhum problema; modo "O que é?" respondendo certo em 844 e 600 (fotos em `v87/`).
