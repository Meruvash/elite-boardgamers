// A Audiência: vencer o chefe pela Palavra (PESQUISA_AUDIENCIA.md, 04/12/2026).
// Quando a trilha de Palavra do chefe se completa, ele aceita ouvir: faz 3 objeções (Confiança, Valor, Urgência),
// o jogador responde falando (reconhecimento de voz do navegador) ou digitando, e cada resposta vale 0, 1 ou 2 votos.
// Votos = Aliados + notas. Com votos >= Resistência, o chefe vira Aliado; senão, recusa e ataca.
//
// A nota desta etapa é feita aqui, sem servidor: cada objeção tem temas (raízes de palavras, sem acento) que contam.
//   0 = resposta curta demais ou sem nenhum tema;  1 = toca 1 tema;  2 = toca 2 temas ou mais.
// O eixo (Confiança, Valor, Urgência) também conta como tema quando a resposta fala a língua dele.
(function (G) {
  'use strict';

  // palavras que mostram que a resposta fala a língua de cada eixo
  const EIXO = {
    C: { nome: 'Confiança', raizes: ['confi', 'acredit', 'prometo', 'promessa', 'palavra', 'verdade', 'honest', 'nunca menti', 'cumpr', 'fiel', 'lealdade', 'leal'] },
    V: { nome: 'Valor', raizes: ['troca', 'ofereco', 'oferec', 'dou ', 'darei', 'pago', 'pagar', 'preco', 'valor', 'vale ', 'ganha', 'recompensa', 'divid', 'parte'] },
    U: { nome: 'Urgência', raizes: ['agora', 'hoje', 'antes que', 'tempo', 'urgente', 'logo', 'ja ', 'amanha', 'tarde demais', 'depressa', 'enquanto', 'ultima chance', 'nao ha tempo'] },
  };

  // Roteiros. Cada chefe: abertura (ao aceitar ouvir), 3 objeções com temas, as reações a cada nota,
  // a fala da conversão e a da recusa, e o poder que dá como Aliado no resto da Descida.
  const ROTEIRO = {
    carpideira: {
      resistencia: 5,
      abertura: 'A Carpideira para de chorar. O silêncio pesa mais que o lamento. “Fale, então. Faz séculos que ninguém fala comigo. Só choram.”',
      objecoes: [
        { eixo: 'C', texto: '“Todos os que desceram antes de você prometeram voltar. Nenhum voltou. Eu chorei por cada um. Por que eu acreditaria em você?”',
          temas: [['voltar', 'volto', 'retorn', 'subir', 'levar voce', 'comigo'], ['nome', 'lembr', 'memoria', 'esquec', 'contar'], ['diferente', 'nao sou', 'eu fico', 'fiquei', 'cheguei ate'], ['chor', 'luto', 'dor', 'perda', 'perdi']] },
        { eixo: 'V', texto: '“Meu luto é tudo o que me restou. O que você me dá em troca de deixá-lo?”',
          temas: [['memoria', 'lembr', 'nome', 'tumulo', 'lapide', 'registro', 'escrever'], ['paz', 'descanso', 'descansar', 'alivio', 'consolo'], ['cidade', 'valderren', 'familia', 'casa', 'lar', 'gente'], ['luz', 'sol', 'amanhecer', 'manha']] },
        { eixo: 'U', texto: '“Por que agora? Eu tenho a eternidade para chorar, e a Névoa não tem pressa.”',
          temas: [['nevoa', 'cinza', 'rei'], ['morrer', 'morrem', 'mortos', 'perder', 'vidas', 'criancas', 'gente'], ['ultim', 'derradeir', 'chance', 'oportunidade'], ['hoje', 'noite', 'amanhecer', 'antes']] },
      ],
      reacao: ['Ela volta a chorar baixinho. “Palavras vazias. Já ouvi tantas.”', 'Ela hesita. “Há algo de verdade nisso…”', 'Uma lágrima para no meio do rosto. “Faz muito tempo que alguém disse isso.”'],
      conversao: '“Então eu vou parar de chorar pelos que se foram e passar a lembrar deles com você.” A Carpideira estende a mão. Ela agora é sua Aliada.',
      recusa: '“Você é igual aos outros.” O lamento volta mais alto, e a dor dele corta como lâmina.',
      poder: { id: 'luto_lembrado', texto: 'A Carpideira lembra os nomes: cada Pessoa convencida pela Palavra dá +1 Aliado a mais.' },
    },
    barqueiro: {
      resistencia: 6,
      abertura: 'O Barqueiro levanta a lanterna até o seu rosto. “Ninguém negocia comigo. Todos pagam. Mas fale: a travessia é longa.”',
      objecoes: [
        { eixo: 'C', texto: '“Eu carrego almas há mais tempo do que a sua cidade existe. Todos mentem para não pagar. Por que confiar num mercador?”',
          temas: [['mercador', 'comerci', 'negoci', 'acordo', 'contrato', 'trato'], ['nunca menti', 'verdade', 'honest', 'palavra', 'cumpr'], ['pagar', 'pago', 'divida', 'dever'], ['provar', 'prova', 'mostr', 'olhe']] },
        { eixo: 'V', texto: '“Toda travessia tem preço. O que vale mais que a moeda que você me deve?”',
          temas: [['rosto', 'nome', 'quem voce era', 'lembr', 'memoria'], ['liberdade', 'livre', 'descanso', 'margem', 'outra margem', 'terra'], ['companhia', 'sozinho', 'solid', 'amigo', 'junto'], ['remar', 'barco', 'rio', 'carregar', 'peso']] },
        { eixo: 'U', texto: '“O rio corre devagar. Por que eu deveria largar o remo justo hoje?”',
          temas: [['nevoa', 'cinza', 'rei', 'coracao'], ['cheio', 'transbord', 'muitos', 'mortos', 'almas', 'barco'], ['ultim', 'chance', 'nunca mais', 'depois sera'], ['hoje', 'agora', 'antes', 'enquanto']] },
      ],
      reacao: ['A lanterna treme. “Conversa de quem quer passar de graça.”', 'O remo para por um instante. “Continue.”', 'Ele baixa o capuz pela primeira vez. Não há rosto, mas há atenção.'],
      conversao: '“Faz séculos que ninguém me paga com algo além de moedas.” O Barqueiro deixa o remo na margem. Ele agora é seu Aliado.',
      recusa: '“O preço continua de pé.” O remo desce como um martelo.',
      poder: { id: 'travessia_paga', texto: 'O Barqueiro leva você de graça: cada passo no mapa da próxima profundeza custa 0 de Óleo nos 3 primeiros passos.' },
    },
    senhora_meio_dia: {
      resistencia: 5,
      abertura: 'A Senhora do Meio-Dia ergue a foice e o sol de pedra para no alto. “Eu pergunto. Você responde antes que a sombra se mova. Quem hesita, eu ceifo.”',
      objecoes: [
        { eixo: 'C', texto: '“Todo viajante que passa pelo meu campo jura que trabalha honesto. Por que a sua palavra valeria mais que a deles?”',
          temas: [['trabalh', 'suor', 'colheita', 'campo', 'plantar', 'terra'], ['verdade', 'palavra', 'honest', 'cumpr', 'prometo'], ['mostr', 'prova', 'olhe', 'veja', 'maos'], ['ajudar', 'proteger', 'cidade', 'gente', 'povo']] },
        { eixo: 'V', texto: '“O sol do meio-dia é meu, e todos fogem dele. O que você me dá para eu baixar a foice?”',
          temas: [['sombra', 'descanso', 'descansar', 'abrigo', 'agua'], ['colheita', 'pao', 'trigo', 'parte', 'dividir', 'divid'], ['companhia', 'sozinha', 'solid', 'conversa', 'ouvir'], ['respeito', 'nome', 'lembr', 'honra']] },
        { eixo: 'U', texto: '“A sombra já está se movendo. Diga logo: por que eu deveria deixar você passar agora?”',
          temas: [['agora', 'ja ', 'logo', 'antes que', 'sem demora'], ['nevoa', 'cinza', 'rei', 'vultos'], ['morrer', 'fome', 'criancas', 'cidade', 'gente', 'valderren'], ['ultim', 'chance', 'tempo']] },
      ],
      reacao: ['A foice desce um palmo. “Hesitou. Eu senti.”', 'Ela inclina a cabeça. “Respondeu rápido. Continue.”', 'O sol de pedra escurece por um instante. “Isso eu não esperava ouvir.”'],
      conversao: '“Então caminhe na minha sombra, viajante.” A Senhora do Meio-Dia pendura a foice no ombro. Ela agora é sua Aliada.',
      recusa: '“A sombra se moveu.” A foice corta o ar e o sol queima.',
      poder: { id: 'sombra_do_meio_dia', texto: 'A Senhora do Meio-Dia te dá sombra: +2 de Vida máxima pelo resto da Descida.' },
    },
    rei_cinza: {
      resistencia: 9,
      abertura: 'O Rei-Cinza ri, e a cinza cai do teto como neve. “Um mercador quer negociar com o dono da Névoa. Muito bem. Convença o trono.”',
      objecoes: [
        { eixo: 'C', texto: '“Valderren me entregou as próprias portas, uma de cada vez. Os seus vizinhos me venderam por menos que você. Por que eu confiaria em alguém de lá?”',
          temas: [['aliad', 'pessoas', 'vizinhos', 'cidade', 'todos', 'juntos', 'nos'], ['mudar', 'mudaram', 'diferente', 'aprend'], ['eu nao', 'nunca vendi', 'fiquei', 'desci', 'vim ate'], ['verdade', 'palavra', 'promessa', 'cumpr']] },
        { eixo: 'V', texto: '“Eu tenho a Névoa, os Vultos e uma cidade de joelhos. O que você pode me oferecer que eu já não tenha?”',
          temas: [['nome', 'quem voce era', 'antes', 'lembr', 'memoria', 'humano'], ['paz', 'descanso', 'fim', 'acabar'], ['lealdade', 'respeito', 'amor', 'perdao', 'perdoar', 'gente'], ['vazio', 'sozinho', 'solid', 'nada', 'cinza']] },
        { eixo: 'U', texto: '“O tempo é meu. Cada noite a Névoa sobe mais um pouco. Por que eu pararia antes de cobrir tudo?”',
          temas: [['nao sobra', 'nada sobra', 'ninguem', 'vazio', 'sozinho', 'deserto'], ['amanhecer', 'sol', 'manha', 'luz', 'dia'], ['agora', 'hoje', 'ultima', 'chance', 'antes que'], ['aliad', 'povo', 'pessoas', 'cidade', 'todos']] },
      ],
      reacao: ['A cinza engrossa. “Você fala como os que já estão de joelhos.”', 'O trono range. “Interessante. Não o bastante.”', 'O Rei-Cinza fica em silêncio. Pela primeira vez, a Névoa recua um passo.'],
      conversao: '“Faz tanto tempo que alguém me pede alguma coisa em vez de fugir.” A coroa de cinza se desfaz nas mãos dele. O Rei-Cinza agora é seu Aliado, e a Névoa sobe de volta pelo poço.',
      recusa: '“Ajoelhe-se, então.” A Névoa desce de uma vez sobre você.',
      poder: { id: 'trono_vazio', texto: 'O Rei-Cinza abdica: a Descida termina em vitória pela Palavra.' },
    },
    baba_yaga: {
      resistencia: 6,
      abertura: 'A Baba Yaga bate o pilão no chão e a cabana gira nas pernas de galinha até ficar de frente para você. “Veio por vontade própria ou mandado? Responda direito, que eu não gosto de tolos.”',
      objecoes: [
        { eixo: 'C', texto: '“Quem entra na minha cabana sem cumprir as tarefas vira cinza no forno. Por que eu confiaria que você cumpre o que diz?”',
          temas: [['tarefa', 'trabalh', 'cumpri', 'fiz', 'faco', 'farei', 'servir', 'ajudar'], ['vontade', 'escolh', 'ninguem mandou', 'por mim', 'decidi'], ['provar', 'prova', 'mostr', 'ver com', 'olhar'], ['nao minto', 'sincer', 'direto', 'franco']] },
        { eixo: 'V', texto: '“Tudo aqui tem preço. A vela, a agulha, o caminho. O que você me paga para passar?”',
          temas: [['trabalh', 'servico', 'servir', 'varrer', 'limpar', 'cozinh', 'lenha'], ['historia', 'segredo', 'conto', 'saber', 'noticia', 'contar'], ['credito', 'moeda', 'ouro', 'prata', 'pagar'], ['respeit', 'honr', 'reconhec', 'nome']] },
        { eixo: 'U', texto: '“A minha floresta tem tempo de sobra. Por que eu deveria apressar o meu fogão por sua causa?”',
          temas: [['nevoa', 'cinza', 'rei'], ['floresta', 'arvore', 'cabana', 'casa', 'sua terra'], ['fome', 'frio', 'inverno', 'escuro', 'morrer'], ['hoje', 'noite', 'antes', 'ultim']] },
      ],
      reacao: ['Ela ri com os dentes de ferro. “Tolo. Vai para o forno.”', 'Ela coça o queixo. “Hum. Não é de todo burro.”', 'Ela solta o pilão. “Você respondeu como gente sabida. Faz tempo que não vejo isso.”'],
      conversao: '“Cumpriu a tarefa, então leve o que é seu.” A Baba Yaga tira da cerca uma caveira com olhos de brasa e acende uma lanterna; depois tira do avental um novelo de linha vermelha e põe na sua mão. Ela agora é sua Aliada.',
      recusa: '“Errou a tarefa.” A cabana bate as pernas, e o pilão desce com força.',
      poder: { id: 'novelo_da_velha', texto: 'A Baba Yaga dá um novelo que rola na frente: no mapa da próxima Profundeza, a cada passo, as salas que você pode alcançar nos 2 andares de baixo aparecem sem névoa.' },
    },
    cavaleiro_verde: {
      resistencia: 7,
      abertura: 'O Cavaleiro Verde apoia o machado no chão e ri, com a barba cheia de folhas. “Você bate forte. Agora vejamos se fala tão bem quanto bate.”',
      objecoes: [
        { eixo: 'C', texto: '“Fiz um pacto: um golpe por outro golpe. Quem aceita tem de voltar daqui a um ano para receber o meu. Você manteria a sua parte?”',
          temas: [['volt', 'retorn', 'apareco', 'estarei', 'venho'], ['pacto', 'acordo', 'trato', 'jura', 'juro', 'palavra'], ['golpe', 'receber', 'aceito', 'enfrent', 'sem fugir', 'nao fujo'], ['honr', 'cavaleir', 'coragem', 'corajos']] },
        { eixo: 'V', texto: '“Eu sou o verde que volta todo ano. O que você tem que valha mais do que um inverno inteiro?”',
          temas: [['primavera', 'verde', 'folha', 'colheita', 'semente', 'plant'], ['vida', 'viver', 'renascer', 'voltar a crescer'], ['cidade', 'valderren', 'gente', 'povo', 'familia'], ['divid', 'parte', 'metade', 'troca']] },
        { eixo: 'U', texto: '“O ano roda sozinho. Por que eu deveria largar o machado antes da hora?”',
          temas: [['nevoa', 'cinza', 'rei'], ['inverno', 'frio', 'nao vai voltar', 'nunca mais', 'acabar'], ['ano', 'estac', 'ciclo', 'roda'], ['agora', 'hoje', 'antes', 'ultim']] },
      ],
      reacao: ['Ele bate o machado no chão. “Fala de criança. O golpe é meu.”', 'Ele inclina a cabeça. “Bem dito, em parte.”', 'Ele gargalha e tira o elmo de folhas. “Isso é falar como gente de palavra!”'],
      conversao: '“Fica com o meu cinto verde. Quem o usa não cai fácil.” O Cavaleiro Verde o amarra na sua cintura. Ele agora é seu Aliado.',
      recusa: '“Então recebe o golpe que te devo.” O machado desce.',
      poder: { id: 'cinto_verde', texto: 'O Cavaleiro Verde dá o cinto verde: uma vez por luta, o primeiro golpe que te deixaria com 0 de Vida te deixa com 1.' },
    },
    koschei: {
      resistencia: 7,
      abertura: 'Koschei se encosta no trono de ossos, magro como um galho seco. “Você achou o caminho do ovo. Poucos acham. Fale, antes que eu me canse.”',
      objecoes: [
        { eixo: 'C', texto: '“Eu escondi a minha morte numa agulha, num ovo, num pato, numa lebre, num baú, debaixo de um carvalho. Por que eu entregaria a ela a quem a achou?”',
          temas: [['nao quebr', 'devolv', 'guard', 'esconder', 'proteg'], ['nao quero', 'nao vim', 'nao preciso', 'sem matar', 'poupar'], ['jur', 'promet', 'palavra'], ['medo', 'sozinho', 'solidao', 'cansad']] },
        { eixo: 'V', texto: '“A imortalidade é o meu tesouro. O que vale mais do que nunca morrer?”',
          temas: [['viver', 'vida', 'sentir', 'calor', 'sol'], ['companhia', 'amigo', 'aliad', 'junto', 'mesa'], ['descanso', 'paz', 'dormir', 'fim'], ['nome', 'lembr', 'memoria', 'historia']] },
        { eixo: 'U', texto: '“Eu tenho todo o tempo do mundo. Por que eu decidiria agora?”',
          temas: [['nevoa', 'cinza', 'rei'], ['ovo', 'agulha', 'achei', 'encontrei', 'na minha mao'], ['outro', 'outros', 'proximo', 'alguem pior', 'depois de mim'], ['agora', 'hoje', 'ultim', 'chance']] },
      ],
      reacao: ['Ele boceja. “Mais um que quer viver para sempre no meu lugar.”', 'Os dedos dele param de tamborilar. “Continue.”', 'Ele se inclina para a frente pela primeira vez em séculos. “Ninguém nunca me ofereceu isso.”'],
      conversao: '“Guarde o ovo com você. Se um dia eu trair, quebre.” Koschei põe o ovo na sua mão. Ele agora é seu Aliado.',
      recusa: '“Você é só mais um ladrão de ovos.” A mão de ossos fecha no ar, e a sua força some.',
      poder: { id: 'ovo_guardado', texto: 'Koschei te confia o ovo: na próxima luta, a sua Vida não cai abaixo de 1 até o fim do 2º turno.' },
    },
    arawn: {
      resistencia: 7,
      abertura: 'Arawn assobia, e a matilha branca de orelhas vermelhas senta em volta dele. “Você caçou na minha terra. Mesmo assim, ouço quem tem coragem de ficar diante de mim.”',
      objecoes: [
        { eixo: 'C', texto: '“Um homem já tomou o meu lugar por um ano e não tocou na minha esposa nem quebrou a minha lei. Você seria tão leal quanto ele?”',
          temas: [['lei', 'regra', 'costume', 'respeit'], ['leal', 'fiel', 'honr', 'nao trair', 'nunca tra'], ['um ano', 'tempo que', 'enquanto', 'ate o fim'], ['lugar', 'troca', 'no seu lugar', 'por voce']] },
        { eixo: 'V', texto: '“O Outro Mundo tem festa sem fim e caça sem fim. O que o seu mundo tem que me interesse?”',
          temas: [['vivo', 'vivos', 'gente', 'povo', 'cidade', 'valderren'], ['caca', 'cacar', 'inimigo', 'rival', 'havgan'], ['amizade', 'amigo', 'aliad', 'pacto'], ['presente', 'ofere', 'dou', 'troca']] },
        { eixo: 'U', texto: '“A matilha corre quando eu quero. Por que soltar a sua presa agora?”',
          temas: [['nevoa', 'cinza', 'rei'], ['fronteira', 'portao', 'passag', 'entre os mundos', 'os dois mundos'], ['seu mundo', 'sua terra', 'annwn', 'reino'], ['agora', 'hoje', 'ultim', 'antes']] },
      ],
      reacao: ['Os cães rosnam. “Fala de presa.”', 'Ele acaricia a cabeça de um cão. “Hum. Pode ser.”', 'A matilha deita aos seus pés. “Fala como quem já foi meu amigo.”'],
      conversao: '“Leve um dos meus cães. Ele reconhece amigo.” Um cão branco de orelhas vermelhas vem para o seu lado. Arawn agora é seu Aliado.',
      recusa: '“Então seja a caça.” A matilha avança.',
      poder: { id: 'cao_branco', texto: 'Um Cão Branco de Arawn te acompanha: no início de cada luta, ele causa 2 de dano ao Vulto mais à frente.' },
    },
  };

  const norm = s => ' ' + String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9\s]/g, ' ').replace(/\s+/g, ' ') + ' ';

  // nota de uma resposta: 0, 1 ou 2; devolve também os temas reconhecidos (para mostrar ao jogador por que)
  function nota(objecao, resposta) {
    const t = norm(resposta), palavras = t.trim().split(' ').filter(Boolean).length;
    if (palavras < 4) return { nota: 0, temas: [], motivo: 'Resposta curta demais.' };
    const achou = [];
    objecao.temas.forEach(grupo => { const r = grupo.find(x => t.includes(norm(x).trim())); if (r) achou.push(r); });
    const ex = EIXO[objecao.eixo]; if (ex.raizes.some(r => t.includes(norm(r).trim()))) achou.push(ex.nome);
    const n = achou.length >= 2 ? 2 : achou.length === 1 ? 1 : 0;
    return { nota: n, temas: achou, motivo: n === 0 ? 'A resposta não tocou no que ele perguntou.' : n === 1 ? 'Tocou num ponto.' : 'Tocou no que mais importa.' };
  }

  // conta os votos da Audiência
  // na Audiência votam no máximo 3 Aliados (04/12/2026): convencer o chefe depende também das respostas
  const ALIADOS_MAX = 3;
  function votos(aliados, notas) { const soma = notas.reduce((s, n) => s + n, 0), a = Math.min(aliados, ALIADOS_MAX); return { aliados: a, notas: soma, total: a + soma }; }

  G.AUDIENCIA = { ALIADOS_MAX, ROTEIRO, EIXO, nota, votos, norm };
  if (typeof module !== 'undefined') module.exports = G.AUDIENCIA;
})(typeof globalThis !== 'undefined' ? globalThis : this);
