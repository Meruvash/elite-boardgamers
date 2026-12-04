# Melhorias novas, clareza e tutorial (04/12/2026)

## O que o playtest disse (1 dia de jogo)
1. O jogo precisa de tutorial.
2. Os combos ainda não estão intuitivos.
3. Não fica claro quais cartas de Palavra é preciso jogar para vencer.
4. A redução de custo das cartas precisa ficar visível.
5. As cartas de melhoria não funcionam: ninguém entende o que fazem, e todo mundo só pega carta de dano.
6. O dinheiro vale pouco: o Mascate não tem opções interessantes.

## O modelo novo de melhorias
**O que pesquisamos (fontes consultadas em 04/12/2026):**
- **Hades, bênçãos:** a mesma bênção vem em raridades (Comum, Rara, Épica, Heroica), com números maiores a cada raridade. Dá para subir a que você já tem. Fontes: [DBLTAP](https://www.dbltap.com/posts/hades-boon-rarity-guide-to-standard-and-special-boons-01ek30qqebzt), [Fextralife](https://hades.wiki.fextralife.com/Boons), [Prima](https://primagames.com/gaming/hades-guide-legendary-heroic-duo-boons).
- **Slay the Spire, relíquias:** itens permanentes que dão um bônus passivo pelo resto da tentativa. Têm raridades (cerca de 50% comum, 33% incomum, 17% rara), e algumas só o mercador vende. Fontes: [wiki.gg, Relic](https://slaythespire.wiki.gg/wiki/Relic), [Fandom, guia de relíquias](https://www.fandom.com/articles/1646-slay-the-spire-relics-guide-everything-you-need-to).

Usamos só as ideias de gênero. Os nomes, o tema e os números são do Arcvalion.

**A regra:**
- A melhoria vale para **todas as lutas da Descida**. Não se encaixa em carta e não tem carta para escolher depois.
- Cada melhoria diz o que faz em uma frase.
- **Bronze, Prata e Ouro** são a mesma melhoria com números maiores. Pegar de novo uma que você já tem sobe um nível.
- As **Raras** são únicas e mudam o jeito de jogar.
- Onde aparecem (sempre 3 opções diferentes): baú, baú de luta, Fenda, Santuário (Forjar), eventos e Mascate.
- A sorte de vir Prata, Ouro ou Rara melhora com a Profundeza e com a fonte. Fenda e Elite dão melhor que baú.

| Melhoria | Bronze | Prata | Ouro |
| --- | --- | --- | --- |
| Coração de Carvalho | +4 de Vida máxima | +7 | +10 |
| Escudo de Ferro | +1 de Guarda por turno | +2 | +3 |
| Lâmina Afiada | 1ª Espada do turno +2 de dano | +3 | +4 |
| Língua de Prata | 1ª Palavra do turno +1 ícone | +2 | +3 |
| Fôlego de Guerra | +1 de energia no 1º turno | nos 2 primeiros | nos 3 primeiros |
| Mão Rápida | +1 carta na 1ª mão | +2 | +3 |
| Sangue Frio | revide dos Vultos −1 | −2 | −3 |
| Couro Grosso | ataque do chefe −1 (mínimo 1) | −2 | −3 |
| Bolsa Funda | +2 de Crédito por luta | +3 | +4 |
| Mãos de Curandeiro | cura 2 por luta | 3 | 4 |
| Elo de Aço | +1 Elo por turno | +2 | +3 |
| Lanterna de Latão | +3 de Óleo máximo | +5 | +7 |

| Rara | Efeito |
| --- | --- |
| Coroa de Brasa | o 1º Vulto vencido em cada turno dá +1 de energia |
| Eco da Névoa | a 1ª carta de ataque de cada turno volta para a mão |
| Degrau de Ouro | a Escada vale em dobro |
| Corrente Dourada | fechar a Corrente do Elo dá +1 de energia |
| Escudo Espelhado | o chefe perde 2 de Vida toda vez que ataca você |
| Sorte do Mercador | +1 dado em toda tentativa |

As 18 melhorias antigas de encaixe (Espólios e Preceitos) saíram das ofertas da Descida. O código delas continua no motor, para a partida rápida e para a mesa.

## O Mascate (o dinheiro passa a valer)
- Sempre traz **1 carta rara** entre as 3 cartas.
- Vende **3 melhorias**: 6 (Bronze), 10 (Prata), 15 (Ouro) e 16 (Rara) de Crédito.
- Vende **+5 de Vida por 4 de Crédito**, uma vez por visita.
- Continua tirando 1 carta do baralho (4) e vendendo Óleo.

## Clareza na luta
- **Custo visível:** quando o custo de uma carta muda (Elo, Brasa, desconto), aparece um círculo verde com o custo novo em cima do custo impresso. Na barra da carta selecionada, o custo antigo aparece riscado.
- **Escada visível:** a carta que vai subir a escada mostra "+1" ou "+2" no canto, além do brilho branco.
- **Dica de combo em palavras:** uma linha acima da mão diz o que jogar agora. Exemplo: "Carta com (ícone) custa 1 a menos" e "Carta de custo 2 ganha +1 de força".
- **Combo na tela:** ao fazer um Elo, uma Escada ou fechar a Corrente, aparece um aviso grande.
- **Palavra, no painel embaixo do Vulto:**
  - a ordem é Urgência, Confiança, Valor;
  - o Valor aparece com cadeado até a Urgência encher.
- **Palavra, na carta selecionada:** uma frase diz o que falta e o que a carta dá. Exemplo: "Para convencer o Saqueador falta: 2 de Urgência, 2 de Confiança, 2 de Valor. Esta carta dá +1 Confiança e +2 do que faltar".
- **A Vida pisca** em vermelho quando cai.

## Tutorial guiado

Atualização (04/12/2026): o tutorial principal agora é o Treino com o Corvo, uma luta jogável. Veja `TREINO.md`. O foco de luz descrito abaixo ficou como a "Ajuda" rápida da luta.
- Na 1ª luta, um foco de luz passa por 6 ou 7 partes da tela, com uma frase curta em cada: energia, mão, Vultos, Espada ou Palavra, combos, chefe (se houver) e encerrar o turno.
- Tem "Pular", e o botão "Ajuda" no topo da luta repete o tutorial.
- O mapa já tinha a explicação própria ("? Como funciona").

## Animações: bibliotecas pesquisadas (licença permitida: MIT, CC0 ou Apache)
- **anime.js:** MIT. É a candidata se precisarmos de linhas do tempo mais complexas. Fonte: [repositório](https://github.com/juliangarnier/anime).
- **tsParticles:** MIT. Serve para partículas e confete. Fonte: [jsDelivr](https://www.jsdelivr.com/package/npm/@tsparticles/engine).
- **GSAP:** gratuito desde 30/04/2025, mas com licença proprietária, que não é MIT. Fica fora pela nossa regra. Fonte: [licença](https://gsap.com/community/standard-license/).
- canvas-confetti, Motion e auto-animate não tiveram a licença confirmada na pesquisa. Não usamos.

As animações desta entrega foram feitas em CSS, sem biblioteca: o golpe do chefe, o aviso de combo, o custo novo e a Vida piscando. Assim o jogo não ganha peso nem dependência. Todas respeitam o "reduzir movimento" do aparelho.

## Medição rápida (robô; o autor avisou que o robô joga mal)
- O robô pega uma melhoria ao acaso das 3.
- Com tudo no máximo: completa 33% das Descidas. A diretriz do autor é perto de 35%. Sem as melhorias novas, eram 5%.
- Sem nada no Acampamento: completa cerca de 1%, e a maioria cai no chefe da Profundeza 4. Antes, caía nas Profundezas 1 e 2.
