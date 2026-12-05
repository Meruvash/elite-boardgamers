// Arcvalion, tela do jogo: as folhas por cima da mesa e a Audiência com o chefe.
// Parte do código que antes ficava dentro do index.html (organização do código, decisão do autor, 05/12/2026).
// Os arquivos tela_*.js são scripts comuns carregados em ordem: o que é declarado no topo de um vale para os outros.
  // ---------- folhas ----------
  // ---------- a Audiência: o chefe aceita ouvir; 3 objeções; resposta falada (voz do navegador) ou digitada ----------
  const AUD = window.AUDIENCIA;
  const VozRec = window.SpeechRecognition || window.webkitSpeechRecognition;
  let ouvinte = null;
  function audienciaHTML() {
    const ro = AUD.ROTEIRO[P.rei.id] || AUD.ROTEIRO.rei_cinza, a = U.aud, n = ro.objecoes.length;
    const topo = `<div class="aud-topo">${P.rei.img ? `<img src="cartas/mao/${P.rei.img}.webp" alt="">` : ''}<div><h2>A Audiência</h2><small>${esc(P.rei.nome)} · precisa de ${resAud(ro)} votos · você tem ${P.aliados} ${P.aliados === 1 ? 'Aliado' : 'Aliados'} (votam até ${AUD.ALIADOS_MAX})</small></div></div>`;
    if (a.i === -1) return `${topo}<p class="lore aud-fala">${esc(ro.abertura)}</p>
      <p class="sub">Ele vai fazer ${n} perguntas. Responda <b>falando</b> (toque em Falar) ou <b>digitando</b>. Cada resposta vale até 2 votos, e cada Aliado vale 1 voto.</p>
      <div class="acoesf fixa"><button class="btn" id="aud-ok">Ouvir a primeira pergunta</button></div>`;
    if (a.i >= n) { const v = AUD.votos(P.aliados, a.notas);
      return `${topo}<div class="aud-conta"><div><span>Aliados</span><b>${v.aliados}</b></div>${a.notas.map((x, k) => `<div><span>Resposta ${k + 1} (${AUD.EIXO[ro.objecoes[k].eixo].nome})</span><b>${x}</b></div>`).join('')}
        <div class="tot"><span>Votos</span><b>${v.total} de ${resAud(ro)}</b></div></div>
        <p class="sub">${v.total >= resAud(ro) ? 'Os votos bastam.' : 'Faltam votos.'}</p><div class="acoesf fixa"><button class="btn" id="aud-fim">Ver a decisão</button></div>`; }
    const o = ro.objecoes[a.i], feita = a.res[a.i];
    let h = `${topo}<div class="aud-q"><span class="aud-eixo e-${o.eixo}">${IC(ICP[o.eixo])} ${AUD.EIXO[o.eixo].nome} · pergunta ${a.i + 1} de ${n}</span><p class="lore aud-fala">${esc(o.texto)}</p></div>`;
    if (!feita) {
      h += `<textarea id="aud-txt" rows="4" placeholder="Fale ou escreva a sua resposta…">${esc(a.txt)}</textarea>
        <div class="aud-voz">${VozRec ? `<button class="btn sec" id="aud-falar">${a.ouvindo ? 'Parar' : 'Falar'}</button><small id="aud-st">${a.ouvindo ? 'Ouvindo… fale com calma.' : a.erro ? esc(a.erro) : 'A voz vira texto aqui; confira antes de responder.'}</small>` : '<small>Este navegador não transforma voz em texto aqui. Digite a resposta.</small>'}</div>
        <div class="acoesf fixa"><button class="btn" id="aud-resp" ${a.txt.trim() ? '' : 'disabled'}>Responder</button></div>`;
    } else {
      h += `<p class="aud-sua">“${esc(feita.txt)}”</p><p class="aud-nota n${feita.nota}"><b>${feita.nota} ${feita.nota === 1 ? 'voto' : 'votos'}</b> · ${esc(feita.motivo)}${feita.temas.length ? ` <small>(${feita.temas.map(esc).join(', ')})</small>` : ''}</p>
        <p class="lore aud-fala">${esc(ro.reacao[feita.nota])}</p><div class="acoesf fixa"><button class="btn" id="aud-prox">${a.i + 1 < n ? 'Próxima pergunta' : 'Contar os votos'}</button></div>`;
    }
    return h;
  }
  function pararVoz() { try { ouvinte && ouvinte.stop(); } catch (e) {} ouvinte = null; if (U.aud) U.aud.ouvindo = false; }
  function ligarAudiencia(q) {
    const a = U.aud; if (!a) return;
    const ro = AUD.ROTEIRO[P.rei.id] || AUD.ROTEIRO.rei_cinza;
    q('#aud-ok')?.addEventListener('click', () => { a.i = 0; a.txt = ''; render(); });
    const ta = q('#aud-txt'); if (ta) ta.addEventListener('input', () => { a.txt = ta.value; const b = q('#aud-resp'); if (b) b.disabled = !a.txt.trim(); });
    q('#aud-falar')?.addEventListener('click', () => {
      if (a.ouvindo) { pararVoz(); return render(); }
      try {
        ouvinte = new VozRec(); ouvinte.lang = 'pt-BR'; ouvinte.interimResults = true; ouvinte.continuous = true;
        const base = a.txt ? a.txt.trim() + ' ' : '';
        ouvinte.onresult = ev => { let t = ''; for (let k = 0; k < ev.results.length; k++) t += ev.results[k][0].transcript; a.txt = (base + t).trim(); const x = $.querySelector('#aud-txt'); if (x) x.value = a.txt; const b = $.querySelector('#aud-resp'); if (b) b.disabled = !a.txt.trim(); };
        ouvinte.onerror = ev => { a.erro = ev.error === 'not-allowed' ? 'O microfone não foi liberado. Libere nas permissões do navegador ou digite.' : ev.error === 'no-speech' ? 'Não ouvi nada. Tente de novo ou digite.' : 'A voz falhou. Digite a resposta.'; };
        ouvinte.onend = () => { if (a.ouvindo) { a.ouvindo = false; ouvinte = null; render(); } };
        ouvinte.start(); a.ouvindo = true; a.erro = ''; render();
        setTimeout(() => { if (a.ouvindo) { pararVoz(); render(); } }, 30000);
      } catch (e) { a.ouvindo = false; a.erro = 'A voz não iniciou neste navegador. Digite a resposta.'; render(); }
    });
    q('#aud-resp')?.addEventListener('click', () => { pararVoz(); const o = ro.objecoes[a.i], nt = AUD.nota(o, a.txt);
      a.res[a.i] = { txt: a.txt.trim(), ...nt }; a.notas[a.i] = nt.nota; Som.toca(nt.nota ? 'acordo' : 'erro'); render(); });
    q('#aud-prox')?.addEventListener('click', () => { a.i++; a.txt = ''; render(); });
    q('#aud-fim')?.addEventListener('click', () => {
      const res = M.resolverAudiencia(P, a.notas, resAud(ro)); U.aud = null;
      if (res && res.convenceu) { U.res = null; Som.toca('vitoria'); U.folha = P.baus.length ? 'bau' : 'fim'; U.audFala = ro.conversao; return render(); }
      U.folha = null; Som.toca('reiGolpe'); mostrarToast({ titulo: `${P.rei.nome} recusou`, passos: [ro.recusa, `${res ? res.total : 0} de ${resAud(ro)} votos · −${P.rei.atk} de Vida · a trilha de Palavra voltou à metade.`] });
      if (P.fim) { U.folha = 'fim'; } render();
    });
  }
  // resistência do chefe na Audiência, com a Voz Firme da Fogueira
  const resAud = ro => Math.max(1, ro.resistencia - ((DR && DR.leg && DR.leg.vozFirme) || 0) + (DR && P && P.rei ? (DS.modsDoChefe(DR, P.rei.id).resist || 0) : 0));
  function folhaHTML() {
    const f = U.folha; if (!f) return '';
    let h = '';
    if (f === 'crescimento') h = crescHTML();
    else if (f === 'carta') h = cartaFolhaHTML();
    else if (f === 'resultado' || f === 'relatorio') h = resultadoHTML();
    else if (f === 'vulto') h = vultoFolhaHTML();
    else if (f === 'bau') h = bauHTML();
    else if (f === 'loja') h = lojaHTML();
    else if (f === 'inspecionar') h = inspecionarHTML();
    else if (f === 'recompensa') h = `<h2>Etapa ${P.etapa.n - 1} concluída!</h2><p>Escolha 1 carta nova para o baralho (ela volta à mão no fim do turno). Depois, o Mascate abre a loja.</p>
      <div class="colecao" style="grid-template-columns:repeat(3,minmax(0,1fr))">${(P.recompensa || []).map((id, i) => cartaHTML({ id, mel: { sup: null, inf: null }, uid: 2000 + i }, U.rec === id ? 'on' : '', `data-rec="${id}"`, 'jogo')).join('')}</div>
      ${U.rec ? `<p style="font-size:16px"><b>${esc(C[U.rec].nome)}</b> (${C[U.rec].custo} ação, ${C[U.rec].vel === 'R' ? 'Rápida' : 'Lenta'}): ${semTag(C[U.rec].ef)}<br><small style="color:var(--creme2)">Apoio: ${esc(C[U.rec].ap ? C[U.rec].ap[1] : '—')} · Verso: ${esc(C[U.rec].vulto.nome)}</small></p>` : ''}
      <div class="acoesf fixa"><button class="btn sec" id="rec-pular">Pular</button><button class="btn" id="rec-levar" ${U.rec ? '' : 'disabled'}>Levar</button></div>`;
    else if (f === 'rei') h = `${chefeHTML( P.rei.vida - P.rei.prog.E, P.rei.atk, [P.rei.prog.E ? `Dano ${P.rei.prog.E}` : '', ['C', 'V', 'U'].some(k => P.rei.prog[k]) ? ['C', 'V', 'U'].map(k => `${IC(ICP[k])}${P.rei.prog[k]}/${P.rei.pal[k]}`).join(' ') : '', P.cinza ? `Cinza ${P.cinza}` : ''])}
      <h2>O Rei-Cinza</h2><p>${M.guardaAberta(P) ? 'Guarda aberta: pode ser atacado.' : 'Guarda ativa: não pode ser atacado enquanto houver Vulto na estrada ou Acampado.'} Rendição: ${['C', 'V', 'U'].map(k => `${NOME1[k]} ${P.rei.pal[k]}`).join(', ')}.</p><div class="acoesf fixa"><button class="btn" id="ok">Voltar</button></div>`;
    else if (f === 'mercado') h = mercadoHTML();
    else if (f === 'reabastecer') h = reabHTML();
    else if (f === 'elo') h = `<h2>Os combos: Elo e Escada</h2>
      <p>Cada carta tem ícones no canto esquerdo: ${IC('espada')} Espada, ${IC('confianca')} Confiança, ${IC('valor')} Valor, ${IC('urgencia')} Urgência.</p>
      <p><b>Elo:</b> se a carta tem um ícone igual a um ícone da carta que você jogou logo antes, ela <b>custa 1 a menos</b>. A carta com elo brilha em verde na mão.</p>
      <p><b>Dá para encadear:</b> cada carta com elo passa os ícones dela para a próxima. Até <b>${M.ELO_MAX} elos por turno</b>. As cartas com 2 ou 3 ícones são as pontes entre Espada e Palavra.</p>
      <p><b>Corrente:</b> fechando os ${M.ELO_MAX} elos no mesmo turno, você ganha <b>1 carta</b>.</p>
      <p>A barra mostra os ícones que a próxima carta precisa ter.</p>
      <h2 style="margin-top:10px">A Escada: combo pelo número</h2>
      <p>Jogue as cartas <b>em ordem crescente de custo</b> (o número no canto): 0, depois 1, depois 2. Cada degrau dá <b>+1</b> à carta: na Espada, +1 de dano; na <b>Palavra, +1 ícone que falta</b>. Até ${M.ESCADA_MAX} degraus.</p>
      <p>Custo igual mantém o degrau. Custo menor recomeça a escada. A carta que sobe a escada brilha em <b>branco</b>; a do Elo, em verde. As duas juntas valem as duas coisas.</p>
      <p>Exemplo: Golpe (${IC('espada')}) → carta com ${IC('espada')}${IC('urgencia')} custa 1 a menos → carta com ${IC('urgencia')} custa 1 a menos → mais uma com ${IC('urgencia')}, mais 1 a menos.</p>
      <div class="acoesf fixa"><button class="btn" id="fechar">Entendi</button></div>`;
    else if (f === 'log') h = `<h2>Registro da partida</h2><div class="acoesf"><button class="btn sec" id="copiar">Copiar relatório</button><button class="btn sec" id="fechar">Voltar</button></div><div class="log">${P.log.slice().reverse().map(l => `<div><b>R${l.r} · ${FASE_NOME[l.fase] || l.fase}</b> ${esc(l.txt)}</div>`).join('')}</div>`;
    else if (f === 'fim') h = fimHTML();
    else if (f === 'audiencia') h = audienciaHTML();
    return `<div class="veu"><div class="folha" role="dialog">${h}</div></div>`;
  }
  function ligarFolha() {
    const q = s => $.querySelector('.folha ' + s), qa = s => $.querySelectorAll('.folha ' + s);
    if (U.folha === 'audiencia') ligarAudiencia(q);
    q('#fechar')?.addEventListener('click', fechar);
    q('#copiar')?.addEventListener('click', copiar);
    const f = U.folha;
    if (f === 'crescimento') {
      qa('[data-op]').forEach(b => b.onclick = () => { U.cresc.op = b.dataset.op; render(); });
      qa('[data-desc]').forEach(b => b.onclick = () => { const u = +b.dataset.desc, a = U.cresc.uids; const i = a.indexOf(u); if (i >= 0) a.splice(i, 1); else if (a.length < 2) a.push(u); render(); });
      qa('[data-mover]').forEach(b => b.onclick = () => { U.cresc.mover = b.dataset.mover === '' ? null : +b.dataset.mover; render(); });
      q('#confirma')?.addEventListener('click', () => { M.crescer(P, U.cresc.op, { uids: U.cresc.uids, mover: U.cresc.mover }); U.cresc = { op: null, uids: [], mover: null }; M.avancar(P); U.folha = null; render(); });
    }
    if (f === 'carta') {
      qa('[data-alvo]').forEach(b => b.onclick = () => { U.rasc = { alvo: b.dataset.alvo === 'rei' ? 'rei' : +b.dataset.alvo, refs: [] }; render(); });
      qa('[data-ref]').forEach(b => b.onclick = () => { const u = +b.dataset.ref, a = U.rasc.refs, i = a.indexOf(u); if (i >= 0) a.splice(i, 1); else if (a.length < 2) a.push(u); render(); });
      q('#rolar')?.addEventListener('click', () => { const r = M.tentar(P, { uid: U.sel, alvo: U.rasc.alvo, reforcos: U.rasc.refs }); if (!r) return; U.folha = null; U.sel = null; U.rasc = null; mostrarToast({ tentativa: r }); revideNaTela(r); depoisDaJogada(); });
      q('#usar')?.addEventListener('click', () => { const nome = C[P.mao.find(c => c.uid === U.sel).id].nome; const r = M.efeito(P, { uid: U.sel, alvo: U.rasc && U.rasc.alvo }); if (!r) return; U.res = { titulo: nome, passos: r.passos.map(p => p.txt) }; U.folha = P.fim ? 'fim' : 'relatorio'; U.sel = null; render(); });
    }
    if (f === 'resultado' || f === 'relatorio' || f === 'vulto' || f === 'rei') q('#ok')?.addEventListener('click', () => { if (P.recompensa && !P.fim) { U.folha = 'recompensa'; U.rec = null; U.res = null; return render(); } if (P.loja && !P.fim) { U.folha = 'loja'; U.res = null; return render(); } U.folha = P.fase === 'mercado' && f === 'relatorio' && U.res?.titulo !== 'Tempo' ? 'mercado' : null; U.res = null; if (P.fim) U.folha = 'fim'; if (P.fase === 'reabastecer' && !P.ritmo) { U.folha = 'reabastecer'; U.reab = []; } if (!P.fim && f === 'relatorio' && P.fase === 'crescimento' && !P.rodadaF.cresceu) U.folha = 'crescimento'; render(); });
    if (f === 'loja') {
      qa('[data-lcarta]').forEach(b => b.onclick = () => { U.lsel = { tipo: 'carta', id: b.dataset.lcarta }; Som.toca('sel'); render(); });
      qa('[data-lmel]').forEach(b => b.onclick = () => { U.lsel = { tipo: 'mel', id: b.dataset.lmel }; Som.toca('sel'); render(); });
      q('#l-remover')?.addEventListener('click', () => { U.lsel = { tipo: 'remover' }; render(); });
      q('#l-comprar')?.addEventListener('click', () => { if (M.comprarCartaLoja(P, U.lsel.id)) { Som.toca('credito'); U.lsel = null; } render(); });
      qa('[data-lenc]').forEach(b => b.onclick = () => { if (M.comprarMelLoja(P, U.lsel.id, +b.dataset.lenc)) { Som.toca('credito'); U.lsel = null; } render(); });
      qa('[data-lrem]').forEach(b => b.onclick = () => { if (M.removerCartaLoja(P, +b.dataset.lrem)) { Som.toca('quebra'); U.lsel = null; } render(); });
      q('#loja-sair')?.addEventListener('click', () => { M.fecharLoja(P); U.lsel = null; U.folha = null; depoisDaJogada(); });
    }
    if (f === 'bau') {
      qa('[data-baumel]').forEach(b => b.onclick = () => { U.bauMel = b.dataset.baumel; render(); });
      const prox = () => { U.bauMel = null; if (P.baus.length) { U.folha = 'bau'; return render(); } if (P.loja) { U.folha = 'loja'; return render(); } U.folha = null; depoisDaJogada(); };
      qa('[data-bauenc]').forEach(b => b.onclick = () => { if (M.encaixarBau(P, U.bauMel, +b.dataset.bauenc)) prox(); });
      q('#bau-troca')?.addEventListener('click', () => { M.trocarBau(P); prox(); });
    }
    if (f === 'recompensa') {
      qa('[data-rec]').forEach(b => b.onclick = () => { if (U.rec === b.dataset.rec) { Som.toca('recompensa'); return sai(U.rec); } U.rec = b.dataset.rec; Som.toca('sel'); render(); });
      const sai = id => { M.escolherRecompensa(P, id); U.rec = null; U.folha = P.baus.length ? 'bau' : P.loja ? 'loja' : null; if (U.folha) return render(); depoisDaJogada(); };
      q('#rec-levar')?.addEventListener('click', () => { Som.toca('recompensa'); sai(U.rec); }); q('#rec-pular')?.addEventListener('click', () => sai(null));
    }
    if (f === 'mercado') {
      qa('[data-mel]').forEach(b => b.onclick = () => { U.mel = +b.dataset.mel; render(); });
      qa('[data-encaixe]').forEach(b => b.onclick = () => { const g = U.melGratis; if (M.comprarMelhoria(P, U.mel, +b.dataset.encaixe, g)) { U.mel = null; U.melGratis = false; } render(); });
      q('#gratis')?.addEventListener('click', () => { U.melGratis = !U.melGratis; render(); });
      qa('[data-torre]').forEach(b => b.onclick = () => { const [d, t] = b.dataset.torre.split(':'); M.construirTorre(P, +d, t); render(); });
      q('#recrutar')?.addEventListener('click', () => { M.recrutar(P); render(); });
      q('#fim-merc')?.addEventListener('click', () => { U.folha = null; avancar(); });
    }
    if (f === 'reabastecer') {
      qa('[data-reab]').forEach(b => b.onclick = () => { const u = +b.dataset.reab, a = U.reab, i = a.indexOf(u); if (i >= 0) a.splice(i, 1); else if (P.mao.length + a.length < M.limiteMao(P)) a.push(u); render(); });
      q('#confirma')?.addEventListener('click', () => { M.reabastecer(P, U.reab); U.reab = []; U.folha = null; if (P.fim) U.folha = 'fim'; render(); });
    }
    if (f === 'fim') { q('#denovo')?.addEventListener('click', () => { P = null; U.folha = null; OPT.seed = (Date.now() % 1e6) | 0; render(); });
      q('#dseguir')?.addEventListener('click', () => { DS.concluirLuta(DR, P); P = null; U.folha = null; DU = { tela: DR.fim ? 'final' : 'premio' }; render(); });
      q('#jseguir')?.addEventListener('click', () => { JR.concluirTrecho(J, P); P = null; U.folha = null; JU = { tela: J.fim ? 'final' : 'mapa', sel: null, alvo: null }; render(); }); }
  }

  function crescHTML() {
    const o = U.cresc.op, d = P.dist[P.merc], viz = [(P.merc + 1) % 4, (P.merc + 3) % 4];
    const topo = P.brumas[0] ? C[P.brumas[0].id].vulto.nome : (P.descarte.length ? 'as Brumas estão vazias: chamar faz você subir na Vigília' : 'nada');
    return `<h2>Crescimento · rodada ${P.rodada}</h2><p>Você tem 3 ações nesta rodada. Escolha uma opção de crescimento.${d.id === 'celeiro' && !d.caido ? ' (Celeiro: +1 Vida.)' : ''}</p>
      <div class="opc">
        <button class="op ${o === 'recolher' ? 'on' : ''}" data-op="recolher" ${P.descarte.length ? '' : 'disabled'}><b>Recolher</b><small>Pegue de volta 2 cartas do descarte para a mão.</small></button>
        <button class="op ${o === 'investir' ? 'on' : ''}" data-op="investir"><b>Investir</b><small>Ganhe 2 de Crédito.</small></button>
        <button class="op ${o === 'chamar' ? 'on' : ''}" data-op="chamar"><b>Chamar das Brumas</b><small>O Vulto do topo das Brumas (${esc(topo)}) vai para o ${esc(d.nome)}, para você enfrentá-lo. E você pode mover 1 Distrito.</small></button></div>
      ${o === 'recolher' ? `<div class="rot"><span>Escolha até 2 do descarte</span><span>${U.cresc.uids.length}/2</span></div><div class="fila">${P.descarte.map(c => cartaHTML(c, U.cresc.uids.includes(c.uid) ? 'on' : '', `data-desc="${c.uid}"`)).join('')}</div>` : ''}
      ${o === 'chamar' ? `<div class="rot"><span>Mover depois de chamar</span></div><div class="opc" style="grid-template-columns:repeat(3,1fr)"><button class="op ${U.cresc.mover == null ? 'on' : ''}" data-mover=""><b>Ficar</b></button>${viz.map(i => `<button class="op ${U.cresc.mover === i ? 'on' : ''}" data-mover="${i}"><b>${esc(P.dist[i].nome)}</b></button>`).join('')}</div>` : ''}
      <div class="acoesf fixa"><button class="btn" id="confirma" ${o ? '' : 'disabled'}>Confirmar</button></div>`;
  }

  function cartaFolhaHTML() {
    const inst = P.mao.find(c => c.uid === U.sel); if (!inst) return '';
    const c = C[inst.id], ef = M.EF[inst.id], pode = M.podeJogar(P, inst);
    let corpo = '';
    if (!pode) corpo = `<p>${P.fase === 'rapidas' || P.fase === 'lentas' ? (c.custo > P.acoes ? 'Ações insuficientes.' : `Esta carta é ${c.vel === 'R' ? 'Rápida: só antes da Invasão' : 'Lenta: só depois da Invasão'}.`) : 'Cartas só se jogam nas fases Rápidas (antes da Invasão) e Lentas (depois).'}</p>`;
    else if (ef.efeito && ef.efeito !== 'trocaCaminho') corpo = `<div class="acoesf fixa"><button class="btn" id="usar">Usar (${c.custo} ação)</button></div>`;
    else {
      const alvos = M.alvosDe(P, inst);
      if (!alvos.length) corpo = `<p>Nenhum alvo ao alcance (${esc(c.alc)}). ${P.rei && !M.guardaAberta(P) ? 'O Rei-Cinza está protegido pela Guarda.' : ''}</p>`;
      else {
        corpo = `<div class="rot"><span>Escolha o alvo</span><span>${ef.cam === 'E' ? 'Espada' : ef.cam === 'P' ? 'Palavra' : 'troca o caminho'}</span></div>
          ${alvos.map(a => a.esp === 'rei' ? `<button class="op ${U.rasc && U.rasc.alvo === 'rei' ? 'on' : ''}" data-alvo="rei"><b>O Rei-Cinza</b><small>${ef.cam === 'E' ? `Vida ${P.rei.vida - P.rei.prog.E}` : 'Rendição'}</small></button>`
            : `<div style="display:grid;grid-template-columns:1fr auto;gap:6px;align-items:center"><div>${vultoMini(a.v, U.rasc && U.rasc.alvo === a.v.uid ? 'alvo' : '').replace('class="vm', `data-alvo="${a.v.uid}" class="vm`)}</div><small style="color:var(--creme2)">${({ campo: 'Campo', muralha: 'Muralha', portao: 'Portão', acamp: 'Acampado' })[a.esp]}<br>${esc(P.dist[a.dist].nome)}</small></div>`).join('')}`;
        if (U.rasc && ef.cam) {
          const refs = P.mao.filter(x => x.uid !== inst.uid && M.reforcoDe(x));
          corpo += `<div class="rot" style="margin-top:10px"><span>Reforço: até 2 cartas da mão (não gasta ação)</span><span>${U.rasc.refs.length}/2</span></div>
            <div class="fila">${refs.map(x => cartaHTML(x, U.rasc.refs.includes(x.uid) ? 'on' : '', `data-ref="${x.uid}"`)).join('') || '<small style="color:#8d7f70">Nenhuma carta com Apoio na mão.</small>'}</div>
            ${U.rasc.refs.map(u => { const x = P.mao.find(y => y.uid === u); return `<small style="display:block;color:var(--creme2)">${esc(C[x.id].nome)}: ${esc(M.reforcoDe(x).texto)}</small>`; }).join('')}
            <div class="acoesf fixa"><button class="btn" id="rolar">${P.estilo === 'firme' ? 'Resolver (Firme)' : `Rolar ${M.REGRAS.dados[P.vigilia]} d20`}</button></div>`;
        } else if (U.rasc && ef.efeito === 'trocaCaminho') corpo += `<div class="acoesf fixa"><button class="btn" id="usar">Trocar o caminho</button></div>`;
      }
    }
    return `<div class="zoom">${cartaHTML(inst, '', 'tabindex="-1"', 'jogo')}<div><h2 style="font-size:18px">${esc(c.nome)}</h2>
      <p style="font-size:16px">${semTag(c.ef)}</p><small style="color:var(--creme2)">${c.custo} ação · ${c.vel === 'R' ? 'Rápida' : 'Lenta'} · Alcance ${esc(c.alc)}<br>Apoio: ${esc(c.ap ? c.ap[1] : '—')}</small>
      <div class="acoesf"><button class="btn sec" id="fechar">Voltar</button></div></div></div>${corpo}`;
  }

  function resultadoHTML() {
    const r = U.res; if (!r) return '';
    if (r.tentativa) {
      const t = r.tentativa, d = t.passos.find(p => p.t === 'dados');
      const dados = d ? d.rol.map((x, i) => `<span class="d20 ${(d.cam === 'E' && x.f === 'E') || (d.cam === 'P' && x.f !== 'E') ? 'ok' : ''} ${x.f === 'X' ? 'X' : ''}" style="animation-delay:${i * 90}ms">${x.n ?? '✓'}<small>${M.NOME_IC[x.f].split(' ')[0]}</small></span>`).join('') : '';
      return `<h2>${t.caminho === 'E' ? 'Espada' : 'Palavra'} contra ${esc(t.rei ? 'o Rei-Cinza' : t.alvo.nome)}</h2><div class="dados">${dados}</div>
        <div class="res ${t.venceu ? 'v' : 'f'}">${t.venceu ? 'Venceu!' : 'Ainda não'}</div>
        <ul class="passos">${t.passos.filter(p => p.txt).map(p => `<li>${esc(p.txt)}</li>`).join('')}${progTxt(t)}</ul>
        <div class="acoesf fixa"><button class="btn" id="ok">Continuar</button></div>`;
    }
    return `<h2>${esc(r.titulo || '')}</h2><ul class="passos">${(r.passos || []).map(t => `<li>${esc(t)}</li>`).join('') || '<li>Nada aconteceu.</li>'}</ul><div class="acoesf fixa"><button class="btn" id="ok">Continuar</button></div>`;
  }
  function progTxt(t) {
    const p = t.passos.find(x => x.t === 'progresso'); if (!p) return '';
    if (p.cam === 'E') return `<li>Espada: +${p.ganho} (agora ${p.total} de ${p.precisa}).</li>`;
    return `<li>Palavra: ${['C', 'V', 'U'].map(k => `${M.NOME_IC[k]} ${p.prog[k]}/${p.precisa[k]}`).join(', ')}.</li>`;
  }

  const NOME1 = { C: 'Confiança', V: 'Valor', U: 'Urgência' };
  // verso impresso + números vivos nas caixas do manifesto (círculos de Vida e Ataque, faixa de marcas)
  function versoHTML(inst, vida, atk, marcas) {
    const id = inst ? inst.id + '_vulto' : (P && P.rei && P.rei.img) || 'rei_cinza', cx = CX && CX[id];
    const pos = b => b ? `left:${b[0] * 100}%;top:${b[1] * 100}%;width:${(b[2] - b[0]) * 100}%;height:${(b[3] - b[1]) * 100}%` : '';
    const mel = inst ? ['sup', 'inf'].map(k => inst.mel[k] ? `<img src="cartas/jogo/${inst.mel[k]}_verso.webp" alt="">` : '').join('') : '';
    const mk = marcas.filter(Boolean);
    if (inst && !COM_IMG.has(inst.id)) { const b = C[inst.id].vulto, pal = b.pal;
      return `<div class="verso chefep vultop ${b.pal ? 'pessoa' : ''}"><div class="cp-nome">${esc(b.nome)}</div><div class="cp-arte"><span>${esc(b.fam.split(' ')[0])}</span></div>
      <div class="cp-num"><b>${IC('vida')}${vida}</b><b>${IC('ataque')}${atk}</b></div><div class="cp-txt">${esc(semTag(b.habil || b.esp || ''))}</div>
      ${pal ? `<div class="cp-pal">${['C', 'V', 'U'].filter(k => pal[k]).map(k => `${IC(ICP[k])}${pal[k]}`).join(' ')}</div>` : '<div></div>'}${mk.length ? `<div class="cp-mk">${mk.map(t => `<span>${t}</span>`).join('')}</div>` : ''}</div>`; }
    return `<div class="verso">${mel}<img src="cartas/jogo/${id}.webp" alt="">${cx ? `<span class="num" style="${pos(cx.vida)}">${vida}</span><span class="num" style="${pos(cx.ataque)}">${atk}</span>${mk.length ? `<span class="marcas" style="${pos(cx.marcas)}">${mk.map(t => `<span>${t}</span>`).join('')}</span>` : ''}` : ''}</div>`;
  }
  // o chefe: usa a carta impressa (rei_cinza, carpideira, barqueiro); um chefe sem arte usa um painel próprio
  function chefeHTML(vida, atk, marcas) {
    if (!P.rei || P.rei.img || !P.rei.id || P.rei.id === 'rei_cinza') return versoHTML(null, vida, atk, marcas);
    const mk = marcas.filter(Boolean);
    return `<div class="verso chefep"><div class="cp-nome">${esc(P.rei.nome)}</div><div class="cp-arte"><span>${esc(P.rei.nome.split(' ').slice(-1)[0])}</span></div>
      <div class="cp-num"><b>${IC('vida')}${vida}</b><b>${IC('ataque')}${atk}</b></div><div class="cp-txt">${esc(P.rei.habil)}</div>
      <div class="cp-pal">${P.rei.pal ? `Rendição: ${['C', 'V', 'U'].map(k => `${IC(ICP[k])}${P.rei.pal[k]}`).join(' ')}` : 'Só Espada'}</div>${mk.length ? `<div class="cp-mk">${mk.map(t => `<span>${t}</span>`).join('')}</div>` : ''}</div>`;
  }
  function vultoFolhaHTML() {
    const x = M.vultosNaMesa(P).find(y => y.v.uid === U.verV); if (!x) return '<div class="acoesf fixa"><button class="btn" id="ok">Voltar</button></div>';
    if (x.v.token) return `${javaliHTML(x.v, M.vidaV(x.v) - x.v.prog.E)}<h2>${esc(x.v.nome)}</h2><p>${esc(x.v.habil)} Vencer não dá carta, só a recompensa da Espada.</p><div class="acoesf fixa"><button class="btn" id="ok">Voltar</button></div>`;
    const v = x.v, b = C[v.carta.id].vulto, pal = M.palV(v);
    return `${versoHTML(v.carta, M.vidaV(v), M.atkV(v), [v.caminho === 'E' && v.prog.E ? `Dano ${v.prog.E}` : '', v.caminho === 'P' && pal ? ['C', 'V', 'U'].filter(k => pal[k]).map(k => `${IC(ICP[k])}${v.prog[k]}/${pal[k]}`).join(' ') : '', v.fort ? `+${v.fort} Fortificação` : '', v.caido ? 'Caído' : ''])}<h2>${esc(v.caido ? v.caidoNome : v.nome)}</h2><p style="margin:0 0 8px">${esc(v.caido ? 'Caído (só Espada)' : b.fam)} · nível ${esc(b.nv)} · ${({ campo: 'na estrada, Campo', muralha: 'na estrada, Muralha', portao: 'no Portão', acamp: 'Acampado' })[x.esp]} · ${esc(P.dist[x.dist].nome)}</p>
      <div class="mini-stats"><div>${IC('vida')} Vida ${M.vidaV(v)}${v.caminho === 'E' ? ` · feito ${v.prog.E}` : ''}</div><div>${IC('ataque')} Ataque ${M.atkV(v)}</div>
        <div>Palavra: ${pal ? ['C', 'V', 'U'].map(k => `${IC(ICP[k])}${v.caminho === 'P' ? v.prog[k] + '/' : ''}${pal[k]}`).join(' ') : 'não negocia'}</div><div>Fortificação ${v.fort}</div></div>
      ${b.obj ? `<p>“${esc(b.obj)}” (${esc(b.tipo)})</p>` : ''}${v.habil ? `<p><b>Habilidade:</b> ${esc(semTag(v.habil))}</p>` : ''}
      <p><b>Espada:</b> ${esc(b.esp)}${b.social ? `<br><b>Palavra:</b> ${esc(b.social)}` : ''}</p>
      <p style="font-size:16px;color:var(--creme2)">É o verso da sua carta <b>${esc(C[v.carta.id].nome)}</b>: vencer devolve a carta para a sua mão.</p>
      <div class="acoesf fixa"><button class="btn" id="ok">Voltar</button></div>`;
  }

  function mercadoHTML() {
    const R = M.REGRAS, cartas = [...P.mao, ...P.descarte];
    const melSel = U.mel != null ? M.MEL[P.mercado[U.mel]] : null;
    return `<h2>Mercado</h2><p>Crédito: <b>${P.credito}</b>. Ações sobrando: ${P.acoes}.${P.espoliosGratis ? ` Você tem ${P.espoliosGratis} Espólio de graça.` : ''}</p>
      <div class="rot"><span>Melhorias (frente: bônus na carta · verso: +1 no Vulto)</span></div>
      <div class="fila">${P.mercado.map((id, i) => `<button class="cm ${U.mel === i ? 'on' : ''}" data-mel="${i}" aria-label="${esc(M.MEL[id].nome)}"><img src="cartas/mao/${id}_frente.webp" alt=""></button>`).join('')}</div>
      ${melSel ? `<p style="font-size:16px"><b>${esc(melSel.nome)}</b> (${esc(melSel.tipo)}, encaixe ${melSel.enc === 'sup' ? 'superior' : 'inferior'}) · ${U.melGratis ? 'de graça' : M.precoMel(P, P.mercado[U.mel]) + ' Crédito'}<br>${esc(melSel.texto)} · No Vulto: ${esc(M.D.vulto_ganha[melSel.vu])}.</p>
        ${P.espoliosGratis && melSel.tipo === 'Espólio' ? `<button class="op ${U.melGratis ? 'on' : ''}" id="gratis"><b>Usar o Espólio de graça</b></button>` : ''}
        <div class="rot"><span>Encaixar em qual carta?</span></div><div class="fila">${cartas.filter(c => !c.mel[melSel.enc]).map(c => cartaHTML(c, '', `data-encaixe="${c.uid}"`)).join('')}</div>` : ''}
      <div class="rot" style="margin-top:6px"><span>Torres (2 Bastiões por Distrito)</span></div>
      <div class="torresg"><span></span>${Object.values(R.torres).map(t => `<b>${esc(t.nome.split(' ')[0])}<small>${t.custo} Créd.</small></b>`).join('')}
        ${P.dist.map((d, i) => d.caido ? '' : `<span>${esc(d.nome)} <small>${d.torres.length}/2</small></span>${Object.entries(R.torres).map(([k, t]) => `<button class="tor" data-torre="${i}:${k}" aria-label="${esc(t.nome)} no ${esc(d.nome)}" ${d.torres.length >= 2 || P.credito < t.custo ? 'disabled' : ''}>+</button>`).join('')}`).join('')}</div>
      <small style="color:var(--creme2)">Balestra: 2 de dano em 1 Vulto no Campo ou na Muralha. Muralha Reforçada: +2 Defesa. Tenda de Parlamento: +1 na Palavra de 1 Vulto no Campo.</small>
      <div class="acoesf fixa"><button class="btn sec" id="recrutar" ${M.podeRecrutar(P) ? '' : 'disabled'}>Recrutar${R.recrutar[P.vigilia] ? ` (${R.recrutar[P.vigilia]})` : ''}</button><button class="btn" id="fim-merc">Fim da rodada</button></div>`;
  }

  function reabHTML() {
    const lim = M.limiteMao(P), falta = Math.max(0, lim - P.mao.length);
    return `<h2>Fim da rodada</h2><p>Pegue do descarte até ficar com ${lim} cartas na mão. Faltam ${falta}; escolha ${Math.min(falta, P.descarte.length)}.</p>
      <div class="fila">${P.descarte.map(c => cartaHTML(c, U.reab.includes(c.uid) ? 'on' : '', `data-reab="${c.uid}"`)).join('') || '<small>Descarte vazio.</small>'}</div>
      <div class="acoesf fixa"><button class="btn" id="confirma">${U.reab.length < Math.min(falta, P.descarte.length) ? 'Completar (o resto sai do descarte)' : 'Começar a próxima rodada'}</button></div>`;
  }

  const GLOSS = {
    E: ['Espada', 'Tira Vida do Vulto. Some o número da carta, o Combo e cada dado que cair em Espada (faces 1 a 7, 35% por dado). Falhar custa 1 de Vida (2 contra Ataque 4 ou mais).'],
    P: ['Palavra', 'Negocia com uma Pessoa: encha os ícones de Confiança, Valor e Urgência pedidos. Cada dado pode dar um ícone; a Estrela vale qualquer um. No Portão, o Valor só conta com a Urgência cheia. Falhar dá +1 de Suspeita.'],
    C: ['Combo', 'Cada carta já jogada neste turno dá +1 na próxima tentativa, até +2.'],
    F: ['Fortificação', 'O Vulto que passa pela Muralha ganha +1 Fortificação: mais Vida e mais Ataque.'],
    V: ['Vencer', 'Vencer um Vulto devolve a carta do verso dele para a sua mão. Limpar a mesa dá a recompensa de carta.'],
  };
  function inspecionarHTML() {
    const inst = P.mao.find(c => c.uid === U.insp); if (!inst) return '<div class="acoesf fixa"><button class="btn" id="fechar">Voltar</button></div>';
    const c = C[inst.id], ef = M.EF[inst.id];
    const termos = [ef.cam === 'E' ? 'E' : ef.cam === 'P' ? 'P' : null, ef.cam ? 'C' : null, /Fortifica/.test(c.ef) ? 'F' : null, ef.cam ? 'V' : null].filter(Boolean);
    const mel = ['sup', 'inf'].filter(k => inst.mel[k]).map(k => M.MEL[inst.mel[k]]);
    return `<div class="zoom">${cartaHTML(inst, '', 'tabindex="-1"', 'jogo')}<div><h2 style="font-size:19px">${esc(c.nome)}</h2>
      <p style="font-size:17px;margin:4px 0">${semTag(c.ef)}</p><small style="color:var(--creme2)">Custa ${c.custo} de energia${ef.cam ? ` · rola ${M.REGRAS.dados[P.vigilia]} dados` : ''}</small>
      ${mel.length ? `<p style="font-size:16px">Melhorias: ${mel.map(m => `<b>${esc(m.nome)}</b> (${esc(m.texto)})`).join('; ')}</p>` : ''}</div></div>
      <div class="gloss">${termos.map(k => `<p><b>${GLOSS[k][0]}:</b> ${GLOSS[k][1]}</p>`).join('')}<p><b>Verso:</b> se esta carta voltar às Brumas e sair como Vulto, ela vira <b>${esc(c.vulto.nome)}</b>.</p></div>
      <div class="acoesf fixa"><button class="btn" id="fechar">Voltar</button></div>`;
  }
  // o Mascate: loja do fim da Etapa (cartas novas, melhorias e tirar carta), paga com Crédito
  function lojaHTML() {
    const L = P.loja; if (!L) return '';
    const R = M.REGRAS.ritmo, sel = U.lsel, cr = P.credito;
    let det = '';
    if (sel && sel.tipo === 'carta') { const c = C[sel.id];
      det = `<p style="font-size:16px;margin:6px 0"><b>${esc(c.nome)}</b> (${c.custo} ⚡): ${semTag(c.ef)}<br><small style="color:var(--creme2)">Verso: ${esc(c.vulto.nome)}</small></p>
        <div class="acoesf"><button class="btn" id="l-comprar" ${cr < R.precoCarta ? 'disabled' : ''}>Comprar por ${R.precoCarta} Crédito</button></div>`; }
    if (sel && sel.tipo === 'mel') { const m = M.MEL[sel.id];
      det = `<p style="font-size:16px;margin:6px 0"><b>${esc(m.nome)}</b> · ${m.custo} Crédito: ${esc(m.texto)}</p>${cr < m.custo ? '<p class="sub">Crédito insuficiente.</p>' : `<div class="rot"><span>Encaixar em qual carta?</span></div><div class="colecao">${M.todasCartas(P).filter(c => !c.mel[m.enc]).map(c => cartaHTML(c, '', `data-lenc="${c.uid}"`)).join('')}</div>`}`; }
    if (sel && sel.tipo === 'remover') det = `<div class="rot"><span>Qual carta sai do baralho? (${R.precoRemover} Crédito)</span></div><div class="colecao">${[...P.mao, ...P.descarte, ...P.brumas].map(c => cartaHTML(c, '', `data-lrem="${c.uid}"`)).join('')}</div>`;
    return `<h2>O Mascate</h2><p>Você tem <b>${cr} de Crédito</b>. O Crédito vem dos Vultos vencidos e das cartas de Moeda.</p>
      <div class="rot"><span>Cartas novas · ${R.precoCarta} Crédito</span></div>
      <div class="colecao" style="grid-template-columns:repeat(2,minmax(0,140px))">${L.cartas.map((id, i) => cartaHTML({ id, mel: { sup: null, inf: null }, uid: 3000 + i }, sel && sel.id === id ? 'on' : '', `data-lcarta="${id}"`, 'jogo')).join('') || '<small>Esgotado.</small>'}</div>
      <div class="rot"><span>Melhorias (encaixe numa carta)</span></div>
      <div class="colecao" style="grid-template-columns:repeat(3,minmax(0,1fr))">${L.mel.map(id => `<button class="cm ${sel && sel.id === id ? 'on' : ''}" data-lmel="${id}" aria-label="${esc(M.MEL[id].nome)}"><img src="cartas/mao/${id}_frente.webp" alt=""></button>`).join('') || '<small>Esgotado.</small>'}</div>
      <div class="acoesf"><button class="btn sec" id="l-remover" ${L.removeu || cr < R.precoRemover ? 'disabled' : ''}>Tirar 1 carta do baralho (${R.precoRemover})</button></div>
      ${det}
      <div class="acoesf fixa"><button class="btn" id="loja-sair">Voltar ao jogo</button></div>`;
  }
  function bauHTML() {
    const b = M.abrirBau(P); if (!b) return '';
    const m = U.bauMel ? M.MEL[U.bauMel] : null;
    const cartas = M.todasCartas(P).filter(c => m && !c.mel[m.enc]);
    return `<h2>${b.raro ? 'Baú raro' : 'Baú de Espólio'}${P.baus.length > 1 ? ` · ${P.baus.length} baús` : ''}</h2><p>Escolha 1 Espólio e encaixe numa carta, ou troque o baú por ${M.REGRAS.ritmo.bauCredito} de Crédito.</p>
      <div class="colecao" style="grid-template-columns:repeat(3,minmax(0,1fr))">${b.ofertas.map(id => `<button class="cm ${U.bauMel === id ? 'on' : ''}" data-baumel="${id}" aria-label="${esc(M.MEL[id].nome)}"><img src="cartas/mao/${id}_frente.webp" alt=""></button>`).join('')}</div>
      ${m ? `<p style="font-size:16px;margin:6px 0"><b>${esc(m.nome)}</b>: ${esc(m.texto)} · No Vulto: ${esc(M.D.vulto_ganha[m.vu])}.</p><div class="rot"><span>Encaixar em qual carta?</span></div>
        <div class="colecao">${cartas.map(c => cartaHTML(c, '', `data-bauenc="${c.uid}"`)).join('') || '<small>Nenhuma carta com o encaixe livre.</small>'}</div>` : ''}
      <div class="acoesf fixa"><button class="btn sec" id="bau-troca">Trocar por ${M.REGRAS.ritmo.bauCredito} Crédito</button></div>`;
  }
  function fimHTML() {
    const v = P.fim === 'vitoria';
    if (DR) return `<img class="fimimg" src="img/mesa/${v ? 'vitoria' : 'derrota'}_larga.webp" alt=""><h2 style="color:${v ? '#8fffd6' : '#ff8a6a'}">${v ? 'Vitória' : 'A Névoa venceu'}</h2><p>${esc(P.motivo)}</p>
      <div class="mini-stats"><div>Turnos: ${P.rodada}</div><div>Vida: ${Math.max(0, P.vida)}/${P.vidaMax}</div><div>Vultos vencidos: ${P.vultosVencidos}</div><div>Crédito: ${P.credito}</div></div>
      <div class="acoesf fixa"><button class="btn" id="dseguir">${v ? 'Pegar os prêmios' : 'Fim da Descida'}</button></div>`;
    return `<img class="fimimg" src="img/mesa/${v ? 'vitoria' : 'derrota'}_larga.webp" alt=""><h2 style="color:${v ? '#8fffd6' : '#ff8a6a'}">${v ? 'Valderren resistiu' : 'Valderren caiu'}</h2><p>${esc(P.motivo)}</p>
      <div class="mini-stats"><div>Rodadas: ${P.rodada}</div><div>Placar: ${M.placar(P)}</div><div>Vultos vencidos: ${P.vultosVencidos}</div><div>Tentativas: ${P.tentativas}</div>
      <div>Vigília: ${M.REGRAS.vigilia[P.vigilia]}</div><div>Suspeita: ${P.suspeita}</div></div>
      <p style="font-size:16px;color:var(--creme2)">Placar = Prestígio ${P.prestigio} + Crédito ÷ 2 (${Math.floor(P.credito / 2)}) − Suspeita acima de 2.</p>
      <div class="acoesf fixa"><button class="btn sec" id="copiar">Copiar relatório</button>${DR ? `<button class="btn" id="dseguir">${v ? 'Pegar os prêmios' : 'Fim da Descida'}</button>` : J ? `<button class="btn" id="jseguir">${v ? (J.trecho < 2 ? 'Seguir a Jornada' : 'Fim da Jornada') : 'Fim da Jornada'}</button>` : '<button class="btn" id="denovo">Jogar de novo</button>'}</div>`;
  }

  function relatorio() {
    return [`Arcvalion, Teste 1 solo (playtest digital). Semente ${P.seed}, estilo ${P.estilo}.`, `Resultado: ${P.fim || 'em andamento'}${P.motivo ? ' — ' + P.motivo : ''}. Rodada ${P.rodada}, placar ${M.placar(P)}.`, '',
      ...P.log.map(l => `R${l.r} [${FASE_NOME[l.fase] || l.fase}] ${l.txt}`)].join('\n');
  }
  async function copiar(e) { const b = e.currentTarget; try { await navigator.clipboard.writeText(relatorio()); b.textContent = 'Copiado'; } catch (err) { b.textContent = 'Não deu para copiar'; } }

