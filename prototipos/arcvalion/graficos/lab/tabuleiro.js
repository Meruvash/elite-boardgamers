/* tabuleiro.js — cenas do tabuleiro hexagonal da invasão (Arcvalion). MIT, sessão de gráficos, 05/12/2026.
 *
 * Ideia do autor (05/12/2026): o jogo mantém o layout de cartas, e o tabuleiro hexagonal entra como CENA nos dois
 * momentos que contam a história da defesa: quando os Vultos invadem (fim do turno) e quando uma carta vence um Vulto.
 * Referências: Fate: Defensores de Grimheim (monstros andando até a cidade), Jornadas na Terra-média (peças em pé
 * sobre hexágonos), Vampire Crawlers (câmera baixa sobre a masmorra), Into the Breach (intenção visível no mapa).
 * Matemática dos hexágonos própria, seguindo o guia da Red Blob Games (pontudos, linhas ímpares deslocadas, "odd-r").
 *
 * Uso (o jogo monta as fotos com o próprio estado, ver aplicar_fx.py):
 *   foto = { ondas: { campo: { dist, vultos: [{ uid, arte, vida, atk }] } | null, muralha: ..., portao: ... },
 *            acamp: [[uid...], [], [], []], bairros: [{ id, nome, integ, max, caido }], alvo: índice do bairro ameaçado | -1 }
 *   await TAB.invasao(antes, depois)        // ataque ao bairro, estrada andando, grupo novo descendo da Névoa
 *   await TAB.vitoria(antes, uid, aliado, atraso) // a peça sai da estrada: desfaz-se (Espada) ou vira aliada e vai para a cidade (Palavra)
 * Tocar na cena pula. Com "Reduzir movimento", as cenas não rodam (devolvem na hora).
 * Camada 49: acima da mesa e dos efeitos (45), abaixo da faixa de resultado (50), do resumo do turno (55) e das folhas (60).
 */
(function (global) {
  'use strict';
  const TAB = { velocidade: 1, base: '' };
  const reduz = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
  const D = ms => ms / (TAB.velocidade || 1);
  const NS = 'http://www.w3.org/2000/svg', R = 29, W = Math.sqrt(3) * R, DY = 1.5 * R, OX = 22, OY = 34, LARG = 390, ALT = 548;

  const centro = (c, r) => ({ x: OX + W * (c + .5 * (r & 1)) + W / 2, y: OY + DY * r + R });
  const cantos = ({ x, y }) => Array.from({ length: 6 }, (_, i) => { const a = Math.PI / 180 * (60 * i - 30); return `${(x + R * Math.cos(a)).toFixed(1)},${(y + R * Math.sin(a)).toFixed(1)}`; }).join(' ');
  const k = h => h[0] + ',' + h[1];
  const NEVOA = [3, 0], PORTA = [3, 9];
  const CAMINHO = [[3, 0], [3, 1], [3, 2], [2, 3], [2, 4], [2, 5], [3, 6], [3, 7], [3, 8], [3, 9]];
  const ZONAS = { campo: [2, 3], muralha: [3, 6], portao: [3, 8] };
  const ORDEM = ['campo', 'muralha', 'portao'], NOME = { campo: 'Campo', muralha: 'Muralha', portao: 'Portão' };
  const HEX_B = [[0, 10], [2, 11], [4, 11], [6, 10]];   // os 4 bairros, na ordem de P.dist, abertos em leque a partir da porta da cidade
  const idx = h => CAMINHO.findIndex(p => p[0] === h[0] && p[1] === h[1]);
  const posNoHex = (h, i, n) => { const q = centro(...h), d = n > 1 ? (i - (n - 1) / 2) * Math.min(30, 84 / n) : 0; return { x: q.x + d, y: q.y + 12 - Math.abs(d) * .15 }; };
  const espera = ms => new Promise(r => setTimeout(r, D(ms)));

  let css = false;
  function estilo() {
    if (css) return; css = true;
    const s = document.createElement('style'); s.id = 'tab-css';
    s.textContent = `
.tab-cena { position: fixed; inset: 0; z-index: 49; display: grid; place-items: center; overflow: hidden; perspective: 900px; perspective-origin: 50% 10%;
  background: radial-gradient(120% 80% at 50% 35%, rgba(42,33,72,.94), rgba(10,7,20,.97)); cursor: pointer; --tilt: 32deg; }
.tab-cena .tab { position: relative; width: ${LARG}px; height: ${ALT}px; transform-style: preserve-3d; transform-origin: 50% 50%; }
.tab-cena .chao { position: absolute; inset: -30px -40px; border-radius: 18px; background-size: cover; background-position: 50% 58%;
  box-shadow: 0 0 0 3px #3a2a14, 0 0 0 7px #8a6a32, 0 40px 60px #000c; filter: saturate(.8) brightness(.62); }
.tab-cena .chao::after { content: ""; position: absolute; inset: 0; border-radius: inherit; background: radial-gradient(70% 55% at 50% 55%, transparent 40%, #120c22cc 100%), linear-gradient(#2a1d4acc, transparent 22%); }
.tab-cena svg { position: absolute; left: 0; top: 0; overflow: visible; }
.tab-cena .hx { fill: rgba(20,14,36,.18); stroke: rgba(255,236,190,.16); stroke-width: 1; }
.tab-cena .hx.estrada { fill: rgba(244,226,180,.38); stroke: rgba(255,230,160,.65); stroke-width: 1.6; }
.tab-cena .hx.zona { fill: rgba(244,226,180,.45); stroke: #e9c46a; stroke-width: 2.4; }
.tab-cena .hx.nevoa { fill: rgba(120,80,200,.35); stroke: #b79cff; stroke-width: 2; }
.tab-cena .trilha { fill: none; stroke: #f6deaa; stroke-width: 5; stroke-linecap: round; stroke-linejoin: round; opacity: .55; stroke-dasharray: 2 9; }
.tab-cena .empe, .tab-cena .vt { position: absolute; transform-origin: 50% 100%; transform: translate(-50%, -100%) rotateX(calc(-1 * var(--tilt))); }
.tab-cena .rot { font: 800 13px var(--f-tit, Georgia, serif); letter-spacing: .08em; color: #fff3d0; text-transform: uppercase; padding: 2px 8px; border-radius: 6px;
  background: linear-gradient(#4a3416, #2a1c0a); box-shadow: 0 0 0 1px #e9c46a, 0 3px 6px #000a; white-space: nowrap; }
.tab-cena .rot.n { background: linear-gradient(#4b2f86, #2a1a52); box-shadow: 0 0 0 1px #b79cff, 0 0 14px #8a5cff99; }
.tab-cena .bruma { position: absolute; width: 150px; height: 90px; margin: -45px 0 0 -75px; border-radius: 50%; background: radial-gradient(closest-side, #a07cffaa, #6a3fd655 55%, transparent); filter: blur(6px); animation: tabBruma 4s ease-in-out infinite; }
@keyframes tabBruma { 50% { scale: 1.18 .9; opacity: .7; } }
.tab-cena .bairro { position: absolute; width: 58px; height: 66px; margin: -33px 0 0 -29px; clip-path: polygon(50% 0, 100% 25%, 100% 75%, 50% 100%, 0 75%, 0 25%); background-size: 210% auto; background-position: 50% 42%; }
.tab-cena .bairro.caido { filter: grayscale(1) brightness(.5); }
.tab-cena .bplaca { text-align: center; }
.tab-cena .bplaca .nome { font: 800 13px var(--f-tit, Georgia, serif); color: #fff3d0; text-shadow: 0 1px 2px #000, 0 0 6px #000; }
.tab-cena .pips { display: flex; gap: 2px; justify-content: center; margin-top: 1px; }
.tab-cena .pips i { width: 8px; height: 8px; border-radius: 2px; background: #3a1410; box-shadow: 0 0 0 1px #000; }
.tab-cena .pips i.on { background: linear-gradient(#ffd36a, #c8902a); }
.tab-cena .ameaca { animation: tabPerigo 1.1s ease-in-out infinite; }
@keyframes tabPerigo { 50% { filter: saturate(1.3) brightness(1.3) drop-shadow(0 0 6px #f00); } }
.tab-cena .vt { width: 48px; height: 66px; }
.tab-cena .vt .base { position: absolute; left: 50%; bottom: -6px; width: 44px; height: 13px; margin-left: -22px; border-radius: 50%; background: radial-gradient(#1a1208, #000); box-shadow: 0 0 0 2px #8a6a32, 0 4px 8px #000; }
.tab-cena .vt .fig { position: absolute; inset: 0 0 4px; border-radius: 22px 22px 6px 6px; background-size: 150% auto; background-position: 50% 16%; box-shadow: 0 0 0 2px #2a1c0a, 0 0 0 3.5px #c9a35a, 0 8px 14px #000c; }
.tab-cena .vt .st { position: absolute; left: -6px; right: -6px; bottom: 6px; display: flex; justify-content: space-between; }
.tab-cena .vt .st span { font: 900 13px var(--f-tit, Georgia, serif); color: #fff; padding: 0 4px; border-radius: 99px; text-shadow: 0 1px 1px #000; }
.tab-cena .vt .st .v { background: #7a1a10; box-shadow: 0 0 0 1.5px #ffb09a; } .tab-cena .vt .st .a { background: #3a2a6a; box-shadow: 0 0 0 1.5px #b79cff; }
.tab-cena .vt.aliado .fig { box-shadow: 0 0 0 2px #2a1c0a, 0 0 0 3.5px #ffd36a, 0 0 22px #ffd36acc; }
.tab-cena .sombra { position: absolute; width: 44px; height: 16px; margin: -8px 0 0 -22px; border-radius: 50%; background: radial-gradient(#000c, transparent 70%); }
.tab-cena .dano { font: 900 20px var(--f-tit, Georgia, serif); color: #fff; background: #b3241a; padding: 0 8px; border-radius: 7px; box-shadow: 0 0 0 2px #ffcf9a, 0 0 14px #ff3a2a; }
.tab-cena .faixa { position: absolute; z-index: 2; left: 50%; top: max(14px, env(safe-area-inset-top)); translate: -50% 0; padding: 7px 18px; border-radius: 10px; white-space: nowrap;
  font: 800 18px var(--f-tit, Georgia, serif); color: #3b2a17; background: linear-gradient(170deg, #f7eed6, #e4cf9f); box-shadow: 0 0 0 1.5px #8a6a32, 0 0 0 4px rgba(40,24,8,.55), 0 10px 22px #000a; }
.tab-cena .pula { position: absolute; z-index: 2; right: 12px; bottom: max(12px, env(safe-area-inset-bottom)); font: 700 14px var(--f-txt, system-ui); color: #e8dcff; opacity: .8; }
.tab-cena svg .seta { fill: none; stroke-width: 4.5; stroke-linecap: round; stroke-dasharray: 10 8; animation: tabCorre .9s linear infinite; }
.tab-cena svg .seta.ataca { stroke: #ff5a4a; stroke-width: 5.5; } .tab-cena svg .seta.anda { stroke: #ffe08a; }
@keyframes tabCorre { to { stroke-dashoffset: -36; } }`;
    document.head.appendChild(s);
  }

  // monta a cena com a foto dada; devolve { el, tab, pecas, mostra(foto), peca(uid) }
  function montar(foto, texto) {
    estilo();
    const el = document.createElement('div'); el.className = 'tab-cena'; el.setAttribute('role', 'img'); el.setAttribute('aria-label', texto);
    el.innerHTML = `<div class="faixa">${texto}</div><div class="pula">toque para pular</div><div class="tab"><div class="chao"></div><svg width="${LARG}" height="${ALT}"></svg><div class="pecas"></div></div>`;
    document.body.appendChild(el);
    const tab = el.querySelector('.tab'), svg = el.querySelector('svg'), pecas = el.querySelector('.pecas');
    el.querySelector('.chao').style.backgroundImage = `url("${TAB.base}img/mesa/mapa_jornada.webp")`;
    // cabe na tela: a mesa inclinada inteira, com folga para a faixa de cima
    const esc = Math.min(1.1, (innerWidth - 8) / (LARG + 80), (innerHeight - 90) / (ALT * .92));
    tab.style.transform = `translateY(18px) scale(${esc.toFixed(3)}) rotateX(var(--tilt))`;
    const est = new Set(CAMINHO.map(k)), zon = new Set(Object.values(ZONAS).map(k)), bai = new Set(HEX_B.map(k));
    let g = '';
    for (let r = 0; r <= 11; r++) for (let c = 0; c < 7; c++) { const h = [c, r]; if (bai.has(k(h))) continue;
      g += `<polygon class="hx${k(h) === k(NEVOA) ? ' nevoa' : zon.has(k(h)) ? ' zona' : est.has(k(h)) ? ' estrada' : ''}" points="${cantos(centro(c, r))}"/>`; }
    const pt = centro(...PORTA);
    g += `<path class="trilha" d="M${CAMINHO.map(h => { const q = centro(...h); return q.x + ' ' + q.y; }).join(' L')}"/>${HEX_B.map(h => { const q = centro(...h); return `<path class="trilha" d="M${pt.x} ${pt.y} Q${(pt.x + q.x) / 2} ${pt.y + 4} ${q.x} ${q.y}"/>`; }).join('')}<g class="setas"></g>`;
    svg.innerHTML = g;
    const add = (cls, x, y, html) => { const e = document.createElement('div'); e.className = cls; e.style.left = x + 'px'; e.style.top = y + 'px'; e.innerHTML = html; pecas.appendChild(e); return e; };
    const n = centro(...NEVOA); add('bruma', n.x, n.y, ''); add('empe rot n', n.x, n.y - 26, 'Névoa');
    ORDEM.forEach(z => { const q = centro(...ZONAS[z]), lado = z === 'campo' ? -1 : 1; add('empe rot', q.x + lado * 84, q.y - 8, NOME[z]); });
    const B = foto.bairros.slice(0, 4).map((b, i) => { const q = centro(...HEX_B[i]);
      const bx = add('bairro' + (b.caido ? ' caido' : ''), q.x, q.y, ''); bx.style.backgroundImage = `url("${TAB.base}img/mesa/distrito_${b.id}.webp")`;
      const pl = add('empe bplaca', q.x, q.y + 30, ''); return { bx, pl, q, b: { ...b } }; });
    const pips = i => { const b = B[i].b; B[i].pl.innerHTML = `<div class="nome">${b.nome}</div><div class="pips">${Array.from({ length: b.max }, (_, j) => `<i class="${j < b.integ ? 'on' : ''}"></i>`).join('')}</div>`; };
    B.forEach((_, i) => pips(i));
    const P = new Map();   // uid -> { e, s, x, y }
    const figura = (v, x, y) => {
      const s = add('sombra', x, y, ''), e = add('vt', x, y, `<span class="base"></span><span class="fig" style='background-image:url("${TAB.base}${v.arte}")'></span><span class="st"><span class="v">♥${v.vida}</span><span class="a">⚔${v.atk}</span></span>`);
      const p = { e, s, x, y }; P.set(v.uid, p); return p; };
    ORDEM.forEach(z => { const o = foto.ondas[z]; if (o) o.vultos.forEach((v, i) => { const q = posNoHex(ZONAS[z], i, o.vultos.length); figura(v, q.x, q.y); }); });
    (foto.acamp || []).forEach((l, d) => (l || []).forEach((v, i) => { if (!B[d]) return; const q = { x: B[d].q.x - 14 + i * 14, y: B[d].q.y + 6 }; const p = figura(v, q.x, q.y); p.e.style.scale = '.7'; }));
    const setas = f => { const sg = svg.querySelector('.setas'); let h = '';
      const linha = (pts, cls) => h += `<path class="seta ${cls}" d="M${pts.map(q => q.x + ' ' + q.y).join(' L')}"/>`;
      ORDEM.forEach((z, zi) => { const o = f.ondas[z]; if (!o || !o.vultos.length) return;
        if (z === 'portao') { if (f.alvo >= 0 && B[f.alvo]) linha([centro(...ZONAS.portao), centro(...PORTA), B[f.alvo].q], 'ataca'); return; }
        linha(CAMINHO.slice(idx(ZONAS[z]), idx(ZONAS[ORDEM[zi + 1]]) + 1).map(h2 => centro(...h2)), 'anda'); });
      sg.innerHTML = h; B.forEach((b, i) => b.bx.classList.toggle('ameaca', i === f.alvo)); };
    setas(foto);
    return { el, tab, pecas, B, P, pips, figura, setas, add };
  }

  // anda uma peça até (x, y), passando pelos centros do caminho entre dois hexágonos, com pulinhos
  async function anda(p, pontos, atraso = 0) {
    let { x, y } = p;
    await espera(atraso);
    for (const q of pontos) {
      const dx = q.x - x, dy = q.y - y;
      p.s.animate([{ translate: '0 0' }, { translate: `${dx}px ${dy}px` }], { duration: D(260), easing: 'ease-in-out', fill: 'forwards' });
      await p.e.animate([{ translate: '0 0' }, { translate: `${dx * .5}px ${dy * .5 - 14}px`, offset: .5 }, { translate: `${dx}px ${dy}px` }], { duration: D(260), easing: 'ease-in-out', fill: 'forwards' }).finished;
      // assenta: move o ponto de origem para o novo lugar e zera a animação
      x = q.x; y = q.y; p.e.style.left = p.s.style.left = x + 'px'; p.e.style.top = p.s.style.top = y + 'px';
      p.e.getAnimations().forEach(a => a.cancel()); p.s.getAnimations().forEach(a => a.cancel());
    }
    p.x = x; p.y = y;
  }
  const trecho = (de, ate) => CAMINHO.slice(idx(de) + 1, idx(ate) + 1).map(h => centro(...h));

  // as cenas entram em fila: se o turno se encerra sozinho enquanto a cena da vitória roda, a invasão espera ela acabar
  let fila = Promise.resolve();
  const naFila = fn => { const r = fila.then(fn); fila = r.catch(() => {}); return r; };
  // a cena roda até o fim ou até o toque; sai com um esmaecer
  function rodar(cena, roteiro) {
    return new Promise(fim => {
      let acabou = false;
      const sai = () => { if (acabou) return; acabou = true;
        cena.el.animate([{ opacity: 1 }, { opacity: 0 }], { duration: D(260), fill: 'forwards' }).finished.then(() => { cena.el.remove(); fim(); }); };
      cena.el.addEventListener('pointerdown', sai);
      cena.el.animate([{ opacity: 0 }, { opacity: 1 }], { duration: D(260) });
      cena.tab.animate([{ translate: '0 30px', scale: '.94' }, { translate: '0 0', scale: '1' }], { duration: D(420), easing: 'cubic-bezier(.2,.9,.3,1.1)', composite: 'add' });
      Promise.resolve().then(roteiro).catch(e => console.warn('TAB', e)).then(() => espera(700)).then(sai);
    });
  }
  const lugarDe = foto => { const m = new Map(); ORDEM.forEach(z => { const o = foto.ondas[z]; if (o) o.vultos.forEach((v, i) => m.set(v.uid, { z, i, n: o.vultos.length, v })); });
    (foto.acamp || []).forEach((l, d) => (l || []).forEach(v => m.set(v.uid, { acamp: d, v }))); return m; };

  /* Fim do turno: o grupo do Portão ataca, a estrada anda, a Névoa solta o grupo novo. */
  TAB.invasao = (antes, depois) => {
    if (reduz() || !antes || !depois) return Promise.resolve();
    return naFila(() => cenaInvasao(antes, depois));
  };
  function cenaInvasao(antes, depois) {
    const cena = montar(antes, 'Os Vultos avançam');
    const A = lugarDe(antes), B2 = lugarDe(depois);
    return rodar(cena, async () => {
      await espera(500);
      // 1) quem estava no Portão e saiu da estrada: avança sobre o bairro; acampa nele ou se desfaz
      const doPortao = [...A].filter(([u, l]) => l.z === 'portao' && !(B2.get(u) && B2.get(u).z));
      const feridos = antes.bairros.map((b, i) => depois.bairros[i] && depois.bairros[i].integ < b.integ ? i : -1).filter(i => i >= 0);
      const alvo = feridos[0] ?? antes.alvo;
      if (doPortao.length && cena.B[alvo]) {
        cena.el.querySelector('.faixa').textContent = `Atacam o ${cena.B[alvo].b.nome}!`;
        const q = cena.B[alvo].q;
        await Promise.all(doPortao.map(([u], i) => { const p = cena.P.get(u); return p && p.e.animate([{ translate: '0 0' }, { translate: `${(q.x - p.x) * .75}px ${(q.y - p.y) * .75 - 10}px`, offset: .45 }, { translate: '0 0' }],
          { duration: D(560), delay: D(i * 90), easing: 'cubic-bezier(.5,0,.3,1)' }).finished; }));
      }
      feridos.forEach(i => { const b = cena.B[i], dano = antes.bairros[i].integ - depois.bairros[i].integ;
        b.bx.animate([{ filter: 'none', translate: '0 0' }, { filter: 'brightness(2.2) saturate(2) hue-rotate(-20deg)', translate: '-5px 0' }, { translate: '5px 0' }, { filter: 'none', translate: '0 0' }], { duration: D(460) });
        const d = cena.add('empe', b.q.x + 24, b.q.y - 14, `<span class="dano">−${dano}</span>`);
        d.animate([{ opacity: 0, translate: '0 10px' }, { opacity: 1, translate: '0 0', offset: .3 }, { opacity: 1 }], { duration: D(900), fill: 'forwards' });
        b.b.integ = depois.bairros[i].integ; cena.pips(i); if (depois.bairros[i].caido) b.bx.classList.add('caido'); });
      if (feridos.length) cena.tab.animate([{ translate: '0 0' }, { translate: '0 4px' }, { translate: '0 -3px' }, { translate: '0 0' }], { duration: D(280), composite: 'add' });
      await Promise.all(doPortao.map(async ([u]) => { const p = cena.P.get(u), d = B2.get(u); if (!p) return;
        if (d && d.acamp != null && cena.B[d.acamp]) { const q = cena.B[d.acamp].q; await anda(p, [{ x: q.x, y: q.y + 6 }]); p.e.animate([{ scale: '1' }, { scale: '.7' }], { duration: D(200), fill: 'forwards' }); }
        else { await p.e.animate([{ opacity: 1 }, { opacity: 0, filter: 'blur(5px)' }], { duration: D(420), fill: 'forwards' }).finished; p.s.remove(); } }));
      if (doPortao.length || feridos.length) await espera(350);
      // 2) a estrada anda: do mais perto ao mais longe, para os grupos não se cruzarem
      cena.el.querySelector('.faixa').textContent = 'A estrada anda';
      for (const z of ['muralha', 'campo']) {
        const vao = [...A].filter(([u, l]) => l.z === z && B2.get(u) && B2.get(u).z && B2.get(u).z !== z);
        await Promise.all(vao.map(([u], i) => { const p = cena.P.get(u), d = B2.get(u); if (!p) return null;
          const fim = posNoHex(ZONAS[d.z], d.i, d.n), pts = trecho(ZONAS[z], ZONAS[d.z]); pts[pts.length - 1] = fim; return anda(p, pts, i * 70); }));
      }
      // 3) a Névoa solta quem é novo na estrada
      const novos = [...B2].filter(([u, l]) => l.z && !A.has(u));
      if (novos.length) {
        cena.el.querySelector('.faixa').textContent = 'Da Névoa desce um grupo novo';
        const n0 = centro(...NEVOA);
        await Promise.all(novos.map(([u, l], i) => { const p = cena.figura(l.v, n0.x, n0.y); p.e.animate([{ opacity: 0, filter: 'brightness(.2) blur(4px)' }, { opacity: 1, filter: 'none' }], { duration: D(380), fill: 'backwards', delay: D(i * 120) });
          const fim = posNoHex(ZONAS[l.z], l.i, l.n), pts = trecho(NEVOA, ZONAS[l.z]); pts[pts.length - 1] = fim; return anda(p, pts, 200 + i * 120); }));
      }
      cena.setas(depois);
      cena.el.querySelector('.faixa').textContent = depois.alvo >= 0 && cena.B[depois.alvo] ? `Próximo alvo: ${cena.B[depois.alvo].b.nome}` : 'A estrada está livre';
      await espera(700);
    });
  }

  /* Um Vulto vencido sai da estrada: Espada, ele se desfaz; Palavra, vira aliado e caminha até a cidade. */
  TAB.vitoria = (antes, uid, aliado, atraso = 0) => {   // atraso: espera a animação da carta acabar, já dentro da fila
    if (reduz() || !antes) return Promise.resolve();
    const A = lugarDe(antes), l = A.get(uid); if (!l) return Promise.resolve();
    return naFila(() => espera(atraso).then(() => cenaVitoria(antes, uid, aliado, l)));
  };
  function cenaVitoria(antes, uid, aliado, l) {
    const cena = montar(antes, aliado ? 'Agora é seu aliado' : 'A estrada fica mais livre');
    const p = cena.P.get(uid);
    return rodar(cena, async () => {
      // aproxima a câmera do Vulto vencido
      const ox = (LARG / 2 - p.x) * .5, oy = (ALT / 2 - p.y) * .5;
      cena.tab.animate([{ translate: '0 0', scale: '1' }, { translate: `${ox}px ${oy}px`, scale: '1.35' }], { duration: D(520), easing: 'cubic-bezier(.3,.8,.2,1)', fill: 'forwards', composite: 'add' });
      await espera(560);
      if (aliado) {
        p.e.classList.add('aliado');
        p.e.animate([{ filter: 'none' }, { filter: 'brightness(1.8) drop-shadow(0 0 12px #ffd36a)' }, { filter: 'brightness(1.1)' }], { duration: D(600), fill: 'forwards' });
        await espera(450);
        const pts = CAMINHO.slice(idx(ZONAS[l.z]) + 1).map(h => centro(...h)); pts.push({ x: centro(...PORTA).x, y: centro(...PORTA).y + 30 });
        await anda(p, pts.slice(0, 4));
        await p.e.animate([{ opacity: 1 }, { opacity: 0 }], { duration: D(300), fill: 'forwards' }).finished;
      } else {
        p.e.animate([{ translate: '0 0' }, { translate: '-5px 0', filter: 'brightness(2.4)' }, { translate: '5px 0' }, { translate: '0 0' }], { duration: D(240) });
        await espera(260);
        p.s.animate([{ opacity: 1 }, { opacity: 0 }], { duration: D(500), fill: 'forwards' });
        await p.e.animate([{ opacity: 1, filter: 'none' }, { opacity: 0, filter: 'blur(7px) brightness(2)', translate: '0 -26px' }], { duration: D(620), fill: 'forwards' }).finished;
      }
    });
  }

  global.TAB = TAB;
})(window);
