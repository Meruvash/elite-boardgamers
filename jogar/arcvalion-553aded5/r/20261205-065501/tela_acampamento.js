// Arcvalion, tela do jogo: a tela de título e o Acampamento.
// Parte do código que antes ficava dentro do index.html (organização do código, decisão do autor, 05/12/2026).
// Os arquivos tela_*.js são scripts comuns carregados em ordem: o que é declarado no topo de um vale para os outros.
  // ---------- título ----------
  // ---------- o Legado: Memórias, Acampamento e Densidade da Névoa (legado.js, LEGADO.md) ----------
  const LG = window.LEGADO;
  function novaDescida() {
    const L = LG.carregar(); OPT.seed = (Date.now() % 1e6) | 0;
    try { localStorage.setItem('arc_mesa_opt', JSON.stringify(OPT)); } catch (e) {}
    DR = DS.nova(OPT.seed, OPT.estilo, L, Math.min(L.densidade || 0, L.densidadeMax || 0)); DU = { tela: 'prof' }; Som.toca('encerrar'); render();
  }
  // o Acampamento 2.0 (legado.js, LEGADO.md): abas Fogueira, Lembranças, Obras, Aspectos, Profecias e Névoa
  let ACAMP_ABA = 'fogueira';
  function acampamentoTela() {
    const L = LG.carregar(), A = window.AUDIENCIA;
    const moeda = (ic, n, nome) => `<span class="lg-moeda">${ic}<b>${n}</b><small>${nome}</small></span>`;
    const topo = `<div class="lg-moedas">${moeda(IC('estrela_da_manha'), L.memorias, 'Memórias')}${moeda('<i class="mo chave"></i>', L.chaves, 'Chaves')}${moeda('<i class="mo pedra"></i>', L.pedras, 'Pedras')}${moeda('<i class="mo cinza"></i>', L.cinza, 'Cinza Fria')}</div>`;
    const ABAS = [['fogueira', 'Fogueira'], ['lembrancas', 'Lembranças'], ['obras', 'Obras'], ['casas', 'Casas'], ['aspectos', 'Aspectos'], ['profecias', 'Profecias'], ['nevoa', 'Névoa']];
    const pips = (n, max) => `<span class="lg-pips">${Array.from({ length: max }, (_, k) => `<i class="${k < n ? 'on' : ''}"></i>`).join('')}</span>`;
    const botao = (ok, txt, attr) => `<button class="btn ${ok ? '' : 'sec'}" ${attr} ${ok ? '' : 'disabled'}>${txt}</button>`;
    let corpo = '';
    if (ACAMP_ABA === 'fogueira') {
      corpo = `<p class="sub lg-exp">Memórias viram talentos para sempre. Cada talento tem uma <b>versão alternativa</b> (abre com ${LG.CUSTO_ALT} Chaves; troque quando quiser). Refazer a Fogueira custa ${LG.CUSTO_REFAZER} Chave e devolve todas as Memórias gastas.</p>`;
      [1, 2, 3].forEach(fila => {
        const aberta = fila === 1 || L.filas[fila];
        corpo += `<div class="rot"><span>Fileira ${fila}</span>${aberta ? '' : botao(L.chaves >= LG.FILAS[fila], `Abrir · ${LG.FILAS[fila]} Chaves`, `data-lgf="${fila}"`)}</div><div class="lg-lista ${aberta ? '' : 'fechada'}">`;
        LG.MELHORIAS.filter(m => m.fila === fila).forEach(m => {
          const n = LG.nivel(L, m.id), c = LG.custo(L, m), alt = !!L.alt[m.id], t = alt && m.alt ? m.alt : m;
          corpo += `<div class="lg-m ${n ? 'tem' : ''}"><div><b>${esc(t.nome)}${alt ? ' <em>(alternativa)</em>' : ''}</b><small>${esc(t.texto)}</small>${pips(n, m.custos.length)}
            ${m.alt ? (L.altAberta[m.id] ? `<button class="lg-alt" data-lgt="${m.id}">Trocar para: ${esc(alt ? m.nome : m.alt.nome)}</button>` : `<button class="lg-alt" data-lga="${m.id}" ${L.chaves >= LG.CUSTO_ALT ? '' : 'disabled'}>Abrir a alternativa (${esc(m.alt.nome)}) · ${LG.CUSTO_ALT} Chaves</button>`) : ''}</div>
            ${c == null ? '<span class="lg-max">Completo</span>' : botao(aberta && L.memorias >= c, c, `data-lgc="${m.id}"`)}</div>`;
        });
        corpo += '</div>';
      });
      corpo += `<div class="acoesf"><button class="btn sec" id="lg-refazer" ${L.chaves >= LG.CUSTO_REFAZER && LG.gastoFogueira(L) ? '' : 'disabled'}>Refazer a Fogueira (devolve ${LG.gastoFogueira(L)} Memórias)</button></div>`;
    } else if (ACAMP_ABA === 'lembrancas') {
      corpo = `<p class="sub lg-exp">Cada chefe que você <b>convence na Audiência</b> deixa uma Lembrança: o poder dele desde o começo da Descida. Leve <b>1 por Descida</b>. Nível 2: +1 Aliado. Nível 3: +2 de Vida máxima.</p><div class="lg-lista">`;
      ['carpideira', 'senhora_meio_dia', 'barqueiro', 'baba_yaga', 'cavaleiro_verde', 'koschei', 'arawn', 'rei_cinza'].forEach(id => {
        const l = L.lembrancas[id], ro = A && A.ROTEIRO[id], c = LG.custoLemb(L, id), eq = L.lembranca === id;
        const txt = id === 'rei_cinza' ? LG.LEMBRANCA_REI.texto : (ro && ro.poder ? ro.poder.texto : '');
        corpo += `<div class="lg-m ${l ? 'tem' : 'fechada'} ${eq ? 'equip' : ''}"><div><b>${esc(LG.NOMES[id].replace(/^(a|o) /, ''))}${l ? ` · nível ${l.nv}` : ''}</b><small>${l ? esc(txt) : 'Convença este chefe na Audiência para ganhar a Lembrança.'}</small>${l ? pips(l.nv, 3) : ''}
          ${l && c ? `<button class="lg-alt" data-lgl="${id}" ${L.chaves >= c.chaves && L.memorias >= c.memorias ? '' : 'disabled'}>Subir de nível · ${c.chaves} Chaves e ${c.memorias} Memórias</button>` : ''}</div>
          ${l ? `<button class="btn ${eq ? '' : 'sec'}" data-lge="${id}">${eq ? 'Levando' : 'Levar'}</button>` : ''}</div>`;
      });
      corpo += '</div>';
    } else if (ACAMP_ABA === 'obras') {
      corpo = `<p class="sub lg-exp">As <b>Pedras da Névoa</b> vêm das Fendas, das Elites e da Névoa bem desvendada. Com elas, o Acampamento melhora as próximas Descidas.</p><div class="lg-lista">`;
      LG.OBRAS.forEach(o => { const n = LG.obraNivel(L, o.id), c = LG.custoObra(L, o);
        corpo += `<div class="lg-m ${n ? 'tem' : ''}"><div><b>${esc(o.nome)}</b><small>${esc(o.texto)}</small>${pips(n, o.pedras.length)}</div>${c ? botao(L.pedras >= c.pedras && L.memorias >= c.memorias, `${c.pedras} Pedras<br><small>${c.memorias} Mem.</small>`, `data-lgo="${o.id}"`) : '<span class="lg-max">Pronta</span>'}</div>`; });
      corpo += '</div>';
    } else if (ACAMP_ABA === 'casas') {
      // o Favor das Casas (legado.js): sobe sozinho com a matéria-prima ganha nas Descidas
      corpo = `<p class="sub lg-exp">Toda matéria-prima que você <b>ganha</b> numa Descida, gastando ou não, soma no <b>Favor</b> da Casa dela, para sempre. O Favor sobe sozinho, degrau por degrau. O último é o <b>Selo da Casa</b>.</p><div class="fv-lista">`;
      LG.CASAS_FAVOR.forEach(c => { const pts = LG.favorPts(L, c.mp), n = LG.favorNivel(L, c.mp), alvo = LG.FAVOR_PONTOS[c.mp], prox = alvo[n], ant = n ? alvo[n - 1] : 0, deg = LG.favorDegraus(c), cs = c.casa.toLowerCase();
        corpo += `<section class="fv-casa ${n >= 4 ? 'selo' : ''}"><header><img class="fv-lider" src="img/lideres/lider_${cs}.webp" alt="${esc(c.lider)}" loading="lazy"><div><b><img class="fv-br" src="img/brasoes/brasao_${cs}.png" alt="">Casa ${esc(c.casa)}</b><small>${esc(c.lider)}, ${esc(c.titulo)}</small>
          <span class="fv-pts">${IC(c.mp)} ${pts} de ${esc(DS.MP[c.mp].nome)}${prox ? ` · próximo degrau em ${prox}` : ' · Favor completo'}</span><span class="fv-barra"><i style="width:${prox ? Math.round(100 * (pts - ant) / (prox - ant)) : 100}%"></i></span></div></header>
          ${n ? `<p class="fv-fala">“${esc(c.fala)}”</p>` : ''}
          <ol class="fv-deg">${deg.map((t, k) => `<li class="${k < n ? 'on' : ''}"><span>${k < n ? '✓' : alvo[k]}</span>${esc(t)}</li>`).join('')}</ol></section>`; });
      corpo += '</div>';
    } else if (ACAMP_ABA === 'aspectos') {
      corpo = `<p class="sub lg-exp">A <b>Cinza Fria</b> só cai do Rei-Cinza (vencido ou convencido) e de algumas Profecias. Ela desperta os Aspectos do seu baralho. Leve <b>1 por Descida</b>.</p><div class="lg-lista">`;
      LG.ASPECTOS.forEach(a => { const n = LG.aspNivel(L, a.id), c = LG.custoAsp(L, a.id), eq = L.aspecto === a.id;
        corpo += `<div class="lg-m ${n ? 'tem' : ''} ${eq ? 'equip' : ''}"><div><b>${esc(a.nome)}</b><small>${esc(a.texto)}</small>${pips(n, 5)}
          ${c ? `<button class="lg-alt" data-lgp="${a.id}" ${L.cinza >= c.cinza && L.memorias >= c.memorias ? '' : 'disabled'}>${n ? 'Subir' : 'Despertar'} · ${c.cinza} Cinza Fria e ${c.memorias} Memórias</button>` : ''}</div>
          ${n ? `<button class="btn ${eq ? '' : 'sec'}" data-lgq="${a.id}">${eq ? 'Levando' : 'Levar'}</button>` : ''}</div>`; });
      corpo += '</div>';
    } else if (ACAMP_ABA === 'profecias') {
      const feitas = LG.PROFECIAS.filter(p => L.profecias[p.id]).length;
      const pr = p => Object.entries(p.premio).map(([k, v]) => `${v} ${{ chaves: 'Chaves', pedras: 'Pedras', cinza: 'Cinza Fria', memorias: 'Memórias' }[k]}`).join(', ');
      corpo = `<p class="sub lg-exp">Objetivos que pagam as moedas raras. O prêmio cai sozinho no fim da Descida em que você cumprir. Feitas: <b>${feitas} de ${LG.PROFECIAS.length}</b>.</p><div class="lg-lista">${LG.PROFECIAS.map(p => `<div class="lg-m ${L.profecias[p.id] ? 'tem' : ''}"><div><b>${L.profecias[p.id] ? '✓ ' : ''}${esc(p.texto)}</b><small>Prêmio: ${pr(p)}</small></div></div>`).join('')}</div>`;
    } else {
      corpo = `<p class="sub lg-exp">Mais perigo, mais Memórias. Cada nível se libera vencendo a Descida no nível anterior.</p><div class="opc">${LG.DENSIDADE.map((d, i) => `<button class="op ${(L.densidade || 0) === i ? 'on' : ''}" data-lgd="${i}" ${i > (L.densidadeMax || 0) ? 'disabled' : ''}><b>${i}. ${esc(d.nome)}</b><small>${i > (L.densidadeMax || 0) ? 'Vença a Descida no nível anterior para liberar.' : `${esc(d.texto)} Memórias ×${d.mult}.`}</small></button>`).join('')}</div>`;
    }
    $.innerHTML = `<div class="jt descida fundo"><h1>O Acampamento <button class="ver-explica dbar-exp">O que é?</button></h1>${topo}
      <div class="lg-abas">${ABAS.map(([k, n]) => `<button class="${ACAMP_ABA === k ? 'on' : ''}" data-aba="${k}">${n}</button>`).join('')}</div>
      ${corpo}
      <p class="sub" style="font-size:16px;margin-top:10px">${L.descidas} ${L.descidas === 1 ? 'Descida' : 'Descidas'}, ${L.vitorias} ${L.vitorias === 1 ? 'vitória' : 'vitórias'}. Memórias: toda Descida. Chaves: cada chefe vencido ou convencido. Pedras: Fendas, Elites e Névoa desvendada. Cinza Fria: o Rei-Cinza.</p>
      <div class="acoesf fixa"><button class="btn sec" id="lg-voltar">Voltar</button><button class="btn" id="lg-descer">Descer</button></div></div>`;
    botaoNoTopo($.querySelector('.jt'));
    const faz = (sel, fn) => $.querySelectorAll(sel).forEach(b => b.onclick = () => { const L2 = LG.carregar(); if (fn(L2, b) !== false) { LG.salvar(L2); Som.toca('credito'); } render(); });
    $.querySelectorAll('[data-aba]').forEach(b => b.onclick = () => { ACAMP_ABA = b.dataset.aba; Som.toca('clique'); render(); });
    faz('[data-lgc]', (L2, b) => LG.comprar(L2, b.dataset.lgc));
    faz('[data-lgf]', (L2, b) => LG.abrirFila(L2, +b.dataset.lgf));
    faz('[data-lga]', (L2, b) => LG.abrirAlt(L2, b.dataset.lga));
    faz('[data-lgt]', (L2, b) => LG.trocarAlt(L2, b.dataset.lgt));
    faz('#lg-refazer', L2 => LG.refazer(L2));
    faz('[data-lgl]', (L2, b) => LG.subirLemb(L2, b.dataset.lgl));
    faz('[data-lge]', (L2, b) => { L2.lembranca = L2.lembranca === b.dataset.lge ? null : b.dataset.lge; });
    faz('[data-lgo]', (L2, b) => LG.comprarObra(L2, b.dataset.lgo));
    faz('[data-lgp]', (L2, b) => LG.comprarAsp(L2, b.dataset.lgp));
    faz('[data-lgq]', (L2, b) => { L2.aspecto = L2.aspecto === b.dataset.lgq ? null : b.dataset.lgq; });
    faz('[data-lgd]', (L2, b) => { L2.densidade = +b.dataset.lgd; });
    $.querySelector('#lg-voltar').onclick = () => { DU = { tela: null }; render(); };
    $.querySelector('#lg-descer').onclick = () => novaDescida();
  }
  function titulo() {
    try { trPedirMonge(); } catch (e) {}   // quem completou o treino sem internet: tenta buscar a carta exclusiva de novo
    // os botões de começar ficam logo abaixo do título (a tela do iPhone no Safari tem uns 660 px úteis); as opções vão para baixo
    $.innerHTML = `<div class="titulo capa">${SEM_MOV ? '<img class="capa-v" src="img/titulo/capa_animada_poster.webp" alt="">' : '<video class="capa-v" autoplay muted loop playsinline preload="auto" poster="img/titulo/capa_animada_poster.webp"><source src="img/titulo/capa_animada_720.webm" type="video/webm"><source src="img/titulo/capa_animada_720.mp4" type="video/mp4"></video>'}
      <span class="capa-vao" aria-hidden="true"></span><h1><img src="img/titulo/titulo_arcvalion.webp" alt="Arcvalion"></h1>
      <button class="btn grande" id="descida">Começar a Descida</button>
      <div class="capa-bts"><button class="btn sec" id="acampamento">Acampamento<small>${LG.carregar().memorias} Memórias</small></button><button class="btn sec" id="treino">Treino<small>com o Corvo</small></button><button class="btn sec" id="jogar">Partida<small>rápida</small></button></div>
      <p>Toda noite, Vultos sobem das masmorras sob Valderren. Alguém precisa descer e desvendar a Névoa.</p>
      <small class="versao">Versão ${esc((location.pathname.match(/\/r\/([0-9-]+)\//) || [])[1] || 'local')} · ${!window.FX ? 'efeitos gráficos: não carregaram neste aparelho' : SEM_MOV ? 'efeitos gráficos: desligados pelo “Reduzir movimento” do aparelho' : 'efeitos gráficos: ligados'}</small>
      <details class="opcoes"><summary>Opções</summary>
        <div class="rot"><span>Tentativa</span></div>
        <div class="opc" style="grid-template-columns:1fr 1fr;margin:0"><button class="op ${OPT.estilo === 'dados' ? 'on' : ''}" data-est="dados"><b>Dados</b><small>Rola os d20.</small></button>
        <button class="op ${OPT.estilo === 'firme' ? 'on' : ''}" data-est="firme"><b>Firme</b><small>Metade dos dados vira acerto, sem rolar.</small></button></div>
        <div class="rot"><span>Distrito inicial</span></div>
        <div class="opc" style="grid-template-columns:repeat(4,1fr);margin:0">${M.REGRAS.distritosTeste.map((id, i) => `<button class="op ${OPT.distrito === i ? 'on' : ''}" data-di="${i}"><b style="font-size:16px">${esc(M.D.distritos.find(d => d.id === id).nome)}</b></button>`).join('')}</div>
        <div class="rot"><span>Créditos dos sons</span></div><p class="creditos">Todos os sons vêm do OpenGameArt.org, sob licença CC0 1.0 (domínio público), escolhidos em 03/12/2026. Autores: Kenney, artisticdude, StarNinjas, rubberduck, PWL, Wuzzy e RPG. Lista completa em sons/CREDITOS.md.</p>
      </details></div>`;
    $.querySelectorAll('[data-est]').forEach(b => b.onclick = () => { OPT.estilo = b.dataset.est; titulo(); $.querySelector('.opcoes').open = true; });
    $.querySelectorAll('[data-di]').forEach(b => b.onclick = () => { OPT.distrito = +b.dataset.di; titulo(); $.querySelector('.opcoes').open = true; });
    $.querySelector('#descida').onclick = () => { try { localStorage.setItem('arc_mesa_opt', JSON.stringify(OPT)); } catch (e) {} let ja = true; try { ja = !!(localStorage.getItem('arc_treino') || localStorage.getItem('arc_tutorial')); } catch (e) {} if (!ja) return treinoComecar('descida'); novaDescida(); };
    $.querySelector('#treino').onclick = () => treinoComecar('titulo');
    $.querySelector('#acampamento').onclick = () => { DU = { tela: 'acampamento' }; Som.toca('clique'); render(); };
    $.querySelector('#jogar').onclick = () => { try { localStorage.setItem('arc_mesa_opt', JSON.stringify(OPT)); } catch (e) {} P = M.novaPartida({ ...OPT, ritmo: true, nivel: 'normal' }); M.comecarTurnoDireto(P); U.folha = null; render(); };
  }
