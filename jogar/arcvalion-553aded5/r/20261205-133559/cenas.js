/* cenas.js: Etapa 3 da auditoria gráfica (05/12/2026). Licença MIT. Sem biblioteca. Junto com cenas.css.
 *
 *  1) Acampamento: a fogueira no alto da tela, com a pintura da "fogueira da margem" (arte que o jogo já tem) num
 *     zoom lento (Ken Burns), e o fogo vivo por cima, desenhado em código: luz que tremula, línguas de chama e brasas
 *     que sobem. Na aba Fogueira, os talentos viram medalhões com um anel de ouro que enche a cada nível, ligados por
 *     uma trilha; o que dá para comprar pulsa, e o que acabou de subir solta faíscas.
 *  2) Abertura de cada profundeza da Descida: a arte do lugar em zoom lento, com o ar do lugar (ambiente.js) por cima,
 *     e o texto entrando frase por frase, com tempo de leitura (toque adianta). O botão Descer fica sempre à vista.
 *  3) No computador e no tablet (de 700 px de largura para cima): as laterais vazias ganham a arte do lugar, desfocada e
 *     escurecida, com o ar do lugar se mexendo. No celular nada muda.
 *
 * Uso: carregar depois dos tela_*.js, do ambiente.js e do transicao.js e chamar CENAS.ligar() (envolve o render() do jogo).
 * Com "Reduzir movimento": as imagens ficam paradas, sem partículas, e o texto aparece inteiro. */
(function (global) {
  'use strict';
  const reduz = () => { try { return matchMedia('(prefers-reduced-motion: reduce)').matches || !!(global.FX && global.FX.semMovimento); } catch (e) { return false; } };
  const DPR = () => Math.min(1.5, global.devicePixelRatio || 1);
  const rnd = (a, b) => a + Math.random() * (b - a);
  const LUGARES = ['criptas', 'rio', 'saloes', 'floresta', 'coracao'];
  // arte exclusiva da sessão de arte (05/12/2026, acampamento.webp 1600x900): chamas pintadas em x 49,5% e y 64%, toras perto de 71%.
  // fx/fy: o pé das chamas animadas; px/py: a posição do recorte (igual ao object-position do cenas.css). 
  const ARTE_FOGO = { src: global.CENAS_ARTE_FOGO || 'img/acampamento/acampamento.webp',   // no jogo: img/acampamento/; a prévia aponta para o laboratório
    w: 1600, h: 900, fx: .494, fy: .70, px: .5, py: .55, k: 3 };   // k: tamanho das chamas em relação à pintura

  /* ---------- carimbos (desenhados uma vez) ---------- */
  const car = {};
  function brilho(cor, r) {
    const k = cor + r; if (car[k]) return car[k];
    const c = document.createElement('canvas'); c.width = c.height = r * 2; const g = c.getContext('2d');
    const gr = g.createRadialGradient(r, r, 0, r, r, r); gr.addColorStop(0, cor); gr.addColorStop(.4, cor.replace(/[\d.]+\)$/, '0.35)')); gr.addColorStop(1, 'rgba(0,0,0,0)');
    g.fillStyle = gr; g.fillRect(0, 0, r * 2, r * 2); return (car[k] = c);
  }
  function chama() {   // uma língua de fogo: gota alongada, branca-amarela no pé e laranja na ponta
    if (car.chama) return car.chama;
    const c = document.createElement('canvas'); c.width = 40; c.height = 90; const g = c.getContext('2d');
    const gr = g.createLinearGradient(0, 90, 0, 0); gr.addColorStop(0, 'rgba(255,245,200,.95)'); gr.addColorStop(.35, 'rgba(255,190,70,.85)'); gr.addColorStop(.75, 'rgba(240,90,30,.5)'); gr.addColorStop(1, 'rgba(200,40,20,0)');
    g.fillStyle = gr; g.beginPath(); g.moveTo(20, 2); g.bezierCurveTo(30, 30, 39, 55, 34, 74); g.quadraticCurveTo(20, 92, 6, 74); g.bezierCurveTo(1, 55, 10, 30, 20, 2); g.fill();
    return (car.chama = c);
  }

  /* ---------- um laço de animação num canvas, que pausa quando o canvas sai da tela e volta quando o jogo o devolve ---------- */
  function laco(el, criar, passo) {
    const g = el.getContext('2d'); let w = 0, h = 0, est = null, ult = 0, t = 0, id = 0, vivo = true;
    const medir = () => { const r = el.getBoundingClientRect(), d = DPR(); if (!r.width || !r.height) return false;
      if (Math.round(r.width) !== w || Math.round(r.height) !== h) { w = Math.round(r.width); h = Math.round(r.height); el.width = w * d; el.height = h * d; g.setTransform(d, 0, 0, d, 0, 0); est = criar(w, h); } return true; };
    const quadro = agora => {
      if (!vivo) return;
      if (!el.isConnected) { id = 0; ult = 0; return; }   // fora da tela: para; acordar() recomeça
      id = requestAnimationFrame(quadro);
      if (document.hidden) { ult = agora; return; }
      const dt = Math.min(.05, ult ? (agora - ult) / 1000 : 0); ult = agora; t += dt;
      if (!medir()) return; g.clearRect(0, 0, w, h); try { passo(g, est, dt, t, w, h); } catch (e) { vivo = false; console.warn('CENAS', e); }
    };
    return { acordar() { if (vivo && !id && !reduz()) id = requestAnimationFrame(quadro); }, parar() { vivo = false; cancelAnimationFrame(id); } };
  }
  const canvas = cls => { const c = document.createElement('canvas'); c.className = cls; c.setAttribute('aria-hidden', 'true'); return c; };

  /* ---------- o fogo (no quadro do Acampamento) ---------- */
  // mapeia o ponto do fogo da pintura para o quadro, com object-fit: cover e a mesma posição do CSS
  function pontoFogo(w, h) {
    const A = ARTE_FOGO, s = Math.max(w / A.w, h / A.h);
    return { x: (w - A.w * s) * A.px + A.fx * A.w * s, y: (h - A.h * s) * A.py + A.fy * A.h * s, s };
  }
  const FOGO = {
    criar(w, h) {
      const f = pontoFogo(w, h);
      return { f, brasas: Array.from({ length: 26 }, () => ({ vida: 0, espera: rnd(0, 3) })), linguas: Array.from({ length: 7 }, (_, i) => ({ dx: (i - 3) * 5 * f.s * ARTE_FOGO.k, f: rnd(0, 6.3), v: rnd(5, 8), a: rnd(.4, .65) })) };
    },
    passo(g, e, dt, t, w, h) {
      const { x, y, s } = e.f, k = s * ARTE_FOGO.k;   // chamas e brasas na escala do fogo pintado
      // a tremulação: soma de senos (barata e sem padrão visível)
      const tr = .75 + .12 * Math.sin(t * 7.3) + .08 * Math.sin(t * 13.1 + 1) + .05 * Math.sin(t * 23.7 + 2);
      g.save(); g.globalCompositeOperation = 'lighter';
      // 1) a luz do fogo nos rostos em volta
      const R = Math.max(w, h) * .62 * (.94 + tr * .08), gr = g.createRadialGradient(x, y, 0, x, y, R);
      gr.addColorStop(0, `rgba(255,150,60,${.26 * tr})`); gr.addColorStop(.35, `rgba(255,110,40,${.10 * tr})`); gr.addColorStop(1, 'rgba(255,90,30,0)');
      g.fillStyle = gr; g.fillRect(0, 0, w, h);
      // 2) as línguas de chama, dançando sobre o fogo pintado
      const ch = chama();
      for (const l of e.linguas) {
        const alt = (30 + 12 * Math.sin(t * l.v + l.f) + 6 * Math.sin(t * l.v * 2.3 + l.f)) * k, larg = alt * .38;   // discretas: a pintura do fogo aparece por baixo
        g.globalAlpha = l.a * (.55 + .25 * Math.sin(t * l.v * 1.7 + l.f));
        g.save(); g.translate(x + l.dx + Math.sin(t * 3 + l.f) * 2 * k, y + 4 * k); g.rotate(Math.sin(t * 2.2 + l.f) * .12);
        g.drawImage(ch, -larg / 2, -alt, larg, alt); g.restore();
      }
      g.globalAlpha = .8 * tr; const b = brilho('rgba(255,220,140,.9)', 30); g.drawImage(b, x - 30 * k, y - 26 * k, 60 * k, 44 * k);
      // 3) as brasas: nascem no fogo, sobem em espiral, esfriam e somem
      for (let i = 0; i < e.brasas.length; i++) {
        let q = e.brasas[i];
        if (q.espera > 0) { q.espera -= dt; continue; }   // nascem aos poucos, não todas de uma vez
        if (q.vida <= 0) q = e.brasas[i] = { x: x + rnd(-14, 14) * k, y: y - rnd(0, 10) * k, vy: rnd(28, 60) * k, vida: rnd(1.6, 3.4), tot: 0, f: rnd(0, 6.3), r: rnd(1, 2.3) * k };
        q.tot += dt; q.vida -= dt; q.y -= q.vy * dt; q.x += Math.sin(t * 2 + q.f + q.tot * 2) * 14 * k * dt;
        const a = Math.max(0, Math.min(1, q.vida / 1.2)) * Math.min(1, q.tot * 3);
        g.globalAlpha = a; const cor = q.tot < .8 ? 'rgba(255,220,120,.95)' : 'rgba(255,120,50,.95)';
        g.drawImage(brilho(cor, 8), q.x - q.r * 3, q.y - q.r * 3, q.r * 6, q.r * 6);
      }
      g.restore();
    }
  };

  /* brasas soltas subindo (nas laterais do Acampamento no computador) */
  const BRASAS = {
    criar: (w, h) => ({ p: Array.from({ length: 40 }, () => ({ x: rnd(0, w), y: rnd(0, h), v: rnd(18, 46), f: rnd(0, 6.3), r: rnd(1.2, 3) })) }),
    passo(g, e, dt, t, w, h) {
      g.save(); g.globalCompositeOperation = 'lighter';
      for (const q of e.p) {
        q.y -= q.v * dt; q.x += Math.sin(t * .9 + q.f) * 12 * dt; if (q.y < -8) { q.y = h + 8; q.x = rnd(0, w); }
        g.globalAlpha = .45 + .35 * Math.sin(t * 3 + q.f); g.drawImage(brilho('rgba(255,150,70,.95)', 8), q.x - q.r * 2.5, q.y - q.r * 2.5, q.r * 5, q.r * 5);
      }
      g.restore();
    }
  };

  // Ken Burns: animação de script (sobrevive quando o jogo tira o elemento da tela e o devolve no redesenho seguinte)
  function kenBurns(el, de, para, seg) {
    if (reduz()) return null;
    return el.animate([{ transform: de }, { transform: para }], { duration: seg * 1000, iterations: Infinity, direction: 'alternate', easing: 'ease-in-out' });
  }

  /* ---------- 1) Acampamento ---------- */
  let quadroAc = null;
  function quadroAcampamento() {
    if (quadroAc) return quadroAc;
    const el = document.createElement('div'); el.className = 'ac-cena'; el.setAttribute('aria-hidden', 'true');
    el.innerHTML = `<div class="ac-quadro"><img src="${ARTE_FOGO.src}" alt="" draggable="false"></div>`;
    const qd = el.firstChild, cv = canvas('ac-fogo'); qd.appendChild(cv);
    kenBurns(qd, 'scale(1.02) translate(0, 0)', 'scale(1.13) translate(-1.5%, -2.5%)', 26);   // aproxima devagar da roda em volta do fogo
    quadroAc = { el, fogo: laco(cv, FOGO.criar, FOGO.passo) };
    return quadroAc;
  }
  const ICONE = { vida: 'vida', bolsa: 'credito', oleo: 'oleo', aliados: 'aliado', guarda: 'defesa', faisca: 'embalo', brasa: 'brasa', heranca: 'carta', lanterna: 'clarear' };
  let niveisAntes = null;
  function medalhoes(jt) {
    const listas = [...jt.querySelectorAll('.lg-lista')];
    const MEL = typeof LG !== 'undefined' && LG.MELHORIAS ? LG.MELHORIAS : null;
    const agora = {};
    listas.forEach((lista, i) => {
      const fila = i + 1, ids = MEL ? MEL.filter(m => m.fila === fila).map(m => m.id) : [];
      lista.classList.add('ac-trilha');
      const itens = [...lista.querySelectorAll(':scope > .lg-m')];
      let acesas = 0;
      itens.forEach((m, j) => {
        const pips = m.querySelectorAll('.lg-pips i'), n = m.querySelectorAll('.lg-pips i.on').length, max = pips.length || 1, id = ids[j] || '';
        const pode = !!m.querySelector(':scope > .btn:not([disabled])'), cheio = !!m.querySelector('.lg-max'), fechada = lista.classList.contains('fechada');
        if (n) acesas++;
        const med = document.createElement('span'); med.className = 'ac-med' + (n ? ' tem' : '') + (cheio ? ' cheio' : '') + (pode ? ' pode' : '') + (fechada ? ' trancado' : '');
        med.style.setProperty('--p', (n / max).toFixed(3));
        const ic = fechada ? 'cadeado' : ICONE[id] || 'estrela_da_manha';
        med.innerHTML = `<img src="img/ic_${ic}.png" alt=""><b>${n}/${max}</b>`;
        m.classList.add('ac-tal'); m.prepend(med);
        agora[id || fila + '.' + j] = n;
        // subiu de nível agora: faíscas
        const k = id || fila + '.' + j;
        if (niveisAntes && niveisAntes[k] != null && n > niveisAntes[k] && !reduz()) {
          med.classList.add('subiu');
          for (let s = 0; s < 10; s++) { const f = document.createElement('i'); f.className = 'ac-faisca'; f.style.setProperty('--a', (s * 36 + rnd(-12, 12)) + 'deg'); f.style.setProperty('--d', rnd(30, 46) + 'px'); med.appendChild(f); }
          setTimeout(() => med.querySelectorAll('.ac-faisca').forEach(x => x.remove()), 1400);
        }
      });
      lista.style.setProperty('--acesas', acesas / Math.max(1, itens.length));
      if (acesas) lista.classList.add('acesa');
    });
    niveisAntes = agora;
  }
  function acampamento(jt) {
    jt.classList.add('ac');
    const q = quadroAcampamento();
    const h1 = jt.querySelector(':scope > h1');
    if (q.el.parentNode !== jt) jt.insertBefore(q.el, h1 || jt.firstChild);
    q.fogo.acordar();
    const abaFogueira = jt.querySelector('.lg-abas [data-aba="fogueira"].on');
    if (abaFogueira) medalhoes(jt); else niveisAntes = null;
  }

  /* ---------- 2) abertura de cada profundeza ---------- */
  let fundoAb = null;
  const lidas = new WeakMap();   // DR -> profundezas cuja abertura já foi lida (o texto anima só na primeira vez)
  function frases(p) {
    const txt = p.textContent.trim(); if (!txt) return [];
    const partes = txt.match(/[^.!?…]+(?:[.!?…]+["”»)]?|$)\s*/g) || [txt];
    p.textContent = '';
    return partes.map(s => { const sp = document.createElement('span'); sp.className = 'ab-fr'; sp.textContent = s; p.appendChild(sp); return sp; });
  }
  function abertura(jt, prof) {
    const lugar = LUGARES[prof] || LUGARES[0], app = jt.parentNode;
    // o fundo: a arte em zoom lento, mais o ar do lugar
    if (!fundoAb || fundoAb.prof !== prof) {
      if (fundoAb) fundoAb.tirar();
      const el = document.createElement('div'); el.className = 'ab-fundo'; el.setAttribute('aria-hidden', 'true');
      el.innerHTML = `<div class="ab-img" style="background-image:url(img/descida/abertura_${lugar}.webp)"></div>`;
      kenBurns(el.firstChild, 'scale(1.03)', 'scale(1.15) translate(0, 1.5%)', 24);
      const amb = global.AMB && !reduz() ? global.AMB.ligar(el, lugar, { forca: .85, fica: true }) : null;
      fundoAb = { el, prof, tirar() { if (amb) amb.desligar(); el.remove(); } };
    }
    if (fundoAb.el.parentNode !== app || fundoAb.el.nextSibling !== jt) app.insertBefore(fundoAb.el, jt);
    jt.classList.add('ab');
    // o texto frase por frase (só na primeira vez em cada profundeza desta Descida)
    const dr = typeof DR !== 'undefined' && DR, vistas = dr ? (lidas.get(dr) || new Set()) : new Set();
    if (dr) lidas.set(dr, vistas);
    if (vistas.has(prof) || reduz()) return;
    vistas.add(prof);
    const fr = [...jt.querySelectorAll('.lore')].flatMap(frases), depois = [...jt.querySelectorAll('.chefe-teaser, .dbar, .lg-mem')].filter(x => !x.closest('.acoesf'));
    if (!fr.length) return;
    jt.classList.add('ab-lendo');
    depois.forEach(x => x.classList.add('ab-espera'));
    const dica = document.createElement('p'); dica.className = 'ab-dica'; dica.textContent = 'toque para adiantar';
    (fr[fr.length - 1].parentNode).after(dica);
    let i = 0, tm = 0;
    const vel = () => (global.FX && global.FX.velocidade) || 1;
    const proxima = () => {
      clearTimeout(tm);
      if (!jt.isConnected) return;
      if (i >= fr.length) { jt.classList.remove('ab-lendo'); dica.classList.add('fim'); depois.forEach((x, k) => setTimeout(() => x.classList.add('ab-vem'), k * 260)); jt.removeEventListener('pointerup', toque); return; }
      const s = fr[i++]; s.classList.add('on');
      // a frase nova passou para trás da barra do Descer: rola a tela até ela, devagar
      const barra = jt.querySelector('.acoesf.fixa'), lim = barra ? barra.getBoundingClientRect().top - 12 : innerHeight - 90, fundo = s.getBoundingClientRect().bottom;
      if (fundo > lim) jt.scrollBy({ top: fundo - lim + 30, behavior: 'smooth' });
      const palavras = s.textContent.trim().split(/\s+/).length;
      tm = setTimeout(proxima, Math.max(1700, 900 + palavras * 230) / vel());   // tempo de leitura: o autor pediu ritmo calmo
    };
    const toque = e => { if (e.target.closest('button, a, .acoesf')) return; proxima(); };
    jt.addEventListener('pointerup', toque);
    tm = setTimeout(proxima, 900 / vel());   // primeiro o título assenta; depois a primeira frase
  }

  /* ---------- 3) laterais no computador e no tablet ---------- */
  const largo = matchMedia('(min-width: 700px)');
  let lat = null;
  function lateral() {
    if (lat) return lat;
    const el = document.createElement('div'); el.id = 'cenas-lateral'; el.setAttribute('aria-hidden', 'true');
    el.innerHTML = '<div class="lt-img"></div><div class="lt-img"></div><div class="lt-veu"></div>';
    document.body.prepend(el);
    lat = { el, imgs: [...el.querySelectorAll('.lt-img')], vez: 0, src: null, ar: null, arNome: null };
    return lat;
  }
  function arteDaTela(jt) {
    const mesa = document.querySelector('.mesa.playmat'), lg = mesa && mesa.dataset.lugar;
    if (mesa) return lg ? { src: `img/descida/abertura_${lg}.webp`, ar: lg } : { src: 'img/mesa/mapa_jornada.webp' };
    if (jt && jt.classList.contains('ac')) return { src: ARTE_FOGO.src, ar: 'brasas' };
    if (typeof DR !== 'undefined' && DR && !DR.fim) { const lg = LUGARES[DR.prof] || LUGARES[0]; return { src: `img/descida/abertura_${lg}.webp`, ar: lg }; }
    return { src: 'img/mesa/mapa_jornada.webp' };
  }
  function laterais(jt) {
    if (!largo.matches) { if (lat) lat.el.hidden = true; return; }
    const L = lateral(); L.el.hidden = false;
    const a = arteDaTela(jt);
    if (a.src !== L.src) {   // troca com uma dissolvência lenta
      L.src = a.src; L.vez ^= 1;
      const nova = L.imgs[L.vez], velha = L.imgs[L.vez ^ 1];
      nova.style.backgroundImage = `url(${a.src})`; nova.classList.add('on'); velha.classList.remove('on');
    }
    const ar = reduz() ? null : a.ar || null;
    if (ar !== L.arNome) {
      if (L.ar) L.ar.desligar(); L.ar = null; L.arNome = ar;
      if (ar === 'brasas') { const cv = canvas('lt-ar'); L.el.appendChild(cv); const lc = laco(cv, BRASAS.criar, BRASAS.passo); lc.acordar(); L.ar = { desligar() { lc.parar(); cv.remove(); } }; }
      else if (ar && global.AMB) L.ar = global.AMB.ligar(L.el, ar, { forca: .55 });
      if (L.ar && L.ar.el) L.ar.el.classList.add('lt-ar');
    }
  }

  /* ---------- ligação com o jogo ---------- */
  function depois() {
    const app = document.getElementById('app'), jt = app && app.querySelector(':scope > .jt');
    const ehAcamp = jt && jt.querySelector(':scope > .lg-abas');
    const m = jt && !ehAcamp && /\bprof(\d)\b/.exec(jt.className);
    const ehAb = m && jt.querySelector('.prof-cap');
    if (ehAcamp) acampamento(jt);
    if (ehAb) abertura(jt, +m[1]); else if (fundoAb) { fundoAb.tirar(); fundoAb = null; }
    try { laterais(jt); } catch (e) { console.warn('CENAS laterais', e); }
  }
  const CENAS = {
    ligar() {
      if (CENAS._ligado) return false; CENAS._ligado = true;
      // o gancho depoisDoRender do jogo só roda na luta; estas telas são de fora dela, então envolve o render() (como o transicao.js)
      const orig = global.render;
      if (typeof orig === 'function') { const envolto = function (...a) { const r = orig.apply(this, a); try { depois(); } catch (e) { console.warn('CENAS', e); } return r; }; envolto._trans = orig._trans; global.render = envolto; }
      largo.addEventListener && largo.addEventListener('change', () => { try { depois(); } catch (e) {} });
      try { depois(); } catch (e) {}
      return true;
    }
  };
  global.CENAS = CENAS;
})(window);
