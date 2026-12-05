/* fx.js — kit de "game feel" do Arcvalion (Etapa 1 do plano de gráficos).
 * Sem dependências: Web Animations API + um canvas de partículas. Funciona com <script src="fx.js">.
 * Feito para o jeito do jogo: a tela é redesenhada por innerHTML, então tudo aqui trabalha com
 * elementos que podem sumir a qualquer momento (cada efeito confere isConnected e se limpa sozinho).
 *
 * Técnicas tiradas dos jogos de referência (fontes no PLANO em docs):
 *  - trauma + ruído para tremer a tela (Squirrel Eiserloh, GDC 2016): força = trauma², decai por segundo;
 *  - hit-stop curto no impacto (Hearthstone, Slay the Spire, "Art of screenshake");
 *  - barra de vida com "fantasma" que desce atrasada (Street Fighter, Slay the Spire, Marvel Snap);
 *  - número de dano que salta, cresce com o valor e cai com gravidade (Balatro, Slay the Spire);
 *  - FLIP para a carta não "teleportar" quando a tela é redesenhada (técnica de Paul Lewis, usada pelo GSAP Flip);
 *  - seta curva de alvo feita de segmentos numa curva de Bézier (Slay the Spire);
 *  - leque da mão em arco (Hearthstone, Slay the Spire).
 * Licença: MIT (pode ir para o jogo sem restrição).
 */
(function (global) {
  'use strict';
  const reduz = () => FX.semMovimento || (global.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);
  const D = ms => ms / (FX.velocidade || 1);           // "modo rápido": velocidade 2 corta tudo pela metade
  const espera = ms => new Promise(r => setTimeout(r, D(ms)));
  const rnd = (a, b) => a + Math.random() * (b - a);
  const centro = el => { const r = el.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2, r }; };
  const EASE = {
    sai: 'cubic-bezier(.16,1,.3,1)',          // easeOutExpo: chega rápido e assenta
    salta: 'cubic-bezier(.34,1.56,.64,1)',     // easeOutBack: passa um pouco e volta (pop)
    entra: 'cubic-bezier(.7,0,.84,0)',         // easeInExpo: antecipação, arranca no fim
    suave: 'cubic-bezier(.65,0,.35,1)'         // easeInOutCubic
  };

  const FX = { velocidade: 1, semMovimento: false, EASE };
  /* Camada dos efeitos: acima da mesa e da mão, ABAIXO de qualquer mensagem do jogo (faixa de resultado 50,
   * resumo do turno 55, folhas 60). Assim nenhum efeito passa por cima de uma mensagem aberta.
   * Só o zoom da leitura (FX.ampliar) e o foco do "O que é?" ficam acima, porque fazem parte da mensagem. */
  FX.Z = 45;

  /* ---------- 1. Tremor por trauma (Eiserloh) ----------
   * FX.trauma(0.3) num golpe leve, 0.6 num golpe forte, 1 na queda do chefe. Somas acumulam (teto 1).
   * Deslocamento = maxDesloc * trauma² * ruído(t); o ruído é suave (soma de senos com fases sorteadas),
   * não aleatório puro, para não parecer "chiado". O alvo padrão é o elemento #app (ou body). */
  let trauma = 0, alvoTremor = null, rafTremor = 0, tAnt = 0;
  const fases = Array.from({ length: 6 }, () => rnd(0, 1000));
  const ruido = (t, i) => (Math.sin(t * 2.1 + fases[i]) + Math.sin(t * 3.7 + fases[i] * 1.3) * .6 + Math.sin(t * 7.3 + fases[i] * .7) * .3) / 1.9;
  FX.tremorAlvo = el => { alvoTremor = el; };
  FX.trauma = (q = .3) => {
    if (reduz()) return;
    trauma = Math.min(1, trauma + q);
    if (!rafTremor) { tAnt = performance.now(); rafTremor = requestAnimationFrame(passoTremor); }
  };
  function passoTremor(t) {
    const el = alvoTremor && alvoTremor.isConnected ? alvoTremor : (document.getElementById('app') || document.body);
    const dt = Math.min(.05, (t - tAnt) / 1000); tAnt = t;
    trauma = Math.max(0, trauma - dt * 1.6 * (FX.velocidade || 1));    // some em ~0,6 s a partir de 1
    const s = trauma * trauma, k = t / 1000 * 12;
    if (s <= .0005) { el.style.translate = ''; el.style.rotate = ''; rafTremor = 0; return; }
    el.style.translate = `${(14 * s * ruido(k, 0)).toFixed(2)}px ${(14 * s * ruido(k, 1)).toFixed(2)}px`;
    el.style.rotate = `${(2.2 * s * ruido(k, 2)).toFixed(3)}deg`;     // translate/rotate separados: não brigam com transform do jogo
    rafTremor = requestAnimationFrame(passoTremor);
  }

  /* ---------- 2. Hit-stop + clarão no alvo ----------
   * Congela o alvo por ~60-110 ms no quadro do impacto (sensação de peso), pisca branco e dá um
   * empurrão na direção do golpe. Retorna Promise que resolve ao fim. */
  FX.impacto = (el, { forca = .5, dx = 0, dy = -1 } = {}) => {
    if (!el || !el.isConnected || !el.animate) return Promise.resolve();
    const pausa = Math.round(60 + 50 * forca), emp = 6 + 14 * forca;
    const len = Math.hypot(dx, dy) || 1; const ux = dx / len, uy = dy / len;
    if (reduz()) return el.animate([{ filter: 'brightness(1.8)' }, { filter: 'none' }], { duration: 200 }).finished.catch(() => {});
    // hit-stop: o alvo "trava" achatado e claro, depois volta com mola
    const a = el.animate([
      { transform: 'none', filter: 'none', offset: 0 },
      { transform: `translate(${ux * emp}px,${uy * emp}px) scale(${1 + .06 * forca},${1 - .08 * forca})`, filter: 'brightness(2.6) saturate(.2)', offset: .01 },
      { transform: `translate(${ux * emp}px,${uy * emp}px) scale(${1 + .06 * forca},${1 - .08 * forca})`, filter: 'brightness(2.2) saturate(.3)', offset: pausa / (pausa + 320) },
      { transform: `translate(${-ux * emp * .3}px,${-uy * emp * .3}px) scale(.98,1.03)`, filter: 'brightness(1.1)', offset: (pausa + 120) / (pausa + 320) },
      { transform: 'none', filter: 'none', offset: 1 }
    ], { duration: D(pausa + 320), easing: 'linear' });
    return a.finished.catch(() => {});
  };


  /* ---------- 2b. "juice_up" do Balatro ----------
   * Leve tremidinha de escala e rotação que morre em 400 ms. quantidade: 0,05 (toque), 0,4 (padrão), 0,7 (pontuou).
   * Fórmula estudada no código do Balatro (escala 1−0,6q, depois q·sen(50,8t)·(1−t/0,4)³; rotação ±0,6q·sen(40,8t)·(1−t/0,4)²) e reescrita aqui. */
  FX.juice = (el, q = .4) => {
    if (!el || !el.isConnected || reduz()) return;
    const N = 16, sinal = Math.random() < .5 ? -1 : 1, quadros = [];
    for (let i = 0; i <= N; i++) { const t = .4 * i / N, f = 1 - t / .4;
      const s = i === 0 ? 1 - .6 * q * .5 : 1 + q * .5 * Math.sin(50.8 * t) * f * f * f, r = sinal * .6 * q * 10 * Math.sin(40.8 * t) * f * f;
      quadros.push({ scale: `${s.toFixed(4)}`, rotate: `${r.toFixed(3)}deg` }); }
    el.animate(quadros, { duration: D(400), easing: 'linear', composite: 'add' });
  };

  /* ---------- 3. Número de dano / ganho ----------
   * Salta com easeOutBack, cresce com o valor (Balatro), deriva para um lado e cai com "gravidade".
   * tipo: 'dano' (vermelho), 'palavra' (azul-safira), 'ouro', 'cura', 'bloqueio'. */
  const COR = { dano: ['#ff6a4a', '#3a0703'], palavra: ['#9cc4ff', '#0a1f4a'], ouro: ['#ffd76a', '#3a2600'], cura: ['#9dff8a', '#0c3005'], bloqueio: ['#9cc8ff', '#06203a'] };
  FX.numero = (el, texto, { tipo = 'dano', valor = 0, x, y } = {}) => {
    const c = el && el.isConnected ? centro(el) : { x: x || innerWidth / 2, y: y || innerHeight / 2 };
    const n = document.createElement('div'); const [cor, borda] = COR[tipo] || COR.dano;
    const tam = Math.min(64, 30 + Math.sqrt(Math.abs(valor || 0)) * 6);
    n.textContent = texto; n.setAttribute('aria-hidden', 'true');
    n.style.cssText = `position:fixed;left:${c.x}px;top:${c.y}px;z-index:${FX.Z};pointer-events:none;font:900 ${tam}px "Barlow Condensed","Arial Narrow",sans-serif;color:${cor};-webkit-text-stroke:${Math.max(2, tam / 14)}px ${borda};paint-order:stroke fill;text-shadow:0 3px 0 ${borda},0 0 18px rgba(0,0,0,.6);translate:-50% -50%;white-space:nowrap`;
    document.body.appendChild(n);
    if (reduz()) { n.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 900, delay: 300 }).finished.then(() => n.remove(), () => n.remove()); return; }
    const lado = rnd(-1, 1) * 46, subida = 70 + tam;
    const a = n.animate([
      { transform: 'translate(0,10px) scale(.3)', opacity: 0 },
      { transform: `translate(${lado * .3}px,${-subida * .8}px) scale(1.35)`, opacity: 1, offset: .14, easing: 'ease-out' },
      { transform: `translate(${lado * .6}px,${-subida}px) scale(1)`, opacity: 1, offset: .32, easing: 'ease-in' },
      { transform: `translate(${lado}px,${-subida * .45}px) scale(.9)`, opacity: 0 }
    ], { duration: D(1100), easing: 'linear' });
    a.finished.then(() => n.remove(), () => n.remove());
  };

  /* ---------- 4. Barra de vida com fantasma ----------
   * <div class="fx-barra"><i class="fx-fantasma"></i><i class="fx-cheio"></i></div>
   * A parte cheia cai na hora; o fantasma claro espera 600 ms e desce em 500 ms (o Slay the Spire espera 1,2 s; no celular encurtamos). */
  FX.barra = (barra, de, para, max) => {
    if (!barra) return;
    const cheio = barra.querySelector('.fx-cheio'), fant = barra.querySelector('.fx-fantasma');
    const p0 = Math.max(0, de / max) * 100, p1 = Math.max(0, para / max) * 100;
    if (!cheio) return;
    cheio.style.width = p1 + '%';
    if (!fant) return;
    if (p1 >= p0) { fant.style.width = p1 + '%'; return; }               // cura: o fantasma acompanha
    fant.style.width = p0 + '%';
    fant.animate([{ width: p0 + '%' }, { width: p0 + '%', offset: .55 }, { width: p1 + '%' }], { duration: D(1100), easing: EASE.suave, fill: 'forwards' })
      .finished.then(() => { fant.style.width = p1 + '%'; }, () => {});
    if (!reduz()) barra.animate([{ transform: 'scaleY(1.5)' }, { transform: 'none' }], { duration: D(220), easing: EASE.sai });
  };

  /* ---------- 5. Contador que gira (ouro, pontos) ---------- */
  FX.contar = (el, de, para, ms = 600) => {
    if (!el) return Promise.resolve();
    if (reduz() || de === para) { el.textContent = para; return Promise.resolve(); }
    return new Promise(res => {
      const t0 = performance.now(), dur = D(ms);
      const passo = t => { const k = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - k, 3);
        el.textContent = Math.round(de + (para - de) * e);
        if (k < 1 && el.isConnected) requestAnimationFrame(passo); else { el.textContent = para; res(); } };
      requestAnimationFrame(passo);
      el.animate([{ transform: 'scale(1.25)', color: '#fff3b0' }, { transform: 'none' }], { duration: dur, easing: EASE.sai });
    });
  };

  /* ---------- 6. Partículas (um canvas só, por cima de tudo) ----------
   * Pool fixo, mistura aditiva ('lighter') para faíscas e brasas, normal para névoa.
   * Para quando não há partícula viva (não gasta bateria parado). DPR limitado a 2. */
  let cv = null, cx = null, parts = [], rafP = 0, tP = 0;
  const MAX = 420;
  function garanteCanvas() {
    if (cv && cv.isConnected) return;
    cv = document.createElement('canvas'); cv.setAttribute('aria-hidden', 'true');
    cv.style.cssText = `position:fixed;inset:0;width:100vw;height:100vh;pointer-events:none;z-index:${FX.Z}`;
    document.body.appendChild(cv); cx = cv.getContext('2d'); redim();
    addEventListener('resize', redim);
  }
  function redim() { if (!cv) return; const d = Math.min(2, devicePixelRatio || 1); cv.width = innerWidth * d; cv.height = innerHeight * d; cx.setTransform(d, 0, 0, d, 0, 0); }
  const TIPOS = {
    // vel em px/s, vida em s, g = gravidade px/s², cor HSL, modo de mistura
    faisca: { n: 26, vel: [260, 620], vida: [.25, .55], g: 900, tam: [1.5, 3], cor: () => `hsl(${rnd(30, 50)},100%,${rnd(60, 80)}%)`, mix: 'lighter', risco: true },
    brasa: { n: 18, vel: [40, 140], vida: [.8, 1.6], g: -60, tam: [1.5, 3.5], cor: () => `hsl(${rnd(15, 35)},100%,${rnd(50, 65)}%)`, mix: 'lighter' },
    palavra: { n: 22, vel: [60, 200], vida: [.6, 1.1], g: -120, tam: [2, 4], cor: () => Math.random() < .3 ? `hsl(215,20%,${rnd(80, 92)}%)` : `hsl(${rnd(212, 222)},85%,${rnd(55, 75)}%)` /* azul-safira e prata da Palavra */, mix: 'lighter' },
    ouro: { n: 28, vel: [180, 420], vida: [.5, .9], g: 700, tam: [2, 4.5], cor: () => `hsl(${rnd(40, 52)},100%,${rnd(55, 75)}%)`, mix: 'lighter', gira: true },
    nevoa: { n: 34, vel: [20, 90], vida: [1.1, 2.2], g: -25, tam: [14, 34], cor: () => `hsla(${rnd(260, 290)},35%,${rnd(55, 75)}%,`, mix: 'source-over', fumo: true }
  };
  FX.particulas = (alvo, tipo = 'faisca', { qtd, dx = 0, dy = -1, espalha = Math.PI * 2 } = {}) => {
    if (reduz()) return;
    garanteCanvas();
    const T = TIPOS[tipo] || TIPOS.faisca;
    const c = alvo && alvo.nodeType ? centro(alvo) : alvo || { x: innerWidth / 2, y: innerHeight / 2 };
    const r = c.r; const base = Math.atan2(dy, dx);
    const n = Math.min(qtd || T.n, MAX - parts.length);
    for (let i = 0; i < n; i++) {
      const ang = espalha >= Math.PI * 2 ? rnd(0, Math.PI * 2) : base + rnd(-espalha / 2, espalha / 2);
      const v = rnd(T.vel[0], T.vel[1]);
      const ox = T.fumo && r ? rnd(-r.width / 2, r.width / 2) : 0, oy = T.fumo && r ? rnd(-r.height / 2, r.height / 2) : 0;
      parts.push({ x: c.x + ox, y: c.y + oy, vx: Math.cos(ang) * v, vy: Math.sin(ang) * v, vida: rnd(T.vida[0], T.vida[1]), t: 0, tam: rnd(T.tam[0], T.tam[1]), cor: T.cor(), T, giro: rnd(0, 6) });
    }
    if (!rafP) { tP = performance.now(); rafP = requestAnimationFrame(passoP); }
  };
  function passoP(t) {
    const dt = Math.min(.04, (t - tP) / 1000) * (FX.velocidade || 1); tP = t;
    cx.clearRect(0, 0, cv.width, cv.height);
    parts = parts.filter(p => (p.t += dt) < p.vida);
    for (const p of parts) {
      const k = p.t / p.vida, T = p.T;
      p.vy += T.g * dt; p.vx *= (1 - 1.8 * dt); p.vy *= T.fumo ? (1 - 1.2 * dt) : 1;
      const px = p.x, py = p.y; p.x += p.vx * dt; p.y += p.vy * dt;
      cx.globalCompositeOperation = T.mix;
      if (T.fumo) {
        const rr = p.tam * (1 + k * 1.5), a = Math.sin(Math.PI * k) * .22;
        const gr = cx.createRadialGradient(p.x, p.y, 0, p.x, p.y, rr); gr.addColorStop(0, p.cor + a + ')'); gr.addColorStop(1, p.cor + '0)');
        cx.fillStyle = gr; cx.beginPath(); cx.arc(p.x, p.y, rr, 0, 7); cx.fill();
      } else if (T.risco) {                                   // faísca: risco na direção do movimento
        cx.strokeStyle = p.cor; cx.globalAlpha = 1 - k; cx.lineWidth = p.tam * (1 - k * .6); cx.lineCap = 'round';
        cx.beginPath(); cx.moveTo(px - (p.x - px) * 1.5, py - (p.y - py) * 1.5); cx.lineTo(p.x, p.y); cx.stroke(); cx.globalAlpha = 1;
      } else if (T.gira) {                                    // moeda: losango que gira
        p.giro += dt * 14; const w = p.tam * Math.abs(Math.cos(p.giro));
        cx.fillStyle = p.cor; cx.globalAlpha = 1 - k * k; cx.beginPath(); cx.ellipse(p.x, p.y, w + .4, p.tam, 0, 0, 7); cx.fill(); cx.globalAlpha = 1;
      } else {
        cx.fillStyle = p.cor; cx.globalAlpha = (1 - k) * (.6 + .4 * Math.sin(t / 60 + p.giro));
        cx.beginPath(); cx.arc(p.x, p.y, p.tam * (1 - k * .5), 0, 7); cx.fill(); cx.globalAlpha = 1;
      }
    }
    cx.globalCompositeOperation = 'source-over';
    rafP = parts.length ? requestAnimationFrame(passoP) : 0;
    if (!rafP) cx.clearRect(0, 0, cv.width, cv.height);
  }

  /* ---------- 7. Carta voando em arco (jogar, comprar, descartar) ----------
   * Clona a carta, esconde a original e voa por uma curva (Bézier quadrática) com antecipação,
   * girando na direção do voo. Funciona entre quaisquer dois elementos ou pontos. */
  /* Cópia para voar: se a peça tem várias imagens empilhadas (ex.: a carta escolhida, com a imagem de leitura
   * por cima), a cópia leva só a que está à mostra, ocupando a peça inteira. Fora do contêiner original, o CSS
   * que empilhava as imagens não vale mais, e sem isso voariam duas cartas. */
  function copiaVisivel(de) {
    const f = de.cloneNode(true), imgs = [...de.querySelectorAll(':scope > img')];
    if (imgs.length > 1) {
      const vis = imgs.filter(im => { const s = getComputedStyle(im); return s.display !== 'none' && s.visibility !== 'hidden' && +s.opacity > .05; });
      const fica = vis[vis.length - 1] || imgs[0], k = imgs.indexOf(fica);
      [...f.querySelectorAll(':scope > img')].forEach((im, i) => {
        if (i !== k) im.remove();
        else im.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:1;transform:none;border-radius:inherit';
      });
    }
    return f;
  }
  FX.voar = (de, para, { ms = 420, escalaFim = .5, giro = 8, altura = .35, some = true, clone, z = FX.Z } = {}) => {
    if (!de || !de.isConnected) return Promise.resolve();
    const r0 = de.getBoundingClientRect();
    const p1 = para && para.nodeType ? centro(para) : para || { x: r0.left + r0.width / 2, y: r0.top - r0.height };
    const f = clone || copiaVisivel(de);
    f.removeAttribute && f.removeAttribute('id');
    f.style.cssText = `position:fixed;left:${r0.left}px;top:${r0.top}px;width:${r0.width}px;height:${r0.height}px;margin:0;z-index:${z};pointer-events:none;transform-origin:50% 50%;will-change:transform`;
    document.body.appendChild(f);
    if (some) de.style.visibility = 'hidden';
    if (reduz()) { f.remove(); return Promise.resolve(); }
    const x0 = r0.left + r0.width / 2, y0 = r0.top + r0.height / 2, dx = p1.x - x0, dy = p1.y - y0;
    const cxp = dx * .5, cyp = dy * .5 - Math.max(80, Math.abs(dx) * altura + 60);   // ponto de controle: arco para cima
    const quadros = [], N = 12;
    for (let i = 0; i <= N; i++) {
      const k = i / N, u = 1 - k;
      const x = 2 * u * k * cxp + k * k * dx, y = 2 * u * k * cyp + k * k * dy;
      const tx = 2 * u * (cxp) + 2 * k * (dx - cxp), ty = 2 * u * cyp + 2 * k * (dy - cyp); // tangente
      const ang = Math.atan2(ty, tx) * 180 / Math.PI + 90; const rot = Math.max(-giro * 3, Math.min(giro * 3, (ang > 180 ? ang - 360 : ang) * .25));
      const sc = k < .25 ? 1 + k * .6 : 1.15 - (1.15 - escalaFim) * ((k - .25) / .75);
      quadros.push({ transform: `translate(${x}px,${y}px) rotate(${rot}deg) scale(${sc})`, offset: k });
    }
    quadros.unshift({ transform: 'translate(0,14px) scale(.96)', offset: 0 });   // antecipação: afunda antes de sair
    quadros[1].offset = .08;
    for (let i = 2; i < quadros.length; i++) quadros[i].offset = .08 + (quadros[i].offset) * .92;
    const a = f.animate(quadros, { duration: D(ms), easing: EASE.suave, fill: 'forwards' });
    return a.finished.then(() => f.remove(), () => f.remove());
  };

  /* ---------- 8. FLIP: continuidade quando a tela é redesenhada ----------
   * const fim = FX.flipAntes(raiz);  render();  fim();
   * Guarda a posição de cada [data-uid] antes do redesenho; depois anima de lá até a posição nova.
   * Cartas novas entram subindo; cartas que sumiram não precisam de nada (use FX.voar antes). */
  FX.flipAntes = (raiz = document, sel = '[data-uid]', chave = 'uid') => {
    const antes = new Map();
    raiz.querySelectorAll(sel).forEach(el => antes.set(el.dataset[chave], el.getBoundingClientRect()));
    return ({ ms = 320, entrada = true } = {}) => {
      if (reduz()) return;
      raiz.querySelectorAll(sel).forEach((el, i) => {
        const a = antes.get(el.dataset[chave]), b = el.getBoundingClientRect();
        if (a) {
          const dx = a.left - b.left, dy = a.top - b.top, s = a.width / (b.width || 1);
          if (Math.abs(dx) < 1 && Math.abs(dy) < 1 && Math.abs(s - 1) < .01) return;
          el.animate([{ translate: `${dx}px ${dy}px`, scale: `${s}` }, { translate: '0 0', scale: '1' }], { duration: D(ms), easing: EASE.sai, composite: 'add' });
        } else if (entrada) {
          el.animate([{ opacity: 0, translate: '0 40px', scale: '.9' }, { opacity: 1, translate: '0 0', scale: '1' }], { duration: D(ms), delay: D(i * 30), easing: EASE.salta, fill: 'backwards' });
        }
      });
    };
  };

  /* ---------- 9. Leque da mão (arco) ----------
   * Distribui os filhos de um contêiner num arco: rotação até ±maxGraus e queda nas pontas.
   * Usa as variáveis --leque-r e --leque-y para não brigar com o transform de hover/inclinação do jogo. */
  FX.leque = (mao, { maxGraus = 14, queda = 26 } = {}) => {
    const cs = [...mao.children].filter(c => c.offsetParent !== null || c.getClientRects().length);
    const n = cs.length; if (!n) return;
    const passo = n > 1 ? Math.min(6, (maxGraus * 2) / (n - 1)) : 0;
    cs.forEach((c, i) => {
      const k = n > 1 ? i - (n - 1) / 2 : 0;
      c.style.setProperty('--leque-r', `${(k * passo).toFixed(2)}deg`);
      c.style.setProperty('--leque-y', `${(Math.pow(Math.abs(k) / Math.max(1, (n - 1) / 2), 2) * queda).toFixed(1)}px`);
    });
  };

  /* ---------- 10. Seta de alvo (Slay the Spire) ----------
   * const s = FX.seta(cartaEl); s.mover(x, y, travado); s.fim();
   * Segmentos em forma de chevron ao longo de uma Bézier; a ponta fica dourada sobre um alvo válido. */
  FX.seta = (origem) => {
    const NS = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(NS, 'svg');
    svg.setAttribute('aria-hidden', 'true'); svg.setAttribute('class', 'fx-seta');
    svg.style.cssText = `position:fixed;inset:0;width:100vw;height:100vh;pointer-events:none;z-index:${FX.Z + 1};overflow:visible`;
    const SEG = 14, segs = [], sombras = [];
    // cada chevron tem um contorno escuro por baixo: a seta fica legível sobre qualquer ilustração
    for (let i = 0; i < SEG; i++) { for (const lista of [sombras, segs]) { const p = document.createElementNS(NS, 'path'); p.setAttribute('d', 'M-7,-5 L0,0 L-7,5'); p.setAttribute('fill', 'none'); p.setAttribute('stroke-linecap', 'round'); p.setAttribute('stroke-linejoin', 'round'); svg.appendChild(p); lista.push(p); } }
    const ponta = document.createElementNS(NS, 'path'); ponta.setAttribute('d', 'M-16,-13 L6,0 L-16,13 L-10,0 Z'); svg.appendChild(ponta);
    document.body.appendChild(svg);
    let t0 = performance.now();
    const o = () => { const c = origem && origem.isConnected ? centro(origem) : null; return c ? { x: c.x, y: c.r.top + 8 } : { x: innerWidth / 2, y: innerHeight - 40 }; };
    return {
      mover(x, y, travado) {
        const a = o(), c = { x: a.x - (x - a.x) / 4, y: y - (a.y - y) / 2 };   // ponto de controle do Slay the Spire (renderTargetingUi), em coordenadas de tela
        const cor = travado ? '#ffcf5a' : '#f3e6c8', fase = ((performance.now() - t0) / 900) % 1;
        const Q = k => { const u = 1 - k; return { x: u * u * a.x + 2 * u * k * c.x + k * k * x, y: u * u * a.y + 2 * u * k * c.y + k * k * y }; };
        segs.forEach((p, i) => {
          const k = Math.min(.96, (i + fase) / SEG), q = Q(k), q2 = Q(Math.min(1, k + .02));
          const ang = Math.atan2(q2.y - q.y, q2.x - q.x) * 180 / Math.PI, s = .9 + .9 * k;
          const tr = `translate(${q.x},${q.y}) rotate(${ang}) scale(${s})`, op = (.45 + .55 * k).toFixed(2);
          p.setAttribute('transform', tr); p.setAttribute('stroke', cor); p.setAttribute('stroke-width', 4.5); p.setAttribute('opacity', op);
          const sb = sombras[i]; sb.setAttribute('transform', tr); sb.setAttribute('stroke', '#1a0f06'); sb.setAttribute('stroke-width', 8.5); sb.setAttribute('opacity', op);
        });
        const q = Q(1), q0 = Q(.97), ang = Math.atan2(q.y - q0.y, q.x - q0.x) * 180 / Math.PI;
        ponta.setAttribute('transform', `translate(${x},${y}) rotate(${ang}) scale(${travado ? 1.25 : 1})`);
        ponta.setAttribute('fill', cor); ponta.setAttribute('stroke', '#2a1a05'); ponta.setAttribute('stroke-width', 2);
        svg.style.filter = travado ? 'drop-shadow(0 0 6px rgba(255,200,80,.9))' : 'drop-shadow(0 2px 2px rgba(0,0,0,.8))';
      },
      fim() { svg.remove(); },
      el: svg
    };
  };

  /* ---------- 11. Revelação de recompensa (carta virando) ----------
   * raridade: 'comum' | 'incomum' | 'rara'. A rara segura mais, brilha e solta brasas (Marvel Snap, Hearthstone). */
  FX.revelar = async (carta, raridade = 'comum', atraso = 0) => {
    if (!carta) return;
    const brilho = { comum: 'rgba(240,230,200,.35)', incomum: 'rgba(90,160,224,.75)', rara: 'rgba(255,207,90,.95)' }[raridade];
    if (reduz()) { carta.classList.add('fx-revelada'); return; }
    await espera(atraso);
    const segura = raridade === 'rara' ? 380 : raridade === 'incomum' ? 160 : 0;
    await carta.animate([{ transform: 'rotateY(0) scale(1)' }, { transform: 'rotateY(0) scale(1.06)', offset: .5 }, { transform: 'rotateY(0) scale(1)' }], { duration: D(260 + segura), easing: EASE.suave }).finished.catch(() => {});
    if (!carta.isConnected) return;
    await carta.animate([{ transform: 'rotateY(0)' }, { transform: 'rotateY(90deg) scale(1.08)' }], { duration: D(150), easing: EASE.entra, fill: 'forwards' }).finished.catch(() => {});
    carta.classList.add('fx-revelada');
    const a = carta.animate([{ transform: 'rotateY(-90deg) scale(1.08)', boxShadow: `0 0 0 0 ${brilho}` }, { transform: 'rotateY(0) scale(1)', boxShadow: `0 0 34px 6px ${brilho}` }], { duration: D(380), easing: EASE.salta, fill: 'forwards' });
    if (raridade !== 'comum') FX.particulas(carta, raridade === 'rara' ? 'ouro' : 'palavra', { qtd: raridade === 'rara' ? 40 : 18 });
    if (raridade === 'rara') FX.trauma(.25);
    await a.finished.catch(() => {});
  };

  /* ---------- 12. Dissolver na Névoa (Vulto vencido) ---------- */
  FX.dissolver = (el) => {
    if (!el || !el.isConnected) return Promise.resolve();
    FX.particulas(el, 'nevoa'); FX.particulas(el, 'brasa', { qtd: 12 });
    if (reduz()) return el.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 300, fill: 'forwards' }).finished.catch(() => {});
    return el.animate([
      { filter: 'none', opacity: 1, transform: 'none' },
      { filter: 'brightness(2) saturate(0)', opacity: 1, transform: 'scale(1.04)', offset: .12 },
      { filter: 'blur(6px) brightness(.8) saturate(0) sepia(.4) hue-rotate(220deg)', opacity: 0, transform: 'translateY(-24px) scale(1.1)' }
    ], { duration: D(900), easing: EASE.sai, fill: 'forwards' }).finished.catch(() => {});
  };

  /* ---------- 13. Respiração (vida parada) ----------
   * Oscilação lenta e pequena em quem está vivo na mesa. Fase sorteada para não sincronizar. */
  FX.respirar = (el, { amp = 1.2, ms = 3200 } = {}) => {
    if (!el || reduz()) return;
    el.animate([{ translate: '0 0', scale: '1' }, { translate: `0 ${-amp * 2}px`, scale: `${1 + amp / 100}` }, { translate: '0 0', scale: '1' }],
      { duration: ms + rnd(-400, 400), iterations: Infinity, easing: 'ease-in-out', delay: -rnd(0, ms), composite: 'add' });
  };

  /* ---------- 14. Golpe completo: a "receita" do impacto ----------
   * Ordem por quadro (o que os jogos de referência fazem): carta chega -> hit-stop + clarão -> faíscas
   * na direção do golpe -> tremor proporcional -> número -> barra com fantasma. */
  FX.golpe = async (alvo, { valor = 3, tipo = 'dano', barra, vidaAntes, vidaDepois, vidaMax, som } = {}) => {
    const forca = Math.min(1, valor / 10);
    if (som) som(forca);
    const imp = FX.impacto(alvo, { forca, dy: -1 }).then(() => FX.juice(alvo, .25 + .4 * forca));
    FX.particulas(alvo, tipo === 'palavra' ? 'palavra' : 'faisca', { qtd: 14 + Math.round(forca * 26), dx: 0, dy: -1, espalha: Math.PI * 1.2 });
    FX.trauma(tipo === 'palavra' ? .12 : .18 + .5 * forca);
    FX.numero(alvo, (tipo === 'palavra' ? '+' : '−') + valor, { tipo, valor });
    if (barra != null) FX.barra(barra, vidaAntes, vidaDepois, vidaMax);
    await imp;
  };


  /* =====================================================================
   * ETAPA 2: continuidade e leitura
   * ===================================================================== */

  /* ---------- 15. Números que mudaram pulsam (energia, pilhas, Vida, Vigília) ----------
   * const fim = FX.numerosAntes(raiz, ['.orbe b', '.pilhas b']); render(); fim();
   * Compara o texto de cada seletor antes e depois do redesenho (por posição) e faz pulsar
   * o que mudou: sobe = brilho claro e cresce; desce = encolhe e escurece (Slay the Spire faz isso
   * com energia e pilhas; Balatro com fichas e dinheiro). Não exige mudar o HTML do jogo. */
  FX.numerosAntes = (raiz = document, seletores = []) => {
    const antes = seletores.map(s => [...raiz.querySelectorAll(s)].map(e => parseFloat(e.textContent)));
    return () => {
      if (reduz()) return;
      seletores.forEach((s, i) => [...raiz.querySelectorAll(s)].forEach((el, j) => {
        const a = antes[i][j], b = parseFloat(el.textContent);
        if (isNaN(a) || isNaN(b) || a === b) return;
        const sobe = b > a; el.style.display = el.style.display || 'inline-block';
        el.animate(sobe
          ? [{ scale: '1.6', filter: 'brightness(1.8)', color: '#fff6c8' }, { scale: '1', filter: 'none' }]
          : [{ scale: '.7', filter: 'brightness(.6)' }, { scale: '1.08' , offset: .6 }, { scale: '1', filter: 'none' }],
          { duration: D(sobe ? 420 : 360), easing: sobe ? EASE.salta : EASE.sai });
      }));
    };
  };

  /* ---------- 16. Energia: gastar e ganhar ----------
   * FX.gastarEnergia(orbe, carta, n): n bolinhas saem do orbe e voam até o canto de custo da carta
   * (o jogador vê de onde veio o custo — Hearthstone faz isso com os cristais de mana).
   * FX.ganharEnergia(orbe, pips): as bolinhas novas acendem uma a uma com faísca. */
  FX.gastarEnergia = (orbe, carta, n = 1) => {
    if (!orbe || !orbe.isConnected || reduz() || n <= 0) return Promise.resolve();
    const o = centro(orbe), alvo = carta && carta.isConnected ? (() => { const r = carta.getBoundingClientRect(); return { x: r.left + r.width * .12, y: r.top + r.height * .08 }; })() : { x: o.x, y: o.y - 120 };
    orbe.animate([{ scale: '1' }, { scale: '.86' }, { scale: '1' }], { duration: D(260), easing: EASE.sai, composite: 'add' });
    const vs = [];
    for (let i = 0; i < Math.min(n, 7); i++) {
      const b = document.createElement('i');
      b.style.cssText = `position:fixed;left:${o.x}px;top:${o.y}px;width:12px;height:12px;margin:-6px 0 0 -6px;border-radius:50%;z-index:${FX.Z + 1};pointer-events:none;background:radial-gradient(circle,#fffbe0 0 30%,#ffcf5a 60%,rgba(255,180,60,0) 72%);box-shadow:0 0 12px #ffcf5a`;
      document.body.appendChild(b);
      const dx = alvo.x - o.x, dy = alvo.y - o.y, cxp = dx * .3 + rnd(-30, 30), cyp = Math.min(dy, 0) - 70 - i * 8;
      const q = []; for (let k = 0; k <= 8; k++) { const t = k / 8, u = 1 - t; q.push({ transform: `translate(${2 * u * t * cxp + t * t * dx}px,${2 * u * t * cyp + t * t * dy}px) scale(${1 - t * .4})` }); }
      vs.push(b.animate(q, { duration: D(320), delay: D(i * 40), easing: EASE.suave, fill: 'backwards' }).finished.then(() => b.remove(), () => b.remove()));
    }
    return Promise.all(vs).then(() => { if (carta && carta.isConnected) FX.juice(carta, .15); });
  };
  FX.ganharEnergia = async (orbe, pips = []) => {
    if (!orbe || reduz()) return;
    orbe.animate([{ filter: 'brightness(1)' }, { filter: 'brightness(1.7)' }, { filter: 'brightness(1)' }], { duration: D(500) });
    for (const p of pips) {
      if (!p.isConnected) continue;
      p.animate([{ scale: '0', filter: 'brightness(3)' }, { scale: '1.8', filter: 'brightness(2)', offset: .5 }, { scale: '1', filter: 'none' }], { duration: D(320), easing: EASE.salta });
      FX.particulas(p, 'brasa', { qtd: 5 });
      await espera(110);
    }
  };

  /* ---------- 17. Intenção do Vulto ----------
   * FX.intencao(el): o rótulo novo entra com pop (no começo do turno, quando a intenção muda).
   * FX.anunciar(el): no turno do Vulto, logo antes de agir, o rótulo cresce, brilha e treme — o
   * jogador lê o que vai acontecer antes de acontecer (Slay the Spire, Monster Train). */
  FX.intencao = (el, atraso = 0) => {
    if (!el || reduz()) return;
    el.animate([{ opacity: 0, transform: 'translateY(-10px) scale(.6)' }, { opacity: 1, transform: 'translateY(0) scale(1.12)', offset: .6 }, { opacity: 1, transform: 'none' }],
      { duration: D(380), delay: D(atraso), easing: EASE.sai, fill: 'backwards' });
  };
  FX.anunciar = (el) => {
    if (!el || !el.isConnected || reduz()) return espera(250);
    return el.animate([
      { transform: 'none', filter: 'none' },
      { transform: 'scale(1.22)', filter: 'brightness(1.6) drop-shadow(0 0 8px rgba(255,90,50,.9))', offset: .3 },
      { transform: 'scale(1.22) rotate(-3deg)', offset: .45 }, { transform: 'scale(1.22) rotate(3deg)', offset: .6 },
      { transform: 'scale(1.18)', filter: 'brightness(1.4) drop-shadow(0 0 6px rgba(255,90,50,.7))', offset: .8 },
      { transform: 'none', filter: 'none' }
    ], { duration: D(600), easing: 'ease-out' }).finished.catch(() => {});
  };

  /* ---------- 18. Pilhas: comprar, descartar e embaralhar ----------
   * FX.comprar(monte, cartas): as cartas novas já desenhadas na mão saem do monte, uma a uma, girando
   * e assentando (Slay the Spire ~ 0,1 s entre cartas).
   * FX.descartar(cartas, pilha): a mão inteira voa para o descarte em sequência.
   * FX.embaralhar(descarte, monte, n): versos voam do descarte para o monte; o monte balança. */
  /* Compra: cada carta nova sai pequena da pilha de onde veio de fato e cresce até o lugar dela na mão,
   * num arco curto. Nada passa por cima de mensagens: quem chama só deve chamar com a mesa livre. */
  FX.comprar = async (monte, cartas, { intervalo = 80 } = {}) => {
    if (!monte || reduz()) return;
    const m = monte.getBoundingClientRect(), mx = m.left + Math.min(m.width, 40) / 2, my = m.top + m.height / 2, vs = [];
    cartas.filter(c => c.isConnected).forEach((c, i) => {   // todas começam escondidas e saem da pilha uma a uma
      const r = c.getBoundingClientRect(), dx = mx - (r.left + r.width / 2), dy = my - (r.top + r.height / 2);
      vs.push(c.animate([{ translate: `${dx}px ${dy}px`, scale: '.22', rotate: '-14deg', opacity: 0 },
        { translate: `${dx * .45}px ${dy * .45 - 30}px`, scale: '.6', opacity: 1, offset: .45 },
        { translate: '0 0', scale: '1', rotate: '0deg', opacity: 1 }], { duration: D(380), delay: D(i * intervalo), easing: EASE.sai, composite: 'add', fill: 'backwards' }).finished.catch(() => {}));
      setTimeout(() => monte.isConnected && monte.animate([{ scale: '1' }, { scale: '1.12' }, { scale: '1' }], { duration: D(160) }), D(i * intervalo));
    });
    await Promise.all(vs);
  };
  FX.descartar = async (cartas, pilha, { intervalo = 45, z = 40 } = {}) => {
    const vs = [];
    for (const c of cartas) { vs.push(FX.voar(c, pilha, { ms: 340, escalaFim: .2, altura: .12, giro: 10, z })); await espera(intervalo); }
    await Promise.all(vs);
    if (pilha && !reduz()) pilha.animate([{ scale: '1.12' }, { scale: '1' }], { duration: D(220), easing: EASE.salta, composite: 'add' });
  };
  FX.embaralhar = async (descarte, monte, n = 6, { verso } = {}) => {
    if (!descarte || !monte || reduz()) return;
    const a = descarte.getBoundingClientRect(), b = monte.getBoundingClientRect(), vs = [];
    for (let i = 0; i < Math.min(n, 12); i++) {
      const f = document.createElement('div');
      f.style.cssText = `position:fixed;left:${a.left}px;top:${a.top}px;width:${b.width}px;height:${b.height}px;border-radius:5px;z-index:${FX.Z};pointer-events:none;box-shadow:0 2px 6px rgba(0,0,0,.7);background:${verso ? `url(${verso}) center/cover` : '#3a2a40'}`;
      document.body.appendChild(f);
      const dx = b.left - a.left, dy = b.top - a.top, alto = -90 - rnd(0, 50);
      vs.push(f.animate([{ transform: 'rotate(0)' }, { transform: `translate(${dx / 2}px,${dy / 2 + alto}px) rotate(${rnd(-200, -160)}deg)`, offset: .5 }, { transform: `translate(${dx}px,${dy}px) rotate(-360deg)` }],
        { duration: D(480), delay: D(i * 55), easing: EASE.suave, fill: 'backwards' }).finished.then(() => f.remove(), () => f.remove()));
    }
    await Promise.all(vs);
    monte.animate([{ rotate: '0deg' }, { rotate: '-6deg' }, { rotate: '5deg' }, { rotate: '0deg' }], { duration: D(320), composite: 'add' });
  };

  /* ---------- 19. Ampliar para a versão de leitura (sem corte seco) ----------
   * FX.ampliar(origemRect, imgGrande, srcPequena): depois que o jogo desenha a folha de inspeção,
   * a imagem grande cresce a partir da posição da carta na mão, e a imagem pequena se desfaz por cima
   * dela no meio do caminho (as duas artes se cruzam). Para fechar: FX.reduzir(imgGrande, destinoRect). */
  FX.ampliar = (origem, img, srcPequena) => {
    if (!origem || !img || reduz()) return Promise.resolve();
    const r1 = img.getBoundingClientRect(); if (!r1.width) return Promise.resolve();
    const dx = origem.left + origem.width / 2 - (r1.left + r1.width / 2), dy = origem.top + origem.height / 2 - (r1.top + r1.height / 2), s = origem.width / r1.width;
    const de = `translate(${dx}px,${dy}px) scale(${s})`;
    const a = img.animate([{ transform: de, opacity: 1 }, { transform: 'none', opacity: 1 }], { duration: D(320), easing: EASE.sai });
    if (srcPequena) {
      const p = document.createElement('div');
      p.style.cssText = `position:fixed;left:${r1.left}px;top:${r1.top}px;width:${r1.width}px;height:${r1.height}px;z-index:9003;pointer-events:none;border-radius:inherit;background:url(${srcPequena}) center/cover;transform-origin:50% 50%`;
      document.body.appendChild(p);
      p.animate([{ transform: de, opacity: 1 }, { transform: 'none', opacity: 0 }], { duration: D(320), easing: EASE.sai }).finished.then(() => p.remove(), () => p.remove());
    }
    return a.finished.catch(() => {});
  };
  FX.reduzir = (img, destino) => {
    if (!img || !destino || reduz()) return Promise.resolve();
    const r1 = img.getBoundingClientRect();
    return img.animate([{ transform: 'none', opacity: 1 }, { transform: `translate(${destino.left + destino.width / 2 - (r1.left + r1.width / 2)}px,${destino.top + destino.height / 2 - (r1.top + r1.height / 2)}px) scale(${destino.width / r1.width})`, opacity: .4 }],
      { duration: D(220), easing: EASE.entra, fill: 'forwards' }).finished.catch(() => {});
  };

  /* ---------- 20. Brilho de rara e de exclusiva ----------
   * FX.brilho(carta, 'rara' | 'exclusiva', { medalhao: [x, y, raio] }): põe por cima da carta uma
   * camada de reflexo que acompanha o dedo (gradiente cônico + faixa clara, mix-blend color-dodge) e,
   * parada, passa sozinha a cada poucos segundos. A exclusiva ganha também um brilho dourado no medalhão.
   * Escrito do zero (a ideia de "luz que segue o ponteiro" é comum; nada vem do pokemon-cards-css, que é GPL). */
  let cssBrilho = false;
  function garanteCssBrilho() {
    if (cssBrilho) return; cssBrilho = true;
    const st = document.createElement('style');
    st.textContent = `
.fx-brilho{position:absolute;inset:0;border-radius:inherit;pointer-events:none;overflow:hidden;z-index:2;--fx-x:50%;--fx-y:50%;--fx-o:.28}
.fx-brilho::before{content:"";position:absolute;inset:0;mix-blend-mode:color-dodge;opacity:var(--fx-o);transition:opacity .25s;
  background:conic-gradient(from 200deg at var(--fx-x) var(--fx-y),#ff9a9a40,#ffe08a60,#9affc450,#8ac8ff60,#d29aff50,#ff9a9a40)}
.fx-brilho.rara::before{background:conic-gradient(from 200deg at var(--fx-x) var(--fx-y),#ffcf5a30,#fff3c070,#ffcf5a30,#ffb34760,#ffcf5a30)}
.fx-brilho .fx-faixa{position:absolute;top:-30%;bottom:-30%;left:-60%;width:60%;mix-blend-mode:overlay;opacity:.9;
  background:linear-gradient(105deg,transparent 20%,rgba(255,255,255,.85) 48%,rgba(255,255,255,.15) 56%,transparent 80%);transform:translateX(0) skewX(-12deg)}
.fx-brilho .fx-medalha{position:absolute;border-radius:50%;mix-blend-mode:color-dodge;background:radial-gradient(circle,rgba(255,236,170,.95),rgba(255,200,80,.35) 45%,transparent 70%);opacity:0}`;
    document.head.appendChild(st);
  }
  FX.brilho = (carta, tipo = 'rara', { medalhao } = {}) => {
    if (!carta || carta.querySelector(':scope > .fx-brilho')) return;
    garanteCssBrilho();
    if (getComputedStyle(carta).position === 'static') carta.style.position = 'relative';
    const c = document.createElement('div'); c.className = 'fx-brilho ' + tipo; c.setAttribute('aria-hidden', 'true');
    const faixa = document.createElement('i'); faixa.className = 'fx-faixa'; c.appendChild(faixa);
    let med = null;
    if (medalhao) {   // [x, y, raio] em fração da LARGURA da carta (x, raio) e da ALTURA (y)
      const [x, y, r] = medalhao; med = document.createElement('i'); med.className = 'fx-medalha';
      const posiciona = () => { const w = carta.offsetWidth, h = carta.offsetHeight || 1;
        Object.assign(med.style, { left: `${(x - r) * 100}%`, width: `${r * 200}%`, height: `${r * 2 * w / h * 100}%`, top: `${(y - r * w / h) * 100}%` }); };
      posiciona(); c.appendChild(med); requestAnimationFrame(posiciona);
    }
    carta.appendChild(c);
    const mover = e => { const r = carta.getBoundingClientRect(); const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
      c.style.setProperty('--fx-x', `${x * 100}%`); c.style.setProperty('--fx-y', `${y * 100}%`); c.style.setProperty('--fx-o', '.6');
      faixa.style.transform = `translateX(${(x * 260).toFixed(1)}%) skewX(-12deg)`; };
    carta.addEventListener('pointermove', mover);
    carta.addEventListener('pointerleave', () => { c.style.setProperty('--fx-o', '.28'); faixa.style.transform = ''; });
    if (reduz()) return;
    // parada: a faixa clara cruza a carta a cada ~3,5 a 4,5 s; o medalhão acende junto
    const passa = () => {
      if (!c.isConnected) return;
      faixa.animate([{ transform: 'translateX(0) skewX(-12deg)' }, { transform: 'translateX(300%) skewX(-12deg)' }], { duration: tipo === 'exclusiva' ? 1100 : 900, easing: EASE.suave });
      if (med) med.animate([{ opacity: 0, scale: '.6' }, { opacity: 1, scale: '1.1', offset: .45 }, { opacity: 0, scale: '1.3' }], { duration: 1300, delay: 350, easing: 'ease-out' });
      if (tipo === 'exclusiva' && med) setTimeout(() => c.isConnected && FX.particulas(med, 'ouro', { qtd: 6, dy: -1, espalha: 1.2 }), 650);
      setTimeout(passa, 3500 + rnd(0, 1000));
    };
    setTimeout(passa, rnd(300, 1800));
  };

  /* ---------- 21. Golpe de clímax (cartas de custo 4 a 7) ----------
   * Antes do golpe: a tela escurece em volta (vinheta), a carta segura no ar um instante.
   * No golpe: hit-stop longo, onda de choque (anel), tremor 0,8, faíscas em dobro; na Palavra, onda azul-safira. */
  FX.onda = (el, cor = '#ffcf5a') => {
    if (!el || reduz()) return;
    const c = centro(el), o = document.createElement('div'), t = Math.max(c.r.width, c.r.height) * 1.1;
    o.style.cssText = `position:fixed;left:${c.x}px;top:${c.y}px;width:${t}px;height:${t}px;margin:${-t / 2}px 0 0 ${-t / 2}px;border-radius:50%;z-index:${FX.Z};pointer-events:none;border:6px solid ${cor};box-shadow:0 0 24px ${cor}, inset 0 0 24px ${cor}`;
    document.body.appendChild(o);
    o.animate([{ transform: 'scale(.2)', opacity: 1, borderWidth: '10px' }, { transform: 'scale(2.6)', opacity: 0, borderWidth: '1px' }], { duration: D(560), easing: EASE.sai }).finished.then(() => o.remove(), () => o.remove());
  };
  FX.vinheta = (ms = 700, forca = .55) => {
    if (reduz()) return;
    const v = document.createElement('div');
    v.style.cssText = `position:fixed;inset:0;z-index:${FX.Z - 1};pointer-events:none;background:radial-gradient(ellipse at 50% 40%,transparent 30%,rgba(0,0,0,.85) 100%)`;
    document.body.appendChild(v);
    v.animate([{ opacity: 0 }, { opacity: forca, offset: .3 }, { opacity: forca, offset: .7 }, { opacity: 0 }], { duration: D(ms), easing: 'ease-in-out' }).finished.then(() => v.remove(), () => v.remove());
  };
  FX.climax = async (alvo, opc = {}) => {
    const palavra = opc.tipo === 'palavra';
    FX.vinheta(900);
    await espera(180);
    FX.onda(alvo, palavra ? '#5b93ff' : '#ff7a4a');
    if (palavra) FX.particulas(alvo, 'palavra', { qtd: 50 });
    FX.particulas(alvo, palavra ? 'ouro' : 'faisca', { qtd: 40 });
    await FX.golpe(alvo, Object.assign({}, opc, { valor: Math.max(10, opc.valor || 10) }));
    FX.trauma(palavra ? .3 : .45);
  };


  /* ---------- 23. Ambiente da mesa: luz que segura a Névoa ----------
   * FX.ambiente(mesa, { luzes: [elemento, ...], seres: '.vc' })
   * Põe na mesa, atrás das cartas: duas camadas de névoa roxa que derivam devagar (só gradientes, sem blur
   * ao vivo nem textura), a luz quente de cada braseiro ou lanterna tremulando (radial-gradient + screen,
   * animando só opacity e scale) e uma vinheta roxa fixa nas bordas. Os Vultos respiram e balançam em ritmos
   * diferentes (propriedades scale e rotate, que não brigam com o transform do jogo).
   * Como o jogo redesenha a tela inteira, a função pode ser chamada a cada render: ela reaproveita a fase
   * das animações pelo relógio, para nada "pular" quando a mesa é refeita. */
  let cssAmb = false;
  function garanteCssAmbiente() {
    if (cssAmb) return; cssAmb = true;
    const st = document.createElement('style');
    st.textContent = `
.fx-amb{position:absolute;inset:0;pointer-events:none;overflow:hidden;border-radius:inherit;z-index:0}
.fx-amb-sobre{z-index:6}
.playmat>.arena,.playmat>.cidade3{position:relative;z-index:1}
.fx-nev{position:absolute;inset:-25% -60%;opacity:.55;will-change:transform;
  background:radial-gradient(40% 22% at 22% 30%,rgba(120,80,170,.32),transparent 70%),radial-gradient(35% 18% at 70% 62%,rgba(95,60,150,.28),transparent 70%),radial-gradient(30% 16% at 40% 88%,rgba(140,100,190,.22),transparent 70%);
  animation:fx-deriva 60s linear infinite alternate}
.fx-nev.b{opacity:.4;animation-duration:38s;animation-direction:alternate-reverse;
  background:radial-gradient(28% 14% at 60% 20%,rgba(150,110,200,.26),transparent 70%),radial-gradient(34% 20% at 15% 70%,rgba(100,70,160,.24),transparent 70%)}
@keyframes fx-deriva{from{transform:translate3d(-12%,0,0)}to{transform:translate3d(12%,-3%,0)}}
.fx-luz{position:absolute;width:var(--r,190px);height:var(--r,190px);margin:calc(var(--r,190px)/-2) 0 0 calc(var(--r,190px)/-2);border-radius:50%;
  mix-blend-mode:screen;background:radial-gradient(circle,rgba(255,190,90,.55),rgba(255,130,40,.22) 38%,rgba(255,110,30,0) 70%);
  animation:fx-chama 2.3s ease-in-out infinite alternate,fx-chama2 .37s steps(2,jump-none) infinite alternate}
.fx-luz.fraca{background:radial-gradient(circle,rgba(255,190,100,.28),rgba(255,140,50,.1) 40%,rgba(255,110,30,0) 70%);animation-duration:3.1s,.53s}
@keyframes fx-chama{0%{opacity:.75;scale:1}35%{opacity:1;scale:1.06}60%{opacity:.82;scale:.97}100%{opacity:.95;scale:1.03}}
@keyframes fx-chama2{from{translate:0 0}to{translate:.6px -1px}}
.fx-vinheta{position:absolute;inset:0;border-radius:inherit;box-shadow:inset 0 0 38px 8px rgba(40,10,70,.55),inset 0 0 90px 10px rgba(30,8,50,.35)}
.fx-vivo{animation:fx-respira 4.6s ease-in-out infinite alternate,fx-balanca 6.8s ease-in-out infinite alternate;transform-origin:50% 90%}
@keyframes fx-respira{from{scale:1}to{scale:1.018}}
@keyframes fx-balanca{from{rotate:-.6deg}to{rotate:.6deg}}
.mao .cm.pode::before{content:"";position:absolute;inset:-2px;border-radius:8px;pointer-events:none;z-index:3;
  box-shadow:0 0 0 2px rgba(255,205,110,.75),0 0 14px 3px rgba(255,170,60,.55);opacity:.35;animation:fx-pode 1.6s ease-in-out infinite alternate}
@keyframes fx-pode{to{opacity:1}}
.btn,.encerrar,.dt,.brinq{transition:scale .28s cubic-bezier(.34,1.8,.64,1)}
.btn:active,.encerrar:active,.dt:active,.brinq:active{scale:.94;transition-duration:.06s}
.d20g{transition:scale .25s,opacity .25s}
.d20g.fx-fora{scale:.84;opacity:.55}
.d20g.fx-fora .dimg{filter:grayscale(1) brightness(.55)!important}
.fx-mais{position:absolute;left:50%;top:-6px;translate:-50% 0;font:900 26px/1 var(--f-tit,serif);color:#fff;pointer-events:none;
  text-shadow:0 0 10px var(--cor,#ffcf5a),0 2px 0 #000,0 0 3px #000}
@media (prefers-reduced-motion:reduce){.fx-nev,.fx-luz,.fx-vivo,.mao .cm.pode::before{animation:none}}`;
    document.head.appendChild(st);
  }
  const fase = (el, ms) => { el.style.animationDelay = `-${Math.round(performance.now() % ms)}ms`; };
  FX.ambiente = (mesa, { luzes = [], seres = '.vc', fracas = [] } = {}) => {
    if (!mesa) return;
    garanteCssAmbiente();
    if (getComputedStyle(mesa).position === 'static') mesa.style.position = 'relative';
    let fundo = mesa.querySelector(':scope > .fx-amb:not(.fx-amb-sobre)');
    if (!fundo) {
      fundo = document.createElement('div'); fundo.className = 'fx-amb'; fundo.setAttribute('aria-hidden', 'true');
      fundo.innerHTML = '<i class="fx-nev"></i><i class="fx-nev b"></i>';
      mesa.prepend(fundo);
      const [a, b] = fundo.children; fase(a, 120000); fase(b, 76000);
      const sobre = document.createElement('div'); sobre.className = 'fx-amb fx-amb-sobre'; sobre.setAttribute('aria-hidden', 'true');
      sobre.innerHTML = '<i class="fx-vinheta"></i>'; mesa.appendChild(sobre);
    }
    const sobre = mesa.querySelector(':scope > .fx-amb-sobre');
    sobre.querySelectorAll('.fx-luz').forEach(l => l.remove());
    const m = mesa.getBoundingClientRect();
    const poe = (alvo, fraca) => {
      const r = alvo.getBoundingClientRect ? alvo.getBoundingClientRect() : { left: alvo.x, top: alvo.y, width: 0, height: 0 };
      const l = document.createElement('i'); l.className = 'fx-luz' + (fraca ? ' fraca' : '');
      l.style.left = (r.left - m.left + r.width / 2 + mesa.scrollLeft) + 'px'; l.style.top = (r.top - m.top + r.height / 2 + mesa.scrollTop) + 'px';
      if (alvo.r) l.style.setProperty('--r', alvo.r + 'px');
      sobre.appendChild(l); fase(l, 4600);
    };
    luzes.filter(Boolean).forEach(a => poe(a, false));
    fracas.filter(Boolean).forEach(a => poe(a, true));
    if (!reduz()) mesa.querySelectorAll(seres).forEach((v, i) => {
      if (v.classList.contains('fx-vivo')) return;
      v.classList.add('fx-vivo');
      v.style.animationDelay = `-${Math.round((performance.now() + i * 1700) % 9200)}ms, -${Math.round((performance.now() + i * 2900) % 13600)}ms`;
    });
  };

  /* ---------- 24. Dados que ensinam a regra ----------
   * FX.dadoConta(dado) mostra "+1" saltando sobre o dado que conta; FX.dadoFora(dado) acinzenta e encolhe
   * o que não conta. O jogador vê a regra (o que vale e o que não vale) sem ler. */
  FX.dadoConta = (dado, txt = '+1', ic) => {
    garanteCssAmbiente();
    const s = document.createElement('span'); s.className = 'fx-mais'; s.textContent = txt; dado.appendChild(s);
    if (ic) { const im = document.createElement('img'); im.src = `img/ic_${ic}.png`; im.alt = ''; im.style.cssText = 'width:26px;height:26px;vertical-align:-5px;margin-left:2px;filter:drop-shadow(0 1px 1px #000)'; s.appendChild(im); }
    if (reduz()) return;
    s.animate([{ opacity: 0, translate: '-50% 14px', scale: '.4' }, { opacity: 1, translate: '-50% -18px', scale: '1.25', offset: .45 }, { opacity: 1, translate: '-50% -14px', scale: '1' }],
      { duration: D(520), easing: EASE.salta, fill: 'both' });
    FX.juice(dado, .35);
  };
  FX.dadoFora = dado => { garanteCssAmbiente(); dado.classList.add('fx-fora'); };

  /* ---------- 25. Vulto novo sobe da Névoa ----------
   * FX.surgir(el): o Vulto que acabou de chegar sobe 40 px saindo do escuro, com um sopro de névoa. */
  FX.surgir = (el, atraso = 0) => {
    if (!el || reduz()) return;
    el.animate([{ opacity: 0, translate: '0 40px', filter: 'brightness(.15)' }, { opacity: 1, translate: '0 0', filter: 'brightness(1)' }],
      { duration: D(720), delay: D(atraso), easing: EASE.sai, fill: 'backwards' });
    setTimeout(() => el.isConnected && FX.particulas(el, 'nevoa', { qtd: 22 }), D(atraso));
  };

  /* ---------- 26. Foco de luz numa peça da tela ----------
   * FX.foco(el): escurece o resto da tela e acende um anel dourado em volta da peça (como os tutoriais de
   * Hearthstone e Slay the Spire). Uma sombra gigante num só elemento: barato no celular, sem blur.
   * FX.foco(null) apaga. O foco some sozinho se a peça sair da tela. */
  let focoEl = null, focoT = 0;
  FX.foco = (el, { pad = 6, raio = 12, z = 9991 } = {}) => {
    if (focoEl) { focoEl.remove(); focoEl = null; clearInterval(focoT); }
    if (!el) return;
    const r = el.getBoundingClientRect();
    const f = document.createElement('div'); f.className = 'fx-foco'; f.setAttribute('aria-hidden', 'true');
    f.style.cssText = `position:fixed;left:${r.left - pad}px;top:${r.top - pad}px;width:${r.width + pad * 2}px;height:${r.height + pad * 2}px;border-radius:${raio}px;z-index:${z};pointer-events:none;
      box-shadow:0 0 0 2px #e9c46a,0 0 18px 4px rgba(255,190,90,.65),0 0 0 9999px rgba(8,4,16,.55)`;
    document.body.appendChild(f); focoEl = f;
    if (!reduz()) f.animate([{ opacity: 0, scale: '1.15' }, { opacity: 1, scale: '1' }], { duration: D(260), easing: EASE.sai });
    focoT = setInterval(() => { if (!el.isConnected) FX.foco(null); }, 300);
    return f;
  };

  /* ---------- 27. Palavra: convencer, não ferir ----------
   * A Palavra não dá dano: ela enche as trilhas de Confiança, Valor e Urgência do Vulto até ele virar aliado.
   * FX.palavraSobe(vulto, { C, V, U }): cada ícone ganho sai do ponto onde a carta tocou o Vulto e voa até a
   * sua trilha (.rq-C, .rq-V, .rq-U); o número da trilha sobe de 1 em 1 quando o ícone chega, a trilha pulsa
   * na cor dela e, se encheu, acende com um anel. Sobre o Vulto sobe o nome do que cresceu ("+2 Confiança").
   * O Vulto não treme: ele se inclina e clareia, como quem escuta (Griftlands e Slay the Spire separam o
   * golpe do efeito de estado; aqui o efeito é de estado).
   * FX.convencer(copiaDoVulto, destino): a sombra sai do Vulto, uma luz dourada o lava, aparece
   * "Convencido! Agora é seu aliado" e a carta dele voa para a sua mão. */
  const PAL = {
    C: { nome: 'Confiança', cor: '#6db4ff', ic: 'confianca' },
    V: { nome: 'Valor', cor: '#ffd36a', ic: 'valor' },
    U: { nome: 'Urgência', cor: '#c99bff', ic: 'urgencia' }
  };
  FX.PAL = PAL;
  let cssPal = false;
  function garanteCssPal() {
    if (cssPal) return; cssPal = true;
    const st = document.createElement('style');
    st.textContent = `
.fx-pal-ic{position:fixed;width:34px;height:34px;margin:-17px 0 0 -17px;z-index:46;pointer-events:none;filter:drop-shadow(0 0 6px var(--c)) drop-shadow(0 2px 2px #000)}
.fx-pal-rot{position:fixed;z-index:47;pointer-events:none;translate:-50% -50%;white-space:nowrap;display:flex;align-items:center;gap:6px;
  font:900 24px/1 var(--f-tit,Georgia,serif);letter-spacing:.02em;color:var(--c);
  text-shadow:0 2px 0 #120a04,0 0 2px #120a04,0 0 12px color-mix(in srgb,var(--c) 70%,transparent)}
.fx-pal-rot img{width:28px;height:28px;filter:drop-shadow(0 1px 1px #000)}
.fx-conv{position:fixed;z-index:48;pointer-events:none;translate:-50% -50%;text-align:center;white-space:nowrap}
.fx-conv b{display:block;font:900 30px/1.05 var(--f-tit,Georgia,serif);letter-spacing:.03em;
  background:linear-gradient(#fff6d0,#ffd36a 55%,#c8902a);-webkit-background-clip:text;background-clip:text;color:transparent;
  filter:drop-shadow(0 2px 0 #1a0f04) drop-shadow(0 0 10px rgba(255,200,90,.6))}
.fx-conv span{display:inline-block;margin-top:6px;padding:4px 12px;border-radius:8px;font:700 17px/1.2 var(--f-txt,Georgia,serif);color:#3a2408;
  background:linear-gradient(170deg,#f6ead0,#e2cfa2);box-shadow:0 0 0 1.5px #8a6a30,0 4px 12px rgba(0,0,0,.6)}`;
    document.head.appendChild(st);
  }
  const jit = i => (i * 7) % 3;
  /* mantém um letreiro centrado em x inteiro dentro da tela (com 8 px de folga) */
  const prende = (el, x) => { const w = el.offsetWidth; el.style.left = Math.max(w / 2 + 8, Math.min(innerWidth - w / 2 - 8, x)) + 'px'; };
  const ctr = r => ({ x: r.left + r.width / 2, y: r.top + r.height / 2 });
  function rotulo(x, y, k, n, atraso) {
    const p = PAL[k], s = document.createElement('div'); s.className = 'fx-pal-rot'; s.style.setProperty('--c', p.cor);
    s.style.left = x + 'px'; s.style.top = y + 'px';
    s.innerHTML = `<img src="img/ic_${p.ic}.png" alt="">+${n} ${p.nome}`;
    document.body.appendChild(s); prende(s, x);
    const a = s.animate([{ opacity: 0, translate: '-50% -30%', scale: '.6' }, { opacity: 1, translate: '-50% -60%', scale: '1.08', offset: .18 },
      { opacity: 1, translate: '-50% -90%', scale: '1', offset: .75 }, { opacity: 0, translate: '-50% -120%', scale: '1' }],
      { duration: D(1600), delay: D(atraso), easing: 'ease-out', fill: 'both' });
    a.finished.then(() => s.remove(), () => s.remove());
  }
  function numeroDaTrilha(chip) {
    const w = document.createTreeWalker(chip, NodeFilter.SHOW_TEXT);
    for (let n = w.nextNode(); n; n = w.nextNode()) if (/\d+\s*\/\s*\d+/.test(n.nodeValue)) return n;
    return null;
  }
  FX.palavraSobe = (vulto, ganhos = {}) => {
    if (!vulto) return Promise.resolve();
    garanteCssPal();
    const R = vulto.getBoundingClientRect(), o = { x: R.left + R.width / 2, y: R.top + R.height * .38 };
    const chaves = ['U', 'C', 'V'].filter(k => ganhos[k] > 0);
    if (!reduz()) {
      vulto.animate([{ filter: 'brightness(1)', rotate: '0deg', scale: '1' }, { filter: 'brightness(1.35) drop-shadow(0 0 14px #6db4ff)', rotate: '-1.5deg', scale: '1.04', offset: .3 },
        { filter: 'brightness(1)', rotate: '0deg', scale: '1' }], { duration: D(900), easing: EASE.suave, composite: 'add' });
      FX.particulas(o, 'palavra', { qtd: 14, dy: -1, espalha: Math.PI * 1.4 });
    }
    chaves.forEach((k, j) => rotulo(o.x, R.top + R.height * .22 - j * 30, k, ganhos[k], 120 + j * 140));
    const voos = [];
    let ordem = 0;
    chaves.forEach(k => {
      const chip = vulto.querySelector('.rq-' + k), p = PAL[k];
      if (!chip) return;
      const txt = numeroDaTrilha(chip), m = txt && txt.nodeValue.match(/(\d+)\s*\/\s*(\d+)/);
      const novo = m ? +m[1] : 0, total = m ? +m[2] : 0, g = ganhos[k];
      if (txt && !reduz()) txt.nodeValue = txt.nodeValue.replace(/\d+(\s*\/)/, `${Math.max(0, novo - g)}$1`);
      for (let i = 0; i < g; i++) {
        const atraso = D(260 + ordem++ * 170);
        voos.push(new Promise(fim => setTimeout(() => {
          const alvo = ctr(chip.getBoundingClientRect());
          const chega = () => {
            if (txt) txt.nodeValue = txt.nodeValue.replace(/\d+(\s*\/)/, `${Math.min(novo, novo - g + i + 1)}$1`);
            chip.animate([{ scale: '1.45', filter: `drop-shadow(0 0 8px ${p.cor}) brightness(1.4)` }, { scale: '1', filter: 'none' }], { duration: D(320), easing: EASE.salta });
            FX.particulas(alvo, k === 'V' ? 'ouro' : 'palavra', { qtd: 8 });
            if (i === g - 1 && total && novo >= total) setTimeout(() => {
              chip.animate([{ boxShadow: `0 0 0 0 ${p.cor}` }, { boxShadow: `0 0 0 10px transparent` }], { duration: D(520), easing: 'ease-out' });
              FX.particulas(alvo, 'ouro', { qtd: 16 });
            }, D(120));
            fim();
          };
          if (reduz()) return chega();
          const ic = document.createElement('img'); ic.className = 'fx-pal-ic'; ic.src = `img/ic_${p.ic}.png`; ic.alt = '';
          ic.style.setProperty('--c', p.cor); ic.style.left = o.x + 'px'; ic.style.top = o.y + 'px';
          document.body.appendChild(ic);
          const dx = alvo.x - o.x, dy = alvo.y - o.y, ab = (i % 2 ? 1 : -1) * (24 + 10 * jit(i));
          ic.animate([{ translate: '0 0', scale: '.3', opacity: 0 }, { translate: `${dx * .35 + ab}px ${dy * .2 - 40}px`, scale: '1.25', opacity: 1, offset: .4 },
            { translate: `${dx}px ${dy}px`, scale: '.7', opacity: 1 }], { duration: D(460), easing: EASE.suave })
            .finished.then(() => { ic.remove(); chega(); }, () => { ic.remove(); chega(); });
        }, atraso)));
      }
    });
    return Promise.all(voos);
  };
  FX.convencer = (copia, destino) => {
    if (!copia) return Promise.resolve();
    garanteCssPal();
    const R = copia.getBoundingClientRect(), c = ctr(R);
    if (reduz()) return copia.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 400, fill: 'forwards' }).finished.catch(() => {});
    FX.particulas(c, 'nevoa', { qtd: 30 });
    const banner = document.createElement('div'); banner.className = 'fx-conv';
    banner.style.left = c.x + 'px'; banner.style.top = Math.max(60, R.top + R.height * .3) + 'px';
    banner.innerHTML = '<b>Convencido!</b><span>Agora é seu aliado: a carta vai para a sua mão</span>';
    document.body.appendChild(banner); prende(banner, c.x);
    banner.animate([{ opacity: 0, scale: '.6' }, { opacity: 1, scale: '1.08', offset: .12 }, { opacity: 1, scale: '1', offset: .8 }, { opacity: 0, scale: '1' }],
      { duration: D(2200), easing: 'ease-out', fill: 'both' }).finished.then(() => banner.remove(), () => banner.remove());
    setTimeout(() => { if (copia.isConnected) FX.onda(copia, '#ffd36a'); FX.particulas(c, 'ouro', { qtd: 34 }); }, D(260));
    const lava = copia.animate([
      { filter: 'brightness(1) saturate(1)', scale: '1' },
      { filter: 'brightness(1.6) saturate(.6) drop-shadow(0 0 18px #ffd36a)', scale: '1.08', offset: .35 },
      { filter: 'brightness(1.15) saturate(1.1) drop-shadow(0 0 12px #ffd36a)', scale: '1.04' }],
      { duration: D(900), easing: EASE.suave, fill: 'forwards' }).finished.catch(() => {});
    return lava.then(() => new Promise(r => setTimeout(r, D(350)))).then(() => {
      if (!copia.isConnected) return;
      const d = destino && destino.getBoundingClientRect ? ctr(destino.getBoundingClientRect()) : { x: c.x, y: innerHeight - 80 };
      return copia.animate([{ translate: '0 0', scale: '1.04', opacity: 1 },
        { translate: `${(d.x - c.x) * .4}px ${(d.y - c.y) * .2 - 60}px`, scale: '.8', opacity: 1, offset: .4 },
        { translate: `${d.x - c.x}px ${d.y - c.y}px`, scale: '.3', opacity: .2 }], { duration: D(620), easing: EASE.suave, fill: 'forwards' })
        .finished.then(() => { if (destino && destino.animate) destino.animate([{ scale: '1.04' }, { scale: '1' }], { duration: D(260), easing: EASE.salta, composite: 'add' }); FX.particulas(d, 'ouro', { qtd: 18 }); }, () => {});
    });
  };

  /* ---------- Rede de proteção (pedido da sessão do jogo, 05/12/2026) ----------
   * Cada efeito roda dentro de try/catch: se um aparelho não aceitar algum recurso, só aquele efeito some,
   * o jogo e os outros efeitos seguem. No erro, a função devolve NADA: um valor que aceita ser chamado,
   * lido (s.mover, s.fim...) e esperado (await / .then), para quem usa o retorno não quebrar.
   * Promessas rejeitadas viram aviso no console e resolvem vazias. */
  const NADA = new Proxy(function () {}, {
    get: (t, k) => k === 'then' ? (ok) => { if (typeof ok === 'function') ok(); return Promise.resolve(); } : k === Symbol.toPrimitive ? () => '' : NADA,
    apply: () => NADA });
  const avisou = new Set();
  const avisa = (nome, e) => { if (!avisou.has(nome)) { avisou.add(nome); console.warn('FX.' + nome + ' falhou neste aparelho:', e); } };
  Object.keys(FX).forEach(nome => {
    const f = FX[nome]; if (typeof f !== 'function') return;
    FX[nome] = function () {
      try {
        const r = f.apply(this, arguments);
        return r && typeof r.then === 'function' && typeof r.catch === 'function' ? r.catch(e => { avisa(nome, e); }) : r;
      } catch (e) { avisa(nome, e); return NADA; }
    };
  });

  global.FX = FX;
})(window);
