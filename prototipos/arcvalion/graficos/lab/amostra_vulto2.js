/* amostra_vulto2.js: SÓ PARA A PRÉVIA. Mostra as 3 amostras da placa nova do Vulto (molde "vulto2", sessão de arte,
 * commit c68138a) no lugar das cartas dos Vultos em jogo, para o autor comparar na mesa, no tabuleiro e na carta ampliada.
 * Não vai para o jogo: o jogo recebe as cartas novas pela própria geração do kit, quando o autor aprovar o molde.
 * Carregar ANTES do tela_base.js (ele pede o manifesto das cartas ao abrir). Licença MIT. */
(function (global) {
  'use strict';
  const DIR = '/prototipos/arcvalion/graficos/lab/amostra_vulto2/';
  const IDS = ['golpe_do_cacador', 'hora_da_coragem', 'juramento_publico'];
  let amostra = null;
  const pede = fetch(DIR + 'manifesto.json').then(r => r.json()).then(j => { amostra = j.cartas; return j.cartas; }).catch(() => ({}));
  // 1) o manifesto do jogo ganha as caixas novas (Vida, Ataque e marcas mais abaixo, porque a arte ficou maior)
  const f0 = global.fetch.bind(global);
  global.fetch = (u, ...r) => {
    const s = String(u && u.url || u);
    if (!/cartas\/manifesto\.json$/.test(s)) return f0(u, ...r);
    return Promise.all([f0(u, ...r).then(x => x.json()), pede]).then(([j, a]) => { Object.assign(j.cartas, a); return new Response(JSON.stringify(j), { headers: { 'Content-Type': 'application/json' } }); });
  };
  // 2) as imagens dessas 3 cartas vêm da amostra (mesa, carta ampliada e peças do tabuleiro)
  const RX = new RegExp(`cartas/(jogo|mao)/(${IDS.join('|')})_vulto\\.webp`);
  const troca = s => s.replace(new RegExp(`(?:[^"'()\\s]*/)?cartas/(jogo|mao)/(${IDS.join('|')})_vulto\\.webp`, 'g'), (m, d, id) => `${DIR}${d}/${id}_vulto.webp`);
  function varre(raiz) {
    if (!raiz.querySelectorAll) return;
    const els = [raiz, ...raiz.querySelectorAll('img, [style*="_vulto.webp"]')];
    els.forEach(e => {
      if (e.tagName === 'IMG') { const s = e.getAttribute('src'); if (s && RX.test(s) && !s.startsWith(DIR)) e.setAttribute('src', troca(s)); }
      const st = e.getAttribute && e.getAttribute('style'); if (st && RX.test(st) && !st.includes(DIR)) e.setAttribute('style', troca(st));
    });
  }
  new MutationObserver(ms => ms.forEach(m => { m.addedNodes.forEach(n => n.nodeType === 1 && varre(n)); if (m.type === 'attributes' && m.target.nodeType === 1) varre(m.target); }))
    .observe(document.documentElement, { childList: true, subtree: true, attributes: true, attributeFilter: ['src', 'style'] });
  // 3) os Vultos em jogo passam a ser estas 3 cartas, em rodízio (nome, Vida e Ataque da amostra)
  const trocados = new WeakSet(); let k = 0;
  function vestir() {
    try {
      const P = global.MESA_DEBUG && global.MESA_DEBUG(); if (!P || !P.estrada || !amostra) return;
      const vs = []; Object.values(P.estrada).forEach(o => o && o.vultos && vs.push(...o.vultos)); (P.dist || []).forEach(d => d.acamp && vs.push(...d.acamp));
      vs.forEach(v => { if (trocados.has(v) || v.token || !v.carta) return; trocados.add(v);
        const id = IDS[k++ % IDS.length], a = amostra[id + '_vulto'];
        v.carta = { ...v.carta, id }; if (a) { v.nome = a.nome; v.vidaBase = a.vida_base; v.atkBase = a.ataque_base; } });
    } catch (e) {}
  }
  addEventListener('DOMContentLoaded', () => {
    const r = global.render; if (typeof r !== 'function') return;
    const env = function (...a) { vestir(); return r.apply(this, a); }; env._trans = r._trans; global.render = env;
  });
  global.AMOSTRA_VULTO2 = { vestir, IDS };
})(window);
