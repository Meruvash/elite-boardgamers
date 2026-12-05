// Arcvalion, tela do jogo: o passeio guiado, o treino com o Corvo e os prêmios do treino.
// Parte do código que antes ficava dentro do index.html (organização do código, decisão do autor, 05/12/2026).
// Os arquivos tela_*.js são scripts comuns carregados em ordem: o que é declarado no topo de um vale para os outros.
  // TUTORIAL GUIADO (pedido do playtest, 04/12/2026): na 1ª luta, um foco de luz passa por cada parte da tela com uma frase curta.
  const TUT = [
    ['.orbe', 'Energia', 'No 1º turno de cada luta você tem 3 de energia, e a cada turno ganha 1 a mais, até 7. Cada carta gasta o número que está no canto dela.'],
    ['#mao', 'Sua mão', 'Toque numa carta e depois no monstro que brilhar. Carta vermelha é Espada: tira Vida. Carta azul é Palavra: convence.'],
    ['.mesa .vc:not(.rei)', 'Os Vultos', 'Eles descem a estrada: Campo, Muralha, Portão. Quem chega ao Portão ataca a cidade no fim do turno. Vença antes.'],
    ['.mesa .req', 'Espada ou Palavra', 'Pela Espada, zere a Vida (o número grande). Pela Palavra, encha estes 3: Urgência, Confiança e Valor. O Valor só conta depois da Urgência cheia. Quem é convencido vira Aliado.'],
    ['.combo-dica', 'Combos', 'Esta linha diz o que jogar agora para combar. Elo (brilho verde): ícone igual ao da carta anterior custa 1 a menos. Escada (brilho branco): custo maior que o da anterior ganha +1 de força.'],
    ['#rei, .reimini', 'O chefe', 'O chefe bate em você e na cidade todo turno, e revida na hora cada carta que o acerta. Ele só pode ser atacado quando não houver Vultos na estrada.'],
    ['#encerrar', 'Encerrar o turno', 'Quando acabar a energia, encerre. Os Vultos feridos revidam e os do Portão atacam. Sua Vida passa de uma luta para a outra.'],
  ];
  let tutAberto = false;
  function tutorial(forcar) {
    if (tutAberto || !P || P.fim) return;
    let visto = false; try { visto = !!localStorage.getItem('arc_tutorial'); } catch (e) {}
    if (visto && !forcar) return;
    const passos = TUT.filter(t => $.querySelector(t[0])); if (!passos.length) return;
    tutAberto = true; let i = 0;
    const ov = document.createElement('div'); ov.className = 'tut'; document.body.appendChild(ov);
    const fim = () => { tutAberto = false; ov.remove(); try { localStorage.setItem('arc_tutorial', '1'); } catch (e) {} };
    const mostra = () => {
      const [sel, tit, txt] = passos[i], el = $.querySelector(sel); if (!el) { if (++i >= passos.length) return fim(); return mostra(); }
      el.scrollIntoView({ block: 'center', behavior: 'instant' });
      const r = el.getBoundingClientRect(), m = 6, H = innerHeight, emBaixo = r.top + r.height / 2 < H / 2;
      ov.innerHTML = `<div class="tut-foco" style="left:${r.left - m}px;top:${r.top - m}px;width:${r.width + 2 * m}px;height:${r.height + 2 * m}px"></div>
        <div class="tut-cx" style="${emBaixo ? `top:${Math.min(H - 190, r.bottom + 14)}px` : `bottom:${Math.min(H - 190, H - r.top + 14)}px`}"><small>${i + 1} de ${passos.length}</small><b>${tit}</b><p>${txt}</p>
        <div><button class="tut-pular">Pular</button><button class="tut-prox">${i === passos.length - 1 ? 'Começar' : 'Próximo'}</button></div></div>`;
      ov.querySelector('.tut-pular').onclick = fim; ov.querySelector('.tut-prox').onclick = () => { if (++i >= passos.length) fim(); else mostra(); };
    };
    mostra();
  }
  // ===== O TREINO: tutorial jogável com o Corvo (pedido do autor, 04/12/2026: "bastante divertido e minuciosamente explicativo") =====
  // É uma luta de verdade (MESA.treino), com a mesa, a mão e os dados combinados. O Corvo fala, aponta e só libera o toque certo.
  // Tipos de passo: fala (Próximo), joga (carta + alvo), fim (Encerrar turno), resumo (tela de fim de turno), faz (monta a lição), livre (joga sozinho).
  let TR = null;
  // fotos do tabuleiro antes e depois do fim do turno no treino (TAB.foto, tabuleiro.js), para o passo 'cena'
  const trTemCena = () => !!(window.TAB && TAB.invasao && TR && TR.fotoA && TR.fotoB && !matchMedia('(prefers-reduced-motion: reduce)').matches);
  ARC_GANCHOS.antesDoFimDoTurno.push(ctx => { if (TR && ctx.P && ctx.P.treino && window.TAB && TAB.foto) { try { TR.fotoA = TAB.foto(ctx); TR.fotoB = null; } catch (e) { TR.fotoA = null; } } });
  ARC_GANCHOS.fimDoTurno.push((ctx, pas) => { if (TR && TR.fotoA && ctx.P && ctx.P.treino) { try { TR.fotoB = TAB.foto(ctx); TR.pas = pas; } catch (e) { TR.fotoA = null; } } });
  const trUid = id => { const c = P.mao.find(x => x.id === id); return c ? c.uid : -1; };
  const trCm = id => `.mao .cm[data-uid="${trUid(id)}"]`;
  const trVc = nome => nome === 'rei' ? '#rei' : `.mesa .vc[data-v="${(M.vultosNaMesa(P).find(x => x.v.nome === nome) || { v: {} }).v.uid}"]`;
  // O TREINO SEGUE O PADRÃO DO COMO JOGAR DO SITE (docs/padrao/como-jogar.md; pedido do autor, 05/12/2026):
  //  - promessa única: ao fim do treino básico o jogador joga o primeiro turno sozinho;
  //  - ordem: a meta, a ideia do jogo (3 frases, 4 termos), os passos do turno no ponto de uso, um exemplo resolvido,
  //    um "complete" e a mão de verdade do jogador;
  //  - o que só aparece depois fica em "Ainda não precisa saber", com o lugar onde se aprende (as próximas lições, a um toque);
  //  - os erros mais caros ditos como regra; os mesmos nomes sempre; frases curtas, sem travessão.
  const TR_ROTULO = { basico: { 1: 'Lição 1 de 4 · A Espada', 2: 'Lição 1 de 4 · A Palavra', 6: 'Lição 1 de 4 · Sozinho' }, combos: { 1: 'Lição 2 de 4 · Combos' }, misturar: { 5: 'Lição 3 de 4 · Misturar' }, chefe: { 3: 'Lição 4 de 4 · O chefe', 4: 'Lição 4 de 4 · O chefe, sozinho' } };
  const TR_AULA_NOME = { combos: 'Lição 2: Combos, pagar menos e bater mais', misturar: 'Lição 3: Misturar Espada e Palavra', chefe: 'Lição 4: Como enfrentar um chefe' };
  const TR_AULAS = {
    // ---------- o treino básico: "comece a jogar em 3 minutos" ----------
    basico: [
      { t: 'fala', txt: 'Crá! Eu sou o <b>Corvo</b>. A meta é uma só: em 3 minutos você joga o seu primeiro turno sem a minha ajuda.', bt: 'Vamos' },
      { t: 'fala', foco: () => '.arena', txt: 'A ideia do jogo: os <b>Vultos</b> descem a estrada até o <b>Portão</b> e atacam a cidade. Você os detém com cartas.' },
      { t: 'fala', foco: () => '.orbe', txt: 'Cada carta gasta <b>energia</b>: é o número no canto dela. No 1º turno você tem 3. A cada turno, ganha <b>1 a mais</b>, até 7.' },
      { t: 'fala', foco: () => trVc('Sombra do Medo'), txt: 'Esta Sombra já está no Portão. O coração mostra a Vida dela: 7. Vamos derrubá-la com uma carta de <b>Espada</b>.' },
      { t: 'joga', carta: 'golpe_de_guarda', alvo: 'Sombra do Medo', txt: '<b>1.</b> Toque na carta <b>GOLPE DE GUARDA</b>. <b>2.</b> Toque na Sombra.' },
      { t: 'fala', foco: () => trVc('Sombra do Medo'), txt: 'A carta deu 2 e os dados deram mais 2: <b>4 de dano</b>. Na Espada, cada dado de 1 a 7 acerta.' },
      { t: 'fala', foco: () => trVc('Sombra do Medo'), txt: 'Ela ficou de pé e ganhou a etiqueta <b>REVIDA</b>. Vulto que apanha e não cai bate em você no fim do turno.' },
      { t: 'joga', carta: 'carrocas_em_barricada', alvo: 'Sombra do Medo', txt: 'Agora complete você: faltam 3 de Vida. Jogue a <b>CARROÇAS</b> na Sombra.' },
      { t: 'fala', foco: () => trCm('golpe_de_guarda_2'), txt: 'Caiu! A carta que a Sombra carregava agora é sua. Todo Vulto vencido vira carta na sua mão.' },
      { t: 'fim', txt: '<b>3.</b> Toque em <b>ENCERRAR TURNO</b>. É no fim do turno que os Vultos agem: revidam, andam e atacam.' },
      { t: 'resumo', txt: 'Este é o <b>resumo do turno</b>: o que aconteceu e o que vem a seguir. <b>Toque nele</b> para continuar.' },
      // AS ANIMAÇÕES DE BATALHA (autor, 05/12/2026: "o tutorial precisa mostrar as animações de batalha e explicar elas pelo menos uma vez")
      { t: 'fala', txt: 'Nas lutas de verdade, o fim do turno não vem em texto: vem em <b>cena</b>, no tabuleiro. Veja o mesmo turno de novo, agora em cena.', bt: 'Mostrar', cena: true },
      { t: 'cena', txt: 'Cada Vulto <b>anda uma casa</b> rumo ao Portão. No Portão, ele <b>ataca o bairro</b>. Quem você feriu <b>revida</b>. Toque na cena para pular.' },
      { t: 'fala', txt: 'Os quadradinhos embaixo de cada bairro são a vida dele. Toda vez que um Vulto cai, uma cena curta mostra também. Ela para acima da sua mão: tocar numa carta fecha a cena e você segue jogando.', cena: true },
      { t: 'faz', fase: 2 },
      { t: 'fala', foco: () => trVc('Arauto do Rei-Cinza'), txt: 'Agora uma <b>Pessoa</b>. Gente não se derruba: se <b>convence</b>, com as cartas azuis de <b>Palavra</b>.' },
      { t: 'fala', foco: () => trVc('Arauto do Rei-Cinza') + ' .req', txt: 'Para convencer, encha as três barras embaixo dele: <b>Urgência, Confiança e Valor</b>.' },
      { t: 'joga', carta: 'o_espelho_do_amanha', alvo: 'Arauto do Rei-Cinza', txt: 'Jogue <b>O ESPELHO DO AMANHÃ</b> no Arauto. Na Palavra, cada dado de 8 a 20 enche um pouco de uma barra.' },
      { t: 'fala', foco: () => trVc('Arauto do Rei-Cinza') + ' .req', txt: 'A Urgência encheu e o <b>cadeado</b> abriu. Guarde esta: o Valor só enche depois da Urgência cheia.' },
      { t: 'joga', carta: 'proposta_selada', alvo: 'Arauto do Rei-Cinza', txt: 'Complete você: jogue a <b>PROPOSTA SELADA</b> no Arauto e feche o negócio.' },
      { t: 'fala', foco: () => '.placar', txt: 'Convencido! Ele virou seu <b>Aliado</b> e deixou a carta dele na sua mão.' },
      { t: 'faz', fase: 6 },
      { t: 'fala', txt: 'Agora é com você: um Vulto e uma Pessoa. Antes de cada carta, olhe duas coisas: <b>quanto ela custa</b> e <b>quem está no Portão</b>.', bt: 'Deixa comigo' },
      { t: 'livre', ate: () => !M.vultosNaMesa(P).length && trLivre() },
      { t: 'vence' },
    ],
    // ---------- as próximas lições (a um toque na tela final) ----------
    combos: [
      { t: 'fala', txt: 'Lição 2: os <b>combos</b>. O jogo já faz a conta sozinho. Aqui você aprende a ordem que rende mais.', bt: 'Vamos' },
      { t: 'joga', carta: 'golpe_de_guarda', alvo: 'Sombra do Medo', txt: 'Comece pelo <b>GOLPE DE GUARDA</b> na Sombra, como antes.' },
      { t: 'fala', foco: () => trCm('carrocas_em_barricada'), txt: 'A Carroças ficou <b class="tr-verde">VERDE</b> e custa 0. É o <b>Elo</b>: carta com o mesmo ícone da anterior custa 1 a menos.' },
      { t: 'fala', foco: () => trCm('carrocas_em_barricada'), txt: 'E tem o <b>Combo</b>: cada carta jogada no turno dá +1 às próximas, até +2.' },
      { t: 'joga', carta: 'carrocas_em_barricada', alvo: 'Sombra do Medo', txt: 'Jogue a <b>CARROÇAS</b> na Sombra. De graça.' },
      { t: 'fala', foco: () => trCm('investida'), txt: 'A Investida pisca <b class="tr-branco">BRANCO</b>. É a <b>Escada</b>: carta de custo maior que a anterior bate +1.' },
      { t: 'joga', carta: 'investida', alvo: 'Lobo da Fumaça', txt: '<b>INVESTIDA</b> no Lobo: 4 da carta, +1 da Escada e +2 do Combo.' },
      { t: 'fala', foco: () => '.orbe', txt: 'Dois Vultos vencidos no mesmo turno dão <b>Embalo</b>: +1 de energia.' },
      { t: 'fala', txt: 'Guarde a ordem: <b>do barato para o caro, ícone puxando ícone</b>. Três Elos no mesmo turno fecham a <b>Corrente</b>: você compra 1 carta.', bt: 'Entendi' },
      { t: 'vence' },
    ],
    misturar: [
      { t: 'faz', fase: 5 },
      { t: 'fala', txt: 'Lição 3: <b>misturar</b> Espada e Palavra no mesmo alvo.', bt: 'Mostre' },
      { t: 'fala', foco: () => trVc('Saqueador de Celeiro'), txt: 'Este Saqueador já tem 4 de dano. Gente ferida não escuta conversa. Mas a Palavra ainda serve para outra coisa.' },
      { t: 'joga', carta: 'palavra_mansa', alvo: 'Saqueador de Celeiro', txt: 'Jogue a <b>PALAVRA MANSA</b> no Saqueador. Falar com quem já está ferido é <b>Confundir</b>.' },
      { t: 'fala', foco: () => trVc('Saqueador de Celeiro'), txt: 'Etiqueta nova: <b>CONFUSO +2</b>. O dano ficou, e a próxima Espada nele bate 2 a mais.' },
      { t: 'joga', carta: 'golpe_de_guarda', alvo: 'Saqueador de Celeiro', txt: '<b>GOLPE DE GUARDA</b> nele: 2 da carta, +2 do Confuso e +1 do Combo.' },
      { t: 'fala', foco: () => trVc('Desertor Assustado') + ' .req', txt: 'Agora o Desertor. Ele já estava ouvindo: a Confiança está cheia, mas a Urgência está vazia.' },
      { t: 'fala', foco: () => trCm('carrocas_em_barricada'), txt: 'Bater em quem já está ouvindo é <b>Ameaçar</b>. O golpe não fere: sobe a Urgência e tira 1 de Confiança.' },
      { t: 'joga', carta: 'carrocas_em_barricada', alvo: 'Desertor Assustado', txt: 'Jogue a <b>CARROÇAS</b> no Desertor.' },
      { t: 'fala', foco: () => trVc('Desertor Assustado') + ' .req', txt: 'Urgência cheia, cadeado aberto. Custou 1 de Confiança.' },
      { t: 'fala', txt: 'Guarde: <b>ferido + Palavra = Confundir</b>. <b>Ouvindo + Espada = Ameaçar</b>. Em sequência no mesmo turno, as duas ficam mais fortes. E 1 vez em cada 5, a Ameaça faz o monstro <b>se render</b>: ele vira seu Aliado. Chefe não se rende.', bt: 'Entendi' },
      { t: 'vence' },
    ],
    chefe: [
      { t: 'faz', fase: 3 },
      { t: 'fala', foco: () => '.reimini, #rei', txt: 'Lição 4: um <b>chefe</b>. Regra 1: ele tem Guarda. Enquanto houver Vulto na estrada, ninguém toca nele.' },
      { t: 'fala', foco: () => '.reimini, #rei', txt: 'Regra 2: ele <b>revida na hora</b> cada carta que o acerta. Regra 3: no fim de todo turno ele bate em você e na cidade.' },
      { t: 'joga', carta: 'bolsa_de_viagem', alvo: 'Sentinela de Cinza', txt: 'Primeiro, abra a guarda: jogue a <b>BOLSA DE VIAGEM</b> na Sentinela. Ela custa 0.' },
      { t: 'joga', carta: 'golpe_de_guarda', alvo: 'rei', txt: 'Guarda aberta. Agora o <b>GOLPE DE GUARDA</b> no chefe.' },
      { t: 'fala', foco: () => '.placar', txt: 'Bateu, levou: cada carta nele custa Vida sua. Contra chefe, use <b>poucas cartas, cada uma com bastante combo</b>.' },
      { t: 'joga', carta: 'carrocas_em_barricada', alvo: 'rei', txt: '<b>CARROÇAS</b> nele. A Guarda que ela dá segura parte do golpe do fim do turno.' },
      { t: 'joga', carta: 'investida', alvo: 'rei', txt: '<b>INVESTIDA</b> nele. É o terceiro Elo do turno: fecha a Corrente e você compra 1 carta.' },
      { t: 'fala', txt: 'Chefe que conversa tem dois modos: <b>batalha</b> ou <b>Audiência</b>. A primeira carta nele escolhe. Para trocar, jogue <b>4 cartas seguidas</b> do outro tipo nele.' },
      { t: 'fala', foco: () => '#encerrar', txt: 'Gaste o que sobrou, se quiser, e <b>encerre o turno</b>. Agora é ele quem bate.', bt: 'Entendi' },
      { t: 'livre', ate: () => !!U.invasao },
      { t: 'resumo', txt: 'Ele atacou a cidade e atacou você. Bairro que cai tira Vida sua. <b>Toque no resumo</b> para continuar.' },
      { t: 'faz', fase: 4 },
      { t: 'fala', txt: 'Vida cheia. Agora derrube a Sombra de Treino sozinho: do barato para o caro, ícone puxando ícone.', bt: 'Deixa comigo' },
      { t: 'livre', ate: () => false },
    ],
  };
  const trPassos = () => TR_AULAS[(TR && TR.aula) || 'basico'];
  function treinoComecar(depois, aula) {
    P = M.treino(); DR = null; J = null; DU = { tela: null };
    U = { folha: null, sel: null, rasc: null, res: null, cresc: { op: null, uids: [], mover: null }, reab: [] };
    TR = { i: 0, depois: depois || 'titulo', aula: TR_AULAS[aula] ? aula : 'basico', n0: 0, visto: -1 };
    document.body.classList.add('treino'); Som.toca('encerrar'); render();
    clearInterval(TR.rel); TR.rel = setInterval(treinoTick, 180); treinoTick();
  }
  function treinoSair(feito) {
    if (TR) clearInterval(TR.rel);
    document.querySelectorAll('.tr-bal, .tr-veu, .tr-foco, #tr-css').forEach(e => e.remove()); document.body.classList.remove('treino');
    const depois = TR ? TR.depois : 'titulo'; TR = null; P = null; U.folha = null; U.invasao = null; U.toast = null; U.mira = null; clearTimeout(timerToast); clearTimeout(timerFim);
    try { localStorage.setItem('arc_treino', '1'); localStorage.setItem('arc_tutorial', '1'); } catch (e) {}
    if (feito === 'descida' || (feito == null && depois === 'descida')) return novaDescida();
    render();
  }
  const trLivre = () => !U.ocupado && !U.toast && !U.invasao && !U.folha && !document.querySelector('.rolagem, .golpe-chefe, .pop-combo, .voando');
  function treinoTick() {
    if (!TR || !P) return;
    if (P.fim) return;                                  // a tela final é desenhada pelo render()
    const s = trPassos()[TR.i]; if (!s) return;
    // a cena do fim do turno, repetida do jeito que aparece nas lutas (o turno que acabou de acontecer)
    if (s.t === 'cena' || (s.cena && !trTemCena() && !TR.cenaVista)) {
      if (!trTemCena()) { TR.i++; TR.visto = -1; return treinoTick(); }
      if (TR.cenaIni) return;
      if (!trLivre()) return treinoTrava(null);
      TR.cenaIni = true; U.ocupado = true; treinoTrava('nada'); treinoBalao(s, null, false, 'topo'); { const bl = document.querySelector('.tr-bal'); if (bl) bl.classList.add('na-cena'); }
      const fim = () => { U.ocupado = false; TR.cenaIni = false; TR.cenaVista = true; TR.fotoA = null; TR.i++; TR.visto = -1; treinoBalao(null); render(); treinoTick(); };
      try { Som.toca('sino'); TAB.invasao(TR.fotoA, TR.fotoB, { passos: TR.pas || [], energia: 0, som: n => Som.toca(n) }).then(fim, fim); } catch (e) { fim(); }
      return;
    }
    if (s.t === 'vence') { if (!trLivre()) return treinoTrava(null); P.fim = 'vitoria'; P.motivo = 'treino'; treinoBalao(null); render(); return; }
    // passos automáticos
    if (s.t === 'faz') {
      if (!trLivre()) return treinoTrava(null);
      M.treinoFase(P, s.fase); U.mira = null; if (s.fase === 3) { Som.toca('reiEntra'); tremer(true); } TR.i++; TR.visto = -1; render(); return treinoTick();
    }
    const pronto = s.t === 'resumo' ? !!U.invasao : trLivre();
    if (TR.visto !== TR.i) {                            // o passo ainda não apareceu: espera a tela ficar livre
      if (!pronto) { treinoBalao(null); return treinoTrava(null); }
      TR.visto = TR.i; TR.n0 = P.tentativas; TR.r0 = P.rodada;
      if (s.t === 'fala' || s.t === 'joga') Som.toca('sel');
    }
    // terminou?
    let fim = false;
    if (s.t === 'joga') fim = P.tentativas > TR.n0 && trLivre();
    else if (s.t === 'fim') fim = !!U.invasao || P.rodada > TR.r0;
    else if (s.t === 'resumo') fim = !U.invasao;
    else if (s.t === 'livre') fim = s.ate();
    if (fim) { TR.i++; TR.visto = -1; treinoBalao(null); treinoTrava(null); return treinoTick(); }
    // desenha
    if (s.t === 'fala') { treinoTrava('nada'); treinoBalao(s, s.foco ? s.foco() : null, true); }
    else if (s.t === 'joga') {
      const ocup = !trLivre() || P.tentativas > TR.n0;
      const sel = U.mira && U.mira.uid === trUid(s.carta) ? trVc(s.alvo) : trCm(s.carta);
      if (ocup) { treinoTrava('nada'); treinoBalao(null); } else { treinoTrava(sel + ', #sel-jogar'); treinoBalao(s, sel, false); }
    }
    else if (s.t === 'fim') { treinoTrava('#encerrar'); treinoBalao(s, '#encerrar', false); }
    else if (s.t === 'resumo') { treinoTrava('#invasao'); treinoBalao(s, null, false, 'baixo'); }
    else if (s.t === 'livre') { treinoTrava(null, true); treinoBalao(null); }
  }
  // trava de toque: durante o treino só o que o passo pede responde ao dedo
  function treinoTrava(sel, livre) {
    let st = document.getElementById('tr-css'); if (!st) { st = document.createElement('style'); st.id = 'tr-css'; document.head.appendChild(st); }
    const tudo = 'body.treino .mao .cm, body.treino .mesa .vc, body.treino .mesa .dt, body.treino .reimini, body.treino #encerrar, body.treino #ver-log, body.treino #ver-tut, body.treino #ver-elo, body.treino #sel-jogar, body.treino #sel-ver, body.treino #mira-x, body.treino .brinq';
    const css = livre ? 'body.treino #ver-tut { display: none; }' : `${tudo} { pointer-events: none !important; } body.treino #ver-tut { display: none; }` + (sel && sel !== 'nada' ? sel.split(',').map(x => 'body.treino ' + x.trim()).join(', ') + ' { pointer-events: auto !important; }' : '');
    if (st.textContent !== css) st.textContent = css;
  }
  function treinoBalao(s, focoSel, veu, lado) {
    let bal = document.querySelector('.tr-bal'), foco = document.querySelector('.tr-foco'), v = document.querySelector('.tr-veu');
    if (!s) { bal && bal.remove(); foco && foco.remove(); v && v.remove(); return; }
    const el = focoSel ? document.querySelector(focoSel) : null;
    if (el && TR.rolou !== TR.i + ':' + focoSel) { TR.rolou = TR.i + ':' + focoSel; el.scrollIntoView({ block: 'nearest', inline: 'center', behavior: 'instant' }); }
    let r = el ? el.getBoundingClientRect() : null; const H = innerHeight;
    // carta da mão meio coberta pela vizinha: o anel abraça só a parte que aparece
    if (r && el.classList.contains('cm') && el.nextElementSibling && !el.classList.contains('mirando')) { const nx = el.nextElementSibling.getBoundingClientRect(); if (nx.left > r.left + 20 && nx.left < r.right) r = { left: r.left, top: r.top, right: nx.left, bottom: r.bottom, width: nx.left - r.left, height: r.height }; }
    if (veu && !v) { v = document.createElement('div'); v.className = 'tr-veu'; document.body.appendChild(v); } else if (!veu && v) v.remove();
    if (r) {
      if (!foco) { foco = document.createElement('div'); document.body.appendChild(foco); }
      foco.className = 'tr-foco ' + (veu ? 'escuro' : 'anel'); const m = 5;
      foco.style.cssText = `left:${r.left - m}px;top:${r.top - m}px;width:${r.width + 2 * m}px;height:${r.height + 2 * m}px`;
    } else if (foco) foco.remove();
    const chave = TR.i + '|' + (U.mira ? 1 : 0);
    if (!bal) { bal = document.createElement('div'); bal.className = 'tr-bal'; document.body.appendChild(bal); }
    if (bal.dataset.k !== chave) {
      bal.dataset.k = chave; const n = P.treino ? P.treino.fase : 1, pct = Math.round(100 * TR.i / (trPassos().length - 1));
      bal.innerHTML = `<div class="tr-cx"><small><span class="tr-corvo" aria-hidden="true"></span>${(TR_ROTULO[TR.aula] || {})[n] || 'Treino'}<i><u style="width:${pct}%"></u></i></small><p>${s.t === 'joga' && U.mira ? `Isso. Agora toque no alvo que está brilhando.` : s.txt}</p>
        <div class="tr-bts"><button class="tr-pular">Pular o treino</button>${s.t === 'fala' ? `<button class="tr-prox">${s.bt || 'Próximo'}</button>` : `<span class="tr-vez">${s.t === 'resumo' ? 'toque no resumo' : s.t === 'cena' ? 'olhe a cena' : 'sua vez'}</span>`}</div></div>`;
      bal.querySelector('.tr-pular').onclick = () => { if (bal.querySelector('.tr-pular').dataset.c) return treinoSair(); const b = bal.querySelector('.tr-pular'); b.dataset.c = 1; b.textContent = 'Pular mesmo?'; };
      const px = bal.querySelector('.tr-prox'); if (px) px.onclick = () => { Som.toca('clique'); TR.i++; TR.visto = -1; treinoBalao(null); treinoTick(); };
    }
    // o balão fica do lado oposto ao foco (em cima ou embaixo), sem cobrir o que o dedo precisa tocar
    const emCima = lado === 'baixo' ? false : lado === 'topo' ? true : r ? r.top + r.height / 2 > H / 2 : false;
    bal.classList.toggle('topo', emCima); bal.classList.toggle('baixo', !emCima);
    if (r && !lado) { const bh = bal.offsetHeight; if (emCima && r.top < bh + 16) { bal.classList.remove('topo'); bal.classList.add('baixo'); } else if (!emCima && r.bottom > H - bh - 16) { bal.classList.remove('baixo'); bal.classList.add('topo'); } }
  }
  // tela final do treino: o diploma, o que falta saber (mapa, melhorias, Mascate, Acampamento) e o presente
  const TR_FIM = [
    ['Você já sabe jogar', () => { let f = {}; try { f = JSON.parse(localStorage.getItem('arc_aulas') || '{}'); } catch (e) {} const prox = trProximaAula();
      return `<p class="tr-d-sub">O Corvo assina embaixo, com a pata. O essencial é isto:</p><ul class="tr-lista">
      <li><b>Energia:</b> 3 por turno. Cada carta gasta o número do canto.</li>
      <li><b>Espada</b> derruba: a carta soma dano e cada dado de 1 a 7 acerta.</li>
      <li><b>Palavra</b> convence: encha Urgência, Confiança e Valor. Cada dado de 8 a 20 ajuda.</li>
      <li><b>Encerrar turno:</b> é quando os Vultos revidam, andam e atacam.</li></ul>
      <h3 class="tr-h">Os erros mais caros</h3><ul class="tr-lista">
      <li><b>Deixar Vulto no Portão.</b> Ele ataca a cidade no fim do turno, e bairro que cai tira Vida sua.</li>
      <li><b>Bater e não derrubar.</b> O Vulto ferido que fica de pé revida.</li>
      <li><b>Esquecer o cadeado.</b> O Valor só enche depois da Urgência cheia.</li></ul>
      <h3 class="tr-h">Próximas lições</h3><p>Cada uma leva um minuto e ensina a ganhar mais. Quem faz as quatro leva o prêmio do treino completo.</p>
      <div class="tr-aulas">${Object.keys(TR_AULA_NOME).map(a => `<button data-aula="${a}"><b>${TR_AULA_NOME[a]}</b><small>${f[a] ? 'Feita. Toque para rever.' : a === prox ? 'É a próxima. Toque para começar.' : 'Toque para começar.'}</small></button>`).join('')}</div>
      <p>O mapa, as Melhorias, o Mascate e o Acampamento estão nas próximas páginas.</p>
      <h3 class="tr-h">Como a Descida acaba</h3><p>Você vence quando derruba ou convence o Rei-Cinza, no fundo da Névoa. Você cai se a sua Vida chegar a zero. Cair faz parte: o que você juntou fica no Acampamento.</p>
      ${TR_PREMIO ? `<p>Presente do Corvo por terminar o treino: <b>+${TR_PREMIO} Memórias</b> já estão no seu Acampamento.</p>` : ''}
      ${TR && TR.ganhouCompleto ? `<p class="tr-ganhou">Treino completo! <b>+${TR.ganhouCompleto.memorias} Memórias, +${TR.ganhouCompleto.pedras} Pedras da Névoa e +${TR.ganhouCompleto.chaves} Chaves de Ferro</b> já estão no seu Acampamento.</p>` : ''}
      ${trPremiosHTML()}`; }],
    ['O mapa da Descida', () => `<p>De cada sala saem <b>2 ou 3 caminhos</b>, sempre para baixo. Não dá para voltar: pense no caminho inteiro.</p>
      <p><b>A lanterna (${IC('oleo')} Óleo):</b> cada passo gasta 1 e mostra as salas logo abaixo. Sem Óleo você anda no escuro e as lutas ficam mais difíceis. <b>Clarear</b> (2 de Óleo) mostra 2 andares e é o único jeito de achar uma Fenda.</p>
      <div class="aj-leg">${LEG_SALAS.map(([k, t]) => `<div>${icSala(k)}<span><b>${DS.NO[k].nome}</b>${t}</span></div>`).join('')}</div>
      <p><b>A sua Vida passa de uma luta para a outra.</b> Cure no Santuário ou no Mascate.</p>`],
    ['Melhorias e o Mascate', () => `<p>Baús, Santuários, Elites e chefes dão <b>Melhorias</b>: poderes que valem até o fim da Descida. Elas vêm em níveis:</p>
      <div class="tr-niveis"><span class="nv1">Bronze</span><span class="nv2">Prata</span><span class="nv3">Ouro</span><span class="nvr">Rara</span></div>
      <p>Pegar a mesma Melhoria de novo <b>sobe o nível</b>. As Raras mudam o jeito de jogar (por exemplo: a Escada vale o dobro).</p>
      <p>O <b>Crédito</b> que você ganha nas lutas se gasta no <b>Mascate</b>: cartas novas, Melhorias, cura, Óleo e tirar carta ruim do baralho. Chegue lá com dinheiro.</p>
      <p>Chefes também conversam: encha a Palavra deles e começa a <b>Audiência</b>, em que os seus Aliados votam por você.</p>
      <p><b>As seis Casas:</b> pelo caminho você junta Ferro, Pergaminho, Madeira, Grão, Sal e Cera. Toque na barra deles para abrir a <b>Oficina do Arauto</b> e forjar cartas, ganhar Guarda, Vida ou cartas na mão. Tudo o que você ganha também soma no <b>Favor das Casas</b>, que fica para sempre: veja no Acampamento, aba Casas.</p>`],
    ['O Acampamento', () => `<p><b>Cair faz parte.</b> Cada Descida, vencida ou não, deixa recursos no Acampamento, e você volta mais forte:</p>
      <ul class="tr-lista"><li><b>Memórias:</b> de tudo o que você fez. Compram talentos na Fogueira.</li>
      <li><b>Pedras da Névoa:</b> de lutas, baús, Elites e Fendas. Erguem as Obras.</li>
      <li><b>Chaves de Ferro:</b> de Elites e chefes. Abrem fileiras, alternativas e Lembranças.</li>
      <li><b>Cinza Fria:</b> de chefes convencidos e do fundo da Névoa. Desperta os Aspectos.</li></ul>
`],
  ];
  let TR_PG = 0, TR_PREMIO = 0;
  // RECOMPENSAS DO TREINO (pedido do autor, 05/12/2026; TREINO.md): quem termina as quatro lições ganha
  // Memórias, Pedras e Chaves (uma vez). Os 7 primeiros do mundo a terminar tudo ganham a carta exclusiva O Monge Estudioso:
  // quem conta os 7 é o servidor do site (/jogar/arcvalion-premio).
  const TR_COMPLETO = { memorias: 40, pedras: 6, chaves: 2 }, MONGE = 'o_monge_estudioso', MONGE_URL = '/jogar/arcvalion-premio';
  let TR_MONGE = { restam: null, pedindo: false };
  const ls = (k, v) => { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) {} return null; };
  const trProximaAula = () => Object.keys(TR_AULA_NOME).find(a => !trAulasFeitas().includes(a)) || null;
  function trAulasFeitas() { let f = {}; try { f = JSON.parse(ls('arc_aulas') || '{}'); } catch (e) {} return Object.keys(TR_AULA_NOME).filter(a => f[a]); }
  const trCompleto = () => !!ls('arc_treino_premio') && trAulasFeitas().length === Object.keys(TR_AULA_NOME).length;
  function trAparelho() { let d = ls('arc_aparelho'); if (!/^[0-9a-f]{32}$/.test(d || '')) { const b = new Uint8Array(16); crypto.getRandomValues(b); d = [...b].map(x => x.toString(16).padStart(2, '0')).join(''); ls('arc_aparelho', d); } return d; }
  // entrega a recompensa de quem completou tudo (uma vez) e devolve o que foi dado agora
  function trEntregarCompleto() { if (!trCompleto() || ls('arc_treino_completo')) return null; ls('arc_treino_completo', '1'); const L = LG.carregar(); L.memorias += TR_COMPLETO.memorias; L.total = (L.total || 0) + TR_COMPLETO.memorias; L.pedras += TR_COMPLETO.pedras; L.chaves += TR_COMPLETO.chaves; LG.salvar(L); return TR_COMPLETO; }
  const trTemMonge = () => ((LG.carregar().exclusivas) || []).includes(MONGE);
  // pede a carta ao servidor; "depois" redesenha a tela. Sem rede, tenta de novo na próxima vez que o jogo abrir.
  function trPedirMonge(depois) {
    if (!trCompleto() || trTemMonge() || ls('arc_monge') === 'acabou' || TR_MONGE.pedindo || typeof fetch !== 'function') return;
    TR_MONGE.pedindo = true;
    fetch(MONGE_URL, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ d: trAparelho() }) }).then(r => r.json()).then(j => {
      TR_MONGE.pedindo = false;
      if (j && j.ganhou) { const L = LG.carregar(); L.exclusivas = [...new Set([...(L.exclusivas || []), MONGE])]; L.mongeNumero = j.numero; LG.salvar(L); ls('arc_monge', 'ganhou'); TR_MONGE.restam = null; }
      else if (j && j.restam === 0) { ls('arc_monge', 'acabou'); TR_MONGE.restam = 0; }
      depois && depois();
    }).catch(() => { TR_MONGE.pedindo = false; });
  }
  function trVerMonge(depois) { if (TR_MONGE.restam != null || typeof fetch !== 'function') return; fetch(MONGE_URL).then(r => r.json()).then(j => { if (j && typeof j.restam === 'number') { TR_MONGE.restam = j.restam; depois && depois(); } }).catch(() => {}); }
  function trPremiosHTML() {
    const feitas = trAulasFeitas().length, tot = Object.keys(TR_AULA_NOME).length, comp = trCompleto(), L = LG.carregar(), tem = (L.exclusivas || []).includes(MONGE), arte = !!(C[MONGE] && C[MONGE].arte), est = ls('arc_monge');
    const monge = tem ? `<b>A carta é sua${L.mongeNumero ? `: você foi o ${L.mongeNumero}º de 7` : ''}.</b> ${arte ? 'O Monge Estudioso começa no seu baralho em toda Descida.' : 'O Monge Estudioso entra no seu baralho assim que a ilustração ficar pronta.'}`
      : est === 'acabou' || TR_MONGE.restam === 0 ? 'As 7 cartas já foram entregues.'
      : comp ? (TR_MONGE.pedindo ? 'Conferindo com o Corvo se ainda há carta…' : 'Não deu para falar com o servidor agora. O jogo tenta de novo quando você abrir de novo, com internet.')
      : `Os <b>7 primeiros</b> a terminar as 4 lições ganham.${TR_MONGE.restam != null ? ` Restam <b>${TR_MONGE.restam} de 7</b>.` : ''}`;
    return `<h3 class="tr-h">Recompensas do treino</h3><ul class="tr-lista">
      <li><b>Lição 1:</b> 10 Memórias. ${ls('arc_treino_premio') ? 'Recebido.' : ''}</li>
      <li><b>As 4 lições (${feitas + (ls('arc_treino_premio') ? 1 : 0)} de ${tot + 1} feitas):</b> mais ${TR_COMPLETO.memorias} Memórias, ${TR_COMPLETO.pedras} Pedras da Névoa e ${TR_COMPLETO.chaves} Chaves de Ferro. ${ls('arc_treino_completo') ? 'Recebido.' : ''}</li>
      <li><b>Carta exclusiva O Monge Estudioso:</b> ${monge}</li></ul>
      ${arte && (tem || !comp) ? `<div class="tr-monge"><img src="cartas/leitura/${MONGE}.webp" alt="O Monge Estudioso: custo 0. Espada +3 ou 3 ícones à escolha. Compre 1 carta."></div>` : ''}`;
  }
  function treinoFimTela() {
    document.querySelectorAll('.pop-combo, .golpe-chefe, .rolagem, .flut').forEach(e => e.remove());
    if (TR && !TR.acabou) {
      TR.acabou = true; clearInterval(TR.rel); document.querySelectorAll('.tr-bal, .tr-veu, .tr-foco').forEach(e => e.remove()); document.body.classList.remove('treino'); TR_PG = 0; TR_PREMIO = 0;
      clearTimeout(timerToast); clearTimeout(timerFim); U.toast = null; U.invasao = null;
      if (P.fim === 'vitoria' && TR.aula !== 'basico') { Som.toca('vitoria'); try { const f = JSON.parse(localStorage.getItem('arc_aulas') || '{}'); f[TR.aula] = 1; localStorage.setItem('arc_aulas', JSON.stringify(f)); } catch (e) {} TR.ganhouCompleto = trEntregarCompleto(); }
      else if (P.fim === 'vitoria') { Som.toca('vitoria'); let ja = false; try { ja = !!localStorage.getItem('arc_treino_premio'); localStorage.setItem('arc_treino_premio', '1'); localStorage.setItem('arc_treino', '1'); localStorage.setItem('arc_tutorial', '1'); } catch (e) { ja = true; }
        if (!ja) { const L = LG.carregar(); L.memorias += 10; LG.salvar(L); TR_PREMIO = 10; } } else Som.toca('derrota');
    }
    if (P.fim !== 'vitoria') {
      $.innerHTML = `<div class="titulo tr-fim"><span class="tr-corvo grande" aria-hidden="true"></span><h2>Caiu no treino</h2><p>Crá. Acontece com os melhores, e com você também. Ninguém aqui guarda rancor. Tente de novo: do barato para o caro, ícone puxando ícone.</p>
        <button class="btn grande" id="tr-denovo">Tentar de novo</button><button class="btn sec grande" id="tr-sair">Sair do treino</button></div>`;
      $.querySelector('#tr-denovo').onclick = () => { const d = TR.depois, a = TR.aula; TR = null; treinoComecar(d, a); }; $.querySelector('#tr-sair').onclick = () => treinoSair('titulo'); return;
    }
    const [tit, corpo] = TR_FIM[TR_PG], ult = TR_PG === TR_FIM.length - 1;
    $.innerHTML = `<div class="titulo tr-fim"><span class="tr-corvo grande ${TR_PG === 0 ? 'ri' : ''}" aria-hidden="true"></span><h2>${tit}</h2>
      <div class="tr-pts">${TR_FIM.map((_, k) => `<i class="${k === TR_PG ? 'on' : ''}"></i>`).join('')}</div><div class="tr-pag">${corpo()}</div>
      <div class="tr-nav">${TR_PG === 0 && trProximaAula() ? `<button class="btn sec" id="tr-vai">Depois</button><button class="btn" data-aula="${trProximaAula()}">Próxima lição</button>` : `<button class="btn sec" id="tr-volta" ${TR_PG ? '' : 'disabled'}>Voltar</button><button class="btn" id="tr-vai">${ult ? 'Descer' : 'Próximo'}</button>`}</div>
      ${ult ? '<button class="btn sec" id="tr-tit">Voltar ao início</button>' : ''}</div>`;
    $.querySelector('.tr-fim').scrollTop = 0;
    $.querySelector('#tr-volta')?.addEventListener('click', () => { TR_PG = Math.max(0, TR_PG - 1); Som.toca('clique'); treinoFimTela(); });
    $.querySelector('#tr-vai').onclick = () => { Som.toca('clique'); if (ult) return treinoSair('descida'); TR_PG++; treinoFimTela(); };
    $.querySelector('#tr-tit')?.addEventListener('click', () => treinoSair('titulo'));
    if (P && P.fim === 'vitoria' && TR_PG === 0) { const de = () => { if (TR && TR.acabou && TR_PG === 0 && document.querySelector('.tr-fim')) treinoFimTela(); }; trVerMonge(de); trPedirMonge(de); }
    $.querySelectorAll('[data-aula]').forEach(b => b.onclick = () => { const d = TR ? TR.depois : 'titulo'; Som.toca('clique'); TR = null; treinoComecar(d, b.dataset.aula); });
  }
  // o combo aparece na tela: "ELO −1", "ESCADA +2", "CORRENTE!"
  function popCombo(passos) {
    const t = (passos || []).filter(p => p.t === 'combo' || p.t === 'energia').map(p => p.txt || '');
    const itens = [];
    if (t.some(x => x.startsWith('Elo de'))) itens.push(['elo', 'ELO', 'custou 1 a menos']);
    const e = t.find(x => x.startsWith('Escada')); if (e) itens.push(['esc', 'ESCADA', (e.match(/\+\d+/) || [''])[0] + ' de força']);
    if (t.some(x => x.startsWith('Corrente completa'))) itens.push(['cor', 'CORRENTE!', '+1 carta']);
    if (!itens.length) return;
    const d = document.createElement('div'); d.className = 'pop-combo'; d.innerHTML = itens.map(([c, a, b]) => `<span class="${c}"><b>${a}</b>${b}</span>`).join('');
    document.body.appendChild(d); setTimeout(() => d.remove(), 1300);
  }
  function posTentativa(r) {
    if (r.venceu) gancho('aoVencer', r.rei ? 'rei' : r.alvo, (r.passos || []).some(p => p.rend) ? 'rendicao' : r.caminho === 'P' ? 'palavra' : 'espada');
    if (window.FX) { const ve = $.querySelector(`.mesa .vc[data-v="${r.rei ? 'rei' : r.alvo.uid}"]`) || (r.rei && $.querySelector('#rei'));
      U.fxRect = ve ? ve.getBoundingClientRect() : null;
      if (ve && r.venceu && !r.rei) { const rr = U.fxRect, cl = ve.cloneNode(true); cl.removeAttribute('data-v');
        cl.style.cssText = `position:fixed;left:${rr.left}px;top:${rr.top}px;width:${rr.width}px;height:${rr.height}px;margin:0;z-index:45;pointer-events:none`;
        document.body.appendChild(cl); (r.caminho === 'P' && FX.convencer ? FX.convencer(cl, $.querySelector('#mao')) : FX.dissolver(cl)).then(() => cl.remove()); } }
    popCombo(r.passos);
    revideNaTela(r);
    mostrarToast({ tentativa: r }); U.flash = r.rei ? 'rei' : r.alvo.uid;
    const pr = r.passos.find(p => p.t === 'progresso');
    U.fxPal = pr && pr.cam === 'P' ? { C: pr.prog.C - pr.antes.C, V: pr.prog.V - pr.antes.V, U: pr.prog.U - pr.antes.U } : null; U.fxConv = !!(r.venceu && !r.rei && r.caminho === 'P');
    U.flutua = { alvo: r.rei ? 'rei' : r.alvo.uid, txt: r.venceu ? 'VENCEU' : pr ? (pr.cam === 'E' ? `−${pr.ganho}` : `+${['C', 'V', 'U'].reduce((a, k) => a + (pr.prog[k] - pr.antes[k]), 0)}`) : '', cls: r.venceu ? 'v' : pr && pr.cam === 'P' ? 'p' : 'e' };
    Som.toca(r.venceu ? (r.caminho === 'P' ? 'acordo' : 'venceE') : pr && pr.cam === 'P' ? 'palavra' : (pr && pr.ganho >= 5) ? 'forte' : (pr && pr.ganho > 0) ? 'acerto' : 'erro');
    if (r.venceu && !r.rei) setTimeout(() => Som.toca('voltar'), 500);
    if (r.venceu && r.rei) setTimeout(() => Som.toca('reiCai'), 300);
    if (r.venceu && r.rei) tremer(true);
  }
  function fxImpacto(f, el) {
    gancho('noImpacto', { flutua: f, el });
    const vivo = el.classList.contains('vc'), val = Math.abs(parseInt(f.txt, 10)) || 0, pal = f.cls === 'p', venceu = f.cls === 'v';
    const climax = U.fxClimax; U.fxClimax = false;
    const R = U.fxRect, pos = R ? { x: R.left + R.width / 2, y: R.top + R.height / 2 } : null;
    if (vivo && !venceu && pal && U.fxPal && FX.palavraSobe) { const g = U.fxPal; U.fxPal = null; if (climax) { FX.vinheta(800); FX.onda(el, '#5b93ff'); } FX.palavraSobe(el, g); return; }
    if (vivo && !venceu) {
      const forca = Math.min(1, val / 10);
      if (climax) { FX.vinheta(800); FX.onda(el, pal ? '#5b93ff' : '#ff7a4a'); }
      FX.impacto(el, { forca: climax ? 1 : forca }).then(() => FX.juice(el, .25 + .4 * forca));
      FX.particulas(el, pal ? 'palavra' : 'faisca', { qtd: 14 + Math.round(forca * 26) * (climax ? 2 : 1), dy: -1, espalha: Math.PI * 1.2 });
      FX.trauma(pal ? .12 : climax ? .8 : .18 + .5 * forca);
      FX.numero(el, f.txt, { tipo: pal ? 'palavra' : 'dano', valor: val });
    } else {
      if (U.fxConv) { U.fxConv = false; return; }
      if (climax && pos) FX.onda(el, pal ? '#5b93ff' : '#ff7a4a');
      FX.numero(null, f.txt, { tipo: 'ouro', valor: 25, x: pos ? pos.x : undefined, y: pos ? pos.y : undefined });
      if (pos) FX.particulas(pos, 'ouro', { qtd: 26 });
      FX.trauma(climax ? .7 : .3);
    }
  }
  const SEM_MOV = matchMedia('(prefers-reduced-motion: reduce)').matches;
  function voar(cardEl, alvoEl) {
    if (window.FX && cardEl) {
      // a carta escolhida tem duas imagens (a normal e a de leitura por cima); fora da mão o CSS não as empilha, e voavam duas cartas.
      // A cópia que voa leva uma imagem só: a de leitura, se estiver à mostra; senão, a normal.
      const cl = cardEl.cloneNode(true), lei = cl.querySelector('.leitura-img');
      if (lei) { const mostra = getComputedStyle(cardEl.querySelector('.leitura-img')).display !== 'none'; if (mostra) { cl.querySelectorAll('img:not(.leitura-img)').forEach(i => i.remove()); lei.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;object-fit:contain'; } else lei.remove(); }
      return FX.voar(cardEl, alvoEl, { ms: U.fxClimax ? 520 : 380, escalaFim: .45, clone: cl });
    }
    return voarVelho(cardEl, alvoEl);
  }
  function voarVelho(cardEl, alvoEl) {
    if (!cardEl || SEM_MOV || !cardEl.animate) return Promise.resolve();
    const r0 = cardEl.getBoundingClientRect(), app = $.getBoundingClientRect();
    const fant = cardEl.cloneNode(true); fant.classList.add('fantasma'); fant.style.cssText = `position:absolute;left:${r0.left - app.left}px;top:${r0.top - app.top}px;width:${r0.width}px;margin:0;z-index:80;pointer-events:none`;
    $.appendChild(fant); cardEl.style.visibility = 'hidden';
    let dx = 0, dy = -r0.height * .9;
    if (alvoEl) { const r1 = alvoEl.getBoundingClientRect(); dx = r1.left + r1.width / 2 - (r0.left + r0.width / 2); dy = r1.top + r1.height / 2 - (r0.top + r0.height / 2); }
    let a; try { a = fant.animate([
      { transform: 'translate(0,0) scale(1) rotate(0deg)', opacity: 1 },
      { transform: `translate(${dx * .35}px, ${dy * .5 - 40}px) scale(1.15) rotate(-6deg)`, opacity: 1, offset: .45 },
      { transform: `translate(${dx}px, ${dy}px) scale(${alvoEl ? .55 : .8}) rotate(4deg)`, opacity: .2 }
    ], { duration: 360, easing: 'cubic-bezier(.3,.7,.3,1)' }); } catch (e) { fant.remove(); cardEl.style.visibility = ''; return Promise.resolve(); }
    return a.finished.then(() => fant.remove(), () => fant.remove());
  }
  function tremer(forte) { if (window.FX) return FX.trauma(forte ? .9 : .4); if (SEM_MOV) return; $.classList.remove('treme'); void $.offsetWidth; $.classList.add(forte ? 'treme' : 'treme'); setTimeout(() => $.classList.remove('treme'), 450); }
  // sons curtos (ZzFX, MIT). Ligam no primeiro toque (o iPhone exige um gesto antes de tocar som).
  // Sons do Arcvalion (37 mp3 CC0 do OpenGameArt, escolhidos pela sessão das cartas; créditos em sons/CREDITOS.md e em Opções).
  // Web Audio: carrega na hora do primeiro toque (o iPhone só libera o som depois de um gesto); laços com source.loop.
  // Se um arquivo não carregar, cai no pacote Kenney antigo e, por último, no ZzFX.
