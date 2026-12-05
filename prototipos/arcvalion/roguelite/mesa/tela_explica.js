// Arcvalion, tela do jogo: o modo "O que é?".
// Parte do código que antes ficava dentro do index.html (organização do código, decisão do autor, 05/12/2026).
// Os arquivos tela_*.js são scripts comuns carregados em ordem: o que é declarado no topo de um vale para os outros.
  // ===== MODO "O QUE É?" (auditoria de clareza, 05/12/2026: "até uma criança de 5 anos tem que entender as opções e as consequências") =====
  // Toca no botão e depois em qualquer coisa da tela: aparece o que é e o que faz, em frases curtas. Nada é jogado enquanto o modo está ligado.
  // Uma camada transparente pega o toque e procura, de dentro para fora, a primeira parte da tela que está neste glossário.
  // Respeita a regra do autor de 04/12 ("as palavras fixas atrapalham"): a explicação só aparece quando o jogador pede.
  const EXPLICA = [
    // ---- luta: o topo ----
    ['[data-g="vida"]', 'vida', 'Sua Vida', 'Se chegar a zero, você perde. Na Descida, ela passa de uma luta para a outra.'],
    ['[data-g="credito"]', 'credito', 'Crédito', 'É o seu dinheiro. Gaste no Mascate em cartas e melhorias.'],
    ['[data-g="prestigio"]', 'prestigio', 'Prestígio', 'Pontos de fama. Você ganha convencendo pessoas. Conta na pontuação desta luta.'],
    ['[data-g="esperanca"]', 'esperanca', 'Esperança da cidade', 'Sobe quando você vence. Ao juntar 4, a cidade ganha uma ajuda, e o número volta a zero.'],
    ['[data-g="aliados"]', 'aliado', 'Aliados', 'Gente que você convenceu. Eles ajudam a convencer o chefe na Audiência (até 3 contam).'],
    ['[data-g="suspeita"]', 'suspeita', 'Suspeita', 'Sobe quando uma conversa dá errado. Muita Suspeita tira pontos no fim.'],
    ['[data-g="vigilia"]', 'vigilia', 'Seu posto', 'Mostra quantos dados você rola junto com cada carta. Mais dados, mais chance de acertar.'],
    ['[data-g="relogio"]', 'relogio', 'Relógio de Guerra', 'Anda 1 casa por turno. Quando chega nas casas vermelhas, os monstros chegam em dobro. Quando enche, o Rei-Cinza aparece.'],
    ['[data-g="ondas"]', null, 'Ondas', 'Quantos grupos de monstros ainda vão chegar nesta luta. Depois da última onda, vem o chefe (se houver).'],
    ['#ver-log', null, 'Registro', 'A lista de tudo o que aconteceu na luta, para conferir.'],
    // ---- luta: a estrada e os monstros ----
    ['.tagf', null, 'Mais perto', 'É o monstro mais perto da cidade. Ele é o próximo a atacar.'],
    ['.vc .st span:first-child', 'vida', 'Vida do monstro', 'Quanto falta para ele cair pela Espada. Cada dano tira um pouco.'],
    ['.vc .st span:nth-child(2)', 'ataque', 'Ataque do monstro', 'Quanto ele bate. Bate no bairro quando chega ao Portão, e em você se ficar ferido (revide).'],
    ['.vc .fort', 'fortificacao', 'Mais forte', 'O monstro ganhou força: mais Vida e mais Ataque.'],
    ['.vc .req', 'cadeado', 'As 3 barras da conversa', 'Para convencer uma pessoa, encha as três: Urgência (ampulheta), Confiança (mãos) e Valor (balança). O cadeado: o Valor só enche depois que a Urgência estiver cheia. Convencida, ela vira sua Aliada.'],
    ['.vc .confuso', 'confuso', 'Confuso', 'Este monstro está confuso: a próxima carta de Espada nele tira mais, o número que aparece.'],
    ['.vc .revide, .revide', 'revide', 'Revida na hora', 'Toda carta que acerta o chefe e não derruba faz você perder Vida na mesma hora.'],
    ['.modo-chefe', 'troca_modo', 'Batalha ou Audiência', 'BATALHA: você luta com Espada. AUDIÊNCIA: você conversa com Palavra. Para trocar, jogue 4 cartas seguidas do outro tipo no chefe.'],
    ['.prev', null, 'O que acontece', 'Mostra o que esta carta faz neste monstro antes de jogar. Espada: quanto tira de Vida e a chance de vencer; a seta curva com o coração é quanto ele bate de volta em você se não cair. Ameaça: a bandeira branca é a chance de ele se render. Toque no monstro para jogar.'],
    ['.int.ataca', 'ataca_bairro', 'Vai atacar', 'No fim do turno, este monstro bate no bairro escrito. Se o bairro perder toda a vida, ele cai e você perde Vida. Vença o monstro antes!'],
    ['.int.leve', 'avanca', 'Vai andar', 'No fim do turno, os monstros daqui andam uma casa na estrada, chegando mais perto da cidade.'],
    ['.int', 'fortificacao', 'Fica mais forte', 'No fim do turno, este monstro ganha força. Depois, ataca o bairro escrito.'],
    ['.reimini', 'guarda_chefe', 'Chefe protegido', 'O chefe espera atrás dos monstros. Só dá para atacar o chefe quando não houver nenhum monstro na estrada.'],
    ['#rei', 'chefe', 'O chefe', 'Bate em você e na cidade todo turno e revida cada carta que o acerta. Use poucas cartas, cada uma forte.'],
    ['.vc', 'ataque', 'Monstro (Vulto)', 'Desce a estrada: Campo, Muralha e Portão. Do Portão, ataca a cidade. Nos cantos de baixo da carta: à esquerda a Vida, à direita o Ataque. Vença pela Espada (Vida a zero) ou, se for gente, pela Palavra (encher as 3 barras). Vencido, a carta dele vira sua.'],
    // ---- luta: a cidade ----
    ['.dt .integ', 'integridade', 'Vida do bairro', 'Cada losango verde é uma vida do bairro. O ataque de um monstro tira tantos losangos quanto o Ataque dele. Losango dourado é proteção deste turno (cartas de Defesa): apanha primeiro e some no fim do turno. Se os verdes acabarem, o bairro cai e você perde Vida.'],
    ['.dt .dbar span:last-child', 'defesa', 'Defesa do bairro', 'Quanto do ataque o bairro segura. O monstro só tira o que passar da Defesa.'],
    ['.dt', null, 'Bairro da cidade', 'É o que você protege. Os monstros que chegam ao Portão atacam os bairros.'],
    // ---- luta: embaixo ----
    ['.orbe', 'acao', 'Energia', 'O número grande é a energia que sobra. Cada carta gasta o número do canto dela. Ela cresce a cada turno: 3, 4, 5, 5, 6, 6 e chega a 7.'],
    ['.guarda-sel', 'defesa', 'Guarda', 'Segura o revide dos monstros neste turno, antes de tirar sua Vida.'],
    ['.embalo', 'embalo', 'Embalo', 'A cada 2 monstros vencidos no mesmo turno, você ganha 1 de energia. Somando tudo o que dá energia extra, no máximo 2 por turno.'],
    ['.combo', 'combo', 'Combo', 'Cada carta jogada no turno deixa as próximas mais fortes, até +2.'],
    ['.combo-dica', 'elo', 'Dica de combo', 'Diz o que jogar agora para pagar menos ou bater mais. Toque no ? para ver como funciona.'],
    ['[data-g="brumas"]', 'brumas', 'Brumas (para comprar)', 'As cartas que você ainda vai comprar. No começo de cada turno, você compra delas.'],
    ['[data-g="descarte"]', 'descarte', 'Descarte (usadas)', 'As cartas que você já usou. Quando as Brumas acabam, elas voltam a ser compradas.'],
    ['.mao .cm', null, 'Sua carta', 'O número no canto é quanto custa de energia. Vermelha é Espada: tira Vida. Azul é Palavra: convence gente. Toque nela e depois no monstro que brilhar.'],
    ['#encerrar', null, 'Encerrar turno', 'Quando não quiser jogar mais, toque aqui. Então os monstros feridos batem de volta, os do Portão atacam e a estrada anda.'],
    // ---- Descida ----
    ['[data-g="oleo"]', 'oleo', 'Óleo da lanterna', 'Cada passo no mapa gasta óleo. Sem óleo, cada passo custa Vida.'],
    ['#d-baralho', 'carta', 'Seu baralho', 'Todas as suas cartas. Toque para ver.'],
    ['[data-g="materias"]', null, 'Matérias-primas das Casas', 'Ferro, Pergaminho, Madeira, Grão, Sal e Cera. Você ganha pelo caminho e gasta na Oficina para melhorar cartas e ganhar Vida ou Guarda. Toque para abrir a Oficina.'],
    ['.mels-b', null, 'Melhorias', 'Ajudas que valem até o fim da Descida. Veja os detalhes no baralho.'],
    ['[data-g="moedas"]', null, 'Para o Acampamento', 'Pedras, Chaves e Cinza ficam com você para sempre, mesmo se você cair. Gaste no Acampamento.'],
    ['[data-g="desvendado"]', null, 'Quanto você já viu', 'Quanto do andar você já descobriu. Descobrindo bastante, o chefe dá um prêmio extra.'],
    ['[data-g="clarear"]', 'clarear', 'Clarear', 'Gasta óleo para mostrar as salas à sua frente, antes de escolher o caminho.'],
    ['.dl.t-luta', null, 'Sala de luta', 'Monstros comuns. Prêmio: uma carta nova e Crédito.'],
    ['.dl.t-elite', null, 'Sala de Elite', 'Monstros mais fortes. Prêmio melhor e um baú.'],
    ['.dl.t-bau', null, 'Baú', 'Uma melhoria de graça e óleo.'],
    ['.dl.t-mascate', null, 'Mascate', 'Loja: compre cartas, melhorias e óleo com Crédito.'],
    ['.dl.t-santuario', null, 'Santuário', 'Descanse para recuperar Vida, ou melhore uma carta.'],
    ['.dl.t-evento', null, 'Mistério', 'Uma escolha com uma história. Pode ajudar ou custar algo.'],
    ['.dl.t-fenda', null, 'Fenda', 'Esconderijo com Pedras para o Acampamento.'],
    ['.dl-chefe', 'chefe', 'O chefe do andar', 'No fim do mapa. Vença ou convença o chefe para descer ao próximo andar.'],
    ['.dl.pode', null, 'Caminho possível', 'As salas que brilham são as que você pode escolher agora. Não dá para voltar.'],
    ['.dl', null, 'Névoa', 'Sala ainda escondida. Ande até ela ou use Clarear para ver o que tem.'],
    // ---- Acampamento ----
    ['.lg-moeda', null, 'Moedas do Acampamento', 'Memórias vêm de toda Descida. Chaves, de cada chefe. Pedras, das Fendas e Elites. Cinza Fria, do Rei-Cinza. Gaste aqui em melhorias que ficam para sempre.'],
    ['.lg-abas button', null, 'Partes do Acampamento', 'Cada aba compra um tipo de melhoria permanente. O texto embaixo da aba explica de onde vem a moeda e o que ela compra.'],
    ['.fv-casa', null, 'Favor de uma Casa', 'Sobe sozinho com a matéria-prima desta Casa que você ganha nas Descidas. Cada degrau marcado já vale nas próximas Descidas.'],
    ['.lg-m', null, 'Melhoria permanente', 'Toque no botão do preço para comprar. As bolinhas mostram o nível.'],
  ];
  let EXP = null;
  function explicaDesligar() { if (!EXP) return; if (window.FX) FX.foco(null); EXP.cap.remove(); EXP.faixa.remove(); EXP.bolha && EXP.bolha.remove(); document.body.classList.remove('explicando'); EXP = null; }
  function explicaLigar() {
    if (EXP) return explicaDesligar();
    const cap = document.createElement('div'); cap.className = 'explica-cap';
    const faixa = document.createElement('div'); faixa.className = 'explica-faixa';
    faixa.innerHTML = `${P && !P.treino ? '<button class="btn sec explica-passeio">Passeio guiado</button>' : ''}<button class="btn explica-sair">Pronto, entendi</button>`;
    document.body.append(cap, faixa); document.body.classList.add('explicando'); EXP = { cap, faixa, bolha: null };
    const b0 = document.createElement('div'); b0.className = 'explica-bolha'; b0.style.top = '30%'; b0.innerHTML = '<b>Toque em qualquer coisa</b><p>Um número, uma barra, um monstro, uma carta ou um botão. Eu explico o que é. Nada será jogado.</p>'; document.body.appendChild(b0); EXP.bolha = b0;
    faixa.querySelector('.explica-sair').onclick = explicaDesligar;
    const pas = faixa.querySelector('.explica-passeio'); if (pas) pas.onclick = () => { explicaDesligar(); tutorial(true); };
    cap.addEventListener('click', ev => {
      const els = document.elementsFromPoint(ev.clientX, ev.clientY).filter(e => e !== cap && !faixa.contains(e) && !(EXP.bolha && EXP.bolha.contains(e)));
      let achou = null;
      for (const top of els) { for (let n = top; n && n !== document.body && !achou; n = n.parentElement) { achou = EXPLICA.find(g => n.matches(g[0])); if (achou) EXP.fxAlvo = n; } if (achou) break; }
      EXP.bolha && EXP.bolha.remove();
      const b = document.createElement('div'); b.className = 'explica-bolha';
      b.innerHTML = achou ? `<b>${achou[1] ? IC(achou[1]) : ''}${achou[2]}</b><p>${achou[3]}</p>` : '<b>Aqui não tem nada para explicar</b><p>Toque num número, numa barra, num monstro, numa carta ou num botão.</p>';
      const H = innerHeight; let emCima = ev.clientY > H * 0.55;
      if (achou && EXP.fxAlvo && window.FX) { const al = EXP.fxAlvo, r = al.getBoundingClientRect(); FX.foco(al);
        emCima = r.top + r.height / 2 > H * 0.5; b.classList.add('fx-cauda', emCima ? 'de-baixo' : 'de-cima'); b.style.setProperty('--tx', Math.max(26, Math.min(innerWidth - 50, r.left + r.width / 2 - 12)) + 'px');
        b.style[emCima ? 'bottom' : 'top'] = `${emCima ? Math.max(faixa.offsetHeight + 16, H - r.top + 16) : Math.min(H - 200, r.bottom + 16)}px`; document.body.appendChild(b); { const bb = b.getBoundingClientRect(); if (bb.top < 8 || bb.bottom > H - 8) { b.style.bottom = ''; b.style.top = `${Math.max(8, Math.min(H - bb.height - faixa.offsetHeight - 16, bb.top))}px`; b.classList.remove('fx-cauda', 'de-cima', 'de-baixo'); } } EXP.bolha = b; EXP.fxAlvo = null; Som.toca && Som.toca('clique'); return; }
      if (window.FX) FX.foco(null); b.style[emCima ? 'bottom' : 'top'] = `${emCima ? Math.max(faixa.offsetHeight + 16, H - ev.clientY + 18) : Math.max(8, ev.clientY + 18)}px`;
      document.body.appendChild(b); EXP.bolha = b; Som.toca && Som.toca('clique');
    });
  }
  document.addEventListener('click', ev => { const x = ev.target.closest && ev.target.closest('.ver-explica'); if (x) { ev.preventDefault(); ev.stopPropagation(); explicaLigar(); } }, true);
