# O Treino com o Corvo (tutorial jogável)

Data: 04/12/2026. Pedido do autor, no mesmo dia: "O Tutorial precisa ser bastante divertido e minuciosamente explicativo, o cara tem que sair de lá entendendo todas as mecânicas necessárias pra jogar bem."

O tutorial antigo (um foco de luz com 7 frases) virou a "Ajuda" rápida da luta. O tutorial de verdade agora é uma luta jogável.

## Como funciona

- É uma luta real, com as regras normais do motor (`MESA.treino()` em `motor_mesa.js`). Só três coisas são combinadas: a mesa e a mão de cada lição, a fila dos dados (`P.dadosFixos`) e o fato de a luta não acabar antes do chefe de treino.
- O Corvo fala num balão, aponta com um anel dourado e só o toque certo responde. O balão fica sempre do lado oposto ao que o dedo precisa tocar.
- Abre sozinho na primeira vez que o jogador toca em "Começar a Descida". Também está no botão "Treino com o Corvo" da tela inicial.
- "Pular o treino" aparece em todos os balões (pede confirmação com um segundo toque).
- Quem termina ganha 10 Memórias no Acampamento, uma única vez.

## O que cada lição ensina

| Lição | Mesa | O que o jogador faz | O que aprende |
|---|---|---|---|
| 1. A Espada | Sombra do Medo no Portão, Lobo da Fumaça na Muralha | Golpe de Guarda, Carroças em Barricada, Investida, Encerrar turno | Energia e custo, a estrada (Campo, Muralha, Portão), Vida e Ataque, dados da Espada (1 a 7), a etiqueta REVIDA, o Elo (verde), o Combo (+1 por carta, até +2), a Guarda, a carta do Vulto vencido indo para a mão, a Escada (branco), o Embalo, o resumo do fim do turno |
| 2. A Palavra | Arauto do Rei-Cinza (Pessoa) | O Espelho do Amanhã, Proposta Selada | As três barras (Urgência, Confiança, Valor), o cadeado do Valor, dados da Palavra (8 a 20), a Escada na Palavra, o Aliado, o aviso de que bater numa Pessoa zera a conversa |
| 3. O chefe | Sombra de Treino (Vida 30, Ataque 3) com uma Sentinela na estrada | Bolsa de Viagem, Golpe de Guarda, Carroças, Investida, Encerrar turno | A Guarda do chefe, o revide na hora, a Escada começando do custo 0, custo igual mantém o degrau, a Corrente (3 Elos), o golpe do chefe em você e na cidade todo turno |
| Prova final | A mesma Sombra, Vida cheia para o jogador | Joga sozinho até derrubar | Junta tudo sem ajuda |

Depois da vitória, quatro páginas curtas: o Diploma (resumo das regras), o mapa da Descida (caminhos, Óleo, Clarear, tipos de sala), Melhorias e Mascate (Bronze, Prata, Ouro, Rara; Crédito; Audiência) e o Acampamento (Memórias, Pedras, Chaves, Cinza Fria).

## Números do roteiro

Todos saem das cartas do kit (`kit/cartas.py`) e das regras do motor. Os dados combinados são: lição 1: 3, 5, 12, 15, 4, 16; lição 2: 9, 3, 5, 2; lição 3: 3, 6, 4, 18, 10, 11, 9, 12 e mais seis dados sem acerto. Na prova final os dados são sorteados.

O chefe "Sombra de Treino" só existe no treino. Não é carta do jogo físico.

## Testes

- `node teste_treino.js` joga o roteiro inteiro no motor e confere cada lição. A publicação do site é cancelada se ele falhar.
- No navegador, um robô seguiu só os toques liberados pelo Corvo, a 390×844 e a 390×600.

## Arte

O retrato do Corvo usa por enquanto o brinquedo da mesa (`img/playmat/brinquedo_corvo_pousado.webp`). O retrato próprio foi pedido à sessão das artes em 04/12/2026 (`img/tutorial/corvo.webp`).

## Atualização de 04/12/2026: lição de misturar e letra grande

Pedido do autor: "como a gente colocou regras novas no jogo, a gente precisa dessa explicação no tutorial. A tela fica muito pequena no celular e ninguém está conseguindo ler nada. A fonte tem que ser grande o suficiente para até uma pessoa idosa conseguir ler no celular. Você tem que garantir que a fonte continue bonita."

- **Lição nova, "Misturar" (3 de 4):** entra depois da Palavra e antes do chefe (`TREINO[5]` em `motor_mesa.js`). Um Saqueador que já tem 4 de dano: Palavra Mansa o deixa CONFUSO +2 e o Golpe de Guarda o derruba com o bônus. Um Desertor que já estava ouvindo (Confiança cheia): a Carroças o AMEAÇA, enche a Urgência e tira 1 de Confiança. O Diploma ganhou a linha "Misturar".
- **Letra:** o texto do Corvo passou de 15,5 px para 20 px (18 px em telas com menos de 700 px de altura), na mesma fonte (Source Serif 4). Rótulo da lição: 12 para 15 px. Botões: 15 para 18 px, com 48 px de altura. Diploma e páginas finais: 15,5 para 19 px; legenda das salas: 13 para 17 px, em uma coluna. As dicas antigas (mapa): 16 para 19 px.
- Referências de tamanho (em `LEGIBILIDADE.md`): 17 pt é o padrão do iOS; 18 px é o mínimo das diretrizes de acessibilidade do Xbox para celular.
- **Uma ideia por balão:** com a letra maior, as falas longas foram partidas em duas. O balão agora usa a largura toda (o Corvo foi para a linha do título).
- Conferido pelo robô em 844, 660 e 600 de altura: 58 a 69 passos, nenhum balão cobre o que precisa ser tocado, nenhum passa de 45% da tela.
