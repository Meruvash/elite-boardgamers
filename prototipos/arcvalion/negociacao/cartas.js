// Cartas de negociação de Arcvalion: Pedidos abertos, Necessidades secretas e Objeções.
// Categorias (respondem às Perguntas de Sondagem): Dinheiro, Cartas, Proteção, Casas, Reputação, Tempo.
const CAT = {
  din: {n: 'Dinheiro', c: '#c99422'},
  car: {n: 'Cartas', c: '#3d7a5c'},
  pro: {n: 'Proteção', c: '#8e2a22'},
  cas: {n: 'Casas', c: '#5b4a8a'},
  rep: {n: 'Reputação', c: '#2f6f8f'},
  tem: {n: 'Tempo', c: '#7a63a8'},
};

// Pedido aberto: fica à vista. Quem atende ganha a recompensa (do banco). Cumprido, o dono compra outro.
const PEDIDOS = [
  {cat: 'din', n: 'Empréstimo de Viagem', p: 'Me empreste <b>3 Crédito</b> agora. Devolvo <b>4</b> na próxima rodada, com selo.', r: '+1 Prestígio'},
  {cat: 'din', n: 'Sócio na Compra', p: 'Pague <b>metade</b> de uma melhoria que eu comprar nesta rodada (mínimo 1 Crédito).', r: '+1 Prestígio'},
  {cat: 'din', n: 'Fiador do Selo', p: 'Dê o seu <b>aval</b> a um Selo meu nesta rodada.', r: '+1 Crédito a mais'},
  {cat: 'din', n: 'Taxa do Notável', p: 'Pague por mim <b>2 Crédito</b> a um Notável da cidade.', r: '+2 Prestígio'},
  {cat: 'car', n: 'Lâmina Emprestada', p: 'Me empreste uma carta de <b>Espada</b> até o fim da rodada.', r: '+1 Prestígio'},
  {cat: 'car', n: 'Voz Emprestada', p: 'Me empreste uma carta de <b>Palavra</b> até o fim da rodada.', r: '+1 Prestígio'},
  {cat: 'car', n: 'Troca de Ofício', p: 'Troque comigo <b>uma melhoria</b> já encaixada, de igual custo.', r: '+1 Prestígio'},
  {cat: 'car', n: 'Fardo Dividido', p: 'Fique com o meu <b>Vício</b>. Eu pago <b>3 Crédito</b> por isso.', r: 'os 3 Crédito'},
  {cat: 'pro', n: 'Guarda no Portão', p: 'Enfrente um Vulto da onda que vai atacar <b>o meu Distrito</b>.', r: '+2 Prestígio'},
  {cat: 'pro', n: 'Ombro Amigo', p: 'Dê <b>Apoio</b> à minha próxima tentativa.', r: '+1 Prestígio além do Apoio'},
  {cat: 'pro', n: 'Trégua Selada', p: 'Prometa, com selo, <b>não usar Ardil</b> contra mim por 2 rodadas.', r: '+1 Prestígio'},
  {cat: 'pro', n: 'Pedra por Pedra', p: 'Construa uma <b>torre</b> no meu Distrito. Eu pago metade.', r: '+1 Prestígio'},
  {cat: 'cas', n: 'Vaga Cedida', p: 'Me ceda a sua vaga numa <b>trilha de Casa</b> neste Conselho.', r: '+2 Crédito'},
  {cat: 'cas', n: 'Apresentação', p: 'Feche comigo um <b>Contrato Conjunto</b>, com a divisão combinada na hora.', r: '+1 Prestígio'},
  {cat: 'cas', n: 'Favor da Casa', p: 'Use uma <b>habilidade de Casa</b> sua a meu favor, uma vez.', r: '+1 Prestígio'},
  {cat: 'cas', n: 'Mesma Bandeira', p: 'Aloque um trabalhador na <b>mesma trilha</b> que eu nesta rodada.', r: '+1 Crédito'},
  {cat: 'rep', n: 'Palavra Devolvida', p: 'Me devolva <b>um selo de cera</b> meu que está com você.', r: '+2 Crédito'},
  {cat: 'rep', n: 'Bode Expiatório', p: 'Assuma <b>1 Suspeita</b> minha.', r: '+3 Crédito'},
  {cat: 'rep', n: 'Pacto Público', p: 'Troque selos comigo num <b>pacto de não agressão</b> de 2 rodadas.', r: '+1 Prestígio'},
  {cat: 'rep', n: 'Visita de Cortesia', p: 'Traga o seu mercador para <b>o meu Distrito</b> nesta rodada.', r: '+1 Crédito'},
  {cat: 'tem', n: 'Antes do Sino', p: 'Enfrente com carta <b>Rápida</b> o Vulto que está no Portão.', r: '+2 Prestígio'},
  {cat: 'tem', n: 'Chamado Urgente', p: 'Use <b>Chamar das Brumas</b> no meu Distrito nesta rodada.', r: '+1 Prestígio'},
  {cat: 'tem', n: 'Fila do Mercado', p: 'Me ceda a sua <b>vez de propor</b> na mesa de negócios.', r: '+1 Crédito'},
  {cat: 'tem', n: 'Recado Rápido', p: 'Feche qualquer negócio comigo <b>antes do fim da ampulheta</b>.', r: '+1 Crédito'},
];

// Necessidade secreta: só o dono vê. Quem a cumprir num negócio ganha a Venda Consultiva (+2 Prestígio).
const NECESSIDADES = [
  {t: ['din', 'tem'], n: 'Caixa Vazio', p: 'Receber, num só negócio, <b>4 Crédito ou mais</b> de outro jogador.', pz: 'até a rodada 5', r: '+3 Prestígio'},
  {t: ['car', 'pro'], n: 'Arsenal Vazio', p: 'Receber de outro jogador uma carta de <b>Espada</b>, dada ou emprestada.', pz: 'até o fim', r: '+2 Prestígio'},
  {t: ['pro', 'tem'], n: 'Muralhas do Porto', p: 'Outro jogador vencer um Vulto <b>no Distrito onde você está</b>.', pz: 'antes da próxima Invasão', r: '+3 Prestígio'},
  {t: ['cas', 'pro'], n: 'Herança dos Druvar', p: 'Subir na trilha da <b>Casa Druvar</b> numa vaga cedida por outro jogador.', pz: 'até o fim', r: '+2 Prestígio e +1 Defesa'},
  {t: ['rep', 'cas'], n: 'Nome Limpo', p: 'Ficar com <b>0 Suspeita</b> com a ajuda de outro jogador.', pz: 'até o fim', r: '+3 Prestígio'},
  {t: ['rep', 'tem'], n: 'Sócio de Confiança', p: 'Receber um <b>selo de cera</b> de outro jogador e ver a promessa cumprida.', pz: 'até a rodada 6', r: '+2 Prestígio'},
  {t: ['din', 'rep'], n: 'Dívida Antiga', p: 'Outro jogador pagar os <b>3 Crédito</b> de uma Dívida sua.', pz: 'até o fim', r: 'A Dívida sai e +2 Prestígio'},
  {t: ['cas', 'din'], n: 'Contrato da Vida', p: 'Fechar um <b>Contrato Conjunto</b> e ficar com a maior parte.', pz: 'até o fim', r: '+3 Prestígio'},
  {t: ['car', 'rep'], n: 'Medo do Escuro', p: 'Outro jogador aceitar ficar com o seu <b>Vício</b>.', pz: 'até o fim', r: '+2 Prestígio'},
  {t: ['pro', 'din'], n: 'Torre no Celeiro', p: 'Uma <b>torre</b> no seu Distrito, paga em parte por outro jogador.', pz: 'até a rodada 6', r: '+2 Prestígio'},
  {t: ['tem', 'car'], n: 'Pressa do Mensageiro', p: 'Receber <b>Apoio</b> em duas tentativas na mesma rodada.', pz: 'até o fim', r: '+3 Prestígio'},
  {t: ['car', 'cas'], n: 'Mapa das Brumas', p: 'Outro jogador olhar as Brumas e <b>contar a você</b> o Vulto do topo.', pz: 'até a rodada 4', r: '+2 Prestígio'},
];

// Objeção: quem recebe uma proposta a baixa e lê a fala. Quem contornar e fechar ganha +1 Prestígio.
const OBJ = {
  preco: {n: 'Preço', c: '#b08a2e', trilha: 'Valor'},
  prazo: {n: 'Prazo', c: '#6b4f9a', trilha: 'Urgência'},
  conf:  {n: 'Confiança', c: '#2f6f8f', trilha: 'Confiança'},
  aut:   {n: 'Autoridade', c: '#5c5148', trilha: 'Aval'},
};
const OBJECOES = [
  {o: 'preco', f: '“Está caro para o que entrega.”', k: 'Acrescente <b>1 Crédito</b> ou <b>1 carta</b> à oferta.', d: 'Não baixe o preço: mostre o que ele ganha.'},
  {o: 'preco', f: '“O mercador do Porto faz por menos.”', k: 'Iguale com <b>1 Crédito</b> <i>ou</i> diga o que só você oferece e acrescente <b>1 ícone de Moeda</b>.', d: 'Compare valor, não preço.'},
  {o: 'preco', f: '“Não tenho caixa agora.”', k: 'Aceite pagamento <b>na próxima rodada</b>, com selo dele.', d: 'Às vezes o problema é o fluxo, não o valor.'},
  {o: 'preco', f: '“Isso vale metade.”', k: 'Acrescente <b>2 Crédito</b>, ou divida a recompensa meio a meio.', d: 'Ancore alto e ceda devagar.', forte: true},
  {o: 'preco', f: '“Quanto você ganha nisso?”', k: 'Mostre a sua parte <b>e</b> acrescente 1 Crédito.', d: 'Transparência compra confiança.'},
  {o: 'preco', f: '“Caro demais…” <i>(mas o medo é outro)</i>', k: '<b>Escondida:</b> só contorna com uma <b>garantia</b> (selo ou Apoio). Crédito não resolve.', d: 'Descubra a objeção verdadeira antes de responder.', esc: 'conf'},
  {o: 'prazo', f: '“Agora não. Volte depois do cerco.”', k: 'Ofereça cumprir a sua parte <b>nesta rodada</b>.', d: 'Mostre o custo de esperar.'},
  {o: 'prazo', f: '“Preciso pensar.”', k: 'Faça <b>uma pergunta</b> sobre o que o prende e responda a ela.', d: '“Pensar” costuma esconder uma dúvida concreta.'},
  {o: 'prazo', f: '“A onda chega antes do seu prazo.”', k: 'Jogue uma carta <b>Rápida</b> como parte do acordo.', d: 'Prove que dá tempo.'},
  {o: 'prazo', f: '“Só na próxima rodada.”', k: 'Aceite, mas peça <b>1 selo</b> dele para segurar o acordo.', d: 'Feche o compromisso, mesmo que a entrega espere.'},
  {o: 'prazo', f: '“Não vale a pressa.”', k: 'Mostre a onda que vem: acrescente <b>1 Ampulheta</b> ou 1 Esperança ao acordo.', d: 'Urgência real convence; urgência falsa queima.', forte: true},
  {o: 'prazo', f: '“Sem tempo…” <i>(mas falta caixa)</i>', k: '<b>Escondida:</b> só contorna com <b>Crédito</b> (1 ou mais) ou pagamento parcelado.', d: 'Ouça o que não foi dito.', esc: 'preco'},
  {o: 'conf', f: '“Da última vez você não cumpriu.”', k: 'Entregue <b>1 selo de cera</b> como garantia.', d: 'Reputação se paga com garantia, não com discurso.'},
  {o: 'conf', f: '“Quem me garante?”', k: 'Traga um <b>terceiro</b> que dê aval ou Apoio ao acordo.', d: 'Prova social vale mais que promessa.'},
  {o: 'conf', f: '“Você paga primeiro.”', k: 'Entregue a sua parte <b>antes</b> da dele.', d: 'Quem dá o primeiro passo ganha a mesa.'},
  {o: 'conf', f: '“Você é amigo do meu rival.”', k: 'Prometa, com selo, <b>não apoiar</b> o rival nesta rodada.', d: 'Trate a relação, não só o negócio.'},
  {o: 'conf', f: '“Não acredito no seu número.”', k: 'Mostre <b>atrás da tela</b> o que for preciso <b>e</b> entregue 1 selo.', d: 'Abra o jogo quando a desconfiança travar tudo.', forte: true},
  {o: 'conf', f: '“Não confio…” <i>(mas a pressa é outra)</i>', k: '<b>Escondida:</b> só contorna cumprindo <b>nesta rodada</b>.', d: 'Pergunte “o que precisaria acontecer para fecharmos?”.', esc: 'prazo'},
  {o: 'aut', f: '“Preciso consultar a Casa.”', k: 'Consiga o <b>aval</b> de outro jogador no seu Distrito.', d: 'Descubra quem decide e fale com ele.'},
  {o: 'aut', f: '“Meu sócio decide.”', k: 'Faça a proposta também ao <b>jogador à esquerda dele</b> e feche com os dois.', d: 'Venda para o grupo que decide.'},
  {o: 'aut', f: '“O Conselho não aprova isso.”', k: 'Pague <b>1 Notável</b> (2 Crédito ao banco) para dar aval.', d: 'Entenda as regras da casa do cliente.'},
  {o: 'aut', f: '“Só fecho com quem tem nome.”', k: 'Mostre <b>Prestígio 2 acima</b> dele <i>ou</i> traga 1 Apoio de quem tem.', d: 'Credencial abre portas.'},
  {o: 'aut', f: '“Não é comigo, fale com os Lenmark.”', k: 'Ofereça <b>1 vaga na trilha</b> de Casa como parte do acordo.', d: 'Dê ao intermediário um motivo para levar a proposta.', forte: true},
  {o: 'aut', f: '“A Casa não deixa…” <i>(mas é preço)</i>', k: '<b>Escondida:</b> só contorna com <b>1 Crédito</b> ou mais.', d: 'Autoridade às vezes é desculpa educada.', esc: 'preco'},
];
if (typeof module !== 'undefined') module.exports = {CAT, PEDIDOS, NECESSIDADES, OBJ, OBJECOES};
