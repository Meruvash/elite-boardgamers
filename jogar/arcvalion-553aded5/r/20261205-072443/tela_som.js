// Arcvalion, tela do jogo: os sons.
// Parte do código que antes ficava dentro do index.html (organização do código, decisão do autor, 05/12/2026).
// Os arquivos tela_*.js são scripts comuns carregados em ordem: o que é declarado no topo de um vale para os outros.
  const Som = (() => {
    let on = true; try { on = localStorage.getItem('arc_som') !== '0'; } catch (e) {}
    const ZZ = {
      sel: [.4, .05, 900, 0, .01, .03, 1, 1.5, 0, 0, 0, 0, 0, 0, 0, 0, 0, .5, .01],
      erro: [.7, .05, 120, .01, .04, .3, 3, 1.4, -2, 0, 0, 0, 0, .9, 0, .1, 0, .4, .05],
      brasa: [.5, .3, 260, 0, .02, .08, 4, 1, 0, 0, 0, 0, 0, 1, 0, .3, 0, .3, .02],
      quebra: [.8, .1, 140, .01, .05, .4, 4, 2, -5, 0, 0, 0, 0, 1.5, 0, .4, 0, .4, .1],
    };
    // evento do jogo -> arquivo(s) em sons/ (lista = sorteia uma variação)
    const ARQ = { sel: 'carta_selecionar', jogar: 'carta_jogar', voltar: 'carta_voltar', acerto: 'espada_leve', forte: 'espada_forte', venceE: 'espada_vence',
      palavra: 'palavra_avanca', acordo: 'palavra_acordo', dados: ['dado_rolando_1', 'dado_rolando_2', 'dado_rolando_3'], dado_cai: ['dado_caindo_1', 'dado_caindo_2', 'dado_caindo_3'],
      efeito: 'estrela_brilho', credito: 'moedas', encerrar: 'botao_clique', clique: 'botao_clique', recompensa: 'recompensa_carta', sino: 'invasao_sino', devastar: 'invasao_devastar',
      boom: 'distrito_cai', fort: 'fortificacao', chega: 'vulto_chega', criatura: 'vulto_criatura', pessoa: 'vulto_pessoa', vultoMorre: 'vulto_derrota',
      passo: ['passo_pedra_1', 'passo_pedra_2', 'passo_pedra_3'], nevoa: 'nevoa_abrindo', lanterna: 'lanterna_acendendo', lanternaFalha: 'lanterna_falhando',
      reiEntra: 'rei_entrada', reiGolpe: 'rei_golpe', reiCai: 'rei_queda', bau: 'bau_abrir', vitoria: 'tela_vitoria', derrota: 'tela_derrota', vence: 'espada_vence', defesa: 'fortificacao', quebra: null, brasa: null, erro: null };
    const LACOS = { luta: 'musica_luta', mapa: 'laco_taverna', titulo: 'laco_vento' };
    let ctx = null, mestre = null, buf = {}, laco = null, lacoQuer = null;
    function carregar(nome) { if (buf[nome] !== undefined) return; buf[nome] = null;
      fetch(`sons/${nome}.mp3`).then(r => r.arrayBuffer()).then(a => ctx.decodeAudioData(a)).then(b => { buf[nome] = b; if (lacoQuer && LACOS[lacoQuer] === nome) tocarLaco(lacoQuer, true); }).catch(() => {}); }
    function iniciar() {
      if (ctx) { if (ctx.state !== 'running') ctx.resume(); return; }
      try { ctx = new (window.AudioContext || window.webkitAudioContext)(); mestre = ctx.createGain(); mestre.gain.value = on ? 1 : 0; mestre.connect(ctx.destination); } catch (e) { ctx = null; return; }
      try { if (typeof zzfxX !== 'undefined' && zzfxX.state !== 'running') zzfxX.resume(); } catch (e) {}
      Object.values(ARQ).flat().filter(Boolean).forEach(carregar); Object.values(LACOS).forEach(carregar);
      if (lacoQuer) tocarLaco(lacoQuer, true);
    }
    addEventListener('pointerdown', iniciar, { passive: true });
    function tocarBuf(b, vol = .8) { const s = ctx.createBufferSource(), g = ctx.createGain(); s.buffer = b; g.gain.value = vol; s.connect(g); g.connect(mestre); s.start(); return s; }
    function tocarLaco(tipo, forca) {
      lacoQuer = tipo; if (!ctx) return; const nome = LACOS[tipo]; if (!forca && laco && laco.nome === nome) return;
      if (laco) { try { laco.g.gain.setTargetAtTime(0, ctx.currentTime, .4); laco.s.stop(ctx.currentTime + 1.5); } catch (e) {} laco = null; }
      const b = buf[nome]; if (!b) return;
      const s = ctx.createBufferSource(), g = ctx.createGain(); s.buffer = b; s.loop = true; g.gain.value = 0; s.connect(g); g.connect(mestre); s.start();
      g.gain.setTargetAtTime(tipo === 'luta' ? .28 : .22, ctx.currentTime, .8); laco = { nome, s, g };
    }
    return { get on() { return on; },
      alterna() { on = !on; try { localStorage.setItem('arc_som', on ? '1' : '0'); } catch (e) {} if (mestre) mestre.gain.value = on ? 1 : 0; },
      laco: tocarLaco,
      toca(n) { if (!on) return; let a = ARQ[n]; if (Array.isArray(a)) a = a[Math.floor(Math.random() * a.length)];
        if (a && ctx && buf[a]) { try { tocarBuf(buf[a]); } catch (e) {} return; }
        if (typeof zzfx === 'function' && ZZ[n]) { try { zzfx(...ZZ[n]); } catch (e) {} } } };
  })();
  function fxFoto() {
    const INT = M.intencao(P), vt = v => ({ uid: v.uid, nome: v.nome, fort: v.fort || 0, arte: v.token ? `cartas/jogo/${v.arte || 'twrch_trwyth'}.webp` : `cartas/jogo/${v.carta.id}_vulto.webp`,
      vida: M.vidaV(v) - (v.caminho === 'E' ? v.prog.E : 0), atk: M.atkV(v) }), ondas = {};
    ['campo', 'muralha', 'portao'].forEach(e => { const o = P.estrada[e]; ondas[e] = o && o.vultos.length ? { dist: o.dist, vultos: o.vultos.map(vt) } : null; });
    return { ondas, acamp: P.dist.map(d => d.acamp.map(vt)), bairros: P.dist.map(d => ({ id: d.id, nome: d.nome, integ: d.integ, max: d.integMax, caido: d.caido, prot: d.defTemp || 0 })),
      alvo: INT.portao ? INT.portao.dist : -1, vida: P.vida, merc: P.merc };
  }
  // a cada redesenho, no meio do turno: se algo relevante mudou no tabuleiro desde a última foto, a cena mostra (pedido do autor, 05/12/2026)
  function fxVigia() {
    if (!window.TAB || !P || P.treino || U.invasao || U.fxFotoFim || U.ocupado) return;
    const f = fxFoto();
    if (U.fxFotoP !== P || !U.fxFotoMeio) { U.fxFotoP = P; U.fxFotoMeio = f; return; }   // luta nova: só guarda a foto
    const a = U.fxFotoMeio; U.fxFotoMeio = f;
    if (TAB.relevante(a, f)) TAB.mudou(a, f, { aliado: !!U.fxConv, atraso: U.fxConv ? 1900 : 1100, som: n => Som.toca(n) });
  }
  function encerrarTurno() {
    if (!P || P.fim) return;
    if (window.FX && P.ritmo && !P.treino && !U.fxDescartando && !U.ocupado) {   /* no treino, não: o roteiro do Corvo espera o resumo na hora */ const cs = [...$.querySelectorAll('.mao .cm[data-uid]')], pd = $.querySelectorAll('.pilhas span')[1];
      if (cs.length && pd) { U.fxDescartando = true; U.ocupado = true;
        if (U.toast) { U.toast = null; clearTimeout(timerToast); const tt = $.querySelector('#toast'); if (tt) tt.remove(); }
        FX.descartar(cs, pd).then(() => { U.ocupado = false; U.fxPilhas = { d: P.descarte.length + cs.length, b: P.brumas.length }; encerrarTurno(); U.fxDescartando = false; }); return; } }
    clearTimeout(timerFim); U.mira = null; U.toast = null;
    const reiAntes = P.rei ? { nome: P.rei.nome, img: P.rei.img } : null;
    gancho('antesDoFimDoTurno');
    U.fxFotoFim = window.TAB && !P.treino ? fxFoto() : null;
    const pas = M.fimDoTurno(P);
    const golpes = pas.filter(p => p.t === 'chefe' && reiAntes && p.nome === reiAntes.nome);
    if (golpes.length && !U.golpeVisto) { U.golpeVisto = true; U.ocupado = true; render();
      return golpeDoChefe(reiAntes.nome, reiAntes.img, golpes.reduce((a, p) => a + p.dano, 0), `${reiAntes.nome} ataca você!`, () => { U.ocupado = false; abrirResumo(pas); }); }
    abrirResumo(pas);
  }
  function abrirResumo(pas) {
    { const pr = gancho('fimDoTurno', pas); if (pr.length) { U.fxFotoFim = null; U.ocupado = true; render();
      Promise.all(pr).then(() => { U.ocupado = false; U.golpeVisto = false; U.invasao = null; U.fxTurnoNovo = true; if (P.fim) U.folha = 'fim'; render(); }); return; } }
    if (window.TAB && U.fxFotoFim && !P.treino) { const a = U.fxFotoFim; U.fxFotoFim = null;
      const en = !P.fim && P.ritmo && P.rodada > 1 && P.acoesTurno > M.energiaDoTurno({ ritmo: true, rodada: P.rodada - 1 }) ? P.acoesTurno : 0;
      U.ocupado = true; render(); Som.toca('sino');
      TAB.invasao(a, fxFoto(), { passos: pas, energia: en, som: n => Som.toca(n) }).then(() => {
        U.ocupado = false; U.golpeVisto = false; U.invasao = null; U.fxTurnoNovo = true; U.fxFotoMeio = fxFoto(); U.fxFotoP = P; if (P.fim) U.folha = 'fim'; render(); });
      return; }
    U.golpeVisto = false;
    const prox = previsaoInvasao();
    // a energia que cresce (05/12/2026): avisa quando o turno novo traz mais energia
    if (!P.fim && P.ritmo && !P.treino && P.rodada > 1 && P.acoesTurno > M.energiaDoTurno({ ritmo: true, rodada: P.rodada - 1 })) prox.unshift(linhaIv('verde', `<img class="iv-d ic" src="img/ic_acao.png" alt="">`, `Energia sobe para ${P.acoesTurno}`, P.acoesTurno >= M.RAMPA.teto ? 'É o máximo. Dá para jogar as cartas mais caras.' : `A cada turno, +1, até ${M.RAMPA.teto}.`));
    U.invasao = { passos: pas.map(p => p.txt).filter(Boolean), resumo: resumoInvasao(pas), prox };
    Som.toca('sino');
    if (pas.some(p => p.t === 'devastar')) setTimeout(() => Som.toca('devastar'), 350);
    if (pas.some(p => p.t === 'explorar')) setTimeout(() => Som.toca('chega'), 800);
    if (pas.some(p => p.t === 'rei')) setTimeout(() => Som.toca('reiEntra'), 1100);
    if (pas.some(p => p.t === 'cai') || P.fim) { setTimeout(() => { Som.toca('boom'); tremer(true); }, 500); }
    render();
    // fecha sozinha em 2,5 s (pedido do editor, 04/12/2026); tocar na tela fecha antes
    clearTimeout(timerToast); if (!P.treino) timerToast = setTimeout(fecharInvasao, 5000);
  }
  function fecharInvasao() {
    clearTimeout(timerToast); if (!U.invasao) return;
    U.invasao = null; U.fxTurnoNovo = true; if (P.fim) U.folha = 'fim'; render();
  }

  function ligar() {
    $.querySelector('#ver-log')?.addEventListener('click', () => { U.folha = 'log'; render(); });
    $.querySelector('#ver-elo')?.addEventListener('click', () => { U.folha = 'elo'; render(); });
    // #ver-tut agora liga o modo "O que é?" (o listener global de .ver-explica); o passeio guiado abre de dentro dele
    if (DR && !U.folha && !U.toast && !U.invasao && !U.ocupado && !U.mira) setTimeout(() => tutorial(false), 350);
    $.querySelector('#encerrar')?.addEventListener('click', () => { Som.toca('encerrar'); encerrarTurno(); });
    $.querySelector('#toast')?.addEventListener('click', () => { U.toast = null; render(); });
    $.querySelector('#invasao')?.addEventListener('click', fecharInvasao);
    // toque na carta: efeito joga na hora; ataque com 1 alvo vai sozinho; com vários, toque no monstro
    // 1º toque seleciona a carta (ela sobe, mostra o que faz e o resultado previsto em cada alvo); tocar no alvo joga.
    // Tocar de novo na carta joga quando há um só alvo ou quando é carta de efeito. Segurar abre a carta inteira.
    $.querySelectorAll('.mao .cm').forEach(b => {
      ligarTilt(b);
      b.onclick = ev => {
        if (U.segurou) { U.segurou = false; return; }
        if (ev && ev.target && ev.target.closest && ev.target.closest('.solta')) { U.mira = null; return render(); }
        const uid = +b.dataset.uid, inst = P.mao.find(c => c.uid === uid), ef = M.EF[inst.id];
        if (U.mira && U.mira.uid === uid) {
          if (ef.efeito && ef.efeito !== 'trocaCaminho' && M.podeJogar(P, inst)) return jogar(uid);
          if (U.mira.alvos.size === 1) return jogar(uid, [...U.mira.alvos][0]);
          U.mira = null; return render();
        }
        const alvos = M.podeJogar(P, inst) && !(ef.efeito && ef.efeito !== 'trocaCaminho') ? M.alvosDe(P, inst) : [];
        U.mira = { uid, alvos: new Set(alvos.map(a => a.esp === 'rei' ? 'rei' : a.v.uid)) }; Som.toca('sel'); render();
      };
    });
    $.querySelector('.mesa .reimini')?.addEventListener('click', () => { U.mira = null; U.folha = 'rei'; render(); });
    $.querySelectorAll('.mesa .vc').forEach(b => b.onclick = () => {
      const id = b.dataset.v === 'rei' ? 'rei' : +b.dataset.v;
      if (U.mira && U.mira.alvos.has(id)) return jogar(U.mira.uid, id);
      U.mira = null; if (id === 'rei') U.folha = 'rei'; else { U.verV = id; U.folha = 'vulto'; } render(); });
    $.querySelector('#sel-jogar')?.addEventListener('click', () => { const uid = U.mira.uid, inst = P.mao.find(c => c.uid === uid), ef = M.EF[inst.id];
      if (ef.efeito && ef.efeito !== 'trocaCaminho') return jogar(uid); if (U.mira.alvos.size === 1) return jogar(uid, [...U.mira.alvos][0]); });
    $.querySelector('#sel-ver')?.addEventListener('click', () => { U.insp = U.mira.uid; U.folha = 'inspecionar'; render(); });
    $.querySelectorAll('.mesa .dt').forEach(b => b.onclick = () => { const d = P.dist[+b.dataset.d];
      U.res = { titulo: d.nome, passos: [d.caido ? 'Caído: perdeu o bônus e as torres.' : 'Bônus: ' + d.bonus, `Integridade ${d.integ}/${d.integMax}.`, d.torres.length ? 'Torres: ' + d.torres.map(t => M.REGRAS.torres[t].nome).join(', ') + '.' : 'Sem torres.', P.merc === +b.dataset.d ? 'O mercador está aqui.' : ''].filter(Boolean) }; U.folha = 'relatorio'; render(); });
    $.querySelector('#mira-x')?.addEventListener('click', () => { U.mira = null; render(); });
    $.querySelector('.mesa')?.addEventListener('click', e => { if (U.mira && !e.target.closest('.vc, .reimini, .dt, .brinq')) { U.mira = null; render(); } });
    if (U.flash != null) { const el = $.querySelector(`.mesa .vc[data-v="${U.flash}"]`); if (el) el.classList.add('golpe'); U.flash = null; }
    if (U.flutua) { const f = U.flutua; U.flutua = null; const el = $.querySelector(`.mesa .vc[data-v="${f.alvo}"]`) || $.querySelector('.mesa');
      if (el && f.txt) { if (window.FX) fxImpacto(f, el); else { const n = document.createElement('span'); n.className = 'flut ' + f.cls; n.textContent = f.txt; el.appendChild(n); setTimeout(() => n.remove(), 1400); } } }
    // brinquedos da mesa (só enfeite, como os cantos do tabuleiro do Hearthstone): o sino e o braseiro
    $.querySelector('#sino')?.addEventListener('click', e => { const b = e.currentTarget, im = b.querySelector('img'); U.sinoN = (U.sinoN || 0) + 1;
      if (U.sinoN === 6) { Som.toca('quebra'); im.src = 'img/playmat/brinquedo_sino_rachado.webp'; return; } if (U.sinoN > 6) return;
      Som.toca('sino'); im.src = 'img/playmat/brinquedo_sino_balancando.webp'; b.classList.remove('balanca'); void b.offsetWidth; b.classList.add('balanca');
      setTimeout(() => { if (U.sinoN < 6) im.src = 'img/playmat/brinquedo_sino_parado.webp'; }, 900); });
    $.querySelector('#corvo')?.addEventListener('click', e => { const b = e.currentTarget, im = b.querySelector('img'); if (b.classList.contains('voa')) return;
      Som.toca('brasa'); im.src = 'img/playmat/brinquedo_corvo_voando.webp'; b.classList.add('voa');
      setTimeout(() => { b.classList.remove('voa'); im.src = 'img/playmat/brinquedo_corvo_pousado.webp'; }, 3200); });
    $.querySelector('#braseiro')?.addEventListener('click', e => { const b = e.currentTarget, im = b.querySelector('img'); U.brasaN = (U.brasaN || 0) + 1; Som.toca('brasa');
      if (!b.classList.contains('apagado')) { im.src = 'img/playmat/brinquedo_braseiro_faiscando.webp'; setTimeout(() => { if (!b.classList.contains('apagado')) im.src = 'img/playmat/brinquedo_braseiro_aceso.webp'; }, 700); }
      for (let i = 0; i < 7; i++) { const f = document.createElement('i'); f.className = 'faisca'; f.style.setProperty('--dx', `${(Math.random() - .5) * 60}px`); f.style.setProperty('--dy', `${-30 - Math.random() * 50}px`); f.style.animationDelay = `${i * 30}ms`; b.appendChild(f); setTimeout(() => f.remove(), 900); }
      if (U.brasaN % 8 === 0) { b.classList.add('apagado'); im.src = 'img/playmat/brinquedo_braseiro_apagado.webp'; setTimeout(() => { b.classList.remove('apagado'); im.src = 'img/playmat/brinquedo_braseiro_aceso.webp'; }, 4000); } });
    $.querySelector('#som')?.addEventListener('click', () => { Som.alterna(); render(); });
    const veu = $.querySelector('.veu'); if (veu) { veu.onclick = e => { if (e.target === veu && !['fim', 'recompensa', 'bau', 'loja', 'audiencia'].includes(U.folha)) fechar(); }; ligarFolha(); if (['fim', 'recompensa', 'bau', 'loja'].includes(U.folha)) botaoNoTopo(veu.querySelector('.folha')); }
  }
  function fechar() { U.folha = null; U.sel = null; U.rasc = null; U.res = null; render(); }

  function avancar() {
    if (P.fim) return;
    if (P.fase === 'crescimento' && !P.rodadaF.cresceu) { U.folha = 'crescimento'; return render(); }
    if (P.fase === 'reabastecer') { if (P.ritmo) { M.reabastecer(P, []); return render(); } U.folha = 'reabastecer'; U.reab = []; return render(); }
    const antes = P.fase, pas = M.avancar(P);
    if (antes === 'rapidas') { U.res = { titulo: 'Invasão', passos: pas.map(p => p.txt) }; U.folha = 'relatorio'; }
    else if (antes === 'mercado') {
      if (P.ritmo && P.fase === 'reabastecer') { const n0 = P.log.length; M.reabastecer(P, []); pas.push(...P.log.slice(n0).filter(l => l.tipo === 'tempo').map(l => ({ txt: l.txt }))); }
      U.res = { titulo: 'Tempo', passos: pas.map(p => p.txt) }; U.folha = 'relatorio'; }
    else if (P.fase === 'mercado') U.folha = 'mercado';
    if (P.fim) U.folha = 'fim';
    render();
  }

