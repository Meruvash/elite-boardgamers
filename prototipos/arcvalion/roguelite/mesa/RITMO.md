# Ritmo roguelite (regras do jogo digital)

**Status: proposta, em teste pelo editor.** O editor joga e avalia o fluxo. O robô de simulação não é a referência; só se usa simulação quando for mesmo necessário (decisão do editor, 03/12/2026).

Sobre as regras do Teste 1, o digital muda o seguinte:

1. **Monstros desde o começo.** A estrada começa com 2 ondas, uma na Muralha e uma no Campo, cada uma com 1 Vulto.
2. **Mão de 5.** A partida começa com 5 cartas, e a mão volta a 5 no fim de cada rodada, com cartas aleatórias do descarte.
3. **Energia.** As 3 ações da rodada aparecem numa esfera ao lado da mão.
4. **Joga quando quiser.** Qualquer carta pode ser jogada antes ou depois da Invasão.
5. **Ataca qualquer Vulto.** O alcance não limita o alvo. A Guarda do Rei-Cinza continua valendo.
6. **Combo.** Cada carta já jogada na rodada dá +1 na próxima tentativa, até +2.
7. **Vencer um Vulto devolve a carta do verso dele para a sua mão.** É a mecânica do jogo e não mudou.
8. **Estrada limpa:** quando não sobra nenhum Vulto na mesa (estrada e Acampados), você ganha uma recompensa: escolha 1 de 3 cartas novas para o baralho.

**Na tela:** toque numa carta e os monstros que ela alcança brilham. Toque no monstro, escolha o Reforço se quiser e role.

## Turno direto (03/12/2026)

Veio da reclamação do editor sobre o fluxo, repassada pela sessão das cartas: "você clica, quer essa carta, acabou a vez, passa, próximo turno".

- **Sem menu de Crescimento, sem fase Lenta e sem Mercado dentro da luta.** Melhorias, torres e Ofícios ficam nas paradas da Jornada.
- **Tocar a carta joga.** Se ela tem efeito, ele acontece na hora. Se ela ataca e só há 1 alvo, vai sozinha; com vários alvos, toque no monstro.
- **Sem janela de Reforço.** O Combo faz esse papel.
- **O turno acaba sozinho** quando a energia acaba ou nenhuma carta da mão serve. O botão "Encerrar turno" para antes.
- **A Invasão roda sozinha** entre os turnos, num painel que fecha sozinho (ou com um toque). A mão volta a 5.

## Regras v0.3, decididas pelo editor (repassadas pela sessão das cartas, 03/12/2026)

- O Turno direto é **a regra** do jogo, no digital e no físico; o fluxo de 6 fases saiu.
- **Baú de Espólio** (modelo Vampire Crawlers): vencer uma Criatura que dá Espólio guarda um baú, e um Vulto de nível 3 dá baú raro, só com Espólios de custo 3 ou mais.
  - O baú abre depois da luta, quando a estrada fica limpa ou quando o Trecho é vencido, nunca no meio de um turno.
  - Ao abrir: escolha 1 de 3 Espólios e encaixe numa carta, ou troque o baú por 3 de Crédito.

## Etapas, Mascate e dificuldade (03/12/2026)

O editor pediu (1) cartas novas ao vencer, (2) lugar para comprar cartas e melhorias e (3) ajuste da dificuldade.

**Etapa.** A cada 3 Vultos vencidos, ou quando a estrada fica limpa, a Etapa acaba. O modelo é o do Slay the Spire: carta nova depois de cada luta e loja no caminho.
1. **Carta nova:** escolha 1 de 3 Ofícios novos, ou pule.
2. **O Mascate:** a loja abre logo depois:
   - 2 cartas novas por 4 de Crédito cada;
   - 3 melhorias pelo preço da tabela, encaixadas numa carta;
   - tirar 1 carta do baralho por 3 de Crédito.
3. Vencer o Vulto continua devolvendo a carta do verso dele para a mão.

**Dificuldade.** O robô do turno direto (`node mesa/simular_direto.js 400`) vencia **0%**. Quase todas as derrotas vinham da fase do Rei-Cinza: a Guarda ficava fechada pelos Vultos Acampados enquanto o Rei destruía um Distrito por turno. Ajustes:
- a Guarda do Rei-Cinza só fica fechada com Vulto **na estrada**; os Acampados não contam;
- os Distritos têm Integridade 4 (antes, 3);
- o Rei-Cinza devasta a cada 2 turnos (antes, todo turno).

| Robô guloso (400 partidas) | Antes | Agora |
|---|---|---|
| Partida rápida | 0% | 44% |
| Aprendiz | 0% | 27% |
| Normal | 0% | 20% |
| Pesadelo | não medido | 18% (300 partidas) |

O robô joga mal: um jogador deve vencer mais. Quem dá a palavra final é o editor jogando.
