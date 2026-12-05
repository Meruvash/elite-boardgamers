/* transicao.js: transições entre as telas do Arcvalion (Etapa 2 da auditoria gráfica, 05/12/2026). Licença MIT.
 *
 * Antes, a tela trocava de uma vez (capa → Descida → sala → luta → Acampamento). Agora:
 *  - a tela que sai vira uma "foto" (cópia da .app) que se dissolve por cima da tela nova, que entra com um leve assentar;
 *  - ao tocar numa laje do mapa da Descida, a laje cresce até ocupar a tela e a sala aparece por baixo dela;
 *  - ao entrar numa luta, a mesa sobe um pouco, como quem desce mais um degrau.
 * Por que não a View Transitions API nativa: document.startViewTransition() roda o redesenho no quadro seguinte (assíncrono),
 * e o jogo lê a tela logo depois de render(). Esta versão é síncrona: o render() acontece na hora, como sempre.
 * Uso: carregar depois dos tela_*.js e chamar TRANS.ligar(). Com "Reduzir movimento", não faz nada.
 * O que conta como troca de tela: a chave (luta, Descida + DU.tela, Acampamento, Jornada + JU.tela, capa) mudou desde o último render. */
(function (global) {
  'use strict';
  const TRANS = { dur: 520 };   // o autor pediu animações com tempo para entender (05/12/2026)
  const reduz = () => { try { return matchMedia('(prefers-reduced-motion: reduce)').matches || !!(global.FX && global.FX.semMovimento); } catch (e) { return false; } };
  /* global P, DR, DU, J, JU: as variáveis do jogo (let no topo dos scripts) */
  const chave = () => {
    try {
      if (typeof P !== 'undefined' && P) return 'luta';
      if (typeof DR !== 'undefined' && DR) return 'd:' + (DU && DU.tela || '');
      if (typeof DU !== 'undefined' && DU && DU.tela === 'acampamento') return 'acamp';
      if (typeof J !== 'undefined' && J) return 'j:' + (JU && JU.tela || '');
      return 'capa';
    } catch (e) { return null; }
  };
  let ultima = null, laje = null, foto = null;
  // a laje tocada (para crescer até virar a sala)
  document.addEventListener('pointerdown', e => {
    const d = e.target && e.target.closest && e.target.closest('button.dl');
    laje = d ? { r: d.getBoundingClientRect(), bg: getComputedStyle(d).backgroundImage, t: performance.now() } : null;
  }, true);

  function tirarFoto(app) {
    if (foto) { foto.remove(); foto = null; }
    const r = app.getBoundingClientRect(), c = app.cloneNode(true);
    c.removeAttribute('id'); c.querySelectorAll('[id]').forEach(x => x.removeAttribute('id'));   // nada de id repetido
    c.querySelectorAll('canvas, script').forEach(x => x.remove());
    c.querySelectorAll('video').forEach(v => { try { v.pause(); v.removeAttribute('autoplay'); } catch (e) {} });
    // a cópia guarda a rolagem da mesa e das folhas
    const orig = app.querySelectorAll('*'), copia = c.querySelectorAll('*');
    if (orig.length === copia.length) orig.forEach((o, i) => { if (o.scrollTop) copia[i].dataset.rol = o.scrollTop; });
    Object.assign(c.style, { position: 'fixed', left: r.left + 'px', top: r.top + 'px', width: r.width + 'px', height: r.height + 'px', margin: '0', zIndex: '9000', pointerEvents: 'none' });
    c.classList.add('trans-foto'); c.setAttribute('aria-hidden', 'true');
    return c;
  }

  function animar(app, c, de, para) {
    const D = TRANS.dur / ((global.FX && global.FX.velocidade) || 1);
    document.body.appendChild(c); foto = c;
    c.querySelectorAll('[data-rol]').forEach(x => { x.scrollTop = +x.dataset.rol; });
    const fim = () => { if (foto === c) foto = null; c.remove(); };
    const ar = app.getBoundingClientRect();
    // 1) a laje do mapa cresce e vira a sala
    if (de === 'd:mapa' && para === 'd:no' && laje && performance.now() - laje.t < 1500 && laje.bg && laje.bg !== 'none') {
      const z = document.createElement('div'), r = laje.r;
      Object.assign(z.style, { position: 'fixed', left: r.left + 'px', top: r.top + 'px', width: r.width + 'px', height: r.height + 'px', zIndex: '9001', pointerEvents: 'none',
        backgroundImage: laje.bg, backgroundSize: 'cover', backgroundPosition: 'center', borderRadius: '8px', boxShadow: '0 0 0 2px #e9c46a, 0 0 30px rgba(255,200,90,.7)' });
      document.body.appendChild(z);
      c.animate([{ opacity: 1 }, { opacity: 1, offset: .3 }, { opacity: 0 }], { duration: D * .9, easing: 'ease-in-out', fill: 'forwards' });
      const cresce = z.animate([
        { left: r.left + 'px', top: r.top + 'px', width: r.width + 'px', height: r.height + 'px', borderRadius: '8px', opacity: 1 },
        { left: ar.left + 'px', top: ar.top + 'px', width: ar.width + 'px', height: ar.height + 'px', borderRadius: '0px', opacity: 1, offset: .6 },
        { left: ar.left + 'px', top: ar.top + 'px', width: ar.width + 'px', height: ar.height + 'px', borderRadius: '0px', opacity: 0 }
      ], { duration: D * 1.7, easing: 'cubic-bezier(.45,0,.25,1)', fill: 'forwards' });
      cresce.finished.then(() => { z.remove(); fim(); }, () => { z.remove(); fim(); });
      return;
    }
    // 2) as outras trocas: a foto se dissolve; a tela nova assenta (na luta, sobe um pouco: mais um degrau)
    const entraLuta = para === 'luta', volta = para === 'capa' || para === 'acamp';
    c.animate([{ opacity: 1, filter: 'brightness(1)' }, { opacity: 0, filter: 'brightness(.6)' }], { duration: D, easing: 'cubic-bezier(.45,0,.55,1)', fill: 'forwards' }).finished.then(fim, fim);
    app.animate(entraLuta
      ? [{ translate: '0 22px', opacity: .2 }, { translate: '0 0', opacity: 1 }]
      : [{ scale: volta ? '.985' : '1.015', opacity: .2 }, { scale: '1', opacity: 1 }],
      { duration: D * (entraLuta ? 1.2 : 1), easing: 'cubic-bezier(.2,.8,.2,1)' });
  }

  TRANS.ligar = () => {
    const orig = global.render;
    if (typeof orig !== 'function' || orig._trans) return false;
    const envolto = function (...args) {
      const app = document.getElementById('app'), k = chave();
      if (ultima === null || k === null || k === ultima || !app || reduz() || !app.firstElementChild) { ultima = k; return orig.apply(this, args); }
      const de = ultima; ultima = k;
      let c = null; try { c = tirarFoto(app); } catch (e) { c = null; }
      const r = orig.apply(this, args);
      if (c) try { animar(app, c, de, k); } catch (e) { c.remove(); }
      return r;
    };
    envolto._trans = true; global.render = envolto;
    ultima = chave();
    return true;
  };
  TRANS.chave = chave;
  global.TRANS = TRANS;
})(window);
