// Arcvalion, tela do jogo: a mesa da luta: estrada, bairros, mão, jogada, aviso do alvo, faixa de resultado e fim do turno.
// Parte do código que antes ficava dentro do index.html (organização do código, decisão do autor, 05/12/2026).
// Os arquivos tela_*.js são scripts comuns carregados em ordem: o que é declarado no topo de um vale para os outros.
  // ---------- tela principal ----------
  function render() {
    if (!window.FX || !P) return renderBase();
    const f1 = FX.flipAntes($, '.mao .cm[data-uid]'), f2 = FX.flipAntes($, '.mesa .vc[data-v]', 'v'), f3 = FX.numerosAntes($, ['.orbe b', '.pilhas b']);
    const hpA = new Map([...$.querySelectorAll('.mesa .vc[data-v] .hp > i:not(.fx-fantasma)')].map(i => [i.closest('.vc').dataset.v, parseFloat(i.style.width) || 0]));
    setTimeout(() => $.querySelectorAll('.mesa .vc[data-v] .hp > i:not(.fx-fantasma)').forEach(i => { const a = hpA.get(i.closest('.vc').dataset.v), b = parseFloat(i.style.width) || 0;
      if (a > b + .5) { const g = document.createElement('i'); g.className = 'fx-fantasma'; g.style.width = a + '%'; i.parentNode.insertBefore(g, i);
        let t = 0; const escorre = () => { if (document.querySelector('.rolagem') && t++ < 60) return setTimeout(escorre, 100);
          try { g.animate([{ width: a + '%' }, { width: a + '%', offset: .4 }, { width: b + '%' }], { duration: 1000 / (FX.velocidade || 1), easing: 'cubic-bezier(.4,0,.2,1)', fill: 'forwards' }); } catch (e) {} }; escorre(); } }), 0);
    const vA = U.fxVBase || new Set([...$.querySelectorAll('.mesa .vc[data-v]')].map(e => e.dataset.v));
    const r = renderBase();
    try { f1({ entrada: true }); f2({ entrada: false }); f3();
      if (U.invasao) U.fxVBase = vA; else { U.fxVBase = null; let k = 0; if (vA.size) $.querySelectorAll('.mesa .vc[data-v]').forEach(e => { if (!vA.has(e.dataset.v)) FX.surgir(e, 150 * k++); }); }
      fxDepois(); } catch (e) { console.warn('fx', e); }
    return r;
  }
  // FX (Etapa 2): o que acontece logo depois de cada redesenho
  function fxDepois() {
    if (U.pressa && (P !== U.pressaP || (P && P.rodada !== U.pressaR && !U.ocupado && !U.invasao))) pressaDesliga();   // turno novo: volta ao ritmo normal
    gancho('depoisDoRender');
    const fr = $.querySelector('#toast.fx-res'), mesaR = $.querySelector('.mesa');
    if (fr && mesaR) { const ap = $.getBoundingClientRect(), mb = mesaR.getBoundingClientRect().bottom; fr.style.top = Math.max(80, mb - ap.top - fr.offsetHeight - 4) + 'px'; }
    const maoEl = $.querySelector('#mao'); if (maoEl) FX.leque(maoEl, { maxGraus: 6, queda: 10 });
    if (U.folha === 'recompensa' && P.recompensa) { const ch = P.recompensa.join(); if (U.fxRevelou !== ch) { U.fxRevelou = ch;
      $.querySelectorAll('[data-rec]').forEach((b, i) => { const r = C[b.dataset.rec] && C[b.dataset.rec].rar; FX.revelar(b, r === 'exclusiva' || r === 'rara' ? 'rara' : r === 'incomum' ? 'incomum' : 'comum', 250 + i * 260); }); } }
    if (U.fxTurnoNovo && !U.invasao && !U.folha && !U.toast && maoEl && !document.querySelector('.veu, .toast, .golpe-chefe, .tut-foco, .rolagem')) {
      const [pb, pd] = $.querySelectorAll('.pilhas span'), de = U.fxPilhas && U.fxPilhas.d > P.descarte.length ? pd : pb;
      if (de) FX.comprar(de, [...maoEl.querySelectorAll('.cm[data-uid]')]); }
    const mesa = $.querySelector('.mesa.playmat');
    if (mesa) FX.ambiente(mesa, { luzes: [mesa.querySelector('#braseiro')], fracas: [...mesa.querySelectorAll('.cidade3 .dt')].filter((_, i, a) => i === 0 || i === a.length - 1) });
    $.querySelectorAll('.mao .cm[data-uid]').forEach(b => { const inst = P.mao.find(c => c.uid === +b.dataset.uid), rar = inst && C[inst.id] && C[inst.id].rar;
      if (rar === 'rara') FX.brilho(b, 'rara'); else if (rar === 'exclusiva') FX.brilho(b, 'exclusiva', { medalhao: [.84, .42, .105] }); });
    if (U.folha === 'inspecionar' && U.fxDe) { const img = $.querySelector('.zoom img'); if (img) FX.ampliar(U.fxDe, img); U.fxDe = null; }
    if (U.fxTurnoNovo && !U.invasao && !U.folha) { U.fxTurnoNovo = false;
      $.querySelectorAll('.mesa .int').forEach((el, i) => FX.intencao(el, i * 120));
      const o = $.querySelector('.orbe'); if (o) FX.ganharEnergia(o, [...o.querySelectorAll('.pips i.on')]); }
  }
  function renderBase() {
    if (!P) return DR ? (Som.laco('mapa'), descidaTela()) : DU.tela === 'acampamento' ? (Som.laco('mapa'), acampamentoTela()) : J ? jornadaTela() : (Som.laco('titulo'), titulo());
    Som.laco('luta'); soltarArrasto();
    if (P.treino && P.fim) return treinoFimTela();
    // a Audiência pendente abre sozinha assim que a tela fica livre (não importa por qual caminho a Palavra completou)
    if (P.audiencia && P.audiencia.aberta && !P.fim && !U.folha && !U.toast && !U.invasao && !U.ocupado) { clearTimeout(timerFim); U.aud = { i: -1, notas: [], res: [], txt: '' }; U.folha = 'audiencia'; }
    const R = M.REGRAS;
    const rel = Array.from({ length: R.relogio }, (_, i) => `<i class="${i < P.relogio ? 'on' : ''} ${i >= R.relogio - R.zonaVermelha ? 'verm' : ''}"></i>`).join('');
    // a estrada: os Vultos aparecem como cartas grandes (o verso impresso, com Vida e Ataque vivos)
    const INT = M.intencao(P), frenteEsp = ['portao', 'muralha', 'campo'].find(e => P.estrada[e] && P.estrada[e].vultos.length);
    const intChip = e => { const t = INT[e]; if (!t) return '';
      if (t.tipo === 'devasta') return `<span class="int ataca">${IC('ataca_bairro')}vai atacar<small>${esc(t.distNome)}: ${t.dano ? `−${t.dano}${t.cai ? ' e CAI' : ''}` : 'o bairro aguenta'}</small></span>`;
      if (t.tipo === 'fortifica') return `<span class="int">${IC('fortificacao')}fica mais forte<small>depois ataca ${esc(t.distNome)}</small></span>`;
      return `<span class="int leve">${IC('avanca')}vai andar<small>rumo a ${esc(t.distNome)}</small></span>`; };
    const ondas = ['campo', 'muralha', 'portao'].map((e, i) => { const o = P.estrada[e];
      return `<div class="col ${e}"><h4>${['Campo', 'Muralha', 'Portão'][i]}${i < 2 ? ' ›' : ''}</h4>${intChip(e)}
        ${o && o.vultos.length ? `<div class="pilha">${o.vultos.map((v, k) => vultoCarta(v, e === frenteEsp && k === 0)).join('')}</div><small>${esc(o.carta.nome)}</small>`
          : o ? `<div class="vazio inv"><img src="img/mesa/${o.carta.id}.webp" alt="${esc(o.carta.nome)}"></div><small>sem Vulto → ${esc(P.dist[o.dist].nome)}</small>`
          : `<div class="vazio"><img class="vv" src="img/mesa/verso_invasao.webp" alt=""></div>`}</div>`; }).join('');
    const acamp = P.dist.map((d, i) => d.acamp.length ? `<div class="acg"><h4>Acampados · ${esc(d.nome)}</h4><div class="acl">${d.acamp.map(v => vultoCarta(v)).join('')}</div><small class="acint">${(() => { const a = (INT.acamp || [])[i]; if (!a) return `Atacam junto com a onda que chega ao Portão do ${esc(d.nome)}.`; return a.emVoce ? `${IC('ataque')} No fim do turno, atacam você: −${a.dano} de Vida.` : `${IC('ataca_bairro')} No fim do turno, atacam o ${esc(d.nome)}: −${a.dano}${a.cai ? ' e ele CAI' : ''}.`; })()}</small></div>` : '').join('');
    const TORRE_IMG = { balestra: 'torre_balestra', muralha: 'torre_muralha_reforcada', tenda: 'torre_tenda_de_parlamento' };
    const dists = [0, 1, 2, 3].map(i => { const d = P.dist[i], def = M.escudoBairro(d);
      const alvoInv = INT.portao && INT.portao.dist === i;
      return `<button class="dt ${d.caido ? 'caido' : ''} ${P.merc === i ? 'aqui' : ''} ${alvoInv ? 'ameacado' : ''}" data-d="${i}" aria-label="${esc(d.nome)}, Integridade ${d.integ}, Defesa ${def}">
        <img src="img/mesa/distrito_${d.id}.webp" alt=""><span class="dbar"><span class="integ">${Array.from({ length: d.integMax }, (_, k) => `<i class="${k < d.integ ? 'on' : ''}"></i>`).join('')}${P.ritmo ? Array.from({ length: def }, () => '<i class="ouro"></i>').join('') : ''}</span>${P.ritmo ? '' : `<span>${IC('defesa')}${def}</span>`}</span>
        ${d.torres.length ? `<span class="dtor">${d.torres.map(t => `<img src="img/mesa/${TORRE_IMG[t]}.webp" alt="">`).join('')}</span>` : ''}${d.caido ? '<span class="dcai">Caiu</span>' : ''}${alvoInv && INT.portao.dano ? `<span class="dhit">−${INT.portao.dano}</span>` : ''}</button>`; }).join('');
    // com a guarda fechada, o chefe fica numa faixa fina no alto e os Vultos da estrada ficam no centro da tela
    const guarda = P.rei && M.guardaAberta(P);
    const reiMini = P.rei && !guarda ? `<button class="reimini" data-v="rei" aria-label="${esc(P.rei.nome)}: guarda ativa">${P.rei.img ? `<img src="cartas/mao/${P.rei.img}.webp" alt="">` : ''}
      <span><b>${esc(P.rei.nome)}</b><small>${IC('vida')}${P.rei.vida - P.rei.prog.E} ${IC('ataque')}${P.rei.atk} · bate em você e na cidade todo turno · guarda ativa: vença os Vultos da estrada primeiro</small></span></button>` : '';
    const rei = P.rei && !guarda ? reiMini : P.rei ? `<div class="reirow"><button class="vc rei ${U.mira ? (U.mira.alvos.has('rei') ? 'alvo' : 'apaga') : ''}" id="rei" data-v="rei">${P.encontro && P.encontro.chefe ? `<span class="revide" title="Cada carta que acerta o chefe e não o derruba leva um golpe de volta na hora">REVIDA −${M.revideRei(P)} NA HORA</span>` : ''}${chefeHTML( P.rei.vida - P.rei.prog.E, P.rei.atk, [P.rei.efeito === 'ovo' ? (P.rei.ovo ? 'Ovo achado' : 'Ovo escondido') : '', P.rei.fase ? `Fase ${P.rei.fase} de 3` : '', P.rei.barco && P.rei.barco.length ? `Barco: ${P.rei.barco.length} ${P.rei.barco.length === 1 ? 'carta' : 'cartas'}` : '', M.tetoRei(P) ? `Máx. ${M.tetoRei(P)} por turno` : '',  ['C', 'V', 'U'].some(k => P.rei.prog[k]) ? ['C', 'V', 'U'].map(k => `${IC(ICP[k])}${P.rei.prog[k]}/${P.rei.pal[k]}`).join(' ') : ''])}<span class="hp"><i style="width:${100 * (1 - P.rei.prog.E / P.rei.vida)}%"></i></span>${reqHTML(P.rei, 'rei', P.rei.pal)}${P.rei.pal && P.rei.caminho && P.rei.efeito !== 'ovo' ? `<span class="modo-chefe ${P.rei.caminho === 'P' ? 'aud' : 'bat'}" title="A carta do outro tipo só confunde ou ameaça. ${M.MISTURA.trocaChefe} seguidas trocam o modo.">${IC(P.rei.caminho === 'P' ? 'audiencia' : 'batalha')}${P.rei.caminho === 'P' ? 'AUDIÊNCIA' : 'BATALHA'}${P.rei.troca ? ` · troca ${P.rei.troca}/${M.MISTURA.trocaChefe}` : ''}</span>` : ''}${P.rei.confuso ? `<span class="confuso" title="Confuso: a próxima Espada nele ganha +${P.rei.confuso}">${IC('confuso')}CONFUSO +${P.rei.confuso}</span>` : ''}${U.mira && U.mira.alvos.has('rei') ? previaBadge(U.mira.uid, 'rei') : ''}</button>
      <small>${M.guardaAberta(P) ? `Guarda aberta: ataque ${esc(P.rei.nome)}!` : 'Guarda ativa: vença os Vultos da estrada primeiro.'}</small></div>` : '';
    const algumaJogavel = P.mao.some(jogavel);
    $.innerHTML = `
      <div class="placar"><span data-g="vida" class="${U.vidaAnt != null && P.vida < U.vidaAnt ? 'vida-cai' : ''}" data-v="${(U.vidaAnt = P.vida)}">${IC('vida')}${P.vida}</span><span data-g="credito">${IC('credito')}${P.credito}</span>${P.encontro ? '' : `<span data-g="prestigio">${IC('prestigio')}${P.prestigio}</span>`}
        <span data-g="esperanca">${IC('esperanca')}${P.esperanca}/4</span>${P.encontro ? `<span data-g="aliados" title="Aliados">${IC('aliado')}${P.aliados}</span>` : ''}${P.suspeita && !P.encontro ? `<span data-g="suspeita" title="Suspeita">${IC('suspeita')}${P.suspeita}</span>` : ''}
        <span class="vig" data-g="vigilia">${R.vigilia[P.vigilia]}<small>rola ${R.dados[P.vigilia]} dados</small></span></div>
      <div class="relogio">${P.encontro ? '' : `<span data-g="relogio">${IC('relogio')}<span class="rot-rel">Relógio</span>${rel}</span>`}<span class="cinza">${DR ? `${esc(DS.PROF[DR.prof].nome.split(' ').slice(-2).join(' '))} · ` : J ? `Trecho ${J.trecho + 1}/3 · ` : ''}Turno ${P.rodada} · ${P.encontro ? `<b class="etp" data-g="ondas">${P.encontro.chefe && P.ondasRest <= 0 ? (P.rei ? esc(P.rei.nome) : 'o chefe vem') : `faltam ${P.ondasRest} ${P.ondasRest === 1 ? 'onda' : 'ondas'}`}</b>` : `<b class="etp" title="A cada ${R.ritmo.etapa} Vultos vencidos: carta nova e o Mascate">carta nova em ${R.ritmo.etapa - P.etapa.vencidos} vitórias</b>`}</span><span class="acoes"><button id="ver-log" aria-label="Registro" title="Registro"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 3h10a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H7"/><path d="M7 3a2 2 0 0 0-2 2v1h4V5a2 2 0 0 0-2-2zM9 6v13a2 2 0 0 1-2 2"/><path d="M12 9h4M12 13h4M12 17h2"/></svg></button><button id="ver-tut" class="ver-explica" aria-label="O que é?" title="O que é?">?</button><button id="som" class="${Som.on ? '' : 'mudo'}" aria-label="${Som.on ? 'Som ligado' : 'Som desligado'}" title="${Som.on ? 'Som ligado' : 'Som desligado'}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9h4l5-4v14l-5-4H4z"/><path class="onda" d="M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12"/><path class="corte" d="M16 9l5 6M21 9l-5 6"/></svg></button></span></div>
      <div class="mesa playmat ${DR && !DR.fim ? 'masmorra' : ''}"${lugarDaFase() ? ` data-lugar="${lugarDaFase()}"` : ''}${(() => { const lg = lugarDaFase(); if (window.TAB) TAB.chao = lg && MAPAS.includes('chao_' + lg) ? `img/descida/chao_${lg}.webp` : null; return lg && MAPAS.includes('mesa_' + lg) ? ` style="--mapa:url(img/descida/mesa_${lg}.webp)"` : ''; })()}>
        <button class="brinq sino" id="sino" aria-label="Sino da Muralha (enfeite)"><img src="img/playmat/brinquedo_sino_${(U.sinoN || 0) >= 6 ? 'rachado' : 'parado'}.webp" alt=""></button><button class="brinq braseiro" id="braseiro" aria-label="Braseiro (enfeite)"><img src="img/playmat/brinquedo_braseiro_aceso.webp" alt=""></button><button class="brinq corvo" id="corvo" aria-label="Corvo (enfeite)"><img src="img/playmat/brinquedo_corvo_pousado.webp" alt=""></button>
        ${rei}<div class="arena">${ondas}</div>${acamp}
        <div class="cidade3">${dists}</div>
      </div>
      <div class="base"><div class="orbe ${P.acoes > (P.acoesTurno || R.ritmo.acoes) ? 'cheia' : ''}" title="Energia: ações que restam neste turno"><b>${P.acoes}</b><small>/${(P.acoesTurno || R.ritmo.acoes)}</small><span class="pips">${Array.from({ length: Math.max((P.acoesTurno || R.ritmo.acoes), P.acoes) }, (_, i) => `<i class="${i < P.acoes ? 'on' : ''} ${i >= (P.acoesTurno || R.ritmo.acoes) ? 'extra' : ''}"></i>`).join('')}</span></div>${P.rodadaF && P.rodadaF.guarda ? `<span class="guarda-sel" title="Guarda: segura o revide dos Vultos neste turno">${IC('defesa')}Guarda ${P.rodadaF.guarda}</span>` : ''}${P.rodadaF && P.rodadaF.vitorias ? `<span class="embalo" title="A cada 2 vitórias no mesmo turno, +1 de energia">${IC('embalo')}Embalo ${P.rodadaF.vitorias % 2 ? '1/2' : '2/2'}</span>` : ''}${P.combo ? `<span class="combo combo2">${IC('combo')}Combo +${Math.min(R.ritmo.comboMax, P.combo)}</span>` : ''}
        <button class="encerrar ${algumaJogavel ? '' : 'pisca'}" id="encerrar" ${P.fim || U.ocupado ? 'disabled' : ''}>Encerrar turno</button>
        ${`<div class="pilhas"><span data-g="brumas">${IC('brumas')} Brumas <small>(comprar)</small> <b>${P.brumas.length}</b></span><span data-g="descarte">${IC('descarte')} Descarte <small>(usadas)</small> <b>${P.descarte.length}</b></span></div>${correnteHTML()}`}
        <div class="mao" id="mao" style="${maoEstilo()}">${P.mao.map(c => { const elo = M.eloDe(P, c); const deg = M.degrauDe(P, c), cn = M.custoDe(P, c), cb = C[c.id].custo; return cartaHTML(c, (U.mira && U.mira.uid === c.uid ? 'mirando ' : U.mira ? 'recua ' : '') + (jogavel(c) ? 'pode' : 'nao') + (elo ? ' elo' : '') + (deg ? ' degrau' : ''), `style="--ox:${P.mao.length > 1 ? Math.round(100 * P.mao.indexOf(c) / (P.mao.length - 1)) : 50}%"`).replace(/<\/button>$/, (cn !== cb ? `<span class="custo-novo" aria-label="custa ${cn} agora">${cn}</span>` : '') + (deg ? `<span class="forca-mais">+${deg * (P.leg && P.leg.mel && P.leg.mel.degrau ? 2 : 1)}</span>` : '') + (U.mira && U.mira.uid === c.uid ? leituraHTML(c) + naoDaHTML(c) + '<span class="solta" aria-label="Soltar a carta">×</span>' : '') + '</button>'); }).join('') || '<span style="padding:20px;color:#8d7f70">Mão vazia</span>'}</div></div>
      ${toastHTML()}${invasaoHTML()}${folhaHTML()}`;
    const mesaEl = $.querySelector('.mesa');
    if (mesaEl) {
      // a mesa guarda a rolagem entre as jogadas; quando a guarda do chefe abre, a tela vai até ele uma vez
      if (guarda && !U.guardaVista) { U.guardaVista = true; mesaEl.scrollTop = 0; }
      else mesaEl.scrollTop = U.mesaScroll || 0;
      mesaEl.addEventListener('scroll', () => { U.mesaScroll = mesaEl.scrollTop; }, { passive: true });
    }
    if (!P.rei) U.guardaVista = false;
    ligar();
  }

  // faixa da carta selecionada: o que ela faz, em palavras simples, e como jogar
  // o Elo: os 4 ícones do turno (aceso = já fez elo) e o ícone da última carta, que é o que a próxima precisa ter
  const ICE = { E: 'espada', C: 'confianca', M: 'valor', U: 'urgencia' };
  // a dica de combo: diz em palavras o que jogar AGORA para combar (pedido do playtest: os combos não estavam intuitivos)
  function correnteHTML() {
    if (!P.ritmo) return '';
    const rf = P.rodadaF || {}, n = rf.nElos || 0, ult = rf.ultimaElem || '', max = M.eloMax(P), esc0 = rf.escada;
    const ics = ['E', 'C', 'M', 'U'].filter(k => ult.includes(k)).map(k => IC(ICE[k])).join('');
    const elo = !ult ? 'Jogue uma carta para começar o combo' : n >= max ? `Elo: ${max} de ${max} feitos neste turno` : `<b class="d-elo">${IC('elo')} Carta com ${ics} custa 1 a menos</b>`;
    const esca = !esc0 ? '' : esc0.ult >= 2 ? '' : `<b class="d-esc">${IC('escada')} Carta de custo ${esc0.ult + 1}${esc0.ult + 1 < 2 ? ' ou 2' : ''} ganha +${Math.min(M.ESCADA_MAX, esc0.deg + 1) * (P.leg && P.leg.mel && P.leg.mel.degrau ? 2 : 1)} de força</b>`;
    return `<button class="combo-dica" id="ver-elo" title="Como combar">${rf.corrente ? '<b class="d-esc">Corrente fechada!</b> ' : ''}<span>${elo}</span>${esca ? `<span>${esca}</span>` : ''}<i>?</i></button>`;
  }
  // Palavra em palavras: o que falta para convencer o Vulto da frente e se esta carta ajuda
  function ajudaPalavra(inst, ef) {
    if (ef.cam !== 'P' && ef.cam !== 'EP') return '';
    const NOME = { U: 'Urgência', C: 'Confiança', V: 'Valor' };
    const al = M.alvosDe(P, inst).filter(x => x.esp === 'rei' ? P.rei.pal : M.palV(x.v)); if (!al.length) return '<div class="sl-pal">Nenhum inimigo aqui aceita Palavra agora.</div>';
    const a = al[0], rei = a.esp === 'rei', pal = rei ? P.rei.pal : M.palV(a.v), pr = a.v.caminho === 'P' ? a.v.prog : { U: 0, C: 0, V: 0 };
    const falta = ['U', 'C', 'V'].filter(k => pal[k] > pr[k]).map(k => `${pal[k] - pr[k]} de ${NOME[k]}`);
    const pv = M.previa(P, inst.uid, rei ? 'rei' : a.v.uid), da = pv && pv.base ? ['U', 'C', 'V'].filter(k => pv.base[k]).map(k => `+${pv.base[k]} ${NOME[k]}`).concat(pv.qualquer ? [`+${pv.qualquer} do que faltar`] : []) : [];
    return `<div class="sl-pal"><b>Para convencer ${esc(rei ? P.rei.nome : a.v.nome)}</b> falta: ${falta.join(', ') || 'nada'}.${da.length ? ` Esta carta dá ${da.join(' e ')}${pv.dados ? `, mais ${pv.dados} ${pv.dados === 1 ? 'dado' : 'dados'}` : ''}.` : ''}${pal.V > pr.V && pal.U > pr.U ? ' O Valor só conta depois da Urgência cheia.' : ''}</div>`;
  }
  function selecaoHTML() {
    const inst = P.mao.find(c => c.uid === U.mira.uid); if (!inst) return '';
    const c = C[inst.id], ef = M.EF[inst.id], pode = M.podeJogar(P, inst), n = U.mira.alvos.size;
    const efeitoSimples = ef.efeito && ef.efeito !== 'trocaCaminho';
    const como = !pode ? (c.custo > P.acoes ? `Falta energia: custa ${c.custo}, você tem ${P.acoes}.` : 'Não dá para jogar agora.')
      : efeitoSimples ? 'Toque em Jogar (ou na carta de novo).' : n === 0 ? (P.rei && !M.guardaAberta(P) ? 'Sem alvo: o Rei-Cinza está protegido pela Guarda.' : 'Sem alvo para esta carta agora.')
      : n === 1 ? 'Toque no monstro que brilha (ou na carta de novo).' : `Toque num dos ${n} monstros que brilham.`;
    return curtoDe(pode, como, efeitoSimples, n);
  }
  // Sem bloco de texto nem botões (pedido do autor, 04/12/2026: "as palavras fixas atrapalham"): a carta escolhida cresce e se lê nela mesma,
  // a prévia aparece no próprio alvo, e a mão não muda de lugar. Só quando a carta NÃO pode ser jogada sai um aviso curto preso a ela.
  const curtoDe = (pode, como, efeitoSimples, n) => (!pode || (!efeitoSimples && n === 0) ? como : efeitoSimples ? 'Toque de novo para usar' : '');
  // LEITURA (LEGIBILIDADE.md): nada de texto nosso por cima da carta (pedido do autor, 04/12/2026: "não pode descaracterizar as cartas").
  // A carta ampliada mostra a VERSÃO DE LEITURA da própria carta, feita pelo mesmo render das cartas, com a mesma moldura e as mesmas fontes
  // e a caixa de texto maior. Enquanto essa imagem não existe para a carta, a ampliada é a carta normal.
  const DIL_ARTE = new Set((window.KIT_DADOS || {}).dilemas_arte || []);
  const EV_ARTE = new Set((window.KIT_DADOS || {}).eventos_arte || []);
  function evArte(id) { return EV_ARTE.has(id) ? `<img class="dil-img" src="img/eventos/${id}.webp" alt="" width="780" height="520" draggable="false">` : ''; }
  function dilArte(id) { return DIL_ARTE.has(id) ? `<img class="dil-img" src="img/dilemas/${id}.webp" alt="" width="780" height="520" draggable="false">` : ''; }
  function leituraHTML(inst) { const c = C[inst.id]; if (!c || !c.leitura) return ''; const ms = ['sup', 'inf'].filter(k => inst.mel[k]).map(k => M.MEL[inst.mel[k]]);
    // a versão de leitura não tem os entalhes: os Espólios encaixados aparecem como fitas no pé da carta
    return `<img class="leitura-img" src="cartas/leitura/${inst.id}.webp" alt="" draggable="false">${ms.length ? `<span class="leitura-esp">${ms.map(m => `<i>${IC('facanha')}${esc(m.nome)}</i>`).join('')}</span>` : ''}`; }
  function naoDaHTML() { const t = selecaoHTML(); return t ? `<span class="nao-da">${esc(t)}</span>` : ''; }
  // 3D: a carta inclina com o dedo e ganha um brilho que segue o toque; segurar abre a carta inteira
  // A CARTA ARRASTADA NUNCA FICA PRESA (bug relatado pelo autor, 04/12/2026): a carta que segue o dedo mora fora da tela do jogo.
  // Se a tela se redesenhava no meio do arrasto (um aviso sumindo, o fim de uma animação), a carta original era trocada, o "soltar"
  // nunca chegava e a cópia ficava parada por cima da mesa a partida toda. Agora qualquer fim de toque, redesenho, perda de foco
  // ou troca de aba apaga a cópia, aconteça o que acontecer.
  function soltarArrasto() {
    document.querySelectorAll('.cm-voa, .fx-seta').forEach(x => x.remove());
    document.querySelectorAll('.mao .cm.saiu').forEach(x => x.classList.remove('saiu'));
    document.querySelectorAll('.mesa .vc.sob').forEach(x => x.classList.remove('sob'));
  }
  ['pointerup', 'pointercancel', 'blur', 'pagehide'].forEach(t => addEventListener(t, () => setTimeout(soltarArrasto, 0)));
  document.addEventListener('visibilitychange', soltarArrasto); document.addEventListener('lostpointercapture', () => setTimeout(soltarArrasto, 0), true);
  const SEGURAR_MS = 700, SEGURAR_TOL = 10;
  window.ARC_SEGURAR = { ms: SEGURAR_MS, tol: SEGURAR_TOL };   // o selo "Ver carta" da sessão de gráficos lê daqui
  addEventListener('pointerdown', e => { if (!e.isPrimary) document.querySelectorAll('.mao .cm').forEach(c => c.dispatchEvent(new Event('segurar-cancela'))); }, true);
  function ligarTilt(el) {
    let t0 = 0, timer = null, ini = null, voa = null, alvos = null, uid = 0;
    const mover = e => { const r = el.getBoundingClientRect(); const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
      el.style.setProperty('--ry', `${(x - .5) * 22}deg`); el.style.setProperty('--rx', `${(.5 - y) * 22}deg`); el.style.setProperty('--gx', `${x * 100}%`); el.style.setProperty('--gy', `${y * 100}%`); };
    const sob = e => { const t = document.elementFromPoint(e.clientX, e.clientY), v = t && t.closest('.mesa .vc'); return v && alvos.has(v.dataset.v === 'rei' ? 'rei' : +v.dataset.v) ? v : null; };
    const limpa = () => { if (voa) voa.remove(); voa = null; soltarArrasto(); el.classList.remove('saiu'); $.querySelectorAll('.mesa .vc').forEach(v => v.classList.remove('alvo', 'apaga', 'sob')); };
    el.addEventListener('segurar-cancela', () => clearTimeout(timer));
    el.addEventListener('pointerdown', e => {
      // o × da carta ampliada solta na hora (antes de a carta inclinar e o toque cair fora dele)
      if (e.target.closest && e.target.closest('.solta')) { e.preventDefault(); U.mira = null; const come = ev => { ev.stopPropagation(); ev.preventDefault(); document.removeEventListener('click', come, true); }; document.addEventListener('click', come, true); setTimeout(() => document.removeEventListener('click', come, true), 200); return render(); }
      t0 = Date.now(); ini = { x: e.clientX, y: e.clientY }; el.classList.add('inclina'); mover(e); try { el.setPointerCapture(e.pointerId); } catch (x) {}
      // ABRIR A CARTA INTEIRA PRECISA SER DE PROPÓSITO (autor, 05/12/2026: "às vezes abre sem querer"): segurar parado 0,7 s.
      // Mexer o dedo mais de 10 px, um segundo dedo na tela ou uma animação em curso cancelam.
      clearTimeout(timer); if (!e.isPrimary || U.ocupado) return; timer = setTimeout(() => { if (voa || !ini || U.ocupado || !el.isConnected) return; U.segurou = true; U.fxDe = el.getBoundingClientRect(); el.classList.remove('inclina'); U.insp = +el.dataset.uid; U.folha = 'inspecionar'; render(); }, SEGURAR_MS); });
    // ARRASTAR (como no Hearthstone e no Slay the Spire): puxar a carta para cima solta ela da mão; largar em cima do alvo joga
    el.addEventListener('pointermove', e => {
      if (ini && Math.hypot(e.clientX - ini.x, e.clientY - ini.y) > SEGURAR_TOL) clearTimeout(timer);   // o dedo andou: não é segurar
      if (voa && !voa.isConnected) { voa = null; ini = null; return; }  // o arrasto foi cancelado por fora (redesenho, perda de foco)
      if (!ini || U.ocupado || (P.treino && TR)) { if (el.classList.contains('inclina')) mover(e); return; }
      if (!voa) {
        if (ini.y - e.clientY < 22 || Math.abs(e.clientX - ini.x) > ini.y - e.clientY + 30) { if (el.classList.contains('inclina')) mover(e); return; }
        uid = +el.dataset.uid; const inst = P.mao.find(c => c.uid === uid), ef = inst && M.EF[inst.id]; if (!inst || !M.podeJogar(P, inst) || !ef.cam) return;
        alvos = new Set(M.alvosDe(P, inst).map(a => a.esp === 'rei' ? 'rei' : a.v.uid)); if (!alvos.size) return;
        clearTimeout(timer); el.classList.remove('inclina'); const r = el.getBoundingClientRect();
        if (window.FX) { const st = FX.seta(el); voa = st.el; voa._seta = st; } else { voa = el.cloneNode(true); voa.className = 'cm cm-voa'; voa.removeAttribute('data-uid'); voa.style.cssText = `width:${r.width}px`; document.body.appendChild(voa); } el.classList.add('saiu'); Som.toca('sel');
        $.querySelectorAll('.mesa .vc').forEach(v => v.classList.add(alvos.has(v.dataset.v === 'rei' ? 'rei' : +v.dataset.v) ? 'alvo' : 'apaga'));
      }
      const s = sob(e); if (voa._seta) voa._seta.mover(e.clientX, e.clientY, !!s); else { voa.style.left = e.clientX + 'px'; voa.style.top = e.clientY + 'px'; } $.querySelectorAll('.mesa .vc.sob').forEach(v => { if (v !== s) v.classList.remove('sob'); }); if (s) s.classList.add('sob');
    });
    const solta = e => {
      clearTimeout(timer); el.classList.remove('inclina'); el.style.removeProperty('--rx'); el.style.removeProperty('--ry'); ini = null;
      if (!voa) return;
      if (!voa.isConnected || !el.isConnected) { voa = null; return soltarArrasto(); }
      let s = e && e.type === 'pointerup' ? sob(e) : null; const mesaR = $.querySelector('.mesa').getBoundingClientRect();
      // um alvo só: largar a carta em qualquer ponto da mesa já vale
      if (!s && e && e.type === 'pointerup' && alvos.size === 1 && e.clientY < mesaR.bottom) { const id = [...alvos][0]; s = $.querySelector(`.mesa .vc[data-v="${id}"]`); }
      const id = s ? (s.dataset.v === 'rei' ? 'rei' : +s.dataset.v) : null; limpa(); U.segurou = true; setTimeout(() => { U.segurou = false; }, 60);
      if (id != null) { U.mira = null; Som.toca('jogar'); resolver(uid, id); }
    };
    el.addEventListener('pointerup', solta); el.addEventListener('pointercancel', solta);
  }
  const SVG_SINO = '<svg viewBox="0 0 40 44" aria-hidden="true"><path d="M20 3c1.6 0 2.6 1 2.6 2.4v1.3c6 1.3 9.4 6.3 9.4 13.3v8l4 5v2H4v-2l4-5v-8c0-7 3.4-12 9.4-13.3V5.4C17.4 4 18.4 3 20 3z" fill="#c99a3a" stroke="#5a3a10" stroke-width="2"/><path d="M14 18c1-4 3-6 6-6.5" stroke="#ffe6a6" stroke-width="2" fill="none" opacity=".7"/><circle cx="20" cy="39" r="3.4" fill="#8a5a1a" stroke="#3a2008" stroke-width="1.5"/></svg>';
  const SVG_BRASA = '<svg viewBox="0 0 44 44" aria-hidden="true"><path class="chama" d="M22 4c3 7 10 9 10 18a10 10 0 0 1-20 0c0-5 3-7 4-11 2 3 3 4 4 4-1-4 0-8 2-11z" fill="#ff8a2a"/><path class="chama2" d="M22 14c2 4 5 6 5 10a5 5 0 0 1-10 0c0-3 2-4 3-6 1 2 2 2 2 2 0-2 0-4 0-6z" fill="#ffe06a"/><path d="M6 30h32l-4 8H10z" fill="#3a2a22" stroke="#c99a3a" stroke-width="2"/><path d="M14 38l-3 5M30 38l3 5" stroke="#c99a3a" stroke-width="2"/></svg>';
  // ---------- turno direto: tocar a carta joga; o turno acaba sozinho ----------
  // jogável de verdade: dá para pagar e (se precisa de alvo) há alvo
  function jogavel(inst) { if (!M.podeJogar(P, inst)) return false; const ef = M.EF[inst.id]; if (ef.efeito && ef.efeito !== 'trocaCaminho') return true; return M.alvosDe(P, inst).length > 0; }
  // FAIXA DE RESULTADO (pedido do autor, 05/12/2026: "bonita, fácil de entender e só com o que é relevante").
  // Responde a 3 perguntas: o que aconteceu (título), o que falta para vencer ou o que você levou (linha de baixo)
  // e o que mudou para você (até 3 selos: ganhos em verde, perdas em vermelho, bônus em dourado).
  // Os dados já apareceram na rolagem e as trilhas sobem na carta do Vulto: não se repetem aqui.
  function fxResultadoHTML(r) {
    const pas = r.passos || [], pr = pas.find(p => p.t === 'progresso'), nome = esc(r.rei ? P.rei.nome : r.alvo.nome);
    const ve = pas.find(p => p.t === 'vence'), rend = pas.some(p => p.rend), mostra = g => !!$.querySelector(`[data-g="${g}"]`);
    const icn = n => `<img src="img/ic_${n}.png" alt="">`, chips = [];
    let cls, ic, tit, sub;
    if (r.venceu) {
      const pal = r.caminho === 'P', carta = ve && (ve.txt.match(/a carta (.+?) vai para a mão/) || [])[1];
      cls = 'r-vence'; ic = rend ? 'rendicao' : pal ? 'aliado' : 'vence';
      tit = rend ? 'Rendeu-se!' : pal ? 'Convenceu!' : 'Venceu!';
      sub = carta ? `${pal || rend ? 'Agora é seu aliado' : nome + ' caiu'}: <b>${esc(carta)}</b> vai para a sua mão` : `${nome} ${pal ? 'agora é seu aliado' : 'caiu'}`;
      const esp = ve && (ve.txt.match(/\+(\d+) Esperança/) || [])[1]; if (esp && mostra('esperanca')) chips.push(['ganha', 'esperanca', `+${esp} Esperança`]);
      if (ve && /Prestígio/.test(ve.txt) && mostra('prestigio')) chips.push(['ganha', 'prestigio', '+1 Prestígio']);
    } else if (r.modo === 'confunde' || r.modo === 'ameaca') {
      const ef = pas.find(p => /^(Confundir|Ameaçar)/.test(p.txt || ''));
      cls = 'r-pal'; ic = r.modo === 'confunde' ? 'confuso' : 'ameaca'; tit = r.modo === 'confunde' ? 'Confundiu' : 'Ameaçou';
      sub = ef ? esc(ef.txt.replace(/^(Confundir|Ameaçar)[^:]*:\s*/, '')) : nome;
    } else if (pr && pr.cam === 'P') {
      const ganho = ['U', 'C', 'V'].reduce((a, k) => a + (pr.prog[k] - pr.antes[k]), 0);
      const falta = ['U', 'C', 'V'].filter(k => (pr.precisa[k] || 0) > pr.prog[k]).map(k => `${pr.precisa[k] - pr.prog[k]} ${icn(ICP[k])}`);
      cls = ganho ? 'r-pal' : 'r-falha'; ic = ganho ? 'palavra' : 'reves';
      tit = ganho ? `${nome} está ouvindo` : 'Não convenceu';
      sub = falta.length ? `Falta para convencer: ${falta.join(' · ')}` : 'Quase lá';
    } else if (pr) {
      const resta = Math.max(0, pr.precisa - pr.total);
      cls = pr.ganho ? 'r-esp' : 'r-falha'; ic = pr.ganho ? 'espada' : 'reves';
      tit = pr.ganho ? `Tirou ${pr.ganho} de Vida` : 'Errou o golpe';
      sub = `${nome}: falta${resta === 1 ? '' : 'm'} <b>${resta}</b> de Vida para cair`;
    } else { cls = 'r-falha'; ic = 'reves'; tit = 'Nada mudou'; sub = nome; }
    pas.forEach(p => {
      if (p.t === 'falha' && p.dano) chips.push(['perde', 'vida', `−${p.dano} da sua Vida`]);
      else if (p.t === 'falha' && /Suspeita/.test(p.txt) && mostra('suspeita')) chips.push(['perde', 'suspeita', '+1 Suspeita']);
      else if (p.t === 'combo' && p.n) chips.push(['bonus', 'combo', `Combo +${p.n}`]);
      else if (p.t === 'energia' && p.n) chips.push(['ganha', 'acao', `+${p.n} de energia`]);
      else if (p.t === 'dano' && /−\d+/.test(p.txt)) chips.push(['perde', 'vida', `${p.txt.match(/−\d+/)[0]} da sua Vida`]);
    });
    if (!r.venceu && !r.rei && r.caminho === 'E' && P.rodadaF && P.rodadaF.feridos && P.rodadaF.feridos.has(r.alvo.uid)) chips.unshift(['perde', 'revide', `No fim do turno ele revida: −${M.revideDe(P, r.alvo)}`]);
    const ch = chips.slice(0, 3).map(([c, i, t]) => `<i class="${c}">${icn(i)}${t}</i>`).join('');
    return `<div class="toast fx-res ${cls}" id="toast" role="status"><div class="fr"><span class="fr-med">${icn(ic)}</span><b class="fr-tit">${tit}</b><span class="fr-sub">${sub}</span>${ch ? `<span class="fr-chips">${ch}</span>` : ''}</div></div>`;
  }
  function toastHTML() {
    const t = U.toast; if (!t) return '';
    if (t.tentativa && window.FX) return fxResultadoHTML(t.tentativa);
    if (t.tentativa) {
      const r = t.tentativa, d = r.passos.find(p => p.t === 'dados'), pr = r.passos.find(p => p.t === 'progresso');
      const dados = d ? d.rol.map((x, i) => `<span class="d20 ${(d.cam === 'E' && x.f === 'E') || (d.cam === 'P' && x.f !== 'E') ? 'ok' : ''} ${x.f === 'X' ? 'X' : ''}" style="animation-delay:${i * 90}ms">${x.n ?? '✓'}<small>${M.NOME_IC[x.f].split(' ')[0]}</small></span>`).join('') : '';
      const extra = r.passos.filter(p => ['energia', 'dano', 'combo', 'vence', 'falha', 'vicio', 'portao'].includes(p.t) || /Vida|Suspeita|vencido|Combo|^Confundir|^Ameaçar|está confuso|^Atordoado|^Rendição|cartas seguidas/.test(p.txt || '')).map(p => p.txt).filter(Boolean);
      return `<div class="toast ${r.venceu ? 'v' : 'f'}" id="toast"><div class="tt"><b>${r.venceu ? ((r.passos || []).some(p => p.rend) ? 'Rendeu-se!' : 'Venceu!') : r.modo === 'confunde' ? 'Confundiu' : r.modo === 'ameaca' ? 'Ameaçou' : r.caminho === 'E' ? 'Golpe' : 'Conversa'}</b> <span>${r.caminho === 'E' ? 'Espada' : 'Palavra'} contra ${esc(r.rei ? 'o Rei-Cinza' : r.alvo.nome)}</span></div>
        <div class="dados">${dados}</div>${pr ? `<div class="tp">${pr.cam === 'E' ? `Espada +${pr.ganho}: ${pr.total}/${pr.precisa}` : ['C', 'V', 'U'].map(k => `${IC(ICP[k])}${pr.prog[k]}/${pr.precisa[k]}`).join(' ')}</div>` : ''}
        ${extra.length ? `<ul>${[...new Set(extra)].slice(0, 3).map(x => `<li>${esc(x)}</li>`).join('')}</ul>` : ''}</div>`;
    }
    return `<div class="toast" id="toast"><div class="tt"><b>${esc(t.titulo)}</b></div>${t.passos.length ? `<ul>${t.passos.slice(0, 4).map(x => `<li>${esc(x)}</li>`).join('')}</ul>` : ''}</div>`;
  }
  // Fim do turno, em linguagem simples: o que aconteceu (vermelho) e o que vai acontecer no próximo turno (amarelo).
  // Cada linha tem a imagem do bairro, uma frase curta e o número que mudou. A tela só fecha no toque em "Entendi".
  const nomeDist = n => String(n || '').replace(/^(o|a)\s+/i, '');
  const FEM = new Set(['Forja', 'Muralha']);  // artigo de cada bairro: o Celeiro, o Mercado, a Forja, a Muralha
  const oA = n => `${FEM.has(nomeDist(n)) ? 'a' : 'o'} ${nomeDist(n).toUpperCase()}`, doDa = n => `${FEM.has(nomeDist(n)) ? 'da' : 'do'} ${nomeDist(n)}`, noNa = n => `${FEM.has(nomeDist(n)) ? 'na' : 'no'} ${nomeDist(n)}`;
  const OA = n => oA(n).replace(/^./, c => c.toUpperCase());
  const oAm = n => `${FEM.has(nomeDist(n)) ? 'a' : 'o'} ${nomeDist(n)}`;  // "o Mercado", em minúscula normal
  const distImg = nome => { const d = P.dist.find(x => x.nome === nome || x.nome === nomeDist(nome)); return d ? `<img class="iv-d" src="img/mesa/distrito_${d.id}.webp" alt="">` : ''; };
  const linhaIv = (cor, img, txt, sub) => `<li class="iv-l ${cor}">${img || '<span class="iv-d vazio"></span>'}<div><b>${txt}</b>${sub ? `<small>${sub}</small>` : ''}</div></li>`;
  function resumoInvasao(pas) {
    const out = [];
    pas.forEach(p => {
      if (p.t === 'devastar' && !p.ataque) { /* onda vazia: nada a mostrar */ } else if (p.t === 'devastar') { const d = P.dist[p.di], ch = / ataca a cidade /.test(p.txt) ? p.txt.split(' ataca a cidade ')[0] : null; out.push(linhaIv(ch ? 'verm forte' : 'verm', distImg(d.nome), ch ? `${esc(ch)} atacou a cidade: ${oA(d.nome)}` : `Os Vultos atacaram ${oA(d.nome)}`, p.dano > 0 ? `Ataque ${p.ataque} contra Defesa ${p.def}: ${oAm(d.nome)} perdeu ${p.dano} de vida do bairro (sobra ${Math.max(0, d.integ)} de ${d.integMax}).` : `Ataque ${p.ataque} contra Defesa ${p.def}: a defesa segurou, ninguém perdeu nada.`)); }
      else if (p.t === 'cai') { const d = P.dist[p.di]; out.push(linhaIv('verm forte', distImg(d.nome), `${OA(d.nome)} CAIU`, 'O bairro perdeu o bônus e as torres.')); }
      else if (p.t === 'revide' || p.t === 'chefe') out.push(linhaIv('verm forte', `<img class="iv-d ic" src="img/ic_ataque.png" alt="">`, `${esc(p.nome)} ${p.t === 'revide' ? 'revidou' : 'atacou você'}: −${p.dano} de Vida`, p.guarda ? `A Guarda segurou ${p.guarda}.` : p.t === 'revide' ? 'Você atacou e ele ficou de pé.' : 'O chefe bate em você todo turno.'));
      else if (p.t === 'dano') out.push(linhaIv('verm', `<img class="iv-d ic" src="img/ic_vida.png" alt="">`, 'Você se feriu', esc(p.txt)));
      else if (p.t === 'explorar') out.push(linhaIv('roxo', distImg(p.rumo), p.nomes && p.nomes.length ? `Chegaram Vultos novos: ${esc(p.nomes.join(' e '))}` : 'Chegou uma onda sem Vultos', `${p.nomes && p.nomes.length ? 'Entraram' : 'Entrou'} no CAMPO, a caminho ${doDa(p.rumo)}.${p.efeito ? ' ' + esc(p.efeito) : ''}`));
      else if (p.t === 'acampa') out.push(linhaIv('laranja', distImg(p.distNome), `${esc(p.nomes.join(', '))} ${p.nomes.length > 1 ? 'acamparam' : 'acampou'} ${noNa(p.distNome)}`, p.nomes.length > 1 ? 'Ficam lá e somam força em todo ataque a esse bairro.' : 'Fica lá e soma força em todo ataque a esse bairro.'));
      else if (p.t === 'fort' && p.ganha) out.push(linhaIv('laranja', `<img class="iv-d ic" src="img/ic_fortificacao.png" alt="">`, `${esc(p.nome)} ficou mais forte`, '+1 Fortificação: mais Vida e mais Ataque.'));
      else if (p.t === 'rei') out.push(linhaIv('verm forte', P.rei && P.rei.img ? `<img class="iv-d" src="cartas/mao/${P.rei.img}.webp" alt="">` : '', 'O chefe chegou', esc(p.txt)));
      else if (p.t === 'efeito' && /Esperan/.test(p.txt || '')) out.push(linhaIv('verde', `<img class="iv-d ic" src="img/ic_esperanca.png" alt="">`, 'A cidade resistiu', esc(p.txt)));
    });
    return out;
  }
  function previsaoInvasao() {
    if (P.fim) return [];
    const it = M.intencao(P), out = [], nomes = esp => { const o = P.estrada[esp]; return o && o.vultos.length ? o.vultos.map(v => v.nome).join(' e ') : ''; };
    const muitos = esp => { const o = P.estrada[esp]; return o && o.vultos.length > 1; }, vb = (esp, um, varios) => muitos(esp) ? varios : um;
    if (it.portao) { const x = it.portao; out.push(linhaIv(x.cai ? 'amar forte' : 'amar', distImg(x.distNome), `No PORTÃO: ${esc(nomes('portao'))} ${vb('portao', 'vai', 'vão')} atacar ${oA(x.distNome)}`,
      `Ataque ${x.ataque} contra Defesa ${x.defesa}: ${x.dano > 0 ? `${oAm(x.distNome)} perde ${x.dano} de vida do bairro` : 'a defesa segura'}${x.cai ? ' e VAI CAIR' : ''}${x.mercAqui ? '. Você está lá e vai se ferir' : ''}. Para impedir, vença ${vb('portao', 'esse Vulto', 'esses Vultos')} neste turno.`)); }
    if (it.muralha) out.push(linhaIv('amar', distImg(it.muralha.distNome), `Na MURALHA: ${esc(nomes('muralha'))} ${vb('muralha', 'vai ficar mais forte', 'vão ficar mais fortes')}`, `${vb('muralha', 'Ganha', 'Ganham')} +1 Fortificação. Depois ${vb('muralha', 'chega', 'chegam')} ao Portão para atacar ${oAm(it.muralha.distNome)}.`));
    if (it.campo) out.push(linhaIv('amar', distImg(it.campo.distNome), `No CAMPO: ${esc(nomes('campo'))} ${vb('campo', 'vai andar', 'vão andar')}`, `${vb('campo', 'Segue', 'Seguem')} para a Muralha, a caminho ${doDa(it.campo.distNome)}.`));
    if (P.rei) {
      const rimg = P.rei.img ? `<img class="iv-d" src="cartas/mao/${P.rei.img}.webp" alt="">` : '', golpes = P.rei.cabecas || 1, ataca = !M.atkReiMod(P).pula && !(P.ritmo && !(P.encontro && P.encontro.chefe) && P.rodada % M.REGRAS.ritmo.reiCada !== 0);
      if (P.rei.efeito === 'bafo_negro') out.push(linhaIv('verm forte', rimg, 'Bafo negro: você vai perder 2 de Vida', 'No fim de todo turno, e a Defesa não segura.'));
      if (P.rei.efeito === 'meio_dia') out.push(linhaIv('amar forte', rimg, 'Pergunta do meio-dia', 'Se você encerrar o turno com ação sobrando, perde 2 de Vida.'));
      const md = M.atkReiMod(P), atkP = Math.max(0, P.rei.atk + md.n);
      if (P.rei.efeito === 'tarefa') out.push(linhaIv(md.n < 0 ? 'verde' : 'amar forte', rimg, md.n < 0 ? 'Tarefa cumprida: o ataque dela cai 2' : 'Tarefa: jogue uma carta de Palavra', md.n < 0 ? 'Você jogou Palavra neste turno.' : 'Sem nenhuma carta de Palavra neste turno, ela ataca com +2. Com uma, ataca com −2.'));
      if (P.rei.efeito === 'golpe_por_golpe') out.push(linhaIv(md.n > 0 ? 'verm forte' : 'amar', rimg, md.n > 0 ? 'Golpe por golpe: o próximo ataque dele tem +3' : 'Golpe por golpe', md.n > 0 ? 'Você tirou 6 ou mais de Vida dele no turno passado.' : `Se você tirar 6 ou mais de Vida dele num turno, o próximo ataque dele tem +3. Neste turno: ${P.rodadaF.danoRei || 0}.`));
      if (P.rei.efeito === 'ovo' && !P.rei.ovo) out.push(linhaIv('amar', rimg, 'A morte no ovo', 'A Espada não derruba Koschei: a Vida dele para em 1. Complete uma trilha de Palavra nele (Confiança, Valor ou Urgência) para achar o ovo.'));
      if (P.encontro && P.encontro.chefe && P.rei.efeito !== 'rei_fases' && ((P.rei.turnos || 0) + 1) % (P.encontro.ira || 2) === 0) out.push(linhaIv('amar', rimg, `Ira: ${esc(P.rei.nome)} vai ficar mais forte`, `No começo do próximo turno, +1 de Ataque (${(P.encontro.ira || 2) === 1 ? 'todo turno, nas Profundezas 4 e 5' : 'a cada 2 turnos na mesa'}). Vença rápido.`));
      if (md.pula) out.push(linhaIv('verde', rimg, `${esc(P.rei.nome)} descansa`, 'Depois do sol a pino, ela não ataca neste turno.'));
      else if (P.rei.efeito === 'meio_dia') out.push(linhaIv(md.n > 0 ? 'verm forte' : 'amar', rimg, md.n > 0 ? 'Sol a pino: o ataque dela vem em dobro' : 'Sol a pino', md.n > 0 ? 'A cada 3 turnos, ela ataca em dobro. No turno seguinte, descansa.' : `A cada 3 turnos, ela ataca em dobro (o próximo é no turno ${Math.ceil((P.rodada + 1) / 3) * 3}).`));
      if (P.rei.efeito === 'lamento' && !P.rei.fase2) out.push(linhaIv('amar', rimg, 'Pranto', 'Na metade da Vida, ela recupera 4 e chama 2 Vultos.'));
      if (P.rei.efeito === 'tarefa') out.push(linhaIv('amar', rimg, P.rei.fase2 ? 'O caldeirão' : 'O caldeirão (na metade da Vida)', P.rei.fase2 ? 'Todo turno sem carta de Palavra, ela recupera 2 de Vida.' : 'Na metade da Vida, ela bebe e recupera 6. Depois, cura 2 a cada turno sem Palavra.'));
      if (P.rei.efeito === 'golpe_por_golpe' && !P.rei.voltou) out.push(linhaIv('amar', rimg, 'A cabeça volta', 'Na primeira vez que cair, ele se levanta com metade da Vida.'));
      if (P.rei.efeito === 'pedagio') out.push(linhaIv('amar', rimg, 'Moeda na boca', `No começo de cada turno, ele leva 1 carta da sua mão para o barco. Todas voltam quando ele cair.${P.rodadaF.barcoLevou ? ` Neste turno levou: ${esc(P.rodadaF.barcoLevou)}.` : ''}`));
      if (P.rei.efeito === 'rei_fases') out.push(linhaIv(P.rei.fase === 3 ? 'verm forte' : 'amar', rimg, P.rei.fase === 3 ? 'Ele arde: cada carta custa 1 de Vida' : (P.rei.fase || 1) === 1 ? 'Fase 1 de 3' : 'Fase 2 de 3', P.rei.fase === 3 ? 'E ele não perde mais de 8 de Vida por turno.' : (P.rei.fase || 1) === 1 ? 'Ao cair, ele renasce com Vida quase cheia e +1 de Ataque.' : 'Na metade desta Vida, ele arde: cada carta jogada custa 1 de Vida.'));
      if (P.rei.efeito === 'ovo') out.push(linhaIv('amar', rimg, 'Imortal', `Ele não perde mais de 8 de Vida por turno. Neste turno: ${P.rodadaF.danoRei || 0}.`));
      if (P.rei.efeito === 'matilha') out.push(linhaIv('amar', rimg, 'A matilha', 'No começo de cada turno, se não houver Cão Branco na estrada, entra um, e os Cães na estrada ganham +1 de Ataque. Com um Cão na estrada, Arawn tem Guarda.'));
      if (P.rei.fora >= P.rodada) out.push(linhaIv('amar', rimg, `${esc(P.rei.nome)} está fugindo`, 'Fora da mesa neste turno: não pode ser atacado. Volta no próximo.'));
      else if (P.encontro && P.encontro.chefe) {
        const di = P.dist.map((d, i) => i).filter(i => !P.dist[i].caido).sort((a, b) => P.dist[b].integ - P.dist[a].integ)[0], d = di != null ? P.dist[di] : null;
        if (d) { const def = M.escudoBairro(d), dn = Math.max(0, atkP - def); out.push(linhaIv('verm forte', distImg(d.nome), `${esc(P.rei.nome)} vai atacar a cidade: ${oA(d.nome)}`, `Ataque ${atkP} contra Defesa ${def}: ${dn > 0 ? `${oAm(d.nome)} perde ${dn} de vida do bairro${dn >= d.integ ? ' e VAI CAIR' : ''}` : 'a defesa segura'}.`)); }
        const gm = Math.min(P.rodadaF.guarda || 0, Math.floor(atkP / 2));
        out.push(linhaIv('verm forte', rimg, `${esc(P.rei.nome)} vai atacar você: −${atkP - gm}${golpes > 1 ? ` × ${golpes}` : ''} de Vida`, `Todo turno o chefe bate na cidade e em você. A Guarda segura no máximo a metade do golpe dele${gm ? ` (agora segura ${gm})` : ''}.`));
      }
      else if (ataca && M.guardaAberta(P)) out.push(linhaIv('verm forte', rimg, `${esc(P.rei.nome)} vai atacar você: −${atkP}${golpes > 1 ? ` × ${golpes}` : ''} de Vida`, `O chefe bate em você todo turno.${P.rei.efeito === 'afoga' ? ' Sem ganhar Defesa neste turno, −2 a mais (Afoga).' : ''} Cartas de Defesa dão Guarda.`));
    }
    if (it.rei && P.rei && !M.guardaAberta(P) && !(P.encontro && P.encontro.chefe) && !(P.rei.fora >= P.rodada)) out.push(linhaIv('amar forte', distImg(it.rei.distNome), `O chefe vai atacar ${oA(it.rei.distNome)}`, `Ataque ${it.rei.ataque} contra Defesa ${it.rei.defesa}: ${it.rei.dano > 0 ? `${oAm(it.rei.distNome)} perde ${it.rei.dano} de vida do bairro` : 'a defesa segura'}.`));
    const fer = P.rodadaF && P.rodadaF.feridos ? M.vultosNaMesa(P).filter(x => P.rodadaF.feridos.has(x.v.uid)) : [];
    fer.forEach(x => out.push(linhaIv('verm', `<img class="iv-d ic" src="img/ic_ataque.png" alt="">`, `${esc(x.v.nome)} vai revidar: −${M.revideDe(P, x.v)} de Vida`, 'Vença esse Vulto ou jogue uma carta de Defesa (dá Guarda) antes de encerrar o turno.')));
    if (!out.length) out.push(linhaIv('verde', '', 'A estrada está vazia', 'Nenhum ataque à vista no próximo turno.'));
    return out;
  }
  function invasaoHTML() {
    const iv = U.invasao; if (!iv) return '';
    const aconteceu = iv.resumo.length ? iv.resumo : [linhaIv('verde', '', 'Nada atacou a cidade', 'Os Vultos não chegaram a nenhum bairro.')];
    const atraso = k => `style="animation-delay:${Math.min(k, 8) * 70}ms"`;
    let k = 0;
    return `<div class="invasao" id="invasao"><div class="iv-caixa">
      <h2>${P.fim ? 'Fim da luta' : `Fim do turno ${P.rodada - 1}`}</h2>
      <h3>O que aconteceu</h3><ul class="iv-lista">${aconteceu.map(x => x.replace('<li ', `<li ${atraso(k++)} `)).join('')}</ul>
      ${iv.prox.length ? `<h3 class="prox">No próximo turno</h3><ul class="iv-lista">${iv.prox.map(x => x.replace('<li ', `<li ${atraso(k++)} `)).join('')}</ul>` : ''}
      </div></div>`;
  }
  let timerToast = null, timerFim = null;
  function mostrarToast(t) {
    U.toast = t; clearTimeout(timerToast);
    timerToast = setTimeout(() => { U.toast = null; if (P && !U.folha && !U.invasao) render(); }, t.tentativa ? 2600 : 1900);
  }
  // A QUEDA DO CHEFE (cena do tabuleiro, aprovada pelo autor em 05/12/2026): a tela de fim espera a cena aparecer e acabar.
  // Se a cena não aparecer em 3 s (ou passar de 14 s), abre assim mesmo: nunca trava.
  function esperarCenaDoChefe(fn) {
    if (!window.TAB || P.treino || matchMedia('(prefers-reduced-motion: reduce)').matches) return fn();
    U.esperaCena = true; render();
    if (typeof TAB.esperar === 'function') {   // a fila de cenas do tabuleiro.js (seção 2u): resolve quando a cena da queda acaba; 14 s no máximo
      let feito = false; const vai = () => { if (feito) return; feito = true; U.esperaCena = false; fn(); };
      Promise.resolve().then(() => TAB.esperar()).then(vai, vai); setTimeout(vai, 14000); return; }
    const t0 = Date.now(); let viu = false;
    const iv = setInterval(() => { const c = document.querySelector('.tab-cena'); if (c) viu = true;
      if ((viu && !c) || (!viu && Date.now() - t0 > 3000) || Date.now() - t0 > 14000) { clearInterval(iv); U.esperaCena = false; fn(); } }, 150);
  }
  function depoisDaJogada() {
    if (P.fim) { const abre = () => { Som.toca(P.fim === 'vitoria' ? 'vitoria' : 'derrota'); U.folha = P.fim === 'vitoria' && P.baus.length ? 'bau' : 'fim'; render(); };
      if (P.fim === 'vitoria' && P.encontro && P.encontro.chefe && !U.esperaCena) return esperarCenaDoChefe(abre); return abre(); }
    if (P.recompensa) { U.folha = 'recompensa'; U.rec = null; return render(); }
    if (P.loja) { U.folha = 'loja'; return render(); }
    if (P.audiencia && P.audiencia.aberta && U.folha !== 'audiencia') { clearTimeout(timerFim); U.aud = { i: -1, notas: [], res: [], txt: '' }; U.folha = 'audiencia'; Som.toca('reiEntra'); return render(); }
    render();
    if (!P.treino && (P.acoes <= 0 || !P.mao.some(jogavel))) { clearTimeout(timerFim); timerFim = setTimeout(() => { if (P && !P.fim && !U.folha) encerrarTurno(); }, 1500); }
  }
  // jogar em três tempos (princípio do Hearthstone): a carta voa até o alvo, o golpe faz impacto, o número aparece
  function jogar(uid, alvo) {
    if (U.ocupado) return;
    const inst = P.mao.find(c => c.uid === uid); if (!inst) return;
    const cardEl = $.querySelector(`.mao .cm[data-uid="${uid}"]`), alvoEl = alvo != null ? $.querySelector(`.mesa .vc[data-v="${alvo}"]`) : null;
    U.ocupado = true; Som.toca('jogar');
    try { const cn = M.custoDe(P, inst); U.fxClimax = !!alvoEl && cn >= 4; if (window.FX && cn > 0) FX.gastarEnergia($.querySelector('.orbe'), cardEl, cn); } catch (e) {}
    gancho('antesDoVoo', cardEl, alvoEl);
    voar(cardEl, alvoEl).then(() => { U.ocupado = false; resolver(uid, alvo); });
  }
  function resolver(uid, alvo) {
    const inst = P.mao.find(c => c.uid === uid); if (!inst) return render();
    const ef = M.EF[inst.id], nome = C[inst.id].nome; U.mira = null;
    if (ef.cam && alvo != null) {
      const r = M.tentar(P, { uid, alvo, reforcos: [] }); if (!r) return render();
      const d = r.passos.find(p => p.t === 'dados');
      if (d && d.rol.length && d.rol[0].n != null && !U.pulaDados) { U.ocupado = true; return rolarDados(d, () => { U.ocupado = false; posTentativa(r); depoisDaJogada(); }); }
      posTentativa(r);
    } else { const r = M.efeito(P, { uid, alvo }); if (!r) return render(); popCombo(r.passos); mostrarToast({ titulo: nome, passos: r.passos.map(p => p.txt).filter(Boolean) }); Som.toca(ef.efeito === 'credito' ? 'credito' : ef.efeito === 'defesa' ? 'defesa' : 'efeito'); }
    depoisDaJogada();
  }
  // a rolagem aparece na mesa: os d20 caem girando, param no número e mostram a face; os que contam acendem
  const FACE_COR = { E: '#c8372a', C: '#2f7fd0', V: '#c99a2a', U: '#7a4ac0', X: '#f3e6c8' };
  const FACE_IMG = { E: 'espada', C: 'confianca', V: 'valor', U: 'urgencia', X: 'estrela' };
  ['neutro', 'giro_1', 'giro_2', 'giro_3', 'giro_4', 'espada', 'confianca', 'valor', 'urgencia', 'estrela'].forEach(n => { const im = new Image(); im.src = `img/dados/d20_${n}.webp`; });
  function rolarDados(d, fim) {
    const conta = x => (d.cam === 'E' && x.f === 'E') || (d.cam === 'P' && x.f !== 'E');
    const ov = document.createElement('div'); ov.className = 'rolagem'; ov.setAttribute('role', 'status');
    ov.innerHTML = `<div class="rtit">${d.cam === 'E' ? 'Espada: 1 a 7 acerta' : 'Palavra: 8 a 20 dá um ícone'}</div><div class="rdados">${d.rol.map((x, i) => `<div class="d20g" style="--i:${i};--cor:${FACE_COR[x.f]}"><img class="dimg" src="img/dados/d20_giro_1.webp" alt=""><b>?</b><small></small></div>`).join('')}</div><div class="rres"></div>`;
    $.appendChild(ov); Som.toca('dados');
    const els = [...ov.querySelectorAll('.d20g')], dur = SEM_MOV ? 150 : U.pressa ? 380 : 900;
    let q = 0; const giro = setInterval(() => { q = q % 4 + 1; els.forEach(e => { if (!e.classList.contains('parou')) { e.querySelector('b').textContent = 1 + Math.floor(Math.random() * 20); e.querySelector('.dimg').src = `img/dados/d20_giro_${q}.webp`; } }); }, 70);
    els.forEach((e, i) => setTimeout(() => {
      const x = d.rol[i]; e.classList.add('parou'); if (conta(x)) { e.classList.add('conta'); if (window.FX) FX.dadoConta(e, d.cam !== 'E' && x.f === 'X' ? '+1 ★' : '+1', d.cam === 'E' || !FX.PAL[x.f] ? null : FX.PAL[x.f].ic); } else if (window.FX) FX.dadoFora(e); e.querySelector('.dimg').src = `img/dados/d20_${FACE_IMG[x.f]}.webp`;
      e.querySelector('b').textContent = x.n; e.querySelector('small').textContent = M.NOME_IC[x.f].split(' ')[0]; Som.toca('dado_cai');
      if (i === els.length - 1) { clearInterval(giro); const n = d.rol.filter(conta).length;
        const cont = k => d.rol.filter(x => x.f === k).length, partes = ['C', 'V', 'U', 'X'].filter(k => cont(k)).map(k => `${cont(k)} ${k === 'X' ? 'Estrela (vale qualquer um)' : M.NOME_IC[k]}`);
        ov.querySelector('.rres').textContent = d.cam === 'E' ? `${n} Espada${n === 1 ? '' : 's'}: +${n} de dano` : n ? `Você ganhou: ${partes.join(', ')}` : 'Nenhum ícone desta vez'; ov.classList.add('acabou'); }
    }, dur + i * (SEM_MOV ? 0 : 220)));
    const total = dur + (els.length - 1) * (SEM_MOV ? 0 : 220) + 900;
    let feito = false; const sai = () => { if (feito) return; feito = true; clearInterval(giro); ov.remove(); fim(); };
    ov.addEventListener('click', () => { if (ov.classList.contains('acabou')) sai(); });
    setTimeout(sai, total);
  }
  const SVG_D20 = '<svg viewBox="0 0 100 100" aria-hidden="true"><polygon points="50,3 93,27 93,73 50,97 7,73 7,27" fill="var(--cor)" stroke="#1a0c06" stroke-width="3"/><polygon points="50,22 78,68 22,68" fill="rgba(255,255,255,.18)" stroke="rgba(0,0,0,.45)" stroke-width="2"/><path d="M50 3 50 22 M93 27 78 68 M7 27 22 68 M50 97 22 68 M50 97 78 68 M93 73 78 68 M7 73 22 68 M7 27 50 22 93 27" stroke="rgba(0,0,0,.4)" stroke-width="2" fill="none"/></svg>';
  // O GOLPE DO CHEFE NA TELA (pedido do autor, 04/12/2026): a carta do chefe avança, corte vermelho, a tela treme e o dano aparece grande.
  // Vale para o revide na hora e para o ataque de todo fim de turno. Fica por cima de tudo (no body) e some sozinha.
  function golpeDoChefe(nome, img, dano, titulo, fim) {
    const ov = document.createElement('div'); ov.className = 'golpe-chefe' + (SEM_MOV ? ' parado' : ''); ov.setAttribute('role', 'alert');
    ov.innerHTML = `<div class="gc-carta">${img ? `<img src="cartas/jogo/${img}.webp" alt="">` : ''}<i class="gc-corte"></i></div><div class="gc-txt"><b>${esc(titulo)}</b><span>−${dano} de Vida</span></div>`;
    document.body.appendChild(ov); Som.toca('reiGolpe'); if (!SEM_MOV) setTimeout(() => tremer(true), 260);
    let feito = false; const sai = () => { if (feito) return; feito = true; ov.remove(); if (fim) fim(); };
    ov.addEventListener('click', sai); setTimeout(sai, SEM_MOV ? 900 : 1250);
  }
  function revideNaTela(r, fim) {
    const rv = r && r.rei && r.passos.filter(p => p.t === 'revide'); if (!rv || !rv.length) { if (fim) fim(); return; }
    golpeDoChefe(rv[0].nome, P.rei && P.rei.img, rv.reduce((a, p) => a + p.dano, 0), `${rv[0].nome} revida!`, fim);
  }
