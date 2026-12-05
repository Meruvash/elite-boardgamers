/* ambiente.js: o ar de cada lugar da Descida, animado em código (pedido do autor, 05/12/2026:
 * "cada fase tem que ter um mapa temático para a defesa da invasão").
 * Licença MIT. Sem biblioteca e sem imagem: um <canvas> por cena, partículas desenhadas uma vez em
 * "carimbos" pequenos (canvas fora da tela) e só copiadas a cada quadro. Leve no iPhone:
 * no máximo ~70 partículas, densidade de pixel limitada a 1,5, pausa quando a aba some ou a cena sai,
 * e nada com "Reduzir movimento" (prefers-reduced-motion).
 *
 *   AMB.ligar(caixa, lugar, { forca })  -> devolve { el, desligar() }
 *   AMB.vigiar()                         -> pendura no gancho depoisDoRender do jogo: lê .mesa.playmat[data-lugar]
 *
 * Lugares: criptas (cinza caindo), rio (correnteza de cinza e o farol), saloes (gotas e poeira na luz),
 * floresta (folhas, esporos e raízes), coracao (a Névoa pulsando como um coração). */
(function (global) {
  'use strict';
  const reduz = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
  const DPR = () => Math.min(1.5, global.devicePixelRatio || 1);
  const rnd = (a, b) => a + Math.random() * (b - a);

  // carimbo: um círculo de brilho macio, desenhado uma vez
  const carimbos = {};
  function brilho(cor, r) {
    const k = cor + r; if (carimbos[k]) return carimbos[k];
    const c = document.createElement('canvas'); c.width = c.height = r * 2; const g = c.getContext('2d');
    const gr = g.createRadialGradient(r, r, 0, r, r, r); gr.addColorStop(0, cor); gr.addColorStop(.35, cor.replace(/[\d.]+\)$/, m => (parseFloat(m) * .55).toFixed(2) + ')')); gr.addColorStop(1, 'rgba(0,0,0,0)');
    g.fillStyle = gr; g.fillRect(0, 0, r * 2, r * 2); return (carimbos[k] = c);
  }
  function folha(cor) {
    const k = 'f' + cor; if (carimbos[k]) return carimbos[k];
    const c = document.createElement('canvas'); c.width = 22; c.height = 12; const g = c.getContext('2d');
    g.fillStyle = cor; g.beginPath(); g.moveTo(1, 6); g.quadraticCurveTo(11, -3, 21, 6); g.quadraticCurveTo(11, 15, 1, 6); g.fill();
    g.strokeStyle = 'rgba(0,0,0,.35)'; g.lineWidth = 1; g.beginPath(); g.moveTo(2, 6); g.lineTo(20, 6); g.stroke();
    return (carimbos[k] = c);
  }

  /* Cada lugar: criar(w, h) devolve o estado; passo(g, est, dt, t, w, h) desenha um quadro. */
  const LUGAR = {
    criptas: {
      criar: (w, h) => ({ p: Array.from({ length: 55 }, () => ({ x: rnd(0, w), y: rnd(0, h), r: rnd(2, 5), v: rnd(10, 26), f: rnd(0, 6.3), a: rnd(.5, .95) })) }),
      passo(g, e, dt, t, w, h) {
        for (const q of e.p) {
          q.y += q.v * dt; q.x += Math.sin(t * .8 + q.f) * 9 * dt; if (q.y > h + 6) { q.y = -6; q.x = rnd(0, w); }
          g.globalAlpha = q.a; const s = brilho('rgba(205,200,195,.9)', 8); g.drawImage(s, q.x - q.r * 2, q.y - q.r * 2, q.r * 4, q.r * 4);
        }
        g.globalAlpha = 1;
      }
    },
    rio: {
      criar: (w, h) => ({ p: Array.from({ length: 46 }, () => ({ x: rnd(0, w), y: rnd(h * .35, h), c: rnd(18, 60), v: rnd(30, 80), a: rnd(.15, .45), f: rnd(0, 6.3) })) }),
      passo(g, e, dt, t, w, h) {
        // o farol: um feixe de luz que varre devagar, do alto à direita
        const ang = Math.PI * .72 + Math.sin(t * .45) * .38, ox = w * .9, oy = h * .06, L = h * 1.2;
        g.save(); g.globalCompositeOperation = 'lighter';
        const gr = g.createRadialGradient(ox, oy, 0, ox, oy, L); gr.addColorStop(0, 'rgba(255,226,150,.07)'); gr.addColorStop(.55, 'rgba(255,210,130,.025)'); gr.addColorStop(1, 'rgba(255,200,120,0)');
        g.fillStyle = gr;   // feixe macio: várias fatias sobrepostas, mais largas e mais fracas na borda
        for (const lg of [.05, .09, .14, .2]) { g.beginPath(); g.moveTo(ox, oy); g.arc(ox, oy, L, ang - lg, ang + lg); g.closePath(); g.fill(); }
        g.globalAlpha = .55 + Math.sin(t * 2.1) * .2; g.drawImage(brilho('rgba(255,230,160,.9)', 24), ox - 24, oy - 24); g.restore();
        // a correnteza: riscos de cinza que descem o rio, mais rápidos no meio
        g.lineCap = 'round';
        for (const q of e.p) {
          const meio = 1 - Math.abs(q.y / h - .68) * 1.6; q.x += q.v * (.6 + Math.max(0, meio)) * dt; if (q.x - q.c > w) { q.x = -rnd(0, 40); q.y = rnd(h * .35, h); }
          const yy = q.y + Math.sin(t * 1.3 + q.f + q.x * .02) * 3;
          g.strokeStyle = `rgba(200,205,215,${q.a})`; g.lineWidth = 1.4; g.beginPath(); g.moveTo(q.x - q.c, yy); g.lineTo(q.x, yy + 1.5); g.stroke();
        }
      }
    },
    saloes: {
      criar: (w, h) => ({ fontes: Array.from({ length: 5 }, () => ({ x: rnd(w * .08, w * .92), tempo: rnd(0, 2.5), y: -1, v: 0 })), rodas: [],
        po: Array.from({ length: 34 }, () => ({ x: rnd(0, w), y: rnd(0, h), r: rnd(1, 2.4), vx: rnd(-4, 4), vy: rnd(-5, 2), f: rnd(0, 6.3) })) }),
      passo(g, e, dt, t, w, h) {
        // a luz que entra de uma fresta, em diagonal; a poeira só brilha dentro dela
        g.save(); g.globalCompositeOperation = 'lighter';
        const x0 = w * .18, x1 = w * .42, gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, 'rgba(255,220,160,.16)'); gr.addColorStop(1, 'rgba(255,220,160,0)');
        g.fillStyle = gr; g.beginPath(); g.moveTo(x0, 0); g.lineTo(x1, 0); g.lineTo(x1 + w * .45, h); g.lineTo(x0 + w * .2, h); g.closePath(); g.fill();
        for (const q of e.po) {
          q.x += (q.vx + Math.sin(t * .6 + q.f) * 3) * dt; q.y += q.vy * dt; if (q.y < -4) q.y = h + 4; if (q.y > h + 4) q.y = -4; if (q.x < -4) q.x = w + 4; if (q.x > w + 4) q.x = -4;
          const fx = (q.y / h), dentro = q.x > x0 + fx * w * .2 && q.x < x1 + fx * w * .45;
          g.globalAlpha = dentro ? .9 : .25; g.drawImage(brilho('rgba(255,236,190,.9)', 6), q.x - q.r * 2, q.y - q.r * 2, q.r * 4, q.r * 4);
        }
        g.restore();
        // as gotas: caem das fontes no teto, de tempo em tempo, e abrem uma roda no chão
        for (const f of e.fontes) {
          if (f.y < 0) { f.tempo -= dt; if (f.tempo <= 0) { f.y = 0; f.v = 0; f.chao = rnd(h * .62, h * .95); } continue; }
          f.v += 900 * dt; f.y += f.v * dt;
          g.strokeStyle = 'rgba(190,215,235,.75)'; g.lineWidth = 1.6; g.beginPath(); g.moveTo(f.x, f.y - Math.min(14, f.v * .03)); g.lineTo(f.x, f.y); g.stroke();
          if (f.y >= f.chao) { e.rodas.push({ x: f.x, y: f.chao, r: 1, a: .7 }); f.y = -1; f.tempo = rnd(1.2, 3.5); }
        }
        e.rodas = e.rodas.filter(r => (r.r += 26 * dt, r.a -= .9 * dt) > 0);
        for (const r of e.rodas) { g.strokeStyle = `rgba(190,215,235,${r.a})`; g.lineWidth = 1.2; g.beginPath(); g.ellipse(r.x, r.y, r.r, r.r * .32, 0, 0, 6.29); g.stroke(); }
      }
    },
    floresta: {
      criar: (w, h) => ({
        folhas: Array.from({ length: 16 }, () => ({ x: rnd(0, w), y: rnd(-h, h), v: rnd(18, 34), giro: rnd(0, 6.3), vg: rnd(-2.2, 2.2), f: rnd(0, 6.3), cor: ['rgba(120,150,60,.9)', 'rgba(170,140,50,.9)', 'rgba(150,80,40,.9)', 'rgba(90,120,50,.9)'][Math.floor(rnd(0, 4))] })),
        esporos: Array.from({ length: 26 }, () => ({ x: rnd(0, w), y: rnd(0, h), v: rnd(6, 16), f: rnd(0, 6.3), r: rnd(1.2, 2.6) })),
        raizes: [[0, 1], [0, .82], [1, 1], [1, .86]].map(([lado, y0]) => ({ lado, y0, f: rnd(0, 6.3), comp: rnd(.22, .34) })) }),
      passo(g, e, dt, t, w, h) {
        // raízes nos cantos de baixo, balançando
        g.lineCap = 'round';
        for (const r of e.raizes) {
          const s = r.lado ? -1 : 1, bx = r.lado * w, by = r.y0 * h, L = w * r.comp, bal = Math.sin(t * .7 + r.f) * 10;
          g.strokeStyle = 'rgba(30,22,14,.75)'; g.lineWidth = 7; g.beginPath(); g.moveTo(bx, by);
          g.bezierCurveTo(bx + s * L * .4, by - 30 + bal * .3, bx + s * L * .7, by - 70 + bal, bx + s * L, by - 60 + bal * 1.6); g.stroke();
          g.strokeStyle = 'rgba(70,52,30,.6)'; g.lineWidth = 2.5; g.stroke();
        }
        // esporos que sobem, piscando
        g.save(); g.globalCompositeOperation = 'lighter';
        for (const q of e.esporos) {
          q.y -= q.v * dt; q.x += Math.sin(t * .9 + q.f) * 7 * dt; if (q.y < -6) { q.y = h + 6; q.x = rnd(0, w); }
          g.globalAlpha = .45 + Math.sin(t * 2.4 + q.f) * .35; g.drawImage(brilho('rgba(170,255,190,.9)', 8), q.x - q.r * 2.5, q.y - q.r * 2.5, q.r * 5, q.r * 5);
        }
        g.restore();
        // folhas caindo, girando e balançando
        for (const q of e.folhas) {
          q.y += q.v * dt; q.x += Math.sin(t * 1.1 + q.f) * 22 * dt; q.giro += q.vg * dt; if (q.y > h + 12) { q.y = -12; q.x = rnd(0, w); }
          g.save(); g.translate(q.x, q.y); g.rotate(q.giro); g.scale(1, .55 + Math.abs(Math.sin(t * 2 + q.f)) * .45); g.drawImage(folha(q.cor), -11, -6); g.restore();
        }
      }
    },
    coracao: {
      criar: (w, h) => ({ brasas: Array.from({ length: 30 }, () => ({ x: rnd(0, w), y: rnd(0, h), v: rnd(14, 34), f: rnd(0, 6.3), r: rnd(1.2, 3) })) }),
      passo(g, e, dt, t, w, h) {
        // o batimento: dois pulsos (tum-tum) e um descanso, a cada 1,6 s
        const c = (t % 1.6) / 1.6, pulso = Math.exp(-Math.pow((c - .08) / .05, 2)) + .7 * Math.exp(-Math.pow((c - .26) / .06, 2));
        g.save(); g.globalCompositeOperation = 'lighter';
        const R = Math.max(w, h) * (.55 + pulso * .06), gr = g.createRadialGradient(w * .5, h * .22, 0, w * .5, h * .22, R);
        gr.addColorStop(0, `rgba(190,40,90,${.22 + pulso * .26})`); gr.addColorStop(.45, `rgba(120,30,110,${.10 + pulso * .12})`); gr.addColorStop(1, 'rgba(60,10,60,0)');
        g.fillStyle = gr; g.fillRect(0, 0, w, h);
        for (const q of e.brasas) {
          q.y -= q.v * (1 + pulso * .8) * dt; q.x += Math.sin(t + q.f) * 8 * dt; if (q.y < -6) { q.y = h + 6; q.x = rnd(0, w); }
          g.globalAlpha = .5 + pulso * .4; g.drawImage(brilho('rgba(255,120,90,.95)', 8), q.x - q.r * 2.5, q.y - q.r * 2.5, q.r * 5, q.r * 5);
        }
        g.restore();
        // a borda escura aperta a cada batida
        const vg = g.createRadialGradient(w / 2, h / 2, Math.min(w, h) * (.42 - pulso * .05), w / 2, h / 2, Math.max(w, h) * .75);
        vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, `rgba(20,0,12,${.35 + pulso * .2})`); g.fillStyle = vg; g.fillRect(0, 0, w, h);
      }
    }
  };

  function ligar(caixa, lugar, o = {}) {
    const L = LUGAR[lugar]; if (!L || !caixa || reduz()) return null;
    const el = document.createElement('canvas'); el.className = 'amb amb-' + lugar; el.setAttribute('aria-hidden', 'true');
    el.style.cssText = `position:absolute;inset:0;width:100%;height:100%;pointer-events:none;opacity:${o.forca ?? 1}` + (o.z != null ? `;z-index:${o.z}` : '');
    caixa.appendChild(el);
    const g = el.getContext('2d'); let w = 0, h = 0, est = null, vivo = true, ult = 0, t = 0, id = 0;
    const medir = () => { const r = el.getBoundingClientRect(), d = DPR(); if (!r.width || !r.height) return false;
      if (Math.round(r.width) !== w || Math.round(r.height) !== h) { w = Math.round(r.width); h = Math.round(r.height); el.width = w * d; el.height = h * d; g.setTransform(d, 0, 0, d, 0, 0); est = L.criar(w, h); } return true; };
    const quadro = agora => {
      if (!vivo) return; id = requestAnimationFrame(quadro);
      if (!el.isConnected) { if (!o.fica) { vivo = false; cancelAnimationFrame(id); } return; }   // saiu: a cena acaba; na mesa (fica), espera o jogo devolver
      if (document.hidden) { ult = agora; return; }
      const dt = Math.min(.05, ult ? (agora - ult) / 1000 : 0); ult = agora; t += dt;
      if (!medir()) return; g.clearRect(0, 0, w, h); try { L.passo(g, est, dt, t, w, h); } catch (e) { vivo = false; console.warn('AMB', lugar, e); }
    };
    id = requestAnimationFrame(quadro);
    return { el, lugar, desligar() { vivo = false; cancelAnimationFrame(id); el.remove(); } };
  }

  /* No jogo: a cada redesenho, põe (ou devolve) o ar do lugar na .mesa.playmat[data-lugar]. Um só canvas, reaproveitado. */
  let atual = null;
  function vigiar() {
    const H = global.ARC_GANCHOS = global.ARC_GANCHOS || {};
    (H.depoisDoRender = H.depoisDoRender || []).push(() => {
      const mesa = document.querySelector('.mesa.playmat'), lugar = mesa && mesa.dataset.lugar;
      if (global.TAB) global.TAB.lugar = lugar || null;
      if (!lugar || !LUGAR[lugar]) { if (atual) { atual.desligar(); atual = null; } return; }
      if (atual && atual.lugar !== lugar) { atual.desligar(); atual = null; }
      mesa.style.isolation = 'isolate';   // o canvas fica entre o fundo da mesa e as cartas
      if (!atual) atual = ligar(mesa, lugar, { z: -1, fica: true }); else if (atual.el.parentNode !== mesa) mesa.appendChild(atual.el);
    });
  }

  global.AMB = { ligar, vigiar, lugares: Object.keys(LUGAR) };
})(window);
