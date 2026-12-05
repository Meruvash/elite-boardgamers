// Arcvalion, tela do jogo: a Descida: mapa, salas, Oficina, Mascate, prêmios e fim.
// Parte do código que antes ficava dentro do index.html (organização do código, decisão do autor, 05/12/2026).
// Os arquivos tela_*.js são scripts comuns carregados em ordem: o que é declarado no topo de um vale para os outros.
  // ---------- A Descida (mapa que desce, salas, chefes, prêmios) ----------
  const ICO_NO = { luta: 'ataque', elite: 'fortificacao', mascate: 'credito', santuario: 'esperanca', bau: 'facanha', evento: 'olhar', chefe: 'reves' };
  const RAR_NOME = { comum: 'Comum', incomum: 'Incomum', rara: 'Rara' };
  const dInst = (c, k) => ({ id: c.id, mel: c.mel, uid: 5000 + k });
  function dBarra() { return `<div class="jbar"><span data-g="vida">${IC('vida')}${DR.vida}/${DR.vidaMax}</span><span data-g="credito">${IC('credito')}${DR.credito}</span><span data-g="oleo" class="${DR.oleo ? '' : 'sem-oleo'}" title="Óleo da lanterna">${IC('oleo')}${DR.oleo}</span><span data-g="aliados" title="Aliados">${IC('aliado')}${DR.aliados}</span><button class="dbar-baralho" id="d-baralho">${IC('carta')}${DR.baralho.length} cartas</button><button class="ver-explica dbar-exp">O que é?</button></div>${mpBarra()}${melsBarra()}${moedasBarra()}`; }
  // as matérias-primas das Casas: a barra inteira é o botão da Oficina do Arauto
  function mpBarra() { const m = DS.mpDe(DR), pode = DS.OFICINA.some(o => DS.ofiPode(DR, o)); return `<button class="mpbar ${pode ? 'pode' : ''}" data-g="materias" id="d-oficina" aria-label="Oficina do Arauto: gastar matérias-primas">${DS.MP_ORDEM.map(k => `<span class="${m[k] ? '' : 'zero'}" title="${DS.MP[k].nome}">${IC(k)}${m[k]}</span>`).join('')}<b>Oficina ›</b></button>`; }
  function mpHTML(g) { const ks = DS.MP_ORDEM.filter(k => g && g[k]); return ks.length ? `<p class="sub mp-g"><b>Das Casas:</b> ${ks.map(k => `<span>${IC(k)}+${g[k]} ${DS.MP[k].nome}</span>`).join('')}</p>` : ''; }
  function oficinaHTML() {
    const m = DS.mpDe(DR), sel = DU.ofi && DS.OFICINA.find(o => o.id === DU.ofi);
    if (sel) { const ks = new Set(DS.ofiCartas(DR, sel).map(x => x.k)); return `<h1>${esc(sel.nome)}</h1>${dBarra()}<p class="sub">${esc(sel.txt)} Custa ${DS.ofiCusto(DR, sel)} de ${DS.MP[sel.mp].nome}. <b>Em qual carta?</b> Cada carta só pode ser forjada uma vez.</p><div class="colecao">${DR.baralho.map((c, k) => ks.has(k) ? cartaHTML(dInst(c, k), '', `data-oficarta="${k}"`) : '').join('')}</div><div class="acoesf fixa"><button class="btn sec" id="d-ofi-cancela">Voltar</button></div>`; }
    const loja = DR.no && DR.no.loja;
    return `<h1>Oficina do Arauto</h1>${dBarra()}<p class="sub lore">O que as seis Casas de Valderren produzem, você junta pelo caminho e gasta aqui. Tudo o que fizer vale até o fim da Descida. O que você ganha também soma no Favor das Casas, para sempre, mesmo que gaste aqui.</p>
      ${DS.MP_ORDEM.map(k => { const obras = DS.OFICINA.filter(o => o.mp === k); return `<section class="ofi-mp"><header><img class="ofi-br" src="img/brasoes/brasao_${DS.MP[k].casa.toLowerCase()}.png" alt=""><div><b>${IC(k)} ${DS.MP[k].nome}: ${m[k]}</b><small>Casa ${DS.MP[k].casa}. Vem de: ${esc(DS.MP[k].fonte)}</small></div></header>
        ${obras.map(o => { const c = DS.ofiCusto(DR, o), ok = DS.ofiPode(DR, o), feito = o.max && DR.ofi && DR.ofi[o.id] >= o.max; return `<button class="ofi-op ${ok ? '' : 'nao'}" data-ofi="${o.id}" ${ok ? '' : 'disabled'}><span><b>${esc(o.nome)}</b><small>${esc(o.txt)}${o.max ? ` (${(DR.ofi && DR.ofi[o.id]) || 0} de ${o.max})` : ''}</small></span><i>${feito ? 'feito' : `${IC(k)}${c}`}</i></button>`; }).join('')}</section>`; }).join('')}
      ${loja ? `<section class="ofi-mp"><header><div><b>Câmbio do Mascate</b><small>${DS.MP_GANHO.cambio} de Crédito por 1 matéria-prima. Você tem ${DR.credito} de Crédito.</small></div></header><div class="ofi-cambio">${DS.MP_ORDEM.map(k => `<button data-cambio="${k}" ${DR.credito < DS.cambioPreco(DR, k) ? 'disabled' : ''}>${IC(k)}<small>${DS.MP[k].nome}${DS.cambioPreco(DR, k) < DS.MP_GANHO.cambio ? ` · ${DS.cambioPreco(DR, k)}` : ''}</small></button>`).join('')}</div></section>` : `<p class="sub">No Mascate dá para trocar ${DS.MP_GANHO.cambio} de Crédito por 1 matéria-prima à escolha.</p>`}
      <div class="acoesf fixa"><button class="btn sec" id="d-voltar">Voltar</button></div>`;
  }
  function melsBarra() { const ids = Object.keys(DR.mels || {}); return ids.length ? `<div class="jbar2 mels-b">Melhorias: ${ids.map(id => `<span class="mb ${DS.MEL[id].rara ? 'rara' : ['', 'bronze', 'prata', 'ouro'][DR.mels[id]]}" title="${esc(DS.MEL[id].nome)}: ${esc(DS.melTexto(id, DR.mels[id]))}"><img src="img/melhorias/${id}.webp" alt=""></span>`).join('')} <small>(veja no baralho)</small></div>` : ''; }
  // o que esta Descida já rendeu para o Acampamento (fica com você mesmo se cair)
  function moedasBarra() { const g = DR.ganhos || {}; return `<div class="jbar2" data-g="moedas" title="Vai para o Acampamento, mesmo se você cair">Para o Acampamento: <span><i class="mo pedra"></i>${g.pedras || 0} Pedras</span><span><i class="mo chave"></i>${g.chaves || 0} Chaves</span><span><i class="mo cinza"></i>${g.cinza || 0} Cinza</span></div>`; }
  const NOME_MOEDA = { pedras: ['Pedra da Névoa', 'Pedras da Névoa'], chaves: ['Chave de Ferro', 'Chaves de Ferro'], cinza: ['Cinza Fria', 'Cinza Fria'] };
  function moedasTxt(m) { if (!m) return ''; const p = ['pedras', 'chaves', 'cinza'].filter(k => m[k]).map(k => `<span class="mg"><i class="mo ${k === 'pedras' ? 'pedra' : k === 'chaves' ? 'chave' : 'cinza'}"></i><b>+${m[k]}</b> ${NOME_MOEDA[k][m[k] === 1 ? 0 : 1]}</span>`); return p.length ? `<p class="sub moedas-ganho">Para o Acampamento: ${p.join(' ')}</p>` : ''; }
  function escolherCartaDoBaralho(attr, filtro = () => true) { return `<div class="colecao">${DR.baralho.map((c, k) => filtro(c) ? cartaHTML(dInst(c, k), '', `${attr}="${k}"`) : '').join('')}</div>`; }
  function descidaTela() {
    const t = DU.tela; let h = '';
    if (t === 'prof') {
      const pf = DS.PROF[DR.prof];
      h = `<div class="prof-cap">Profundeza ${DR.prof + 1} de ${DS.PROF.length}${DR.densidade ? ` · ${esc(LG.DENSIDADE[DR.densidade].nome)}` : ''}</div>${DR.prof === 0 && DR.herdada ? `<p class="sub" style="color:#8fffd6">Carta herdada: <b>${esc(C[DR.herdada].nome)}</b> já está no seu baralho.</p>` : ''}<h1>${esc(pf.nome)}</h1>${DR.prof === 0 ? `<p class="sub lore dil-txt">${esc(DS.aberturaDescida(DR))}</p>` : ''}<p class="sub lore${DR.prof === 0 ? '' : ' dil-txt'}">${esc(DS.aberturaAndar(DR))}</p>
        <div class="chefe-teaser"><b>No fundo, à sua espera:</b> ${esc(DS.chefeDe(DR).nome)}<small>${esc(DS.chefeDe(DR).habil)}${DS.chefeDe(DR).pal ? '' : ' Só cai pela Espada: não ouve, não negocia.'}${DR.prof === DS.PROF.length - 1 && DR.chefes && DR.chefes[DR.prof] ? ' E, depois dele, o Rei-Cinza.' : ''}</small>${DS.eliteDe(DR) ? `<small><b>Nas salas de elite:</b> ${esc(DS.eliteDe(DR).nome)}. ${esc(DS.eliteDe(DR).habil)}</small>` : ''}</div>${dBarra()}
        <div class="acoesf fixa"><button class="btn" id="d-descer">Descer</button></div>`;
    } else if (t === 'mapa') h = mapaHTML();
    else if (t === 'no') h = noHTML();
    else if (t === 'premio') h = premioHTML();
    else if (t === 'oficina') h = oficinaHTML();
    else if (t === 'baralho') h = `<h1>Seu baralho</h1>${dBarra()}<p class="sub">${DR.baralho.length} cartas. Elas ficam com você a Descida inteira; o Mascate e alguns eventos deixam tirar uma.</p>${minhasMelsHTML()}${escolherCartaDoBaralho('data-dver')}<div class="acoesf fixa"><button class="btn" id="d-voltar">Voltar</button></div>`;
    else if (t === 'final') {
      const v = DR.fim === 'vitoria';
      h = `<img class="fimimg" style="margin:0 0 10px;width:100%;border-radius:12px" src="img/mesa/${v ? 'vitoria' : 'derrota'}_larga.webp" alt=""><h1 style="color:${v ? '#8fffd6' : '#ff8a6a'}">${v ? 'A Névoa recua' : 'A Névoa venceu'}</h1>
        <p class="sub lore">${v ? esc(DS.PROF[DS.PROF.length - 1].chefe.vitoria) : `Você caiu ${esc(DS.PROF[DR.prof].nome.replace(/^(Os|As|O|A) /, (m, a) => ({ O: 'no ', A: 'na ', Os: 'nos ', As: 'nas ' })[a]).replace(/^(?!no |na |nos |nas )/, 'em '))}. Outro mercador terá de descer.`}</p>
        <div class="hist">${DR.historico.map(x => `<div>${esc(DS.PROF[x.prof].nome)} · andar ${x.andar + 1} · ${esc(DS.NO[x.tipo].nome)}: ${x.resultado === 'vitoria' ? 'vitória' : 'derrota'} em ${x.turnos} turnos</div>`).join('')}</div>
        <div class="mini-stats" style="margin-top:8px"><div>Lutas vencidas: ${DR.lutas}</div><div>Cartas no baralho: ${DR.baralho.length}</div></div>
        ${(() => { const L = LG.carregar(), m = LG.entregar(L, DR), p = m.por, nomes = { tentativa: 'Por descer', vultos: 'Vultos vencidos', lutas: 'Lutas', elites: 'Elites', chefes: 'Chefes', fendas: 'Fendas', desvendar: 'Névoa desvendada', fim: 'Descida completa' };
          return `<div class="lg-ganho"><h2>${v ? 'Você volta com' : 'Mesmo caindo, você leva'} <b>${m.total}</b> Memórias</h2>
            <div class="aud-conta">${Object.keys(p).filter(k => p[k]).map(k => `<div><span>${nomes[k]}</span><b>+${p[k]}</b></div>`).join('')}${m.mult > 1 ? `<div><span>Densidade da Névoa</span><b>×${m.mult}</b></div>` : ''}<div class="tot"><span>Agora você tem</span><b>${L.memorias}</b></div></div>
            ${m.moedas && (m.moedas.chaves || m.moedas.pedras || m.moedas.cinza) ? `<p class="sub lg-moedas-ganho">E também: ${[m.moedas.chaves ? `<b>+${m.moedas.chaves}</b> ${m.moedas.chaves === 1 ? 'Chave' : 'Chaves'}` : '', m.moedas.pedras ? `<b>+${m.moedas.pedras}</b> Pedras` : '', m.moedas.cinza ? `<b>+${m.moedas.cinza}</b> Cinza Fria` : ''].filter(Boolean).join(' · ')}</p>` : ''}
            ${(m.lembNovas || []).map(id => `<p class="sub lg-novo">Lembrança nova: <b>${esc(LG.NOMES[id])}</b>. Leve-a na próxima Descida.</p>`).join('')}
            ${(m.profecias || []).map(pf => `<p class="sub lg-novo">Profecia cumprida: <b>${esc(pf.texto)}</b>.</p>`).join('')}
            ${m.favorGanho && Object.keys(m.favorGanho).length ? `<p class="sub lg-moedas-ganho">Favor das Casas: ${DS.MP_ORDEM.filter(k => m.favorGanho[k]).map(k => `${IC(k)}<b>+${m.favorGanho[k]}</b>`).join(' ')}</p>` : ''}
            ${(m.favorNovos || []).map(f => `<p class="sub lg-novo fv-novo"><img class="fv-br" src="img/brasoes/brasao_${f.casa.toLowerCase()}.png" alt="">Favor da Casa ${esc(f.casa)}, degrau ${f.nivel}: <b>${esc(f.texto)}</b></p>`).join('')}
            <p class="sub">Gaste no Acampamento para voltar mais forte.</p></div>`; })()}
        <div class="acoesf fixa"><button class="btn sec" id="d-acamp">Acampamento</button><button class="btn" id="d-nova">Nova Descida</button></div>`;
    }
    const av = t !== 'final' && DR.avisos && DR.avisos[0];
    if (av) h += `<div class="veu ajuda dil-veu"><div class="folha" role="alertdialog" aria-label="Consequência"><div class="dil-local">Consequência · ${esc(av.titulo || '')}</div><p class="sub lore dil-txt">${esc(av.txt)}</p>${av.ef ? `<p class="dil-custo">${esc(av.ef)}</p>` : ''}<div class="acoesf fixa"><button class="btn" id="d-aviso-ok">Seguir</button></div></div></div>`;
    $.innerHTML = `<div class="jt descida ${t === 'prof' ? 'prof' + DR.prof : t === 'mapa' ? 'corte' : 'fundo'}" ${t === 'mapa' ? `style="--corte:url(img/nevoa/${CORTE[DR.prof] || CORTE[0]}.webp)"` : ''}>${h}</div>`;
    ligarDescida(); botaoNoTopo($.querySelector('.jt'));
    if (t === 'mapa') { const el = $.querySelector('.dl.aqui'); if (el) el.scrollIntoView({ block: 'center' }); }
  }
  // a Descida pela Névoa: lajes em grade; a lanterna revela as vizinhas como rastros; o que foi revelado fica revelado
  function mapaHTML() {
    const pode = new Set(DS.opcoesDoMapa(DR).map(o => `${o.a}:${o.i}`)), pf = DS.PROF[DR.prof], O = DS.OLEO;
    const pct = Math.round(DS.desvendado(DR) * 100);
    const laje = (s, a, i) => {
      const v = DS.vista(DR, a, i), k = `${a}:${i}`, aqui = DR.pos.a === a && DR.pos.i === i, ok = pode.has(k);
      if (v === 'rocha') return `<div class="dl rocha"></div>`;
      let miolo = '', rot = '', fundo = `img/nevoa/laje_nevoa_${(a * 3 + i) % 3 + 1}.webp`;
      if (v === 'revelada') { rot = s.sub ? 'Subchefe' : DS.NO[s.tipo].nome; fundo = `img/nevoa/${SALA_IMG[s.tipo] || 'sala_corredor'}.webp`; }
      else if (v === 'rastro' || v === 'visto') { const tp = s.tipo === 'fenda' ? 'corredor' : s.tipo; miolo = icSala(tp, 'rs'); rot = s.sub ? 'Subchefe' : DS.NO[tp].nome; }
      return `<button class="dl ${v} t-${v === 'revelada' ? s.tipo : 'x'} ${s.sub ? 'sub' : ''} ${s.visitada ? 'visitada' : ''} ${aqui ? 'aqui' : ''} ${ok ? 'pode' : ''}" data-sala="${k}" ${ok ? '' : 'disabled'} aria-label="${esc(rot || 'Névoa')}" style="background-image:url(${fundo})">
        ${v === 'revelada' ? '' : '<span class="nv"></span>'}${miolo}${rot ? `<small>${esc(rot)}</small>` : ''}${aqui ? '<img class="peao" src="img/nevoa/peao_lanterna.webp" alt="">' : ''}</button>`;
    };
    const linhas = DR.mapa.slice(0, DS.ANDARES - 1).map((l, a) => l.map((s, i) => laje(s, a, i)).join('')).join('');
    const ultimo = DS.ANDARES - 1, chefeRev = DR.mapa[ultimo][0].revelada, chegou = DR.pos.a === ultimo - 1;
    const chefe = `<button class="dl-chefe ${chefeRev ? 'revelada' : ''} ${chegou ? 'pode' : ''}" data-sala="${ultimo}:${DR.pos.i}" ${chegou ? '' : 'disabled'} style="background-image:url(img/nevoa/${DS.chefeDe(DR).sala || CHEFE_SALA[DR.prof] || CHEFE_SALA[0]}.webp)">
      ${chefeRev ? '' : '<span class="nv"></span><img class="brilho" src="img/nevoa/chefe_brilho.webp" alt="">'}<b>${chegou ? `Descer até ${esc(DS.chefeDe(DR).nome)}` : 'Algo espera no fundo'}</b></button>`;
    return `<h1 style="font-size:22px">${esc(pf.nome)}</h1>${dBarra()}
      <div class="dl-top"><span data-g="desvendado">Você já viu <b>${pct}%</b> do andar.${pct >= O.desvendar * 100 ? ' O chefe vai dar prêmio extra!' : ` Veja ${Math.round(O.desvendar * 100)}% e o chefe dá prêmio extra.`}</span>
        <button class="btn sec" id="d-clarear" data-g="clarear" ${DR.oleo < O.clarear ? 'disabled' : ''}>Clarear: ver as salas à frente (${O.clarear} ${IC('oleo')})</button></div>
      ${DU.msg ? `<p class="dl-msg">${esc(DU.msg)}</p>` : ''}
      <p class="dl-dica">${DR.oleo ? `Escolha um dos <b>${pode.size} caminhos</b> que brilham abaixo de você. Cada passo gasta 1 ${IC('oleo')}. Não dá para voltar.` : 'Sem Óleo: você anda no escuro, sem ver o que tem nas salas, e cada luta traz 1 onda a mais.'} <button class="dl-ajuda" id="d-ajuda" aria-label="Como funciona o mapa">? Como funciona</button></p>
      <div class="dgrade ${DR.oleo ? '' : 'escuro'}" style="--lx:${DR.pos.i};--ly:${DR.pos.a}">${linhas}${chefe}</div>
      <div class="dm-leg">${LEG_SALAS.map(([k, t]) => `<span>${icSala(k)}<b>${DS.NO[k].nome}</b> ${t}</span>`).join('')}</div>${DU.ajuda ? ajudaMapaHTML() : ''}`;
  }
  // o que cada sala dá, em poucas palavras (legenda sempre visível embaixo do mapa)
  const icSala = (k, cls = '') => RASTRO_IMG[k] ? `<img class="${cls}" src="img/nevoa/${RASTRO_IMG[k]}.webp" alt="">` : `<span class="ic-sala ${cls}">${IC('oleo')}</span>`;
  const LEG_SALAS = [['luta', 'Vultos. Ganha carta e Crédito.'], ['elite', 'Inimigo forte. Prêmio maior.'], ['bau', 'Melhoria grátis e Óleo.'], ['mascate', 'Loja: cartas, melhorias, Óleo.'], ['santuario', 'Cura ou melhoria.'], ['evento', 'Uma escolha com história.'], ['corredor', 'Sem luta: +2 de Óleo.']];
  function ajudaMapaHTML() {
    return `<div class="veu ajuda"><div class="folha" role="dialog" aria-label="Como funciona a Descida">
      <h2>Como funciona a Descida</h2>
      <p><b>O objetivo:</b> descer até o fundo da Profundeza e vencer o chefe que espera lá. São 3 Profundezas.</p>
      <p><b>Andar:</b> de cada sala saem 2 ou 3 caminhos, sempre para baixo (em frente ou na diagonal). As lajes que brilham são as que você pode escolher. Não dá para voltar nem andar de lado: pense no caminho inteiro.</p>
      <p><b>A lanterna (${IC('oleo')} Óleo):</b> cada passo gasta 1. Com Óleo, a luz mostra o que tem nas salas logo abaixo. Sem Óleo, você anda no escuro, sem ver as salas, e as lutas ficam mais difíceis (1 onda a mais). Lutas, Baús, Santuários, Passagens e o Mascate devolvem Óleo.</p>
      <p><b>Clarear (2 de Óleo):</b> a luz alcança 2 andares abaixo. Serve para planejar o caminho e é o único jeito de achar uma <b>Fenda</b>, um esconderijo dourado com carta rara.</p>
      <p><b>Desvendar:</b> cada sala que a lanterna já iluminou conta. Chegando ao chefe com ${Math.round(DS.OLEO.desvendar * 100)}% ou mais desvendado, você ganha 3 cartas raras à escolha e +6 de Crédito.</p>
      <div class="aj-leg">${LEG_SALAS.map(([k, t]) => `<div>${icSala(k)}<span><b>${DS.NO[k].nome}</b>${t}</span></div>`).join('')}
        <div><img src="img/nevoa/chefe_brilho.webp" alt=""><span><b>Chefe</b>No fundo. Vença pela Espada ou convença pela Palavra.</span></div></div>
      <p><b>Para o Acampamento:</b> lutas, baús, Elites e Fendas dão <b>Pedras da Névoa</b>; Elites e chefes dão <b>Chaves de Ferro</b>; chefes convencidos, chefes fundos e o Rei-Cinza dão <b>Cinza Fria</b>. Tudo isso fica com você mesmo se cair.</p>
      <p><b>A sua Vida passa de uma luta para a outra.</b> Cure no Santuário. Se cair, as Memórias da Descida ficam com você no Acampamento.</p>
      <div class="acoesf fixa"><button class="btn" id="d-ajuda-ok">Entendi</button></div></div></div>`;
  }
  function noHTML() {
    const n = DR.no, tipo = n.tipo, NO = DS.NO[tipo];
    let h = `<h1>${esc(n.inicioProf ? 'Na descida' : n.portaChefe ? 'Na porta do guardião' : n.sub ? 'Subchefe' : NO.nome)}</h1>${dBarra()}`;
    if (tipo === 'luta' || tipo === 'elite' || tipo === 'chefe') {
      const e = DS.encontroDe(DR), pf = DS.PROF[DR.prof];
      if (tipo === 'chefe') h += `${DS.chefeDe(DR).img ? `<img class="chefe-img" src="cartas/jogo/${DS.chefeDe(DR).img}.webp" alt="${esc(DS.chefeDe(DR).nome)}">` : ''}${DS.chefeDe(DR).img ? `<p class="sub" style="text-align:center">Vida ${DS.chefeDe(DR).vida}, Ataque ${DS.chefeDe(DR).atk}. Entra depois de ${e.ondas} ondas de Vultos.</p>` : `<div class="chefe-card"><b>${esc(DS.chefeDe(DR).nome)}</b><p class="lore">${esc(DS.chefeDe(DR).fala)}</p><small>${esc(DS.chefeDe(DR).habil)} Vida ${DS.chefeDe(DR).vida}, Ataque ${DS.chefeDe(DR).atk}. Entra depois de ${e.ondas} ondas de Vultos.</small></div>`}`;
      if (tipo === 'chefe') { const ecos = (DR.dil && DR.dil.ecos[DS.chefeDe(DR).id]) || [], md = DS.chefeTxt(DS.modsDoChefe(DR, DS.chefeDe(DR).id));
        if (ecos.length) h += `<div class="dil-ecos"><b>O que você fez chegou antes de você</b>${ecos.map(x => `<span>${esc(x)}</span>`).join('')}${md ? `<small>Nesta luta: ${esc(md)}.</small>` : '<small>Nesta luta: uma coisa pesou contra a outra.</small>'}</div>`; }
      if (tipo === 'chefe') {}
      else if (e.subchefe) h += `<img class="chefe-img" src="cartas/jogo/${e.chefe.img}.webp" alt="${esc(e.chefe.nome)}"><p class="sub lore" style="text-align:center">${esc(e.chefe.fala)}</p><p class="sub" style="text-align:center"><b>${esc(e.chefe.nome)}</b> guarda o meio da Profundeza. ${esc(e.chefe.habil)} Vida ${e.chefe.vida}, Ataque ${e.chefe.atk}. Cai pela Espada ou pela Palavra. Prêmio: carta melhor, um baú e 6 de Crédito.</p>`;
      else if (e.chefe) h += `<img class="chefe-img" src="cartas/jogo/${e.chefe.img}.webp" alt="${esc(e.chefe.nome)}"><p class="sub lore" style="text-align:center">${esc(e.chefe.fala)}</p><p class="sub" style="text-align:center">Elite: só cai pela Espada. Vida ${e.chefe.vida}, Ataque ${e.chefe.atk}. Entra depois de ${e.ondas} ondas de Vultos. Prêmio: carta melhor, um baú e 6 de Crédito.</p>`;
      else h += `<p class="sub">${tipo === 'elite' ? `Vultos fortificados (+1 Fortificação cada). ${e.ondas} ondas. Prêmio: carta melhor, um baú e 6 de Crédito.` : `${e.ondas} ondas de Vultos sobem pelo corredor rumo a Valderren. Vença todos. Prêmio: carta nova e 3 de Crédito.`}</p>`;
      if (tipo === 'chefe') h += `<p class="sub" style="text-align:center">Você desvendou <b>${n.desvendou}%</b> da profundeza${n.desvendou >= DS.OLEO.desvendar * 100 ? ': vencendo, ganha 3 cartas raras à escolha e +6 de Crédito.' : `. Com ${Math.round(DS.OLEO.desvendar * 100)}% haveria prêmio extra.`}</p>`;
      if (n.escuro) h += `<p class="sub" style="color:#ffb08a">Você chegou no escuro, sem Óleo: a Névoa aperta e vem 1 onda a mais.</p>`;
      h += `<p class="sub" style="font-size:16px">Sua Vida passa de uma luta para a outra. Cada Distrito que cai custa ${M.REGRAS.ritmo.danoQueda} de Vida.</p><div class="acoesf fixa"><button class="btn" id="d-lutar">${tipo === 'chefe' ? 'Enfrentar' : 'Lutar'}</button></div>`;
    } else if (tipo === 'evento') {
      const ev = n.evento;
      if (!n.feito && ev.dilema) h += `${dilArte(ev.id)}<div class="dil-local">${esc(ev.local || '')} · ${esc(DS.chefeDe(DR).nome)}</div><h2 style="margin-top:2px">${esc(ev.titulo)}</h2><p class="sub lore dil-txt">${esc(ev.texto)}</p>
        <div class="opc dil-op">${ev.opcoes.map((o, i) => `<button class="op" data-ev="${i}"><b>${esc(o.txt)}</b><small>${esc(DS.efTxt(o.ef || {}) || 'Nada muda agora')}</small></button>`).join('')}</div><p class="dil-aviso">Nenhuma escolha é limpa. O que você fizer aqui volta mais adiante e pesa na luta com o guardião.</p>`;
      else if (!n.feito && ev.andar) { const rm = DS.rumorDe(DR);
        h += `${evArte(ev.id)}<div class="dil-local">${esc(ev.local || '')} · ${esc(ev.lugar ? DS.PROF[DR.prof].nome : DS.chefeDe(DR).nome)}</div><h2 style="margin-top:2px">${esc(ev.titulo)}</h2><p class="sub lore dil-txt">${esc(ev.texto)}</p>${rm ? `<p class="dil-rumor"><b>Corre pelas galerias, sobre “${esc(rm.titulo)}”:</b> ${esc(rm.eco)}</p>` : ''}
        <div class="opc dil-op">${ev.opcoes.map((o, i) => `<button class="op" data-ev="${i}"><b>${esc(o.txt)}</b><small>${o.ef && o.ef.sorte ? 'Metade das vezes dá sorte.' : esc(DS.efTxt(o.ef || {}) || 'Nada muda')}</small></button>`).join('')}</div>`; }
      else if (!n.feito) h += `<h2 style="margin-top:6px">${esc(ev.titulo)}</h2><p class="sub lore">${esc(ev.texto)}</p><div class="opc">${ev.opcoes.map((o, i) => `<button class="op" data-ev="${i}"><b>${esc(o.txt)}</b></button>`).join('')}</div>`;
      else h += `${ev.dilema ? dilArte(ev.id) : ev.andar ? evArte(ev.id) : ''}<h2 style="margin-top:6px">${esc(ev.titulo)}</h2>${ev.dilema && n.res ? `<p class="sub lore dil-txt">${esc(n.res)}</p><p class="dil-aviso">${n.volta ? 'Isto ainda não acabou.' : 'Está feito.'}</p>${mpHTML(n.mp)}` : n.res ? `<p class="sub lore dil-txt">${esc(n.res)}</p>` : ''}${pendHTML(n.pend)}${pendAberto(n.pend) ? '' : '<div class="acoesf fixa"><button class="btn" id="d-seguir">Seguir</button></div>'}`;
    } else if (tipo === 'mascate') {
      const L = n.loja, sel = DU.lsel;
      h += `<p class="sub lore">Um mascate de capuz arma a banca num nicho da parede. “Moedas valem mais aqui embaixo, viajante.”</p>
        <div class="rot"><span>Cartas</span></div><div class="colecao" style="grid-template-columns:repeat(3,minmax(0,1fr))">${L.cartas.map((id, i) => `<div class="lcarta">${cartaHTML({ id, mel: { sup: null, inf: null }, uid: 6000 + i }, sel && sel.id === id ? 'on' : '', `data-dlc="${id}"`, 'jogo')}<span class="rar ${DS.raridade(id)}">${RAR_NOME[DS.raridade(id)]} · ${IC("credito")}${DS.precoCarta(id)}</span></div>`).join('') || '<small>Esgotado.</small>'}</div>
        ${DU.lespOk && DU.lesp ? `<div class="rot"><span>${esc(M.MEL[DU.lesp].nome)}: em qual carta?</span></div>${escolherCartaDoBaralho('data-dlespc', c => !c.mel[M.MEL[DU.lesp].enc])}<div class="acoesf"><button class="btn sec" id="l-espvolta">Voltar</button></div>` : (L.mel || []).length ? `<div class="rot"><span>Espólios para encaixar numa carta: toque 2×</span></div><div class="mels-op">${L.mel.map(id => melHTML({ esp: id }, `data-dlesp="${id}"`, (DU.lesp === id ? 'on ' : '') + (DR.credito < DS.precoEsp(id) ? 'caro' : ''), `<i class="melp-preco">${IC('credito')}${DS.precoEsp(id)}${DU.lesp === id ? (DR.credito < DS.precoEsp(id) ? ' · falta Crédito' : ' · toque de novo') : ''}</i>`)).join('')}</div>` : ''}
        <div class="rot"><span>Melhorias: toque 2× para comprar</span></div><div class="mels-op">${(L.mels || []).map((o, i) => o.vendida ? '' : melHTML(o, `data-dlmel="${i}" ${DR.credito < DS.melPreco(o.id, o.nv) ? 'data-caro="1"' : ''}`, (DU.lmel === i ? 'on ' : '') + (DR.credito < DS.melPreco(o.id, o.nv) ? 'caro' : ''), `<i class="melp-preco">${IC('credito')}${DS.melPreco(o.id, o.nv)}${DU.lmel === i ? (DR.credito < DS.melPreco(o.id, o.nv) ? ' · falta Crédito' : ' · toque de novo') : ''}</i>`)).join('') || '<small>Esgotado.</small>'}</div>
        <div class="acoesf"><button class="btn sec" id="d-lcura" ${L.curou || DR.credito < 4 || DR.vida >= DR.vidaMax ? 'disabled' : ''}>${L.curou ? 'Curativo vendido' : '+5 de Vida por 4 Crédito'}</button><button class="btn sec" id="d-lrem" ${L.removeu || DR.credito < 4 ? 'disabled' : ''}>Tirar 1 carta do baralho por 4 Crédito</button><button class="btn sec" id="d-loleo" ${L.oleo || DR.credito < DS.OLEO.mascatePreco || DR.oleo >= DR.oleoMax ? 'disabled' : ''}>${L.oleo ? 'Óleo vendido' : `+${DS.OLEO.mascateQtd} Óleo por ${DS.OLEO.mascatePreco} Crédito`}</button></div>`;
      if (sel && sel.tipo === 'carta') { const c = C[sel.id]; h += `<p style="font-size:16px"><b>${esc(c.nome)}</b>: ${semTag(M.TEXTO_NOVO[sel.id] || c.ef)}</p><div class="acoesf"><button class="btn" id="d-lcomprar" ${DR.credito < DS.precoCarta(sel.id) ? 'disabled' : ''}>Comprar por ${DS.precoCarta(sel.id)} Crédito</button></div>`; }
      if (sel && sel.tipo === 'mel') { const m = M.MEL[sel.id]; h += `<p style="font-size:16px"><b>${esc(m.nome)}</b> · ${m.custo}: ${esc(m.texto)}</p>${DR.credito < m.custo ? '<p class="sub">Crédito insuficiente.</p>' : `<div class="rot"><span>Em qual carta?</span></div>${escolherCartaDoBaralho('data-dlenc', c => !c.mel[m.enc])}`}`; }
      if (sel && sel.tipo === 'remover') h += `<div class="rot"><span>Qual carta sai?</span></div>${escolherCartaDoBaralho('data-dlrem')}`;
      h += '<div class="acoesf fixa"><button class="btn" id="d-seguir">Voltar ao mapa</button></div>';
    } else if (tipo === 'santuario') {
      if (!n.feito) h += `<p class="sub lore">Uma fonte de água limpa, a única que você viu aqui embaixo. Alguém entalhou uma bigorna ao lado.</p>${mpHTML(n.mp)}
        <div class="opc"><button class="op" id="d-descansar"><b>Descansar: +4 de Vida</b><small>Você tem ${DR.vida} de ${DR.vidaMax}.</small></button><button class="op" id="d-forjar"><b>Forjar: 1 melhoria de graça</b><small>Escolha 1 de 3. Vale em todas as lutas.</small></button><button class="op" id="d-reabastecer"><b>Reabastecer a lanterna: +${DS.OLEO.santuario} de Óleo</b><small>Você tem ${DR.oleo} de ${DR.oleoMax}.</small></button></div>`;
      else h += pendHTML(n.pend) + (pendAberto(n.pend) ? '' : '<div class="acoesf fixa"><button class="btn" id="d-seguir">Seguir</button></div>');
    } else if (tipo === 'fenda') {
      if (!n.pend) n.pend = { mel: n.premio.mel, esp2: n.premio.esp, ganhou: n.fendaCarta };
      h += `<p class="sub lore">Atrás da rachadura, um esconderijo que alguém usou há muito tempo. Moedas, uma carta guardada e um Espólio antigo.</p><p class="sub">+3 de Crédito.</p>${mpHTML(n.mp)}${moedasTxt(n.moedas)}${pendHTML(n.pend)}${pendAberto(n.pend) ? '<div class="acoesf fixa"><button class="btn sec" id="d-seguir">Deixar o Espólio</button></div>' : '<div class="acoesf fixa"><button class="btn" id="d-seguir">Seguir</button></div>'}`;
    } else if (tipo === 'bau') {
      if (!n.pend) n.pend = { mel: n.premio.mel, esp2: n.premio.esp };
      h += `<p class="sub lore">Um baú de ferro, frio como a Névoa. A fechadura cede.</p>${n.oleo ? `<p class="sub">Dentro, um frasco: +${n.oleo} de Óleo.</p>` : ''}${mpHTML(n.mp)}${moedasTxt(n.moedas)}${pendHTML(n.pend)}${pendAberto(n.pend) ? '<div class="acoesf fixa"><button class="btn sec" id="d-seguir">Deixar o baú</button></div>' : '<div class="acoesf fixa"><button class="btn" id="d-seguir">Seguir</button></div>'}`;
    }
    return h;
  }
  // pendências: escolher melhoria e carta onde encaixar, escolher carta nova, tirar carta
  function pendAberto(p) { return p && ((p.mel && !p.melFeito) || (p.cartas && !p.cartaFeita) || (p.troca && !p.trocaFeita) || (p.remover && !p.removeu)); }
  // painel de uma melhoria nova: nome, nível (cor), o que faz em uma frase e, se for subir, de onde para onde
  function melHTML(o, attr, cls = '', extra = '') {
    if (o.esp) { const e = M.MEL[o.esp]; return `<button class="melp esp ${cls}" ${attr}><span class="melp-n">${e.tipo === 'Preceito' ? 'Preceito' : 'Espólio'}</span>${!e.arte ? `<span class="melp-ic">${IC('facanha')}</span>` : `<img class="melp-esp" src="cartas/mao/${o.esp}_frente.webp" alt="">`}<b>${esc(e.nome)}</b><small>${esc(e.texto)}</small><em>Encaixa em 1 carta</em>${extra}</button>`; }
    const m = DS.MEL[o.id], tem = (DR.mels && DR.mels[o.id]) || 0, tier = m.rara ? 'rara' : ['', 'bronze', 'prata', 'ouro'][o.nv];
    return `<button class="melp ${tier} ${cls}" ${attr}><span class="melp-n">${DS.melRotulo(o.id, o.nv)}</span><span class="melp-arte"><img src="img/melhorias/${o.id}.webp" alt=""><img src="img/melhorias/moldura_${tier}.webp" alt=""></span><b>${esc(m.nome)}</b><small>${esc(DS.melTexto(o.id, o.nv))}</small>${tem && !m.rara ? `<em>Sobe de ${DS.NIVEL_NOME[tem]} para ${DS.NIVEL_NOME[o.nv]}</em>` : ''}${extra}</button>`;
  }
  function minhasMelsHTML() {
    const ids = Object.keys(DR.mels || {}); if (!ids.length) return '';
    return `<div class="rot"><span>Suas melhorias (valem em todas as lutas)</span></div><div class="mels-lista">${ids.map(id => melHTML({ id, nv: DR.mels[id] }, 'disabled', 'tenho')).join('')}</div>`;
  }
  function pendHTML(p) {
    if (!p) return '';
    if (p.melFeito && p.esp2 && p.esp2.length) { p.mel = p.esp2; p.esp2 = null; p.melFeito = false; DU.pmel = null; DU.pesp = null; }  // depois da melhoria, o Espólio do baú
    let h = '';
    if (p.ganhou) h += `<p class="sub">Ganhou <b>${esc(C[p.ganhou].nome)}</b> (rara).</p>`;
    if (p.mel && !p.melFeito && DU.pesp) { const e = M.MEL[DU.pesp];
      h += `<div class="rot"><span>${esc(e.nome)}: em qual carta?</span></div><p class="sub" style="font-size:16px;margin:0 0 4px">${esc(e.texto)} Fica na carta até o fim da Descida.</p>${escolherCartaDoBaralho('data-pesp', c => !c.mel[e.enc])}<div class="acoesf fixa"><button class="btn sec" id="p-espvolta">Voltar</button></div>`; }
    else if (p.mel && !p.melFeito) {
      h += (p.mel[0] && p.mel[0].esp ? `<div class="rot"><span>Escolha 1 Espólio: toque 2× no que você quer</span></div><p class="sub" style="font-size:16px;margin:0 0 4px">O Espólio se encaixa em UMA carta e muda o jeito de ela jogar.</p>` : `<div class="rot"><span>Escolha 1 melhoria: toque 2× na que você quer</span></div><p class="sub" style="font-size:16px;margin:0 0 4px">Vale em todas as lutas desta Descida. Pegar a mesma de novo sobe o nível: Bronze, Prata, Ouro.</p>`) + `<div class="mels-op">${p.mel.map((o, i) => melHTML(o, `data-pmel="${i}"`, DU.pmel === i ? 'on' : '', DU.pmel === i ? '<i class="melp-ok">Toque de novo para levar</i>' : '')).join('')}</div>`;
      h += `<div class="acoesf"><button class="btn sec" id="p-melpular">${p.mel[0] && p.mel[0].esp ? 'Não quero Espólio' : 'Pular melhoria'}</button></div>`; }
    if (p.cartas && !p.cartaFeita) h += `<div class="rot"><span>Carta nova: toque 2× na que você quer</span></div><div class="colecao" style="grid-template-columns:repeat(3,minmax(0,1fr))">${p.cartas.map((id, i) => `<div class="lcarta">${cartaHTML({ id, mel: { sup: null, inf: null }, uid: 7000 + i }, DU.pcarta === id ? 'on armada' : '', `data-pcarta="${id}"`, 'jogo')}<span class="rar ${DS.raridade(id)}">${DU.pcarta === id ? 'Toque de novo para levar' : RAR_NOME[DS.raridade(id)]}</span></div>`).join('')}</div>
      ${DU.pcarta ? `<p style="font-size:18px;line-height:1.35;margin:4px 0"><b>${esc(C[DU.pcarta].nome)}</b> (${C[DU.pcarta].custo} ⚡): ${semTag(M.TEXTO_NOVO[DU.pcarta] || C[DU.pcarta].ef)}</p>` : ''}<div class="acoesf"><button class="btn sec" id="p-pular">Não quero carta nova</button></div>`;
    if (p.troca && !p.trocaFeita) h += `<div class="troca-tit"><b>${esc(C[p.troca].nome)}</b> entrou no baralho. Quer tirar uma antiga no lugar? Toque 2× na que sai.</div>
      <div class="colecao">${DR.baralho.map((c, k) => k === DR.baralho.length - 1 ? '' : cartaHTML(dInst(c, k), DU.ptroca === k ? 'on armada sai' : '', `data-ptroca="${k}"`)).join('')}</div>
      <div class="acoesf fixa"><button class="btn" id="p-manter">Manter as duas (${DR.baralho.length} cartas)</button></div>`;
    if (p.remover && !p.removeu) h += `<div class="rot"><span>Qual carta sai do baralho?</span></div>${escolherCartaDoBaralho('data-prem')}<div class="acoesf"><button class="btn sec" id="p-naorem">Não tirar</button></div>`;
    return h;
  }
  function premioHTML() {
    const n = DR.no, p = n.premio, pf = DS.PROF[DR.prof];
    if (!n.pend) { n.pend = { cartas: p.cartas }; if (p.baus) n.pend.baus = p.baus; }
    if (n.pend.cartaFeita && n.pend.baus && !n.pend.mel) { n.pend.mel = DS_bau(p.raro); n.pend.baus--; }
    let h = `<h1>${n.tipo === 'chefe' ? (p.convertido ? 'O guardião passou para o seu lado' : 'O guardião caiu') : 'Vitória'}</h1>${dBarra()}`;
    if (n.tipo === 'chefe') h += p.convertido ? `<p class="sub lore">${esc((window.AUDIENCIA.ROTEIRO[p.convertido] || {}).conversao || '')}</p><p class="sub" style="color:#8fffd6"><b>Novo Aliado.</b> ${esc(p.poder || '')}</p><p class="sub">Vida restaurada por completo.</p>` : `<p class="sub lore">${esc(DS.chefeDe(DR).vitoria)}</p>${DS.fechoAndar(DR) ? `<p class="sub lore dil-txt">${esc(DS.fechoAndar(DR))}</p>` : ''}<p class="sub">Vida restaurada por completo.</p>`;
    h += `<p class="sub">+${p.credito} de Crédito${p.oleo ? ` · +${p.oleo} de Óleo` : ''}.</p>${mpHTML(p.mp)}${moedasTxt(p.moedas)}${p.desvendou ? `<p class="sub" style="color:#8fffd6">Você desvendou ${p.desvendou}% da profundeza: as cartas são todas raras e +6 de Crédito.</p>` : ''}${pendHTML(n.pend)}`;
    if (!pendAberto(n.pend) && !(n.pend.baus > 0)) h += `<div class="acoesf fixa"><button class="btn" id="d-seguir">${n.tipo === 'chefe' ? (DR.prof === DS.PROF.length - 1 ? 'Ver o fim' : 'Descer mais') : 'Voltar ao mapa'}</button></div>`;
    return h;
  }
  function DS_bau(raro) { return DS.oferecerBau(DR, 3, raro ? 1 : 0); const pool = [], out = []; while (false) out.push(0); return out; }
  function ligarDescida() {
    const q = s => $.querySelector(s), qa = s => $.querySelectorAll(s), n = DR.no;
    q('#d-descer')?.addEventListener('click', () => { let viu = false; try { viu = !!localStorage.getItem('arc_ajuda_mapa'); } catch (e) {} DU = DR.no ? { tela: 'no' } : { tela: 'mapa', ajuda: !viu }; render(); });
    q('#d-aviso-ok')?.addEventListener('click', () => { DR.avisos.shift(); Som.toca('clique'); render(); });
    q('#d-baralho')?.addEventListener('click', () => { DU.volta = DU.tela; DU.tela = 'baralho'; render(); });
    q('#d-oficina')?.addEventListener('click', () => { if (DU.tela === 'oficina') return; DU.volta = DU.tela; DU.tela = 'oficina'; DU.ofi = null; Som.toca('clique'); render(); });
    q('#d-ofi-cancela')?.addEventListener('click', () => { DU.ofi = null; render(); });
    qa('[data-ofi]').forEach(b => b.onclick = () => { const o = DS.OFICINA.find(x => x.id === b.dataset.ofi); if (!o) return; if (o.carta) { DU.ofi = o.id; Som.toca('sel'); } else if (DS.oficina(DR, o.id)) Som.toca('acordo'); render(); });
    qa('[data-oficarta]').forEach(b => b.onclick = () => { if (DS.oficina(DR, DU.ofi, +b.dataset.oficarta)) Som.toca('acordo'); DU.ofi = null; render(); });
    qa('[data-cambio]').forEach(b => b.onclick = () => { if (DS.cambio(DR, b.dataset.cambio)) Som.toca('clique'); render(); });
    q('#d-voltar')?.addEventListener('click', () => { DU.tela = DU.volta || 'mapa'; render(); });
    q('#d-nova')?.addEventListener('click', () => { DR = null; novaDescida(); });
    q('#d-acamp')?.addEventListener('click', () => { DR = null; DU = { tela: 'acampamento' }; render(); });
    qa('[data-sala]').forEach(b => b.onclick = () => { const [a, i] = b.dataset.sala.split(':').map(Number); const novaLaje = !DR.mapa[a][i].revelada, oleoAntes = DR.oleo;
      const n = DS.entrar(DR, a, i); if (!n) return; Som.toca('passo'); if (novaLaje) setTimeout(() => Som.toca('nevoa'), 120); if (oleoAntes > 0 && DR.oleo === 0) setTimeout(() => Som.toca('lanternaFalha'), 300);
      if (n.vazia) { DU = { tela: 'mapa', msg: n.tipo === 'corredor' ? `Passagem tranquila: a lanterna descansa${n.oleo ? ` (+${n.oleo} de Óleo)` : ''}.` : '' }; return render(); }
      DU = { tela: 'no' }; render(); });
    q('#d-ajuda')?.addEventListener('click', () => { DU.ajuda = true; render(); });
    q('#d-ajuda-ok')?.addEventListener('click', () => { DU.ajuda = false; try { localStorage.setItem('arc_ajuda_mapa', '1'); } catch (e) {} render(); });
    q('#d-clarear')?.addEventListener('click', () => { const n = DS.clarear(DR); if (!n) return; Som.toca('lanterna'); setTimeout(() => Som.toca('nevoa'), 250); DU = { tela: 'mapa', msg: n.some(x => x.tipo === 'fenda') ? 'A luz encontrou uma Fenda escondida!' : n.length ? `A luz revelou ${n.length} ${n.length === 1 ? 'sala' : 'salas'}.` : 'Nada novo à vista.' }; render(); });
    q('#d-reabastecer')?.addEventListener('click', () => { DS.reabastecer(DR); n.pend = {}; Som.toca('lanterna'); render(); });
    q('#d-loleo')?.addEventListener('click', () => { if (DS.comprarOleo(DR)) Som.toca('credito'); render(); });
    q('#d-lcura')?.addEventListener('click', () => { if (DS.curarNaLoja(DR)) Som.toca('credito'); render(); });
    qa('[data-dlmel]').forEach(b => b.onclick = () => { const i = +b.dataset.dlmel; if (DU.lmel !== i) { DU.lmel = i; DU.lsel = null; Som.toca('clique'); return render(); } if (DS.comprarMelNova(DR, i)) { Som.toca('credito'); DU.lmel = null; } render(); });
    q('#d-lutar')?.addEventListener('click', () => { P = DS.iniciarLuta(DR, { distrito: OPT.distrito }); U = { folha: null, sel: null, rasc: null, res: null, cresc: { op: null, uids: [], mover: null }, reab: [] }; Som.toca('encerrar'); const av = [P.avisoCao, P.ovoAte ? 'O ovo de Koschei: até o fim do 2º turno, a sua Vida não cai abaixo de 1.' : ''].filter(Boolean); if (av.length) mostrarToast({ titulo: 'Seus Aliados', passos: av }); render(); });
    q('#d-seguir')?.addEventListener('click', () => { const antes = DR.prof; DS.seguir(DR); DU = { tela: DR.fim ? 'final' : DR.prof !== antes ? 'prof' : DR.no ? 'no' : 'mapa' }; render(); });
    qa('[data-ev]').forEach(b => b.onclick = () => { DS.aplicarEvento(DR, +b.dataset.ev); render(); });
    q('#d-descansar')?.addEventListener('click', () => { DS.descansar(DR); n.pend = {}; Som.toca('efeito'); render(); });
    q('#d-abrir')?.addEventListener('click', () => {});
    q('#d-forjar')?.addEventListener('click', () => { n.feito = true; n.pend = { mel: n.forja }; render(); });
    // pendências
    const p = n && (n.pend);
    qa('[data-pmel]').forEach(b => b.onclick = () => { const i = +b.dataset.pmel;
      if (DU.pmel !== i) { DU.pmel = i; Som.toca('clique'); return render(); }
      if (p.mel[i].esp) { DU.pesp = p.mel[i].esp; Som.toca('sel'); return render(); }
      if (DS.pegarMel(DR, p.mel[i])) { Som.toca('credito'); p.melFeito = true; DU.pmel = null; if (p.baus > 0) { p.mel = DS_bau(n.premio && n.premio.raro); p.melFeito = false; p.baus--; } }
      render(); });
    qa('[data-pesp]').forEach(b => b.onclick = () => { if (DS.encaixar(DR, DU.pesp, +b.dataset.pesp)) { Som.toca('credito'); p.melFeito = true; DU.pmel = null; DU.pesp = null; if (p.baus > 0) { p.mel = DS_bau(n.premio && n.premio.raro); p.melFeito = false; p.baus--; } } render(); });
    q('#p-espvolta')?.addEventListener('click', () => { DU.pesp = null; DU.pmel = null; render(); });
    // Mascate: Espólios à venda (2 toques, depois a carta)
    qa('[data-dlesp]').forEach(b => b.onclick = () => { const id = b.dataset.dlesp; if (DU.lesp !== id) { DU.lesp = id; DU.lespOk = false; DU.lmel = null; Som.toca('clique'); return render(); } if (DR.credito >= DS.precoEsp(id)) { DU.lespOk = true; Som.toca('sel'); } render(); });
    qa('[data-dlespc]').forEach(b => b.onclick = () => { if (DS.comprarMel(DR, DU.lesp, +b.dataset.dlespc)) { Som.toca('credito'); DU.lesp = null; DU.lespOk = false; } render(); });
    q('#l-espvolta')?.addEventListener('click', () => { DU.lesp = null; DU.lespOk = false; render(); });
    qa('[data-penc]').forEach(b => b.onclick = () => { if (DS.encaixar(DR, DU.pmel, +b.dataset.penc)) { Som.toca('credito'); p.melFeito = true; DU.pmel = null; if (p.baus > 0) { p.mel = DS_bau(n.premio && n.premio.raro); p.melFeito = false; p.baus--; } } render(); });
    // carta nova: 1º toque mostra, 2º toque leva; depois, troca opcional por uma antiga (2 toques na que sai)
    qa('[data-pcarta]').forEach(b => b.onclick = () => { const id = b.dataset.pcarta;
      if (DU.pcarta === id) { DS.pegarCarta(DR, id); Som.toca('recompensa'); p.cartaFeita = true; p.troca = id; DU.pcarta = null; DU.ptroca = null; return render(); }
      DU.pcarta = id; Som.toca('sel'); render(); });
    qa('[data-ptroca]').forEach(b => b.onclick = () => { const k = +b.dataset.ptroca;
      if (DU.ptroca === k) { const nova = DR.baralho.pop(); DS.trocarCarta(DR, k, nova.id); Som.toca('quebra'); p.trocaFeita = true; DU.ptroca = null; return render(); }
      DU.ptroca = k; Som.toca('sel'); render(); });
    q('#p-manter')?.addEventListener('click', () => { p.trocaFeita = true; DU.ptroca = null; render(); });
    q('#p-pular')?.addEventListener('click', () => { p.cartaFeita = true; DU.pcarta = null; render(); });
    q('#p-melpular')?.addEventListener('click', () => { p.melFeito = true; p.baus = 0; DU.pmel = null; render(); });
    qa('[data-prem]').forEach(b => b.onclick = () => { if (DS.tirarCarta(DR, +b.dataset.prem)) { Som.toca('quebra'); p.removeu = true; } render(); });
    q('#p-naorem')?.addEventListener('click', () => { p.removeu = true; render(); });
    // Mascate
    qa('[data-dlc]').forEach(b => b.onclick = () => { DU.lsel = { tipo: 'carta', id: b.dataset.dlc }; render(); });
    qa('[data-dlm]').forEach(b => b.onclick = () => { DU.lsel = { tipo: 'mel', id: b.dataset.dlm }; render(); });
    q('#d-lrem')?.addEventListener('click', () => { DU.lsel = { tipo: 'remover' }; render(); });
    q('#d-lcomprar')?.addEventListener('click', () => { if (DS.comprarCarta(DR, DU.lsel.id)) { Som.toca('credito'); DU.lsel = null; } render(); });
    qa('[data-dlenc]').forEach(b => b.onclick = () => { if (DS.comprarMel(DR, DU.lsel.id, +b.dataset.dlenc)) { Som.toca('credito'); DU.lsel = null; } render(); });
    qa('[data-dlrem]').forEach(b => b.onclick = () => { if (DS.removerNaLoja(DR, +b.dataset.dlrem)) { Som.toca('quebra'); DU.lsel = null; } render(); });
  }
  window.DESCIDA_DEBUG = () => DR; window.ARC_RENDER = () => { DU.tela = DR && DR.fim ? 'final' : DR && DR.no ? 'no' : DU.tela; render(); };
  // garantia: o botão principal da tela também aparece no alto (se o pé da tela ficar escondido pela barra do navegador, ainda dá para seguir)
  function botaoNoTopo(cont) {
    // qualquer saída da tela serve: o botão do pé; se não houver, o de pular (Não quero carta nova, Pular melhoria, Não tirar...)
    if (!cont) return; const sai = [...cont.querySelectorAll('.acoesf .btn:not([disabled])')];
    const orig = cont.querySelector('.acoesf.fixa .btn:not(.sec):not([disabled])') || cont.querySelector('.acoesf.fixa .btn:not([disabled])') || sai[sai.length - 1]; if (!orig) return;
    const b = document.createElement('button'); b.className = 'btn-topo'; b.type = 'button'; b.setAttribute('aria-label', orig.textContent.trim()); b.innerHTML = `<span>${esc(orig.textContent.trim())}</span> ›`; b.onclick = () => orig.click();
    cont.prepend(b);
  }
