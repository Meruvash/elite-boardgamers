// Arcvalion, tela do jogo: a Jornada e o arranque do jogo (render() no fim).
// Parte do código que antes ficava dentro do index.html (organização do código, decisão do autor, 05/12/2026).
// Os arquivos tela_*.js são scripts comuns carregados em ordem: o que é declarado no topo de um vale para os outros.
  // ---------- Jornada ----------
  const PIC = { ferreiro: 'fortificacao', guilda: 'reforco', mercado: 'credito', taverna: 'esperanca', poco: 'reves' };
  const colInst = (c, i) => ({ id: c.id, mel: c.mel, uid: i });
  function trilhaHTML() {
    return `<div class="trilha">${JR.TRECHOS.map((t, i) => { const h = J.historico[i]; const cl = h ? (h.resultado === 'vitoria' ? 'ok' : 'x') : (i === J.trecho && !J.fim ? 'agora' : '');
      return `<div class="${cl}"><b>${i + 1}</b>${esc(t.nome)}</div>`; }).join('')}</div>`;
  }
  function jbarHTML() { return `<div class="jbar"><span>${IC('credito')}${J.credito} Crédito</span><span>${IC('prestigio')}${J.prestigio} Prestígio</span><span>${IC('carta')}${J.baralho.length} cartas</span></div>`; }
  function jornadaTela() {
    const t = JU.tela; let h = '';
    if (t === 'trecho') {
      const tr = JR.TRECHOS[J.trecho], sobra = J.baralho.length > JR.MOCHILA;
      if (!J.mochila) J.mochila = JR.sugerirMochila(J);
      h = `<h1>Trecho ${J.trecho + 1} · ${esc(tr.nome)}</h1><p class="sub">${esc(J.ritmo ? tr.textoRitmo : tr.texto)} Vida, Vigília, Esperança e cidade voltam ao começo; o baralho, as melhorias e o Crédito vêm com você.</p>${trilhaHTML()}${jbarHTML()}
        <div class="rot"><span>${sobra ? 'Mochila: leve 10 cartas' : 'Seu baralho'}</span><span>${J.mochila.length}/${Math.min(JR.MOCHILA, J.baralho.length)}</span></div>
        ${sobra ? '<p class="sub" style="margin-top:0;font-size:17px">Toque para tirar ou pôr na Mochila. O resto fica na Carroça e volta no próximo Trecho. Baralho grande demais deixa a Vigília lenta.</p>' : ''}
        <div class="colecao">${J.baralho.map((c, i) => cartaHTML(colInst(c, i), J.mochila.includes(i) ? (sobra ? 'on' : '') : 'fora', sobra ? `data-moc="${i}"` : 'tabindex="-1"')).join('')}</div>
        <div class="acoesf fixa"><button class="btn" id="jcomecar" ${J.mochila.length === Math.min(JR.MOCHILA, J.baralho.length) ? '' : 'disabled'}>Começar o Trecho ${J.trecho + 1}</button></div>`;
    } else if (t === 'mapa') {
      const ult = J.historico[J.historico.length - 1];
      h = `<h1>A estrada até o Trecho ${J.trecho + 2}</h1><p class="sub">Você venceu “${esc(ult.nome)}” em ${ult.rodadas} rodadas. Escolha uma parada em cada trecho do caminho.</p>${trilhaHTML()}${jbarHTML()}
        <div class="mapa"><span class="marco">Trecho ${J.trecho + 1} vencido</span>
        ${J.mapa.map((cam, k) => `<div class="camada ${k < J.passo ? 'feita' : k === J.passo ? 'agora' : 'depois'}">${cam.map((tp, i) => `<button class="no" data-par="${i}" ${k === J.passo ? '' : 'disabled'}><span class="med"><img src="img/mesa/jornada_${tp === 'mercado' ? 'mercado_da_estrada' : tp === 'poco' ? 'poco_fundo' : tp}.webp" alt=""></span><b>${esc(JR.PARADAS[tp].nome)}</b><small>${esc(JR.PARADAS[tp].texto)}</small></button>`).join('')}</div>`).join('')}
        <span class="marco">Trecho ${J.trecho + 2}: ${esc(JR.TRECHOS[J.trecho + 1].nome)}</span></div>`;
    } else if (t === 'parada') h = paradaHTML();
    else if (t === 'final') {
      const v = J.fim === 'vitoria';
      h = `<h1 style="color:${v ? '#8fffd6' : '#ff8a6a'}">${v ? 'A Jornada terminou: o Rei-Cinza caiu três vezes' : `A Jornada parou no Trecho ${J.historico.length}`}</h1>${trilhaHTML()}
        <div class="hist">${J.historico.map(x => `<div><b style="color:var(--latao)">Trecho ${x.trecho + 1} · ${esc(x.nome)}</b><br>${x.resultado === 'vitoria' ? 'Vitória' : 'Derrota'}: ${esc(x.motivo)} ${x.rodadas} rodadas, ${x.vultos} Vultos vencidos, Prestígio ${x.prestigio}, Suspeita ${x.suspeita}.</div>`).join('')}</div>
        <div class="mini-stats" style="margin-top:8px"><div>Placar da Jornada: ${JR.placarFinal(J)}</div><div>Cartas no baralho: ${J.baralho.length}</div></div>
        <p class="sub" style="font-size:16px">Placar = Prestígio somado dos Trechos (menos a Suspeita acima de 2 em cada um) + Crédito final ÷ 2.</p>
        <div class="acoesf fixa"><button class="btn sec" id="jcopiar">Copiar resumo</button><button class="btn" id="jnova">Nova Jornada</button></div>`;
    }
    $.innerHTML = `<div class="jt">${h}</div>`;
    ligarJornada(); botaoNoTopo($.querySelector('.jt'));
  }
  function paradaHTML() {
    const p = J.parada, tp = JR.PARADAS[p.tipo];
    let h = `<h1>${esc(tp.nome)}</h1><p class="sub">${esc(tp.texto)}</p>${jbarHTML()}`;
    if (p.tipo === 'ferreiro' || p.tipo === 'mercado') {
      const m = JU.sel ? M.MEL[JU.sel] : null;
      h += `<div class="rot"><span>${p.tipo === 'ferreiro' ? (p.feito ? 'Melhoria encaixada' : 'Escolha a melhoria') : 'À venda'}</span></div>
        <div class="fila">${p.ofertas.map(id => `<button class="cm ${JU.sel === id ? 'on' : ''}" data-jmel="${id}" ${p.feito ? 'disabled' : ''} aria-label="${esc(M.MEL[id].nome)}"><img src="cartas/mao/${id}_frente.webp" alt=""></button>`).join('') || '<small>Nada mais à venda.</small>'}</div>`;
      if (m && !p.feito) {
        const preco = p.tipo === 'mercado' ? m.custo : 0, cabe = J.credito >= preco;
        h += `<p style="font-size:16px;margin:4px 0"><b>${esc(m.nome)}</b> (${esc(m.tipo)}, encaixe ${m.enc === 'sup' ? 'superior' : 'inferior'}) · ${preco ? preco + ' Crédito' : 'de graça'}<br>${esc(m.texto)} · No Vulto: ${esc(M.D.vulto_ganha[m.vu])}.</p>
          ${cabe ? `<div class="rot"><span>Encaixar em qual carta?</span></div><div class="colecao">${J.baralho.map((c, i) => c.mel[m.enc] ? '' : cartaHTML(colInst(c, i), '', `data-jenc="${i}"`)).join('')}</div>` : '<p class="sub">Crédito insuficiente.</p>'}`;
      }
    } else if (p.tipo === 'guilda') {
      h += p.feito ? '<p class="sub">A carta nova entrou no seu baralho.</p>' : `<div class="rot"><span>Escolha 1 Ofício</span></div><div class="colecao" style="grid-template-columns:repeat(2,minmax(0,150px))">${p.ofertas.map((id, i) => cartaHTML({ id, mel: { sup: null, inf: null }, uid: 1000 + i }, JU.sel === id ? 'on' : '', `data-jof="${id}"`, 'jogo')).join('')}</div>
        ${JU.sel ? `<p style="font-size:16px"><b>${esc(C[JU.sel].nome)}</b>: ${semTag(C[JU.sel].ef)}<br><small style="color:var(--creme2)">Verso: ${esc(C[JU.sel].vulto.nome)} (${esc(C[JU.sel].vulto.fam)}).</small></p>` : ''}`;
    } else if (p.tipo === 'taverna') h += '<p class="sub">Uma noite de conversa e moedas: +3 de Crédito já está na sua bolsa.</p>';
    else if (p.tipo === 'poco') {
      const pode = J.baralho.length > JR.MIN_BARALHO;
      h += p.feito ? '<p class="sub">A carta foi para o fundo do poço.</p>' : !pode ? `<p class="sub">Seu baralho já está no mínimo (${JR.MIN_BARALHO} cartas).</p>` : `<div class="rot"><span>Toque na carta que vai embora</span></div><div class="colecao">${J.baralho.map((c, i) => cartaHTML(colInst(c, i), JU.alvo === i ? 'on' : '', `data-jtira="${i}"`)).join('')}</div>
`;
    }
    const ult = J.passo === J.mapa.length - 1;
    const prim = p.tipo === 'guilda' && !p.feito && JU.sel ? '<button class="btn" id="jrecrutar">Levar esta carta</button>' : p.tipo === 'poco' && !p.feito && JU.alvo != null ? `<button class="btn" id="jtirar">Tirar ${esc(C[J.baralho[JU.alvo].id].nome)}</button>` : '';
    h += `<div class="acoesf fixa">${prim}<button class="btn ${p.feito || p.tipo === 'mercado' ? '' : 'sec'}" id="jseguir2">${p.feito || p.tipo === 'mercado' ? '' : 'Pular · '}${ult ? `Ir ao Trecho ${J.trecho + 2}` : 'Seguir viagem'}</button></div>`;
    return h;
  }
  function ligarJornada() {
    const q = s => $.querySelector(s), qa = s => $.querySelectorAll(s);
    qa('[data-moc]').forEach(b => b.onclick = () => { JR.alternarMochila(J, +b.dataset.moc); render(); });
    q('#jcomecar')?.addEventListener('click', () => { P = JR.iniciarTrecho(J, { distrito: OPT.distrito }); M.comecarTurnoDireto(P); JU.tela = null; U.folha = null; render(); });
    qa('[data-par]').forEach(b => b.onclick = () => { JR.escolherParada(J, +b.dataset.par); JU = { tela: 'parada', sel: null, alvo: null }; render(); });
    qa('[data-jmel]').forEach(b => b.onclick = () => { JU.sel = b.dataset.jmel; render(); });
    qa('[data-jenc]').forEach(b => b.onclick = () => { if (JR.encaixar(J, JU.sel, +b.dataset.jenc)) JU.sel = null; render(); });
    qa('[data-jof]').forEach(b => b.onclick = () => { JU.sel = b.dataset.jof; render(); });
    q('#jrecrutar')?.addEventListener('click', () => { JR.recrutarGuilda(J, JU.sel); JU.sel = null; render(); });
    qa('[data-jtira]').forEach(b => b.onclick = () => { JU.alvo = +b.dataset.jtira; render(); });
    q('#jtirar')?.addEventListener('click', () => { JR.tirarCarta(J, JU.alvo); JU.alvo = null; render(); });
    q('#jseguir2')?.addEventListener('click', () => { JR.seguir(J); JU = { tela: J.mapa ? 'mapa' : 'trecho', sel: null, alvo: null }; render(); });
    q('#jnova')?.addEventListener('click', () => { J = null; JU = { tela: null }; OPT.seed = (Date.now() % 1e6) | 0; render(); });
    q('#jcopiar')?.addEventListener('click', async e => { const b = e.currentTarget; const txt = [`Arcvalion, Jornada (playtest digital). Semente ${J.seed}, estilo ${J.estilo}.`, ...J.historico.map(x => `Trecho ${x.trecho + 1} (${x.nome}): ${x.resultado}, ${x.motivo} ${x.rodadas} rodadas, Prestígio ${x.prestigio}.`), `Placar da Jornada: ${JR.placarFinal(J)}. Baralho: ${J.baralho.map(c => C[c.id].nome + (c.mel.sup || c.mel.inf ? ' (+' + [c.mel.sup, c.mel.inf].filter(Boolean).map(m => M.MEL[m].nome).join(', ') + ')' : '')).join('; ')}.`].join('\n');
      try { await navigator.clipboard.writeText(txt); b.textContent = 'Copiado'; } catch (err) { b.textContent = 'Não deu para copiar'; } });
  }
  window.JORNADA_DEBUG = () => J;
  window.MESA_DEBUG = () => P;
  window.MESA_DEBUG_FOLHA = f => { U.folha = f; render(); };  // só para os testes automáticos
  render();
