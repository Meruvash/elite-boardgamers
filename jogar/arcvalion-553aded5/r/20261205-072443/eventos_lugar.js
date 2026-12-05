// Eventos ligados ao LUGAR de cada Profundeza (e não ao guardião sorteado), aberturas novas da Descida
// e textos de entrada de cada Profundeza. Pedido do autor (05/12/2026): menos repetição nas histórias
// iniciais, "coisinhas mais interessantes". Só texto e efeitos; quem usa isto é o descida.js.
//
// Formato de cada evento: { id, titulo, local, texto, opcoes: [ { txt, res, ef } ] }
// ef usa as mesmas chaves do descida.js (vida, vidaMax, credito, oleo, aliados, melhoria, bau, carta, rara, remover)
// e uma chave nova, sorte: { chance (em %), ok: {ef}, mal: {ef}, okTxt, malTxt }. Quando há sorte, o ef da opção
// não tem outras chaves: o custo, se houver, está dentro de ok e de mal.

const LUGAR = {
  // 0: As Criptas sob Valderren
  0: [
    { id: 'placa_trocada', titulo: 'A Placa Trocada', local: 'Sob a Rua das Candeias',
      texto: 'Um rapaz da Casa Lenmark está sentado no chão, com um mapa no colo e uma placa de rua em cada mão. Ele copiava as placas das galerias para a Guilda, mas a Névoa mudou a pedra de lugar, e agora a Rua das Candeias fica onde ontem ficava a Rua do Poço. Ele pergunta, muito educado, se você sabe que dia é hoje.',
      opcoes: [
        { txt: 'Levá-lo até a escada: −3 Óleo, +1 Aliado', res: 'Ele conta os passos em voz alta o caminho inteiro. Na escada, jura que vai lembrar de você quando o mapa da cidade for refeito.', ef: { oleo: -3, aliados: 1 } },
        { txt: 'Trocar sua comida pelo caderno dele: −2 Vida, escolha 1 de 3 cartas', res: 'O caderno tem desenhos de cada placa, e nas margens umas anotações que não são de mapa nenhum.', ef: { vida: -2, carta: 1 } },
        { txt: 'Dizer o dia e seguir', res: 'Ele agradece, escreve o dia no canto do mapa e volta a olhar para as duas placas.', ef: {} },
      ] },
    { id: 'contrabandista_de_sal', titulo: 'O Contrabandista de Sal', local: 'Sob o Mercado',
      texto: 'Um homem chamado Bento empurra um carrinho de sacos pelas criptas, com as rodas enroladas em pano para não fazer barulho. É sal da Casa Corwen, passando por baixo da cidade para não pagar o imposto da Guilda. Ele diz que a Névoa não gosta de sal, e que por isso ainda está vivo.',
      opcoes: [
        { txt: 'Comprar carne salgada: −3 Crédito, +5 Vida', res: 'É dura como sola e a melhor coisa que você comeu em dias. Bento cobra o preço de cima, sem imposto.', ef: { credito: -3, vida: 5 } },
        { txt: 'Ajudar a empurrar o carrinho: −2 Vida, +4 Crédito', res: 'O carrinho pesa como um morto. No fim do túnel, Bento paga certinho e some numa fresta que você não tinha visto.', ef: { vida: -2, credito: 4 } },
        { txt: 'Deixar passar sem perguntar nada', res: 'Ele toca o chapéu e segue. O rastro de sal no chão brilha um pouco na luz da lanterna.', ef: {} },
      ] },
    { id: 'jogo_dos_ossinhos', titulo: 'O Jogo dos Ossinhos', local: 'A cripta dos coveiros',
      texto: 'Dois coveiros velhos jogam ossinhos em cima de uma tampa de túmulo, à luz de um toco de vela. Eles fazem isso aqui embaixo porque a Guilda proibiu o jogo lá em cima. Um deles tem só três dedos e ganha sempre. Eles abrem espaço na tampa para você.',
      opcoes: [
        { txt: 'Apostar moedas: se der sorte, +6 Crédito; se der azar, −3 Crédito', res: 'Os ossinhos rolam na pedra fria.',
          ef: { sorte: { chance: 50, ok: { credito: 6 }, mal: { credito: -3 }, okTxt: 'Os ossinhos caem certos. O coveiro de três dedos ri e paga, e diz que é a primeira vez em vinte anos.', malTxt: 'O coveiro de três dedos ganha de novo. Ele guarda as moedas sem pressa, como quem já sabia.' } } },
        { txt: 'Apostar o óleo da lanterna: se der sorte, 1 carta rara; se der azar, −3 Óleo', res: 'Eles olham a lanterna com vontade.',
          ef: { sorte: { chance: 50, ok: { rara: 1 }, mal: { oleo: -3 }, okTxt: 'Você ganha. Em vez de moedas, eles pagam com uma coisa tirada de um túmulo antigo, enrolada num pano.', malTxt: 'Você perde. Eles enchem a vela com o seu óleo e a chama sobe alegre.' } } },
        { txt: 'Só olhar e seguir', res: 'Você aprende que o de três dedos esconde um ossinho na manga. Não diz nada.', ef: {} },
      ] },
    { id: 'sala_que_aperta', titulo: 'A Sala que Aperta', local: 'Sob a Rua dos Tecelões',
      texto: 'As paredes desta sala chegam um pouco mais perto cada vez que você pisca. No meio, o que sobrou de uma barraca do Mercado que caiu aqui com a Névoa: rolos de pano, um baú pequeno, uma gaiola vazia. Do outro lado, a saída ainda está larga. Por enquanto.',
      opcoes: [
        { txt: 'Correr até o baú: se der sorte, +1 Espólio; se der azar, −3 Vida', res: 'Você corre sem piscar.',
          ef: { sorte: { chance: 50, ok: { bau: 1 }, mal: { vida: -3 }, okTxt: 'Você agarra o baú e passa pela saída de lado. Atrás de você, as paredes se encostam com um estalo.', malTxt: 'Você pisca. A parede pega seu ombro e só solta quando você larga o baú.' } } },
        { txt: 'Atravessar devagar, de olhos abertos: +2 Óleo', res: 'Sem piscar, a sala não se mexe. No caminho você acha uma lamparina de tecelão ainda cheia.', ef: { oleo: 2 } },
      ] },
  ],

  // 1: O Rio de Cinza
  1: [
    { id: 'pescador_de_cinza', titulo: 'O Pescador de Cinza', local: 'A margem de cima',
      texto: 'Um velho pesca no rio de cinza com uma linha de arame e um ímã no lugar do anzol. No balde dele há chaves, anéis, um dente de ouro, um apito de criança. Tudo o que os mortos levaram no barco e deixaram cair. Ele diz que não vende nada: só troca.',
      opcoes: [
        { txt: 'Pagar 3 Crédito pelo anel que ele pescou hoje: +1 Espólio', res: 'O anel ainda está morno da cinza. Por dentro tem um nome gravado, que você não conhece.', ef: { credito: -3, bau: 1 } },
        { txt: 'Dar a ele uma carta sua como isca: tira 1 carta, +2 Crédito', res: 'Ele prende a carta no ímã e lança. Volta com duas moedas e sem a carta.', ef: { remover: 1, credito: 2 } },
        { txt: 'Sentar um pouco ao lado dele: +3 Vida', res: 'Ele não fala nada, e você também não. A linha balança na cinza, e por um tempo isso basta.', ef: { vida: 3 } },
      ] },
    { id: 'barcos_de_papel', titulo: 'Os Barcos de Papel', local: 'O cais dos vivos',
      texto: 'Uma menina chamada Lia dobra barquinhos de papel na beira do rio e escreve um nome em cada um. Ela desceu atrás do pai, que entrou na fila do barco sem avisar ninguém. Os barquinhos afundam todos na cinza, mas ela continua dobrando.',
      opcoes: [
        { txt: 'Levá-la de volta até a escada: −3 Óleo, +1 Aliado', res: 'Na escada, um guarda da Casa Druvar procurava por ela havia dois dias. Ele aperta sua mão e diz que fica devendo.', ef: { oleo: -3, aliados: 1 } },
        { txt: 'Dobrar um barco com uma carta sua: tira 1 carta', res: 'O papel da carta é grosso, e o barco flutua. A menina ri pela primeira vez e fica olhando ele ir embora.', ef: { remover: 1 } },
      ] },
    { id: 'ponte_de_barcos', titulo: 'A Ponte de Barcos Velhos', local: 'A curva larga do rio',
      texto: 'Alguém amarrou barcos velhos um no outro para fazer uma ponte sobre a cinza. A ponte não fica parada: a cada vez que você olha, um barco mudou de lugar. No do meio ainda há uma carga coberta com lona, e em volta dele a cinza borbulha.',
      opcoes: [
        { txt: 'Atravessar pela ponte: se der sorte, +1 Espólio; se der azar, −4 Vida', res: 'Você pula de barco em barco.',
          ef: { sorte: { chance: 50, ok: { bau: 1 }, mal: { vida: -4 }, okTxt: 'Os barcos ficam quietos até você passar. Debaixo da lona, uma caixa de ferro sem dono.', malTxt: 'Um barco se afasta no meio do pulo. Você sai da cinza quente com as pernas ardendo e sem a carga.' } } },
        { txt: 'Dar a volta pela margem: −2 Óleo, +3 Crédito', res: 'O caminho é longo e escuro. Na lama da margem você acha moedas que os passageiros deixaram cair.', ef: { oleo: -2, credito: 3 } },
      ] },
    { id: 'fiscal_do_cais', titulo: 'O Fiscal do Cais', local: 'A casinha do imposto',
      texto: 'No cais há uma casinha com o selo da Guilda e um fiscal lá dentro, de óculos, com um livro grosso. Ele cobra o imposto sobre a moeda que os mortos levam na boca. Diz que é um serviço como outro qualquer, e que o rio também precisa de ordem. Na prateleira atrás dele há frascos do óleo do farol.',
      opcoes: [
        { txt: 'Ajudar na contagem das moedas: −2 Vida, +5 Crédito', res: 'Você abre bocas frias o dia inteiro. O fiscal paga direitinho e anota seu nome no livro.', ef: { vida: -2, credito: 5 } },
        { txt: 'Comprar óleo do farol: −3 Crédito, +5 Óleo', res: 'O óleo é bom e queima claro. O fiscal dá o recibo, carimbado.', ef: { credito: -3, oleo: 5 } },
        { txt: 'Não fazer negócio com ele', res: 'Ele dá de ombros e volta ao livro. Lá fora, a fila dos mortos anda devagar.', ef: {} },
      ] },
  ],

  // 2: Os Salões Afundados
  2: [
    { id: 'outro_arauto', titulo: 'O Outro Arauto', local: 'O salão das colunas tortas',
      texto: 'Há outra lanterna no salão. É Odila Brenn, uma Arauto que desceu dez dias antes de você e que a Guilda já dava por morta. A lanterna dela está quase seca, e ela tem um mapa feito à mão de todos os salões por onde passou. Ela diz que só um de vocês vai receber a paga da Guilda, e que não se importa mais com isso.',
      opcoes: [
        { txt: 'Dividir seu óleo com ela: −3 Óleo, +1 Aliado', res: 'Com a lanterna cheia, ela sorri pela primeira vez. Diz que vai andar atrás de você até o fim, de longe.', ef: { oleo: -3, aliados: 1 } },
        { txt: 'Comprar o mapa dela: −4 Crédito, +1 melhoria', res: 'No verso do mapa ela anotou os truques que a mantiveram viva. Um deles serve numa carta sua.', ef: { credito: -4, melhoria: 1 } },
        { txt: 'Trocar histórias e seguir cada um o seu caminho: escolha 1 de 3 cartas', res: 'Ela conta como passou pelo rio. Você conta como passou pelas criptas. Os dois aprendem alguma coisa.', ef: { carta: 1 } },
      ] },
    { id: 'ecos_adiantados', titulo: 'Os Ecos Adiantados', local: 'O salão redondo',
      texto: 'Neste salão o eco chega antes da voz. Você ouve a sua própria voz dizendo uma coisa que ainda não disse. Às vezes é um aviso. Às vezes é só o seu nome, chamado de um jeito que ninguém chama há muito tempo.',
      opcoes: [
        { txt: 'Escutar o que você vai dizer: escolha 1 de 3 cartas', res: 'O eco diz uma palavra que você ainda não conhece. Quando você a diz de verdade, minutos depois, ela já é sua.', ef: { carta: 1 } },
        { txt: 'Ficar em silêncio até o eco parar: +3 Vida', res: 'Sem nada para repetir, o eco cansa. O silêncio que sobra é o mais limpo desde a escada.', ef: { vida: 3 } },
      ] },
    { id: 'arquivo_afogado', titulo: 'O Arquivo Afogado', local: 'O salão das estantes',
      texto: 'Era um arquivo da Casa Lenmark, e afundou com as estantes de pé. Metade do salão está debaixo de cinza. Na metade seca, livros de atas com páginas inteiras riscadas a tinta preta: os acidentes que a Guilda mandou apagar. As capas ainda têm selos de prata.',
      opcoes: [
        { txt: 'Ler o que dá para ler por baixo dos riscos: escolha 1 de 3 cartas', res: 'Contra a luz da lanterna, a tinta preta fica fina. Por baixo há nomes, datas e uma coisa que você vai usar.', ef: { carta: 1 } },
        { txt: 'Arrancar os selos de prata: +4 Crédito', res: 'Os selos saem fácil. Sem eles, os livros parecem de ninguém.', ef: { credito: 4 } },
      ] },
    { id: 'coluna_que_sua', titulo: 'A Coluna que Sua', local: 'Sob a Rua dos Tanoeiros',
      texto: 'Uma coluna grossa segura o teto do salão, e escorre dela um líquido escuro que cheira a óleo de lamparina. Há uma placa no pé: "Rua dos Tanoeiros". Se você encosta a orelha, ouve lá em cima uma rua viva: martelo em barril, uma criança cantando, alguém vendendo pão.',
      opcoes: [
        { txt: 'Furar a coluna e encher a lanterna: +5 Óleo, −1 Vida', res: 'O óleo sai grosso e quente. Lá em cima, o martelo para por um instante, e depois volta.', ef: { oleo: 5, vida: -1 } },
        { txt: 'Encostar a testa e ouvir a rua: +3 Vida', res: 'A criança canta a música inteira. Você não sabia que ainda havia gente cantando em Valderren.', ef: { vida: 3 } },
      ] },
  ],

  // 3: A Floresta sem Sol
  3: [
    { id: 'vulto_que_lembra', titulo: 'O Vulto que Lembra o Nome', local: 'Entre as raízes do teto',
      texto: 'Um Vulto anda em círculos entre as raízes, repetindo baixinho: "Tomé Arraes, lenhador, Rua do Freixo." Ele não ataca. Diz que, se parar de repetir, esquece, e aí vira igual aos outros. Pede que você diga o nome dele de volta, só uma vez, para ele descansar a voz.',
      opcoes: [
        { txt: 'Dizer o nome com ele até ele se acalmar: −3 Vida, +1 Aliado', res: 'Vocês dizem o nome juntos até a sua garganta doer. No fim, ele para de andar em círculos e começa a andar atrás de você.', ef: { vida: -3, aliados: 1 } },
        { txt: 'Prometer levar o nome lá para cima: +1 melhoria', res: 'Ele tira do cinto uma cunha de lenhador e põe na sua mão. "Para você não esquecer." Ela serve numa carta sua.', ef: { melhoria: 1 } },
        { txt: 'Seguir sem responder', res: 'Atrás de você, ele começa de novo: "Tomé Arraes, lenhador..." A voz já está mais fraca.', ef: {} },
      ] },
    { id: 'frutas_ao_contrario', titulo: 'As Frutas ao Contrário', local: 'O bosque pendurado',
      texto: 'As árvores aqui crescem do teto para baixo, e as frutas delas caem para cima. Elas ficam presas no teto, brilhando como lanternas pequenas. Alguém deixou uma escada de mão encostada, e no último degrau há uma fruta mordida pela metade.',
      opcoes: [
        { txt: 'Comer uma fruta: se der sorte, +2 Vida máxima e +2 Vida; se der azar, −3 Vida', res: 'Você morde. O gosto é de coisa que ainda não amadureceu no mundo de cima.',
          ef: { sorte: { chance: 50, ok: { vidaMax: 2, vida: 2 }, malTxt: 'A fruta vira cinza na boca e desce queimando. Você entende por que a outra ficou pela metade.', mal: { vida: -3 }, okTxt: 'A fruta enche o peito de um calor que fica. Você se sente maior por dentro.' } } },
        { txt: 'Espremer as frutas na lanterna: +5 Óleo', res: 'O suco queima com uma luz verde e calma. As raízes do teto se encolhem para longe dela.', ef: { oleo: 5 } },
      ] },
    { id: 'o_raizeiro', titulo: 'O Raizeiro', local: 'A clareira sem chão',
      texto: 'Na clareira mora um homem meio feito de raiz, que fugiu do mundo de cima quando cortaram a floresta dele. Ele vende coisas que crescem no escuro e não aceita moeda: só troca uma coisa que você carrega por outra que ele tem. Ele fala devagar, como quem tem muito tempo.',
      opcoes: [
        { txt: 'Trocar uma carta sua por outra: tira 1 carta, escolha 1 de 3 cartas', res: 'Ele enterra a sua carta no chão e puxa outra de dentro de uma raiz, ainda com terra.', ef: { remover: 1, carta: 1 } },
        { txt: 'Dar um pouco de você mesmo: −2 Vida máxima, 1 carta rara', res: 'Ele toca seu peito com um dedo de raiz. Uma coisa sai, outra entra. A que entrou é rara.', ef: { vidaMax: -2, rara: 1 } },
        { txt: 'Agradecer e não trocar nada', res: 'Ele acena com a cabeça, sem pressa. Diz que vai estar aqui da próxima vez também.', ef: {} },
      ] },
    { id: 'laco_de_raiz', titulo: 'O Laço de Raiz', local: 'O caminho das raízes baixas',
      texto: 'Uma raiz se enrola no seu tornozelo e puxa você para cima. De repente você está de cabeça para baixo, pendurado perto do teto. Dali dá para ver um ninho grande, cheio de coisas que brilham, que algum bicho foi juntando dos que passaram.',
      opcoes: [
        { txt: 'Subir até o ninho antes de cortar: se der sorte, +1 Espólio e +2 Crédito; se der azar, −5 Vida', res: 'Você se balança até o ninho.',
          ef: { sorte: { chance: 50, ok: { bau: 1, credito: 2 }, mal: { vida: -5 }, okTxt: 'O bicho não está em casa. Você enche os bolsos e corta a raiz com cuidado.', malTxt: 'O bicho está em casa. Você cai de mau jeito, com as costas arranhadas e as mãos vazias.' } } },
        { txt: 'Cortar a raiz logo: −2 Vida, +3 Crédito', res: 'Você cai de costas. Junto com você caem umas moedas que estavam presas na beira do ninho.', ef: { vida: -2, credito: 3 } },
      ] },
  ],

  // 4: O Coração da Névoa
  4: [
    { id: 'ultima_cereira', titulo: 'A Última Cereira', local: 'O braseiro de pedra',
      texto: 'Uma velha da Casa Sevrin está sentada ao lado de um braseiro de pedra apagado, com uma vela acesa nas mãos. Ela desceu sozinha, pela escada dos fundos, para acender o braseiro do bairro dela por baixo. A vela não basta, e as mãos dela tremem demais para chegar mais perto.',
      opcoes: [
        { txt: 'Acender o braseiro com o seu óleo: −5 Óleo, +3 Vida máxima', res: 'O fogo pega devagar e depois sobe alto. A velha chora em silêncio. O calor entra em você e fica.', ef: { oleo: -5, vidaMax: 3 } },
        { txt: 'Comprar as velas que ela trouxe: −4 Crédito, +6 Óleo', res: 'Ela aceita as moedas sem olhar. "Leva. Uma luz que anda vale mais que uma parada."', ef: { credito: -4, oleo: 6 } },
        { txt: 'Deixar com ela um pouco de comida e seguir: −2 Vida, +1 melhoria', res: 'Ela dá em troca um pedaço da cera do braseiro antigo. Na sua mão, a cera esquenta uma carta como se fosse forja.', ef: { vida: -2, melhoria: 1 } },
      ] },
    { id: 'porta_da_sua_rua', titulo: 'A Porta da Sua Rua', local: 'Onde antes não havia parede',
      texto: 'No meio da Névoa aparece uma parede que não estava ali, e nela uma porta. A placa ao lado tem o nome da rua onde você nasceu. Por baixo da porta sai cheiro de pão e uma luz amarela, de cozinha. A Névoa em volta fica parada, esperando.',
      opcoes: [
        { txt: 'Abrir a porta: se der sorte, 1 carta rara e +3 Vida; se der azar, −5 Vida e −2 Óleo', res: 'Você gira a maçaneta.',
          ef: { sorte: { chance: 50, ok: { rara: 1, vida: 3 }, mal: { vida: -5, oleo: -2 }, okTxt: 'É a cozinha da sua infância. Na mesa, ao lado do pão, uma coisa que você perdeu há muitos anos e de que precisa agora.', malTxt: 'É a sua rua, já tomada pela Névoa. Você fecha a porta com o ombro, mas uma parte do frio entra junto.' } } },
        { txt: 'Deixar a porta fechada: +4 Vida', res: 'Você sabe que a sua rua está lá em cima, e não aqui. Dizer isso em voz alta dá força. A porta some.', ef: { vida: 4 } },
      ] },
    { id: 'dados_das_ruas', titulo: 'Os Dados das Ruas', local: 'A mesa na beira do caminho',
      texto: 'Três Vultos com as roupas antigas da Guilda jogam dados numa mesa de pedra. As fichas são plaquinhas com nomes de ruas de Valderren. Quem perde uma rua, perde também o braseiro dela. Eles jogam assim há muito tempo, e oferecem uma cadeira vazia.',
      opcoes: [
        { txt: 'Apostar e jogar: se der sorte, +7 Crédito; se der azar, −5 Crédito', res: 'Os dados batem na pedra.',
          ef: { sorte: { chance: 50, ok: { credito: 7 }, mal: { credito: -5 }, okTxt: 'Você ganha de volta a plaquinha da Rua dos Oleiros, e eles pagam o resto em moedas velhas. Longe, lá em cima, um braseiro estala.', malTxt: 'Você perde. Um dos Vultos ri, um riso de papel seco, e guarda suas moedas junto com as ruas.' } } },
        { txt: 'Virar a mesa: −3 Vida, +1 Espólio', res: 'As plaquinhas se espalham pelo chão. Os Vultos arranham você antes de sumir. No meio da bagunça, uma caixa que eles guardavam.', ef: { vida: -3, bau: 1 } },
        { txt: 'Recusar a cadeira e seguir', res: 'Eles nem olham. O jogo continua, e outra rua muda de mão.', ef: {} },
      ] },
    { id: 'vendedora_de_folego', titulo: 'A Vendedora de Fôlego', local: 'A trilha que pesa',
      texto: 'Aqui cada passo pesa como se você carregasse alguém nas costas. Uma mulher de lenço vende frascos de vidro arrolhados, e diz que dentro de cada um há ar de lá de cima: da Praça numa manhã de feira, da beira da Muralha com vento. Ela também compra. Diz que paga bem por um suspiro bom.',
      opcoes: [
        { txt: 'Comprar um frasco de ar da Praça: −5 Crédito, +6 Vida', res: 'Você tira a rolha e respira fundo. Cheira a pão, a cavalo e a gente falando alto. As pernas ficam leves de novo.', ef: { credito: -5, vida: 6 } },
        { txt: 'Vender a ela um suspiro seu: −2 Vida máxima, +6 Crédito', res: 'Ela segura o frasco na sua boca e você suspira. Depois disso, respirar fundo nunca mais fica tão fundo.', ef: { vidaMax: -2, credito: 6 } },
        { txt: 'Seguir com o peso que tem', res: 'Ela guarda os frascos sem insistir. "Volta quando cansar", ela diz, como quem sabe que você vai cansar.', ef: {} },
      ] },
  ],
};

const ABERTURAS_NOVAS = [
  'Alguém passou um bilhete por baixo da sua porta durante a noite. Só tinha três linhas: "O braseiro da sua rua apagou às duas da manhã. A Guilda vai dizer que foi o vento. Não foi." De manhã a Névoa já estava na esquina, e você foi à Guilda buscar a lanterna de Arauto. Ninguém lá perguntou quem tinha escrito o bilhete, e isso diz muita coisa.',
  'Na Taverna do Pilar Torto apostam em tudo, até em Arautos. Esta noite a lousa tem o seu nome, e a maioria apostou que você não passa da primeira escada da Forração. O dono da taverna apostou ao contrário, e diz que é por teimosia. Lá fora, um braseiro estala e apaga. Você termina a bebida, acende a lanterna e vai fazer alguém perder dinheiro.',
  'O último Arauto que desceu não voltou. A lanterna dele voltou sozinha, subindo pelo poço da Praça, ainda acesa. A Guilda a entregou a você sem limpar a fuligem nem tirar o nome dele da alça. Lá embaixo, na Forração, alguém ainda pode estar vivo. Lá no fundo, no trono, alguém com certeza está.',
  'A Guardiã Maelle Sevrin cuida do único fogo que nunca apagou em Valderren, o do salão das velas. Ela acendeu a sua lanterna nesse fogo, com as próprias mãos, e disse: "Isto aqui é o que sobrou da cidade. Não deixe apagar." Debaixo das ruas fica a Forração, e no fundo dela o Rei-Cinza, de onde a Névoa sobe. Você desce levando um pedaço da última chama.',
  'O filho da padeira da sua rua sumiu ontem. Acharam só o sapato dele, na beira do poço velho, molhado de cinza. A Guilda diz que o menino fugiu de casa. A padeira diz que ele seguiu uma luz lá para baixo. Você é Arauto, e debaixo de cada rua de Valderren há uma galeria com o mesmo nome. A do poço velho começa onde o sapato estava.',
  'À meia-noite, o sino da Praça tocou treze vezes. É o costume antigo: quando um braseiro apaga, o sino conta, e um Arauto desce. Faz muito tempo que ele não tocava tanto numa noite só. Do seu quarto você vê a Névoa subindo pelos poços, devagar, como água que enche. Você pega a lanterna antes que alguém bata à porta para pedir.',
];

const INTROS_LUGAR = {
  0: [
    'As criptas ficam bem debaixo das ruas, tão perto que dá para ouvir as carroças passando lá em cima. Cada galeria tem uma placa com o nome da rua de cima, mas algumas placas já estão no lugar errado. A Névoa chegou aqui primeiro.',
    'A escada termina num corredor de túmulos baixos, com o nome de famílias de Valderren em cada tampa. Algumas tampas estão abertas por dentro. No chão, pegadas descalças vão todas na mesma direção: para cima.',
    'O ar das criptas é frio e parado, e cheira a vela apagada. Pelas frestas do teto escorre um fio de luz do dia, fino como linha. É a última luz de cima que você vai ver por muito tempo.',
  ],
  1: [
    'O túnel se abre de repente, e o rio aparece: largo, cinzento, correndo sem barulho. Na margem há sapatos enfileirados, de quem tirou antes de embarcar. Ao longe, um farol apagado.',
    'A cinza do rio é morna e solta um vapor que cheira a lareira de casa. Barcos vazios passam devagar, levados pela corrente. Num deles, alguém esqueceu um guarda-chuva aberto.',
    'O cais é feito de tábuas tortas e de nomes riscados a faca. Cada nome é de alguém que esperou aqui. Alguns têm uma data. Os mais novos ainda não têm.',
  ],
  2: [
    'Abaixo do rio ficam salões tão grandes que a lanterna não alcança o teto. Eram salas de reunião da cidade antiga, e ainda têm bancos de pedra virados para um palco vazio. Os ecos chegam antes da voz.',
    'A Névoa entortou estes salões: as colunas se inclinam todas para o mesmo lado, como gente ouvindo um segredo. As portas abrem para lugares diferentes cada vez que você passa. Uma delas dá para a mesma sala, de novo.',
    'Nos Salões Afundados tudo está um pouco mais baixo do que devia: as janelas, as mesas, os degraus. A cidade de cima afundou devagar, e ninguém avisou quem morava aqui. Num prato sobre a mesa, a cinza tem o desenho de uma colher.',
  ],
  3: [
    'Raízes descem do teto como uma floresta de cabeça para baixo. Algumas são grossas como torres e saem direto de debaixo da Muralha. É a floresta que a cidade cortou, ainda tentando crescer para algum lugar.',
    'Aqui não há sol, mas há folhas: brancas, finas, crescendo para baixo em busca de uma luz que não existe. Quando a lanterna passa, elas se viram para ela. Você sente que está tirando delas alguma coisa.',
    'Na Floresta sem Sol vivem as lendas que fugiram do mundo de cima. Ninguém aparece, mas o caminho muda de um dia para o outro, como se alguém varresse as trilhas à noite. Num galho baixo, uma fita de cabelo amarrada com um nó bem feito.',
  ],
  4: [
    'Aqui a Névoa nasce. Ela não sobe: ela sai do chão como respiração, devagar, e cada passo dentro dela pesa. No fundo, onde a Névoa é mais grossa, alguma coisa está sentada.',
    'No Coração da Névoa não há paredes, só cinza e silêncio. De vez em quando surgem pedaços de Valderren no meio do nada: uma esquina, um banco de praça, uma janela com cortina. São as ruas que a Névoa já levou.',
    'A lanterna aqui ilumina menos, como se a luz também cansasse. O chão é de cinza fina e guarda pegadas de todos os que vieram antes. Todas vão para o mesmo lugar. Nenhuma volta.',
  ],
};

const EVENTOS_LUGAR = { LUGAR, ABERTURAS_NOVAS, INTROS_LUGAR }; if (typeof module !== 'undefined') module.exports = EVENTOS_LUGAR; globalThis.EVENTOS_LUGAR = EVENTOS_LUGAR;
