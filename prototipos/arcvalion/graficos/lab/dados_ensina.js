/* dados_ensina.js: Etapa 5, parte 2 (sessão de gráficos, 05/12/2026). RECUSADO pelo autor em 05/12/2026: não vai para o jogo; fica só como registro.
 * Os dados ensinam a regra sem texto a ler:
 *  1) Régua de 1 a 20 sob o título da rolagem, com a faixa que conta acesa (Espada 1 a 7, Palavra 8 a 20).
 *     Cada dado, ao parar, finca um pino com o número na régua: aceso dentro da faixa, cinza fora.
 *  2) Os "+1" dos dados que contam voam e se somam no resultado.
 *  3) Quando a rolagem fecha, o total voa até o Vulto atingido e ele dá um tranco.
 * Decora o .rolagem do jogo por fora (MutationObserver): não muda regra nem tempo do jogo.
 * Todas as durações passam por FX.velocidade (modo pressa incluso). Licença MIT. */
(function (global) {
  'use strict';
  const D = ms => ms / ((global.FX && global.FX.velocidade) || 1);
  const reduz = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
  const css = `
  .de-regua { position: relative; width: min(330px, 86vw); height: 50px; margin: 2px 0 6px; box-sizing: content-box; padding: 22px 16px 6px; border-radius: 16px;
    background: rgba(12,7,12,.93); box-shadow: 0 0 0 1px rgba(233,196,106,.35), 0 8px 20px rgba(0,0,0,.5); }
    .de-trilho { position: absolute; left: 16px; right: 16px; top: 40px; height: 14px; border-radius: 99px; background: rgba(255,255,255,.12); box-shadow: inset 0 0 0 1px rgba(255,255,255,.18); overflow: hidden; }
  .de-faixa { position: absolute; top: 0; bottom: 0; border-radius: 99px; background: var(--de-cor); box-shadow: 0 0 12px var(--de-cor); }
  .de-faixa.on { animation: deAcende 1.6s ease-in-out infinite alternate; }
  @keyframes deAcende { from { filter: brightness(.9); } to { filter: brightness(1.3); } }
  .de-marca { position: absolute; top: 58px; transform: translateX(-50%); font: 700 14px var(--f-ui, sans-serif); color: #d9cbb0; white-space: nowrap; }
  .de-marca.zona { color: #fff; }
  .de-pino { position: absolute; top: 10px; width: 30px; height: 22px; margin-left: -15px; display: grid; place-items: center; border-radius: 8px;
    font: 800 14px var(--f-ui, sans-serif); color: #fff; background: var(--de-cor); box-shadow: 0 0 0 1.5px #fff, 0 3px 8px rgba(0,0,0,.6); }
  .de-pino::after { content: ''; position: absolute; left: 50%; bottom: -7px; margin-left: -5px; border: 5px solid transparent; border-top-color: #fff; border-bottom: 0; }
  .de-pino.fora { background: #4a4450; color: #cfc6d6; box-shadow: 0 0 0 1.5px #8d8496, 0 3px 8px rgba(0,0,0,.6); }
  .de-pino.fora::after { border-top-color: #8d8496; }
  .de-voa { position: fixed; z-index: 90; pointer-events: none; font: 900 26px var(--f-tit, serif); color: #fff; text-shadow: 0 2px 0 #000, 0 0 10px var(--de-cor, #e9c46a); white-space: nowrap; }
  .de-voa img { width: 28px; height: 28px; vertical-align: -5px; filter: drop-shadow(0 1px 1px #000); }
  .rolagem.de-esconde-res .rres { opacity: 0; }
  .rolagem .rres { transition: opacity .2s; }
  .rolagem.de-saindo { pointer-events: none !important; transition: opacity var(--de-sai, .5s) ease-out; opacity: 0; }`;
  const st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  // o Vulto que o jogador escolheu (o clique no alvo vem antes da rolagem)
  let alvo = null;
  document.addEventListener('click', e => { const v = e.target.closest && e.target.closest('.vc[data-v]'); if (v) alvo = v.dataset.v; }, true);

  const centro = el => { const r = el.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; };
  function voa(html, de, para, ms, cor) {
    const s = document.createElement('div'); s.className = 'de-voa'; s.innerHTML = html; if (cor) s.style.setProperty('--de-cor', cor);
    document.body.appendChild(s); const w = s.offsetWidth, h = s.offsetHeight;
    s.style.left = (de.x - w / 2) + 'px'; s.style.top = (de.y - h / 2) + 'px';
    const dx = para.x - de.x, dy = para.y - de.y;
    const a = s.animate([{ translate: '0 0', scale: 1 }, { translate: `${dx * .5}px ${dy * .5 - 46}px`, scale: 1.25, offset: .5 }, { translate: `${dx}px ${dy}px`, scale: .7, opacity: .9 }],
      { duration: ms, easing: 'cubic-bezier(.45,0,.35,1)', fill: 'forwards' });
    return a.finished.then(() => s.remove(), () => s.remove());
  }
  const salta = el => el && el.animate([{ scale: 1 }, { scale: 1.18 }, { scale: 1 }], { duration: D(380), easing: 'ease-out' });

  function decora(ov) {
    if (ov._de) return; ov._de = true;
    const tit = ov.querySelector('.rtit'); if (!tit) return;
    const esp = /^Espada/.test(tit.textContent);
    const cor = esp ? '#c8372a' : '#2f7fd0', ini = esp ? 1 : 8, fim = esp ? 7 : 20;
    const px = n => ((n - .5) / 20 * 100);   // centro da casa n, em %
    const reg = document.createElement('div'); reg.className = 'de-regua'; reg.style.setProperty('--de-cor', cor);
    reg.innerHTML = `<div class="de-trilho"><i class="de-faixa" style="left:${(ini - 1) / 20 * 100}%;right:${(20 - fim) / 20 * 100}%"></i></div>`
      + [1, esp ? 7 : 8, 20].map(n => `<span class="de-marca${n >= ini && n <= fim ? ' zona' : ''}" style="left:calc(16px + (100% - 32px) * ${px(n) / 100})">${n}</span>`).join('');
    tit.after(reg);
    if (!reduz()) reg.animate([{ opacity: 0, translate: '0 -6px' }, { opacity: 1, translate: '0 0' }], { duration: D(360), easing: 'ease-out' });
    setTimeout(() => reg.querySelector('.de-faixa').classList.add('on'), D(400));
    ov.classList.add('de-esconde-res');
    const usados = {};
    const pino = d => {
      if (d._de) return; d._de = true;
      const n = parseInt(d.querySelector('b').textContent, 10); if (!(n >= 1 && n <= 20)) return;
      const k = usados[n] = (usados[n] || 0) + 1;   // mesmo número: o pino seguinte sobe um pouco
      const p = document.createElement('span'); p.className = 'de-pino' + (d.classList.contains('conta') ? '' : ' fora');
      p.textContent = n; p.style.left = `calc(16px + (100% - 32px) * ${px(n) / 100})`; if (k > 1) p.style.top = (10 - (k - 1) * 24) + 'px';
      reg.appendChild(p);
      if (!reduz()) p.animate([{ opacity: 0, translate: '0 -26px' }, { opacity: 1, translate: '0 3px', offset: .7 }, { translate: '0 0' }], { duration: D(420), easing: 'ease-out' });
    };
    new MutationObserver(() => ov.querySelectorAll('.d20g.parou').forEach(pino)).observe(ov, { subtree: true, attributes: true, attributeFilter: ['class'] });

    // fim da rolagem: os +1 voam para o resultado, um de cada vez
    let somou = Promise.resolve();
    const quandoAcaba = new MutationObserver(() => {
      if (!ov.classList.contains('acabou')) return; quandoAcaba.disconnect();
      const res = ov.querySelector('.rres'), maes = [...ov.querySelectorAll('.d20g.conta .fx-mais')];
      if (reduz() || !maes.length) { ov.classList.remove('de-esconde-res'); return; }
      const alvoRes = centro(res);
      // escalonados (o jogo fecha a rolagem 900 ms depois do último dado)
      somou = Promise.all(maes.map((m, i) => new Promise(r => setTimeout(r, D(i * 160))).then(() => {
        const de = centro(m); m.style.visibility = 'hidden';
        return voa(m.innerHTML, de, alvoRes, D(460), cor).then(() => { ov.classList.remove('de-esconde-res'); salta(res); });
      })));
    });
    quandoAcaba.observe(ov, { attributes: true, attributeFilter: ['class'] });

    // a rolagem sai: em vez de sumir de vez, esmaece e o total voa até o Vulto atingido
    const tira = ov.remove.bind(ov);
    ov.remove = () => {
      if (ov._saiu) return; ov._saiu = true;
      const res = ov.querySelector('.rres'), maes = ov.querySelectorAll('.d20g.conta').length;
      if (reduz() || !maes || !res) return tira();
      const de = centro(res), txt = esp ? `+${maes} <img src="img/ic_espada.png" alt="">` : [...ov.querySelectorAll('.d20g.conta .fx-mais img')].map(i => i.outerHTML).join('') || `+${maes}`;
      ov.style.setProperty('--de-sai', D(500) + 'ms'); ov.classList.add('de-saindo');
      setTimeout(tira, D(520));
      // o jogo redesenha a mesa logo depois: procura o Vulto no quadro seguinte
      somou.then(() => new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)))).then(() => {
        const v = alvo && document.querySelector(`.vc[data-v="${alvo}"]`);
        if (!v) return;   // o Vulto saiu da mesa (vencido ou convencido): o jogo já mostra o desfecho
        return voa(txt, de, centro(v), D(640), cor).then(() => salta(v));
      });
    };
  }

  new MutationObserver(ms => ms.forEach(m => m.addedNodes.forEach(n => {
    if (n.nodeType !== 1) return;
    if (n.classList.contains('rolagem')) decora(n); else n.querySelectorAll && n.querySelectorAll('.rolagem').forEach(decora);
  }))).observe(document.documentElement, { childList: true, subtree: true });
  global.DADOS_ENSINA = { decora };
})(window);
