/* vibra.js: tremor curto no celular nos impactos (Etapa 4 da auditoria gráfica, item 11; 05/12/2026). Licença MIT.
 * Só funciona no Android (Chrome, Edge, Samsung Internet, Firefox): o iPhone não tem vibração na web (a Apple não implementa
 * navigator.vibrate). No iPhone a chave nem aparece, e o retorno continua sendo som e imagem.
 *
 * Vibra quando a tela treme (FX.trauma: golpe, dano, Vulto vencido). A força segue a do tremor:
 *   golpe leve ~20 ms, golpe forte ~50 ms, e no clímax (vencer um Vulto, levar golpe grande) um "tum-tum".
 * Nunca mais de um tremor a cada 160 ms. Chave "Vibração" nas Opções da capa, ligada por padrão (guardada em localStorage 'arc_vibra').
 * Uso: carregar depois dos tela_*.js e do fx.js e chamar VIBRA.ligar(). */
(function (global) {
  'use strict';
  const pode = typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function';
  const CHAVE = 'arc_vibra';
  const ligada = () => { try { return localStorage.getItem(CHAVE) !== '0'; } catch (e) { return true; } };
  let ult = 0;
  function vibrar(q) {
    if (!pode || !ligada() || document.hidden) return;
    const agora = performance.now(); if (agora - ult < 160) return; ult = agora;
    try { navigator.vibrate(q >= .7 ? [45, 50, 70] : Math.round(14 + 50 * Math.min(1, q))); } catch (e) {}
  }
  // a chave nas Opções da capa (só onde o aparelho vibra)
  function chave() {
    const op = document.querySelector('details.opcoes');
    if (!op || op.querySelector('.vibra-op')) return;
    const bloco = document.createElement('div'); bloco.className = 'vibra-op';
    const pinta = () => {
      const on = ligada();
      bloco.innerHTML = `<div class="rot"><span>Vibração</span></div><div class="opc" style="grid-template-columns:1fr 1fr;margin:0">
        <button class="op ${on ? 'on' : ''}" data-vib="1"><b>Ligada</b><small>Treme curto nos golpes.</small></button>
        <button class="op ${on ? '' : 'on'}" data-vib="0"><b>Desligada</b><small>Só som e imagem.</small></button></div>`;
      bloco.querySelectorAll('[data-vib]').forEach(b => b.onclick = () => { try { localStorage.setItem(CHAVE, b.dataset.vib); } catch (e) {} pinta(); if (b.dataset.vib === '1') { ult = 0; vibrar(.5); } });
    };
    pinta();
    const cred = [...op.querySelectorAll('.rot')].find(r => /Créditos/.test(r.textContent));
    op.insertBefore(bloco, cred || null);
  }
  const VIBRA = {
    pode,
    ligar() {
      if (VIBRA._ligado) return false; VIBRA._ligado = true;
      // o tremor da tela: vibra junto (antes do original, que não faz nada com "Reduzir movimento"; a vibração vale mesmo assim)
      if (global.FX && typeof global.FX.trauma === 'function') {
        const orig = global.FX.trauma;
        global.FX.trauma = function (q = .3) { vibrar(q); return orig.apply(this, arguments); };
      }
      if (pode) {
        // a capa é desenhada por titulo(), chamada pelo render() e direto pelos botões das Opções: envolve as duas
        ['render', 'titulo'].forEach(n => { const r = global[n];
          if (typeof r === 'function') { const env = function (...a) { const x = r.apply(this, a); try { chave(); } catch (e) {} return x; }; env._trans = r._trans; global[n] = env; } });
        try { chave(); } catch (e) {}
      }
      return true;
    },
    vibrar
  };
  global.VIBRA = VIBRA;
})(window);
