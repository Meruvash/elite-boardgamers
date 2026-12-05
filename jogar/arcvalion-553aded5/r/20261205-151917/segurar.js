/* segurar.js: o selo de "segurar para ver a carta inteira" (pedido do autor, 05/12/2026: "visualizar a carta na tela inteira
 * precisa ser intencional"). Licença MIT. Só a parte visível: quem abre a carta continua sendo o jogo (tela_luta.js, 0,7 s parado,
 * desde a 133559). Aqui, enquanto o dedo fica parado na carta, aparece acima dela um selo "Ver carta" (um olho) com um anel que se enche e fecha no instante em que a
 * carta abre. Quem só está jogando vê o selo surgir e solta; quem quer ler a carta espera o anel fechar.
 * Começa depois de 0,18 s (um toque rápido nem mostra o anel) e some se o dedo andar mais de 10 px, se entrar um segundo dedo,
 * se a carta for arrastada ou se uma animação estiver rodando: as mesmas regras do jogo.
 * Uso: carregar depois do tela_luta.js e chamar SEGURAR.ligar(). Os tempos seguem os do jogo (SEGURAR.MS, SEGURAR.TOL). */
(function (global) {
  'use strict';
  // os tempos vêm do jogo (window.ARC_SEGURAR, definido no tela_luta.js); sem ele, os de 05/12/2026
  const CFG = () => global.ARC_SEGURAR || {}, ESPERA = 180;
  const MSf = () => CFG().ms || 700, TOLf = () => CFG().tol || 10;
  let at = null;   // { el, x, y, id, t, anel }
  const ocupado = () => { try { return !!(global.U && global.U.ocupado); } catch (e) { return false; } };
  function apaga() {
    if (!at) return; clearTimeout(at.t); clearTimeout(at.cheio);
    const a = at.anel; at = null;
    if (a && a.isConnected) { a.classList.add('sai'); setTimeout(() => a.remove(), 220); }
  }
  function mostra() {
    if (!at || !at.el.isConnected || at.el.classList.contains('saiu') || ocupado()) return apaga();
    const d = document.createElement('div'); d.className = 'seg-ver'; d.setAttribute('aria-hidden', 'true');
    d.style.setProperty('--seg-ms', (MSf() - ESPERA) + 'ms');
    d.innerHTML = `<span class="seg-disco"><svg class="seg-anel" viewBox="0 0 64 64"><circle class="trilho" cx="32" cy="32" r="29"/><circle class="fio" cx="32" cy="32" r="29" pathLength="100"/></svg>`
      + `<svg class="seg-olho" viewBox="0 0 32 32"><path d="M2 16c4-7 8.5-10 14-10s10 3 14 10c-4 7-8.5 10-14 10S6 23 2 16z" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linejoin="round"/><circle cx="16" cy="16" r="5.2" fill="currentColor"/><circle cx="14.2" cy="14.2" r="1.6" fill="#10131f"/></svg></span><b>Ver carta</b>`;
    // fora da carta, no corpo da página: a carta inclina, sobe e às vezes cresce, e o selo não deve crescer junto
    const b = at.el.getBoundingClientRect();
    d.style.left = Math.round(Math.min(innerWidth - 50, Math.max(50, b.left + b.width / 2))) + 'px';
    d.style.top = Math.round(Math.max(8, b.top - 14)) + 'px';
    document.body.appendChild(d); at.anel = d;
    // fechou: a carta abre (o jogo redesenha a mão) e o selo sai logo depois
    at.cheio = setTimeout(() => { d.classList.add('cheio'); at && (at.t = setTimeout(apaga, 160)); }, MSf() - ESPERA);
  }
  function desce(e) {
    if (!e.isPrimary) return apaga();   // um segundo dedo cancela
    const el = e.target.closest && e.target.closest('.mao .cm');
    if (!el || e.target.closest('.solta') || ocupado()) return;
    apaga(); at = { el, x: e.clientX, y: e.clientY, id: e.pointerId, t: setTimeout(mostra, ESPERA), anel: null };
  }
  function move(e) {
    if (!at || e.pointerId !== at.id) return;
    if (Math.hypot(e.clientX - at.x, e.clientY - at.y) > TOLf() || at.el.classList.contains('saiu')) apaga();
  }
  const SEGURAR = {
    get MS() { return MSf(); }, get TOL() { return TOLf(); },
    ligar() {
      if (SEGURAR._ligado) return false; SEGURAR._ligado = true;
      addEventListener('pointerdown', desce, true);
      addEventListener('pointermove', move, true);
      ['pointerup', 'pointercancel', 'blur', 'pagehide'].forEach(t => addEventListener(t, apaga, true));
      document.addEventListener('visibilitychange', apaga);
      return true;
    },
    apaga
  };
  global.SEGURAR = SEGURAR;
})(window);
