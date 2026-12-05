/* explica.js: Etapa 5, parte 1 (sessão de gráficos, 05/12/2026). APROVADO pelo autor em 05/12/2026: pode ir para o jogo (carregar depois do tela_folhas.js e do glossario.js).
 * A carta explica o próprio efeito. Na carta ampliada (folha "inspecionar"), uma cena curta em laço mostra o que ela faz:
 *  - Espada: as Espadas da carta voam até um Vulto e cada uma tira 1 de Vida; depois um dado cai de 1 a 7 e tira mais 1.
 *  - Palavra: os ícones da carta voam para os ícones que a Pessoa pede; depois um dado de 8 a 20 dá mais um ícone.
 *  - Espada e Palavra: as duas, uma depois da outra.
 * Os números vêm da regra da própria carta (MESA.EF): Espada = ef.E, ícones = ef.ic. O Vulto da cena é um que está na mesa
 * (criatura para a Espada, pessoa para a Palavra), ou o verso da própria carta se a mesa estiver vazia.
 * Decora a folha do jogo por fora (MutationObserver): não muda regra. Durações por FX.velocidade. Licença MIT. */
(function (global) {
  'use strict';
  const D = ms => ms / ((global.FX && global.FX.velocidade) || 1);
  const dorme = ms => new Promise(r => setTimeout(r, ms));
  const reduz = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
  const IC = { C: 'confianca', V: 'valor', U: 'urgencia', E: 'espada' };
  const NOME = { C: 'Confiança', V: 'Valor', U: 'Urgência' };
  const css = `
  .ex-cena { position: relative; margin: 12px 0 4px; padding: 12px 12px 10px; border-radius: 14px; overflow: hidden;
    background: radial-gradient(80% 90% at 70% 40%, rgba(70,50,90,.55), rgba(14,9,18,.94)); box-shadow: 0 0 0 1px rgba(233,196,106,.4), 0 6px 16px rgba(0,0,0,.45); }
  .ex-tit { font: 800 15px var(--f-ui, sans-serif); letter-spacing: .06em; text-transform: uppercase; color: #e9c46a; margin: 0 0 6px; }
  .ex-palco { position: relative; height: 150px; }
  .ex-fonte { position: absolute; left: 4px; top: 8px; width: 92px; display: grid; justify-items: center; gap: 4px; }
  .ex-fonte .ex-chip { display: flex; gap: 2px; flex-wrap: wrap; justify-content: center; min-height: 34px; }
  .ex-fonte small { font: 700 14px var(--f-ui, sans-serif); color: #d9cbb0; }
  .ex-ic { width: 30px; height: 30px; display: grid; place-items: center; font: 900 20px var(--f-tit, serif); color: #fff; filter: drop-shadow(0 1px 2px #000); }
  .ex-ic img { width: 100%; height: 100%; object-fit: contain; }
  .ex-dado { position: absolute; left: 22px; top: 86px; width: 56px; height: 56px; display: grid; place-items: center; opacity: 0; }
  .ex-dado img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: contain; }
  .ex-dado b { position: relative; font: 900 20px var(--f-tit, serif); color: #fff; text-shadow: 0 2px 0 #000; }
  .ex-alvo { position: absolute; right: 6px; top: 0; width: 104px; display: grid; justify-items: center; gap: 6px; }
  .ex-vulto { width: 92px; height: 112px; border-radius: 8px; overflow: hidden; box-shadow: 0 0 0 1.5px rgba(233,196,106,.6), 0 6px 14px rgba(0,0,0,.6); background: #1a1220; }
  .ex-vulto img { width: 100%; height: 100%; object-fit: cover; object-position: 50% 30%; }
  .ex-vida { display: flex; gap: 3px; }
  .ex-vida i { width: 12px; height: 12px; border-radius: 3px; background: #d8372a; box-shadow: 0 0 6px rgba(216,55,42,.7); transition: background .25s, box-shadow .25s, scale .25s; }
  .ex-vida i.fora { background: #3b3340; box-shadow: none; scale: .8; }
  .ex-pede { display: flex; gap: 4px; }
  .ex-pede span { position: relative; width: 28px; height: 28px; border-radius: 8px; display: grid; place-items: center; background: rgba(255,255,255,.08); box-shadow: inset 0 0 0 1.5px rgba(255,255,255,.25); }
  .ex-pede span img { width: 22px; height: 22px; opacity: .35; filter: grayscale(1); transition: opacity .25s, filter .25s; }
  .ex-pede span.cheio { background: rgba(143,184,255,.25); box-shadow: inset 0 0 0 1.5px #8fb8ff, 0 0 10px rgba(143,184,255,.6); }
  .ex-pede span.cheio img { opacity: 1; filter: none; }
  .ex-pede span img.ex-cad, .ex-pede span.cheio img.ex-cad { position: absolute; width: 18px; height: 18px; right: -6px; top: -7px; opacity: 1; filter: drop-shadow(0 1px 1px #000); }
  .ex-gloss { margin: 12px 0 4px; display: grid; gap: 8px; }
  .ex-gloss p { margin: 0; display: grid; grid-template-columns: 30px 1fr; gap: 2px 10px; align-items: start; font: 500 17px/1.35 var(--f-ui, sans-serif); color: #efe6d2; }
  .ex-gloss p img, .ex-gloss p i { grid-row: 1 / span 2; width: 30px; height: 30px; object-fit: contain; filter: drop-shadow(0 1px 2px #000); }
  .ex-gloss b { font: 800 18px var(--f-ui, sans-serif); color: #ffe6a6; }
  .ex-voa { position: absolute; z-index: 2; pointer-events: none; }
  .ex-pop { position: absolute; z-index: 3; pointer-events: none; font: 900 22px var(--f-tit, serif); color: #fff; text-shadow: 0 2px 0 #000, 0 0 8px #d8372a; }
  .ex-leg { margin: 6px 0 0; min-height: 40px; font: 600 15px/1.3 var(--f-ui, sans-serif); color: #efe6d2; }`;
  const st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  const pos = (el, palco) => { const a = el.getBoundingClientRect(), b = palco.getBoundingClientRect(); return { x: a.left - b.left + a.width / 2, y: a.top - b.top + a.height / 2 }; };
  async function voa(palco, html, de, para, ms) {
    const s = document.createElement('div'); s.className = 'ex-voa ex-ic'; s.innerHTML = html; palco.appendChild(s);
    s.style.left = (de.x - 15) + 'px'; s.style.top = (de.y - 15) + 'px';
    const dx = para.x - de.x, dy = para.y - de.y;
    await s.animate([{ translate: '0 0', scale: 1, rotate: '0deg' }, { translate: `${dx * .5}px ${dy * .5 - 34}px`, scale: 1.3, rotate: '-20deg', offset: .5 }, { translate: `${dx}px ${dy}px`, scale: .8, rotate: '0deg' }],
      { duration: ms, easing: 'cubic-bezier(.45,0,.35,1)', fill: 'forwards' }).finished.catch(() => {});
    s.remove();
  }
  function pop(palco, txt, em, cor) {
    const s = document.createElement('div'); s.className = 'ex-pop'; s.textContent = txt; if (cor) s.style.textShadow = `0 2px 0 #000, 0 0 8px ${cor}`;
    palco.appendChild(s); s.style.left = (em.x - 14) + 'px'; s.style.top = (em.y - 30) + 'px';
    s.animate([{ opacity: 0, translate: '0 10px', scale: .5 }, { opacity: 1, translate: '0 -8px', scale: 1.2, offset: .35 }, { opacity: 0, translate: '0 -26px', scale: 1 }], { duration: D(900), easing: 'ease-out', fill: 'forwards' })
      .finished.then(() => s.remove(), () => s.remove());
  }
  const tranco = el => el.animate([{ translate: '0 0' }, { translate: '5px -2px' }, { translate: '-4px 1px' }, { translate: '0 0' }], { duration: D(320) });
  const icHTML = k => IC[k] ? `<img src="img/ic_${IC[k]}.png" alt="">` : '★';

  // o Vulto da cena: um da mesa (criatura para Espada, pessoa para Palavra), senão o verso da carta
  function arteVulto(tipo, id) {
    const im = document.querySelector(`.vc.${tipo} .verso img`) || document.querySelector('.vc .verso img');
    return im ? im.getAttribute('src') : `cartas/jogo/${id}_vulto.webp`;
  }
  // os ícones que a carta dá: { CU: 1 } vira um ícone de Confiança ou Urgência; T (qualquer) vira Estrela
  function iconesDa(ef) {
    const lista = []; for (const k in (ef.ic || {})) for (let i = 0; i < ef.ic[k]; i++) lista.push(k);
    return lista;
  }

  async function cenaEspada(c, ef, vivo) {
    const n = Math.max(0, ef.E || 0), vida = Math.max(3, n + 2);
    c.palco.innerHTML = `<div class="ex-fonte"><div class="ex-chip">${Array.from({ length: n }, () => `<span class="ex-ic">${icHTML('E')}</span>`).join('') || `<span class="ex-ic">${icHTML('E')}</span>`}</div><small>${n ? `a carta: ${n} Espada${n > 1 ? 's' : ''}` : 'só os dados'}</small></div>
      <div class="ex-dado"><img src="img/dados/d20_neutro.webp" alt=""><b>?</b></div>
      <div class="ex-alvo"><div class="ex-vulto"><img src="${arteVulto('criatura', c.id)}" alt=""></div><div class="ex-vida">${'<i></i>'.repeat(vida)}</div></div>`;
    c.leg.textContent = `${n ? `Cada Espada da carta tira 1 de Vida do Vulto.` : 'Esta carta não traz Espada própria.'} Cada dado que cair de 1 a 7 tira mais 1.`;
    const P = c.palco, alvo = P.querySelector('.ex-vulto'), barras = [...P.querySelectorAll('.ex-vida i')];
    let resta = vida;
    const tira = () => { resta--; const b = barras[resta]; if (b) b.classList.add('fora'); tranco(alvo); pop(P, '−1', pos(alvo, P), '#d8372a'); };
    await dorme(D(500)); if (!vivo()) return;
    for (const s of [...P.querySelectorAll('.ex-chip .ex-ic')].slice(0, n)) {
      if (!vivo()) return; s.style.visibility = 'hidden';
      await voa(P, icHTML('E'), pos(s, P), pos(alvo, P), D(620)); tira(); await dorme(D(380));
    }
    await rolaDado(c, 5, 'espada', vivo); if (!vivo()) return;
    await voa(P, icHTML('E'), pos(P.querySelector('.ex-dado'), P), pos(alvo, P), D(620)); tira();
    await dorme(D(1500));
  }

  async function cenaPalavra(c, ef, vivo) {
    const da = iconesDa(ef), pede = ['U', 'C', 'V'];
    c.palco.innerHTML = `<div class="ex-fonte"><div class="ex-chip">${da.map(k => `<span class="ex-ic" data-k="${k}">${k.length > 1 ? icHTML(k[0]) : icHTML(k)}</span>`).join('')}</div><small>${da.length ? `a carta: ${da.length} ícone${da.length > 1 ? 's' : ''}` : 'só os dados'}</small></div>
      <div class="ex-dado"><img src="img/dados/d20_neutro.webp" alt=""><b>?</b></div>
      <div class="ex-alvo"><div class="ex-vulto"><img src="${arteVulto('pessoa', c.id)}" alt=""></div><div class="ex-pede">${pede.map(k => `<span data-k="${k}"${k === 'V' ? ' class="tranca"' : ''}><img src="img/ic_${IC[k]}.png" alt="">${k === 'V' ? '<img class="ex-cad" src="img/ic_cadeado.png" alt="">' : ''}</span>`).join('')}</div></div>`;
    const nomes = da.map(k => k === 'T' ? 'um ícone qualquer' : k.split('').map(x => NOME[x]).filter(Boolean).join(' ou ')).filter(Boolean);
    c.leg.textContent = `${nomes.length ? `A carta dá ${nomes.join(' e ')}.` : 'Esta carta não traz ícone próprio.'} Cada dado de 8 a 20 dá mais um. A Urgência enche primeiro e abre o cadeado do Valor; com as três cheias, a Pessoa vira aliada.`;
    const P = c.palco, alvo = P.querySelector('.ex-vulto'), cheio = new Set();
    // o Valor só abre depois da Urgência (cadeado)
    const livre = o => !cheio.has(o) && (o !== 'V' || cheio.has('U'));
    const vaga = k => { const op = k === 'T' ? pede : pede.filter(o => k.includes(o)); const x = op.find(livre) || pede.find(livre) || op[0]; return P.querySelector(`.ex-pede span[data-k="${x}"]`) || P.querySelector('.ex-pede span'); };
    const enche = v => { v.classList.add('cheio'); cheio.add(v.dataset.k); tranco(alvo);
      if (v.dataset.k === 'U') { const t = P.querySelector('.ex-pede span.tranca'); if (t) { t.classList.remove('tranca'); const c = t.querySelector('.ex-cad'); c && c.animate([{ opacity: 1, translate: '0 0' }, { opacity: 0, translate: '0 -14px', rotate: '-25deg' }], { duration: D(600), fill: 'forwards' }); } } };
    // ícone que alterna entre as opções (Confiança ou Urgência) enquanto espera
    const troca = setInterval(() => P.querySelectorAll('.ex-chip .ex-ic[data-k]').forEach(s => { const k = s.dataset.k; if (k.length > 1) { s._i = ((s._i || 0) + 1) % k.length; s.innerHTML = icHTML(k[s._i]); } }), D(700));
    try {
      await dorme(D(500)); if (!vivo()) return;
      for (const s of P.querySelectorAll('.ex-chip .ex-ic')) {
        if (!vivo()) return; const v = vaga(s.dataset.k); s.style.visibility = 'hidden';
        await voa(P, icHTML(v.dataset.k), pos(s, P), pos(v, P), D(620)); enche(v); await dorme(D(380));
      }
      const resto = pede.find(livre) || 'C';
      await rolaDado(c, 14, IC[resto], vivo); if (!vivo()) return;
      const v = P.querySelector(`.ex-pede span[data-k="${resto}"]`);
      await voa(P, icHTML(resto), pos(P.querySelector('.ex-dado'), P), pos(v, P), D(620)); enche(v);
      await dorme(D(1500));
    } finally { clearInterval(troca); }
  }

  async function rolaDado(c, n, face, vivo) {
    const d = c.palco.querySelector('.ex-dado'), im = d.querySelector('img'), b = d.querySelector('b');
    d.style.opacity = 1; let q = 0;
    const gira = setInterval(() => { q = q % 4 + 1; im.src = `img/dados/d20_giro_${q}.webp`; b.textContent = 1 + Math.floor(Math.random() * 20); }, 80);
    await d.animate([{ translate: '0 -40px', rotate: '-200deg', opacity: 0 }, { translate: '0 0', rotate: '0deg', opacity: 1 }], { duration: D(800), easing: 'cubic-bezier(.2,.9,.3,1.15)' }).finished.catch(() => {});
    clearInterval(gira); if (!vivo()) return;
    im.src = `img/dados/d20_${face}.webp`; b.textContent = n;
    d.animate([{ scale: 1 }, { scale: 1.2 }, { scale: 1 }], { duration: D(360) });
    await dorme(D(450));
  }

  // as palavras-chave da carta, uma frase cada, em letra grande (textos do glossário da sessão do jogo: ARC_GLOSSARIO)
  const ICG = { 'Revida': 'revide', 'Compre': 'comprar', 'Guarda': 'guarda_chefe', 'ícone': 'estrela_da_manha', 'Pessoa': 'aliado', 'Criatura': 'batalha', 'Energia': null };
  const semAcento = t => t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  function glossario(zoom, id) {
    const G = global.ARC_GLOSSARIO, C = global.MESA && global.MESA.CARTA; if (!G || !C || !C[id]) return;
    const lista = G.chaves(C[id].ef); if (!lista.length) return;
    const g = document.createElement('div'); g.className = 'ex-gloss';
    g.innerHTML = lista.map(({ chave, frase }) => { const f = chave in ICG ? ICG[chave] : semAcento(chave);
      return `<p>${f ? `<img src="img/ic_${f}.png" alt="" onerror="this.replaceWith(document.createElement('i'))">` : '<i></i>'}<b>${chave}</b><span>${frase}</span></p>`; }).join('');
    zoom.after(g);
    // a lista antiga de termos do jogo sai; fica só a linha do verso
    const velho = zoom.parentElement && zoom.parentElement.querySelector('.gloss');
    if (velho) velho.querySelectorAll('p').forEach(p => { if (!/^Verso/.test(p.textContent.trim())) p.style.display = 'none'; });
  }

  function monta(zoom) {
    if (zoom._ex) return; zoom._ex = true;
    const U = typeof global.U === 'object' ? global.U : (typeof window.eval === 'function' ? (0, eval)('typeof U === "object" ? U : null') : null), M = global.MESA, Pj = global.MESA_DEBUG && global.MESA_DEBUG(); if (!U || !M || !Pj) return;
    const inst = Pj.mao.find(i => i.uid === U.insp); if (!inst) return;
    const ef = M.EF[inst.id] || {};
    glossario(zoom, inst.id);
    if (!ef.cam || ef.cam === 'vicio') return;
    const cena = document.createElement('div'); cena.className = 'ex-cena'; cena.setAttribute('aria-hidden', 'true');
    cena.innerHTML = '<p class="ex-tit">O que esta carta faz</p><div class="ex-palco"></div><p class="ex-leg"></p>';
    zoom.after(cena);
    const c = { id: inst.id, palco: cena.querySelector('.ex-palco'), leg: cena.querySelector('.ex-leg') };
    const vivo = () => cena.isConnected;
    const ordem = ef.cam === 'EP' ? ['E', 'P'] : [ef.cam];
    (async () => {
      if (reduz()) { await (ordem[0] === 'E' ? cenaEspada : cenaPalavra)(c, ef, () => false); return; }
      while (vivo()) for (const k of ordem) { if (!vivo()) return; await (k === 'E' ? cenaEspada : cenaPalavra)(c, ef, vivo); }
    })().catch(e => console.warn('explica', e));
  }

  new MutationObserver(ms => ms.forEach(m => m.addedNodes.forEach(n => {
    if (n.nodeType !== 1) return;
    if (n.classList.contains('zoom')) monta(n); else n.querySelectorAll && n.querySelectorAll('.zoom').forEach(monta);
  }))).observe(document.documentElement, { childList: true, subtree: true });
  global.EXPLICA_CARTA = { monta };
})(window);
