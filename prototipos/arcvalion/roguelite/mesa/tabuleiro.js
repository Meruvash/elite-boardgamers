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
 *   await TAB.invasao(antes, depois, { passos, energia, som })  // fim do turno: substitui o resumo; revide e chefe em você, ataque ao bairro,
 *                                                               // estrada andando, grupo novo, próximo alvo e energia
 *   await TAB.mudou(antes, depois, { aliado, atraso, som })     // no meio do turno, só se TAB.relevante(antes, depois)
 *   (foto também traz vida e merc; cada bairro pode trazer prot, a proteção do turno, em quadradinhos dourados; cada Vulto traz nome e fort)
 *   foto.rei = { nome, arte, vida (restante), max, atk, fora, alvo (bairro que ele ataca no fim do turno), vencido, palavra } | null:
 *   o chefe (também Elite e subchefe) é uma peça GRANDE à frente da cidade, com coroa, Vida e Ataque (pedido do autor, 05/12/2026:
 *   "quando o boss está invadindo a cidade e enfrentando a gente, ... era para ser um ícone maior do boss").
 * Tocar na cena pula. Com "Reduzir movimento", as cenas não rodam (devolvem na hora).
 * Camada 49: acima da mesa e dos efeitos (45), abaixo da faixa de resultado (50), do resumo do turno (55) e das folhas (60).
 */
(function (global) {
  'use strict';
  const TAB = { velocidade: .72, base: '' };   // ritmo das cenas: abaixo de 1 é mais lento (pedido do autor, 05/12/2026: tempo para entender só olhando)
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
  const HEX_B = [[0, 10], [2, 11], [4, 11], [6, 10]];
  const CHEFE_H = [1, 8];   // onde o chefe fica: à frente da cidade, ao lado do Portão   // os 4 bairros, na ordem de P.dist, abertos em leque a partir da porta da cidade
  const idx = h => CAMINHO.findIndex(p => p[0] === h[0] && p[1] === h[1]);
  const posNoHex = (h, i, n) => { const q = centro(...h), d = n > 1 ? (i - (n - 1) / 2) * Math.min(30, 84 / n) : 0; return { x: q.x + d, y: q.y + 12 - Math.abs(d) * .15 }; };
  const espera = ms => new Promise(r => setTimeout(r, D(ms)));
  // artigo do bairro: a Muralha, a Forja; o Celeiro, o Mercado
  const oA = n => (/a$/.test(n) ? 'a ' : 'o ') + n, OA = n => (/a$/.test(n) ? 'A ' : 'O ') + n;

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
.tab-cena .rot { font: 800 18px var(--f-tit, Georgia, serif); letter-spacing: .08em; color: #fff3d0; text-transform: uppercase; padding: 2px 8px; border-radius: 6px;
  background: linear-gradient(#4a3416, #2a1c0a); box-shadow: 0 0 0 1px #e9c46a, 0 3px 6px #000a; white-space: nowrap; }
.tab-cena .rot.n { background: linear-gradient(#4b2f86, #2a1a52); box-shadow: 0 0 0 1px #b79cff, 0 0 14px #8a5cff99; }
.tab-cena .bruma { position: absolute; width: 150px; height: 90px; margin: -45px 0 0 -75px; border-radius: 50%; background: radial-gradient(closest-side, #a07cffaa, #6a3fd655 55%, transparent); filter: blur(6px); animation: tabBruma 4s ease-in-out infinite; }
@keyframes tabBruma { 50% { scale: 1.18 .9; opacity: .7; } }
/* marcos de cada profundeza no hexágono da Névoa (arte exclusiva da sessão de arte, 05/12/2026): o pé da arte fica a 85% da altura */
.tab-cena .mnevoa { width: 128px; height: 128px; pointer-events: none; }
.tab-cena .mnevoa img { position: absolute; inset: 0; width: 100%; height: 100%; filter: drop-shadow(0 0 3px rgba(190,160,255,.5)) drop-shadow(0 3px 4px rgba(0,0,0,.6)); }
.tab-cena .mnevoa::before { content: ''; position: absolute; left: 4%; right: 4%; top: 62%; bottom: 4%; border-radius: 50%; background: radial-gradient(closest-side, rgba(120,80,200,.55), rgba(120,80,200,0)); }   /* névoa rente ao chão, sob o pé */
.tab-cena .mnevoa.floresta img { filter: drop-shadow(0 0 2px #f3e6c4) drop-shadow(0 0 8px rgba(255,220,150,.6)) drop-shadow(0 3px 4px rgba(0,0,0,.6)); }   /* raízes marrons sobre chão marrom: um contorno claro para a silhueta ler */
.tab-cena .mnevoa .pulsa { transform-origin: 50% 43%; animation: tabPulsa 3.4s ease-in-out infinite; }
@keyframes tabPulsa { 50% { scale: 1.07; filter: brightness(1.25) drop-shadow(0 0 10px rgba(200,150,255,.8)) drop-shadow(0 3px 4px rgba(0,0,0,.6)); } }
@media (prefers-reduced-motion: reduce) { .tab-cena .mnevoa .pulsa { animation: none; } }
.tab-cena .bairro { position: absolute; width: 58px; height: 66px; margin: -33px 0 0 -29px; clip-path: polygon(50% 0, 100% 25%, 100% 75%, 50% 100%, 0 75%, 0 25%); background-size: 210% auto; background-position: 50% 42%; }
.tab-cena .bairro.caido { filter: grayscale(1) brightness(.5); }
.tab-cena .bplaca { text-align: center; }
.tab-cena .bplaca .nome { font: 800 17px var(--f-tit, Georgia, serif); color: #fff3d0; text-shadow: 0 1px 2px #000, 0 0 6px #000; }
.tab-cena .pips { display: flex; gap: 2px; justify-content: center; margin-top: 1px; }
.tab-cena .pips i { width: 7px; height: 9px; border-radius: 2px; background: #3a1410; box-shadow: 0 0 0 1px #000; }
.tab-cena .pips i.on { background: linear-gradient(#ff8a6a, #b3241a); }
.tab-cena .pips i.ouro { background: linear-gradient(#ffe9a0, #d4a237); box-shadow: 0 0 0 1px #000, 0 0 5px #ffd36a; }
.tab-cena .ameaca { animation: tabPerigo 1.1s ease-in-out infinite; }
@keyframes tabPerigo { 50% { filter: saturate(1.3) brightness(1.3) drop-shadow(0 0 6px #f00); } }
.tab-cena .vt { width: 48px; height: 66px; }
.tab-cena .vt .base { position: absolute; left: 50%; bottom: -6px; width: 44px; height: 13px; margin-left: -22px; border-radius: 50%; background: radial-gradient(#1a1208, #000); box-shadow: 0 0 0 2px #8a6a32, 0 4px 8px #000; }
.tab-cena .vt .fig { position: absolute; inset: 0 0 4px; border-radius: 22px 22px 6px 6px; background-size: 150% auto; background-position: 50% 16%; box-shadow: 0 0 0 2px #2a1c0a, 0 0 0 3.5px #c9a35a, 0 8px 14px #000c; }
.tab-cena .vt .st { position: absolute; left: -6px; right: -6px; bottom: 6px; display: flex; justify-content: space-between; }
.tab-cena .vt .st span { font: 900 16px var(--f-tit, Georgia, serif); color: #fff; padding: 0 4px; border-radius: 99px; text-shadow: 0 1px 1px #000; }
.tab-cena .vt .st .v { background: #7a1a10; box-shadow: 0 0 0 1.5px #ffb09a; } .tab-cena .vt .st .a { background: #3a2a6a; box-shadow: 0 0 0 1.5px #b79cff; }
.tab-cena .vt.aliado .fig { box-shadow: 0 0 0 2px #2a1c0a, 0 0 0 3.5px #ffd36a, 0 0 22px #ffd36acc; }
.tab-cena .sombra { position: absolute; width: 44px; height: 16px; margin: -8px 0 0 -22px; border-radius: 50%; background: radial-gradient(#000c, transparent 70%); }
.tab-cena .dano { font: 900 20px var(--f-tit, Georgia, serif); color: #fff; background: #b3241a; padding: 0 8px; border-radius: 7px; box-shadow: 0 0 0 2px #ffcf9a, 0 0 14px #ff3a2a; }
.tab-cena .faixa { position: absolute; z-index: 2; left: 50%; top: max(14px, env(safe-area-inset-top)); translate: -50% 0; padding: 7px 18px; border-radius: 10px; width: max-content; max-width: calc(100vw - 24px); text-align: center; line-height: 1.15;   /* nomes longos de chefe quebram em 2 linhas em vez de sair da tela */
  font: 800 18px var(--f-tit, Georgia, serif); color: #3b2a17; background: linear-gradient(170deg, #f7eed6, #e4cf9f); box-shadow: 0 0 0 1.5px #8a6a32, 0 0 0 4px rgba(40,24,8,.55), 0 10px 22px #000a; }
.tab-cena.meio .pula { right: auto; left: 50%; bottom: auto; top: calc(max(14px, env(safe-area-inset-top)) + 44px); translate: -50% 0; white-space: nowrap; text-shadow: 0 1px 3px #000; }
.tab-cena.meio .empe, .tab-cena.meio .vt .st { scale: var(--comp, 1); } .tab-cena.meio .vt .st { transform-origin: 50% 100%; }
.tab-cena.meio { bottom: var(--livre, 0px); -webkit-mask: linear-gradient(#000 calc(100% - 26px), transparent); mask: linear-gradient(#000 calc(100% - 26px), transparent); }
.tab-cena .pula { position: absolute; z-index: 2; right: 12px; bottom: max(12px, env(safe-area-inset-bottom)); font: 700 14px var(--f-txt, system-ui); color: #e8dcff; opacity: .8; }
.tab-cena .voce { display: flex; align-items: center; gap: 4px; padding: 2px 8px 2px 6px; border-radius: 99px; white-space: nowrap; font: 800 17px var(--f-tit, Georgia, serif); color: #2a1a08;
  background: linear-gradient(#f2d48a, #c8902a); box-shadow: 0 0 0 1.5px #5a3a10, 0 0 14px #ffd36a99, 0 4px 8px #000a; }
.tab-cena .voce span { color: #7a1a10; }
.tab-cena .cura { font: 900 20px var(--f-tit, Georgia, serif); color: #fff; background: #2f8a5a; padding: 0 8px; border-radius: 7px; box-shadow: 0 0 0 2px #b9ffd0, 0 0 14px #3aff8a; }
.tab-cena .vt .escudo { position: absolute; right: -10px; top: -8px; font: 900 16px var(--f-tit, Georgia, serif); color: #fff; padding: 1px 6px; border-radius: 8px 8px 12px 12px;
  background: linear-gradient(#c8902a, #7a4a10); box-shadow: 0 0 0 1.5px #ffe0a0, 0 0 10px #ffb84a; }
.tab-cena svg .seta { fill: none; stroke-width: 4.5; stroke-linecap: round; stroke-dasharray: 10 8; animation: tabCorre .9s linear infinite; }
.tab-cena svg .seta.ataca { stroke: #ff5a4a; stroke-width: 5.5; } .tab-cena svg .seta.anda { stroke: #ffe08a; }
@keyframes tabCorre { to { stroke-dashoffset: -36; } }
/* o chefe: peça grande, moldura de ouro e brasa, coroa, aura que pulsa */
.tab-cena .vt.chefe { width: 84px; height: 112px; z-index: 1; }
.tab-cena .vt.chefe .fig { border-radius: 34px 34px 8px 8px; background-size: 170% auto; background-position: 50% 17%;
  box-shadow: 0 0 0 2.5px #2a0a06, 0 0 0 5px #e9c46a, 0 0 0 6.5px #5a1a0a, 0 0 26px rgba(255,90,40,.6), 0 12px 20px #000d; }
.tab-cena .vt.chefe .base { width: 78px; height: 20px; margin-left: -39px; bottom: -9px; box-shadow: 0 0 0 2.5px #e9c46a, 0 0 16px rgba(255,90,40,.6), 0 5px 10px #000; }
.tab-cena .vt.chefe .coroa { position: absolute; left: 50%; top: -24px; width: 40px; height: 26px; margin-left: -20px; filter: drop-shadow(0 2px 3px #000) drop-shadow(0 0 6px rgba(255,200,90,.8)); }
.tab-cena .vt.chefe .st { left: -10px; right: -10px; bottom: 8px; }
.tab-cena .vt.chefe .st span { font-size: 20px; padding: 0 6px; }
.tab-cena .vt.chefe .hpb { position: absolute; left: 6px; right: 6px; bottom: -1px; height: 6px; border-radius: 3px; background: #2a0a0a; box-shadow: 0 0 0 1.5px #000; overflow: hidden; }
.tab-cena .vt.chefe .hpb i { display: block; width: 100%; height: 100%; background: linear-gradient(#ff8a6a, #b3241a); transform-origin: 0 50%; }
.tab-cena .cnome { font: 800 15px var(--f-tit, Georgia, serif); color: #ffe6a6; padding: 1px 8px; border-radius: 6px; white-space: nowrap; background: linear-gradient(#5a1a10, #2a0a06);
  box-shadow: 0 0 0 1px #e9c46a, 0 3px 6px #000a; }
.tab-cena .aura { position: absolute; width: 120px; height: 46px; margin: -23px 0 0 -60px; border-radius: 50%; background: radial-gradient(closest-side, rgba(255,80,40,.55), rgba(160,30,60,.25) 60%, transparent);
  filter: blur(4px); animation: tabAura 1.6s ease-in-out infinite; }
@keyframes tabAura { 50% { scale: 1.2 1.1; opacity: .65; } }
.tab-cena .vt.chefe.fora { opacity: .45; filter: grayscale(.7); }
.tab-cena .vt.chefe .tfora { position: absolute; left: 50%; top: 40%; translate: -50% 0; font: 800 14px var(--f-ui, system-ui); color: #fff; background: #000c; padding: 1px 7px; border-radius: 99px; white-space: nowrap; }
.tab-cena .dano.grande { font-size: 26px; padding: 0 10px; }`;
    document.head.appendChild(s);
  }

  // monta a cena com a foto dada; devolve { el, tab, pecas, mostra(foto), peca(uid) }
  function montar(foto, texto, livre = 0, acabou = false) {
    estilo();
    const el = document.createElement('div'); el.className = 'tab-cena'; el.setAttribute('role', 'img'); el.setAttribute('aria-label', texto);
    if (livre) { el.classList.add('meio'); el.style.setProperty('--livre', livre + 'px'); }
    el.innerHTML = `<div class="faixa">${texto}</div><div class="pula">${livre && !acabou ? 'toque numa carta para jogar' : 'toque para pular'}</div><div class="tab"><div class="chao"></div><svg width="${LARG}" height="${ALT}"></svg><div class="pecas"></div></div>`;
    document.body.appendChild(el);
    const tab = el.querySelector('.tab'), svg = el.querySelector('svg'), pecas = el.querySelector('.pecas');
    if (TAB.lugar && global.AMB) { const am = global.AMB.ligar(tab, TAB.lugar, { forca: .85 }); if (am) tab.insertBefore(am.el, svg); }   // o ar do lugar da Descida, sobre o chão
    el.querySelector('.chao').style.backgroundImage = `url("${TAB.base}${TAB.chao || 'img/mesa/mapa_jornada.webp'}")`;   // TAB.chao: o chão do lugar da Descida (o jogo põe a cada render)
    // cabe na tela: a mesa inclinada inteira, com folga para a faixa de cima
    const esc = Math.min(1.1, (innerWidth - 8) / (LARG + 80), (innerHeight - 90) / (ALT * .92));
    tab.style.transform = `translateY(18px) scale(${esc.toFixed(3)}) rotateX(var(--tilt))`;
    if (livre) {   // acima da mão: mede a mesa já inclinada (a perspectiva aumenta a borda de perto) e encaixa entre a faixa e a mão
      const caixa = el.getBoundingClientRect(), r = el.querySelector('.chao').getBoundingClientRect(), topo = 84, folga = 10;
      const f = Math.min(1, (caixa.height - topo - folga) / r.height), e2 = esc * f;
      tab.style.transform = `translateY(18px) scale(${e2.toFixed(3)}) rotateX(var(--tilt))`;
      const r2 = el.querySelector('.chao').getBoundingClientRect(), dy = Math.round(caixa.top + topo - r2.top);
      tab.style.transform = `translateY(${18 + dy}px) scale(${e2.toFixed(3)}) rotateX(var(--tilt))`;
      el.style.setProperty('--comp', Math.min(1.4, Math.max(1, .86 / e2)).toFixed(2));   // rótulos com no mínimo uns 14 px, mesmo com a mesa reduzida
      el.dataset.esc = e2.toFixed(3);
    }
    const est = new Set(CAMINHO.map(k)), zon = new Set(Object.values(ZONAS).map(k)), bai = new Set(HEX_B.map(k));
    let g = '';
    for (let r = 0; r <= 11; r++) for (let c = 0; c < 7; c++) { const h = [c, r]; if (bai.has(k(h))) continue;
      g += `<polygon class="hx${k(h) === k(NEVOA) ? ' nevoa' : zon.has(k(h)) ? ' zona' : est.has(k(h)) ? ' estrada' : ''}" points="${cantos(centro(c, r))}"/>`; }
    const pt = centro(...PORTA);
    g += `<path class="trilha" d="M${CAMINHO.map(h => { const q = centro(...h); return q.x + ' ' + q.y; }).join(' L')}"/>${HEX_B.map(h => { const q = centro(...h); return `<path class="trilha" d="M${pt.x} ${pt.y} Q${(pt.x + q.x) / 2} ${pt.y + 4} ${q.x} ${q.y}"/>`; }).join('')}<g class="setas"></g>`;
    svg.innerHTML = g;
    const add = (cls, x, y, html) => { const e = document.createElement('div'); e.className = cls; e.style.left = x + 'px'; e.style.top = y + 'px'; e.innerHTML = html; pecas.appendChild(e); return e; };
    const n = centro(...NEVOA), MK = foto.marco, mdir = global.TAB_MARCOS || `${TAB.base}img/marcos/`;
    if (MK) { const mk = add('empe mnevoa ' + MK, n.x, n.y + 19, MK === 'coracao'
      ? `<img src="${mdir}marco_coracao_base.webp" alt="" draggable="false"><img class="pulsa" src="${mdir}marco_coracao.webp" alt="" draggable="false">`
      : `<img src="${mdir}marco_${MK}.webp" alt="" draggable="false">`);
      mk.querySelectorAll('img').forEach(i => i.addEventListener('error', () => mk.remove(), { once: true })); }   // sem a arte (pasta img/marcos ausente), a Névoa fica como antes
    add('bruma', n.x, n.y, ''); const rotN = add('empe rot n', MK ? n.x - 104 : n.x, MK ? n.y - 4 : n.y - 26, 'Névoa');
    if (MK) pecas.querySelectorAll('.mnevoa img').forEach(i => i.addEventListener('error', () => { rotN.style.left = n.x + 'px'; rotN.style.top = (n.y - 26) + 'px'; }, { once: true }));
    ORDEM.forEach(z => { const q = centro(...ZONAS[z]), lado = z === 'campo' ? -1 : 1; add('empe rot', q.x + lado * 84, q.y - 8, NOME[z]); });
    const B = foto.bairros.slice(0, 4).map((b, i) => { const q = centro(...HEX_B[i]);
      const bx = add('bairro' + (b.caido ? ' caido' : ''), q.x, q.y, ''); bx.style.backgroundImage = `url("${TAB.base}img/mesa/distrito_${b.id}.webp")`;
      const pl = add('empe bplaca', q.x, q.y + 30, ''); return { bx, pl, q, b: { ...b } }; });
    const pips = i => { const b = B[i].b; B[i].pl.innerHTML = `<div class="nome">${b.nome}</div><div class="pips">${Array.from({ length: b.max }, (_, j) => `<i class="${j < b.integ ? 'on' : ''}"></i>`).join('')}${'<i class="ouro"></i>'.repeat(Math.max(0, b.prot || 0))}</div>`; };
    B.forEach((_, i) => pips(i));
    const P = new Map();   // uid -> { e, s, x, y }
    const figura = (v, x, y) => {
      const s = add('sombra', x, y, ''), e = add('vt', x, y, `<span class="base"></span><span class="fig" style='background-image:url("${TAB.base}${v.arte}")'></span><span class="st"><span class="v">♥${v.vida}</span><span class="a">⚔${v.atk}</span></span>`);
      const p = { e, s, x, y }; P.set(v.uid, p); return p; };
    ORDEM.forEach(z => { const o = foto.ondas[z]; if (o) o.vultos.forEach((v, i) => { const q = posNoHex(ZONAS[z], i, o.vultos.length); figura(v, q.x, q.y); }); });
    (foto.acamp || []).forEach((l, d) => (l || []).forEach((v, i) => { if (!B[d]) return; const q = { x: B[d].q.x - 14 + i * 14, y: B[d].q.y + 6 }; const p = figura(v, q.x, q.y); p.e.style.scale = '.7'; }));
    // o chefe: peça grande à frente da cidade, à esquerda do Portão (fora da estrada, para não cobrir os Vultos)
    const COROA = '<svg class="coroa" viewBox="0 0 40 26"><path d="M3 24 L1 6 L11 14 L20 2 L29 14 L39 6 L37 24 Z" fill="#e9c46a" stroke="#5a3a10" stroke-width="1.6" stroke-linejoin="round"/><circle cx="20" cy="15" r="3" fill="#b3241a"/><circle cx="9" cy="19" r="2" fill="#5b93ff"/><circle cx="31" cy="19" r="2" fill="#5b93ff"/></svg>';
    const chefePeca = (r, x, y) => {
      const a = add('aura', x, y, ''), s = add('sombra', x, y, ''); s.style.scale = '1.7';
      const e = add('vt chefe' + (r.fora ? ' fora' : ''), x, y, `<span class="base"></span><span class="fig" style='background-image:url("${TAB.base}${r.arte}")'></span>${COROA}<span class="hpb"><i></i></span><span class="st"><span class="v">♥${r.vida}</span><span class="a">⚔${r.atk}</span></span>${r.fora ? '<span class="tfora">fora da mesa</span>' : ''}`);
      const nm = add('empe cnome', x, y + 36, r.nome);
      const c = { e, s, a, nm, x, y, r: { ...r }, pecas: [e, s, a, nm] };
      c.mostra = (vida, atk) => { c.r.vida = vida; if (atk != null) c.r.atk = atk; e.querySelector('.st').innerHTML = `<span class="v">♥${Math.max(0, c.r.vida)}</span><span class="a">⚔${c.r.atk}</span>`;
        const hp = e.querySelector('.hpb i'); hp.style.transition = `transform ${Math.round(D(500))}ms ease-out`;   // escala, não largura: sem refazer o layout a cada quadro
        hp.style.transform = `scaleX(${Math.max(0, Math.min(1, c.r.vida / (c.r.max || c.r.vida || 1))).toFixed(3)})`; };
      c.mostra(r.vida, r.atk); return c; };
    const CH = (() => { const q = centro(...CHEFE_H); return { x: q.x, y: q.y + 14 }; })();
    let chefe = foto.rei ? chefePeca(foto.rei, CH.x, CH.y) : null;
    const setas = f => { const sg = svg.querySelector('.setas'); let h = '';
      const linha = (pts, cls) => h += `<path class="seta ${cls}" d="M${pts.map(q => q.x + ' ' + q.y).join(' L')}"/>`;
      ORDEM.forEach((z, zi) => { const o = f.ondas[z]; if (!o || !o.vultos.length) return;
        if (z === 'portao') { if (f.alvo >= 0 && B[f.alvo]) linha([centro(...ZONAS.portao), centro(...PORTA), B[f.alvo].q], 'ataca'); return; }
        linha(CAMINHO.slice(idx(ZONAS[z]), idx(ZONAS[ORDEM[zi + 1]]) + 1).map(h2 => centro(...h2)), 'anda'); });
      const rA = f.rei && !f.rei.fora && !f.rei.vencido && f.rei.alvo >= 0 && B[f.rei.alvo] ? f.rei.alvo : -1;
      if (rA >= 0) linha([CH, B[rA].q], 'ataca');   // o chefe também mostra quem vai atacar
      sg.innerHTML = h; B.forEach((b, i) => b.bx.classList.toggle('ameaca', i === f.alvo || i === rA)); };
    setas(foto);
    // você: marcador dourado no bairro onde está, com a sua Vida
    let voce = null;
    if (foto.merc != null && B[foto.merc]) { const q = B[foto.merc].q; let vida = foto.vida;
      const e = add('empe voce', q.x - 30, q.y + 2, `<b>Você</b><span>♥${vida}</span>`);
      voce = { x: q.x - 30, y: q.y - 10, e, vida }; }
    const ferir = n => { if (!voce) return; voce.vida -= n; voce.e.querySelector('span').textContent = '♥' + Math.max(0, voce.vida);
      voce.e.animate([{ translate: '0 0', filter: 'none' }, { translate: '-4px 0', filter: 'brightness(2) saturate(2)' }, { translate: '4px 0' }, { translate: '0 0', filter: 'none' }], { duration: D(380) });
      const d = add('empe', voce.x, voce.y - 18, `<span class="dano">−${n}</span>`);
      d.animate([{ opacity: 0, translate: '0 8px' }, { opacity: 1, translate: '0 -10px', offset: .3 }, { opacity: 0, translate: '0 -30px' }], { duration: D(1100), fill: 'forwards' }); };
    // tremor da mesa inteira (o do chefe é maior) e, se o jogo tiver o fx.js, o tremor da tela (que também vibra no Android)
    const treme = (f = 1) => { cena.tab.animate([{ translate: '0 0' }, { translate: `${-6 * f}px ${5 * f}px` }, { translate: `${5 * f}px ${-4 * f}px` }, { translate: `${-3 * f}px ${2 * f}px` }, { translate: '0 0' }], { duration: D(380), composite: 'add' });
      try { if (f > 1 && global.FX && global.FX.trauma) global.FX.trauma(.35 * f); } catch (e) {} };
    const cena = { el, tab, pecas, B, P, pips, figura, setas, add, voce, ferir, chefePeca, CH, treme, get chefe() { return chefe; }, set chefe(c) { chefe = c; } };
    return cena;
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
  // TAB.ocupado: a promessa da fila de cenas enquanto houver cena rodando ou esperando, senão null.
  // O jogo espera por ela antes de abrir a tela de fim ou a Audiência (a queda do chefe acaba antes de a folha cobrir a mesa).
  let pendentes = 0;
  const naFila = fn => { pendentes++; const r = fila.then(fn); fila = r.catch(() => {}).then(() => { if (--pendentes === 0) TAB.ocupado = null; }); TAB.ocupado = fila; return r; };
  TAB.ocupado = null;
  // TAB.esperar(): resolve quando nenhuma cena roda nem espera. Dá antes a vez ao gancho depoisDoRender (setTimeout 0),
  // para a cena que um redesenho acabou de disparar já estar na fila. Uso: await TAB.esperar(); antes de abrir a folha de fim.
  TAB.esperar = async () => { await new Promise(r => setTimeout(r, 30)); while (TAB.ocupado) await TAB.ocupado; };
  // a cena roda até o fim ou até o toque; sai com um esmaecer
  function rodar(cena, roteiro) {
    return new Promise(fim => {
      let acabou = false;
      const sai = () => { if (acabou) return; acabou = true;
        cena.el.animate([{ opacity: 1 }, { opacity: 0 }], { duration: D(260), fill: 'forwards' }).finished.then(() => { cena.el.remove(); if (cena.solta) cena.solta(); fim(); }); };
      cena.el.addEventListener('pointerdown', sai);
      const mao = cena.el.classList.contains('meio') && document.getElementById('mao');
      if (mao) { mao.addEventListener('pointerdown', sai, { capture: true, once: true }); cena.solta = () => mao.removeEventListener('pointerdown', sai, { capture: true }); }
      if (mao) cena.el.addEventListener('pointerdown', ev => {   // meio do turno: o toque fora da mão fecha a cena e segue para o alvo embaixo (Vulto, chefe, botão)
        cena.el.style.pointerEvents = 'none';
        addEventListener('pointerup', up => { const alvo = document.elementFromPoint(up.clientX, up.clientY), b = alvo && alvo.closest('button, [data-v], [role="button"]');
          if (b && !b.closest('.tab-cena')) b.click(); }, { once: true, capture: true });
      }, { capture: true });
      // FLUIDEZ (05/12/2026): as imagens da cena são decodificadas antes de ela aparecer (no máximo 250 ms de espera),
      // para os primeiros quadros da entrada não travarem montando e decodificando tudo junto
      cena.el.style.opacity = '0';
      const urls = new Set(); cena.el.querySelectorAll('[style*="url("]').forEach(e => { const m = e.getAttribute('style').match(/url\(["']?([^"')]+)/); if (m) urls.add(m[1]); });
      const decodif = [...cena.el.querySelectorAll('img')].map(i => i.decode ? i.decode().catch(() => {}) : 0)
        .concat([...urls].map(u => { const i = new Image(); i.src = u; return i.decode ? i.decode().catch(() => {}) : 0; }));
      Promise.race([Promise.all(decodif), new Promise(r => setTimeout(r, 250))]).then(() => new Promise(r => requestAnimationFrame(r))).then(() => {
        cena.el.style.opacity = '';
        cena.el.animate([{ opacity: 0 }, { opacity: 1 }], { duration: D(260) });
        cena.tab.animate([{ translate: '0 30px', scale: '.94' }, { translate: '0 0', scale: '1' }], { duration: D(420), easing: 'cubic-bezier(.2,.9,.3,1.1)', composite: 'add' });
        return roteiro();
      }).catch(e => console.warn('TAB', e)).then(() => espera(1300)).then(sai);
    });
  }
  const lugarDe = foto => { const m = new Map(); ORDEM.forEach(z => { const o = foto.ondas[z]; if (o) o.vultos.forEach((v, i) => m.set(v.uid, { z, i, n: o.vultos.length, v })); });
    (foto.acamp || []).forEach((l, d) => (l || []).forEach(v => m.set(v.uid, { acamp: d, v }))); return m; };
  const lugarIgual = (a, b) => a && b && a.z === b.z && a.acamp === b.acamp;

  /* Houve mudança relevante no tabuleiro? (pedido do autor, 05/12/2026: "a animação deve aparecer sempre que houver uma
   * mudança relevante"). Conta: Vulto que entra, sai, anda, acampa ou fica mais forte; bairro que perde, ganha ou cai.
   * Não conta: Vida e trilhas de um Vulto que continua no lugar (isso já aparece na carta dele). */
  TAB.relevante = (antes, depois) => {
    if (!antes || !depois) return false;
    const ra = antes.rei, rd = depois.rei;   // o chefe: entrou, saiu, levou golpe, sarou, ficou mais forte, saiu da mesa, caiu ou se rendeu
    if (!!ra !== !!rd || (ra && rd && (ra.vida !== rd.vida || ra.atk !== rd.atk || !!ra.fora !== !!rd.fora || !!rd.vencido !== !!ra.vencido))) return true;
    const A = lugarDe(antes), B = lugarDe(depois);
    if (A.size !== B.size) return true;
    for (const [u, l] of A) { const d = B.get(u); if (!lugarIgual(l, d) || (d.v.fort || 0) > (l.v.fort || 0)) return true; }
    return antes.bairros.some((b, i) => !depois.bairros[i] || b.integ !== depois.bairros[i].integ || !!b.caido !== !!depois.bairros[i].caido);
  };

  // uma frase por vez na faixa de cima, com um respiro para ler
  // cada frase fica mais um pouco para ser lida (+450 ms)
  const diz = async (cena, txt, ms = 900) => { ms = ms ? ms + 450 : 0; const f = cena.el.querySelector('.faixa'); f.textContent = txt;
    f.animate([{ opacity: .3, scale: '.96' }, { opacity: 1, scale: '1' }], { duration: D(200) }); await espera(ms); };

  /* A cena única: mostra, em ordem, tudo o que mudou entre as duas fotos.
   * opts: { titulo, passos (os do motor, no fim do turno), aliado (o Vulto vencido virou aliado), energia (sobe para N), fim (é o fim do turno), som(nome) } */
  function cenaMudanca(antes, depois, o = {}) {
    // no meio do turno a cena para acima da mão, que segue tocável: tocar numa carta encerra a cena e escolhe a carta
    // (decisão do autor, 05/12/2026). No fim do turno, a cena ocupa a tela toda.
    const mao = !o.fim && document.getElementById('mao'), rm = mao && mao.getBoundingClientRect();
    const livre = rm && rm.height && rm.top > innerHeight * .45 ? Math.round(innerHeight - rm.top + 6) : 0;
    const cena = montar(antes, o.titulo || 'No tabuleiro', livre, !!(depois && depois.acabou));   // luta acabada: nada de "toque numa carta"
    const A = lugarDe(antes), B2 = lugarDe(depois), som = n => { try { o.som && o.som(n); } catch (e) {} };
    const pas = o.passos || [];
    const RA = antes.rei || null, RD = depois.rei || null;
    // passo do chefe: com a marca nova do motor (deChefe) ou, nas versões antigas, pelo nome dele no texto
    const doChefe = g => !!RA && (g.deChefe || g.t === 'chefe' || (g.nome && g.nome.indexOf(RA.nome) >= 0) || (g.t === 'devastar' && g.txt && g.txt.indexOf(RA.nome) === 0));
    // a investida do chefe: recua, cresce e cai sobre o alvo; mais lenta e mais pesada que a de um Vulto
    const investida = (c, q, f = .78) => c.e.animate([{ translate: '0 0', scale: '1' }, { translate: `${-(q.x - c.x) * .08}px ${-(q.y - c.y) * .08 + 4}px`, scale: '1.06', offset: .32 },
      { translate: `${(q.x - c.x) * f}px ${(q.y - c.y) * f - 16}px`, scale: '1.14', offset: .64 }, { translate: '0 0', scale: '1' }], { duration: D(980), easing: 'cubic-bezier(.5,0,.3,1)' }).finished;
    const numero = (x, y, html, ms = 1100) => { const d = cena.add('empe', x, y, html); d.animate([{ opacity: 0, translate: '0 10px', scale: '.6' }, { opacity: 1, translate: '0 -6px', scale: '1.15', offset: .25 }, { opacity: 1, translate: '0 -12px', scale: '1', offset: .7 }, { opacity: 0, translate: '0 -30px' }], { duration: D(ms), fill: 'forwards' }); };
    const jaC = {};   // dano que o chefe já mostrou em cada bairro (para o resumo dos bairros não contar de novo)
    return rodar(cena, async () => {
      await espera(450);
      // 0) o chefe ataca a cidade (o bairro mais forte)
      if (o.fim && cena.chefe) for (const g of pas.filter(x => x.t === 'devastar' && doChefe(x))) {
        const b = cena.B[g.di]; if (!b) continue;
        diz(cena, `${RA.nome} ataca ${oA(b.b.nome)}!`, 0); await espera(600);
        await investida(cena.chefe, b.q); som('boom'); cena.treme(2);
        b.bx.animate([{ filter: 'none', translate: '0 0' }, { filter: 'brightness(2.6) saturate(2) hue-rotate(-20deg)', translate: '-7px 0' }, { translate: '7px 0' }, { translate: '-4px 0' }, { filter: 'none', translate: '0 0' }], { duration: D(560) });
        if (g.dano > 0) { numero(b.q.x + 26, b.q.y - 16, `<span class="dano grande">−${g.dano}</span>`, 1300); jaC[g.di] = (jaC[g.di] || 0) + g.dano; b.b.integ = Math.max(0, b.b.integ - g.dano); cena.pips(g.di); }
        else numero(b.q.x + 26, b.q.y - 16, '<span class="cura">aguentou</span>', 1300);
        await espera(900);
      }
      // 1) golpes em você: revide dos Vultos feridos e ataque do chefe
      for (const g of pas.filter(x => (x.t === 'revide' || x.t === 'chefe') && x.dano > 0)) {
        const alvo = cena.voce; if (!alvo) break;
        if (doChefe(g) && cena.chefe) {   // o chefe: investida pesada, tremor grande, número grande
          await investida(cena.chefe, alvo, .7); cena.ferir(g.dano); som('boom'); cena.treme(2.2);
          await diz(cena, g.t === 'revide' ? `${g.nome} revida: −${g.dano} de Vida` : `${g.nome} ataca você: −${g.dano} de Vida`, 900); continue;
        }
        const quem = [...A].find(([, l]) => l.v.nome === g.nome), p = quem && cena.P.get(quem[0]);
        if (p) await p.e.animate([{ translate: '0 0' }, { translate: `${(alvo.x - p.x) * .55}px ${(alvo.y - p.y) * .55 - 12}px`, offset: .45 }, { translate: '0 0' }], { duration: D(520), easing: 'cubic-bezier(.5,0,.3,1)' }).finished;
        cena.ferir(g.dano); som('boom');
        await diz(cena, g.t === 'revide' ? `${g.nome} revida: −${g.dano} de Vida` : `${g.nome} ataca você: −${g.dano} de Vida`, 700);
      }
      // 2) quem estava no Portão e saiu da estrada avança sobre o bairro; acampa nele ou se desfaz
      const doPortao = o.fim ? [...A].filter(([u, l]) => l.z === 'portao' && !(B2.get(u) && B2.get(u).z)) : [];
      const perdeu = antes.bairros.map((b, i) => depois.bairros[i] && depois.bairros[i].integ < b.integ - (jaC[i] || 0) ? i : -1).filter(i => i >= 0);   // fora o que o chefe já mostrou
      const alvo = perdeu[0] ?? antes.alvo;
      const portaoEmVoce = doPortao.length > 0 && !!(antes.bairros[alvo] && antes.bairros[alvo].caido);
      if (doPortao.length && cena.B[alvo] && !portaoEmVoce) {
        diz(cena, `Atacam ${oA(cena.B[alvo].b.nome)}!`, 0); await espera(550);
        const q = cena.B[alvo].q;
        await Promise.all(doPortao.map(([u], i) => { const p = cena.P.get(u); return p && p.e.animate([{ translate: '0 0' }, { translate: `${(q.x - p.x) * .75}px ${(q.y - p.y) * .75 - 10}px`, offset: .45 }, { translate: '0 0' }],
          { duration: D(560), delay: D(i * 90), easing: 'cubic-bezier(.5,0,.3,1)' }).finished; }));
      }
      // 2b) os acampados atacam o bairro deles todo fim de turno, haja ou não onda no Portão
      const acAtk = o.fim ? perdeu.filter(i => (antes.acamp[i] || []).length && !(doPortao.length && i === alvo) && cena.B[i]) : [];
      for (const i of acAtk) { const q = cena.B[i].q;
        diz(cena, `Os acampados atacam ${oA(cena.B[i].b.nome)}`, 0); await espera(500);
        await Promise.all(antes.acamp[i].map((v, k) => { const p = cena.P.get(v.uid); return p && p.e.animate([{ translate: '0 0' }, { translate: `${(q.x - p.x) * .8}px ${(q.y - p.y) * .8 - 8}px`, offset: .45 }, { translate: '0 0' }],
          { duration: D(480), delay: D(k * 80), easing: 'cubic-bezier(.5,0,.3,1)' }).finished; })); }
      if (perdeu.length) som('devastar');
      perdeu.forEach(i => { const b = cena.B[i], dano = antes.bairros[i].integ - depois.bairros[i].integ - (jaC[i] || 0);
        b.bx.animate([{ filter: 'none', translate: '0 0' }, { filter: 'brightness(2.2) saturate(2) hue-rotate(-20deg)', translate: '-5px 0' }, { translate: '5px 0' }, { filter: 'none', translate: '0 0' }], { duration: D(460) });
        const d = cena.add('empe', b.q.x + 24, b.q.y - 14, `<span class="dano">−${dano}</span>`);
        d.animate([{ opacity: 0, translate: '0 10px' }, { opacity: 1, translate: '0 0', offset: .3 }, { opacity: 1 }], { duration: D(900), fill: 'forwards' });
        b.b.integ = depois.bairros[i].integ; cena.pips(i); });
      if (perdeu.length) { cena.tab.animate([{ translate: '0 0' }, { translate: '0 4px' }, { translate: '0 -3px' }, { translate: '0 0' }], { duration: D(280), composite: 'add' }); await espera(500); }
      const caiu = depois.bairros.map((b, i) => b.caido && !antes.bairros[i].caido ? i : -1).filter(i => i >= 0 && cena.B[i]);
      for (const i of caiu) { const b = cena.B[i]; b.bx.classList.add('caido'); som('boom');
        cena.add('empe', b.q.x, b.q.y + 4, '<span class="dano">CAIU</span>'); await diz(cena, `${OA(b.b.nome)} caiu`, 800); }
      // 2c) acampados num bairro que já caiu atacam você (o que sobra da Vida perdida, fora revide e chefe)
      const jaFoi = pas.filter(x => (x.t === 'revide' || x.t === 'chefe') && x.dano > 0).reduce((s, x) => s + x.dano, 0);
      const resto = o.fim && cena.voce && typeof antes.vida === 'number' && typeof depois.vida === 'number' ? antes.vida - depois.vida - jaFoi : 0;
      const acV = antes.bairros.map((b, i) => b.caido && (antes.acamp[i] || []).length ? i : -1).filter(i => i >= 0);
      if (resto > 0 && (acV.length || portaoEmVoce)) { const alvoV = cena.voce;
        await Promise.all([...acV.flatMap(i => antes.acamp[i]), ...(portaoEmVoce ? doPortao.map(([, l]) => l.v) : [])].map((v, k) => { const p = cena.P.get(v.uid); return p && p.e.animate([{ translate: '0 0' }, { translate: `${(alvoV.x - p.x) * .6}px ${(alvoV.y - p.y) * .6 - 10}px`, offset: .45 }, { translate: '0 0' }],
          { duration: D(520), delay: D(k * 80), easing: 'cubic-bezier(.5,0,.3,1)' }).finished; }));
        cena.ferir(resto); som('boom'); await diz(cena, portaoEmVoce ? `Atacam você: −${resto} de Vida` : `Os acampados atacam você: −${resto} de Vida`, 700); }
      await Promise.all(doPortao.map(async ([u]) => { const p = cena.P.get(u), d = B2.get(u); if (!p) return;
        if (d && d.acamp != null && cena.B[d.acamp]) { const q = cena.B[d.acamp].q; await anda(p, [{ x: q.x, y: q.y + 6 }]); p.e.animate([{ scale: '1' }, { scale: '.7' }], { duration: D(200), fill: 'forwards' }); }
        else { await p.e.animate([{ opacity: 1 }, { opacity: 0, filter: 'blur(5px)' }], { duration: D(420), fill: 'forwards' }).finished; p.s.remove(); } }));
      if (doPortao.some(([u]) => B2.get(u) && B2.get(u).acamp != null)) await diz(cena, 'Eles acampam no bairro', 700);
      // 3) Vultos que saíram da estrada por outro motivo (vencidos por carta, evento): aliado vai para a cidade; o resto se desfaz
      const sairam = [...A].filter(([u]) => !B2.has(u) && !doPortao.some(([x]) => x === u));
      if (sairam.length) {
        await Promise.all(sairam.map(async ([u, l]) => { const p = cena.P.get(u); if (!p) return;
          if (o.aliado) { p.e.classList.add('aliado'); p.e.animate([{ filter: 'none' }, { filter: 'brightness(1.8) drop-shadow(0 0 12px #ffd36a)' }, { filter: 'brightness(1.1)' }], { duration: D(600), fill: 'forwards' });
            await espera(450); const pts = l.z ? CAMINHO.slice(idx(ZONAS[l.z]) + 1, idx(ZONAS[l.z]) + 5).map(h => centro(...h)) : [];
            if (pts.length) await anda(p, pts); await p.e.animate([{ opacity: 1 }, { opacity: 0 }], { duration: D(300), fill: 'forwards' }).finished; p.s.remove(); }
          else { p.e.animate([{ translate: '0 0' }, { translate: '-5px 0', filter: 'brightness(2.4)' }, { translate: '5px 0' }, { translate: '0 0' }], { duration: D(240) }); await espera(260);
            p.s.animate([{ opacity: 1 }, { opacity: 0 }], { duration: D(500), fill: 'forwards' });
            await p.e.animate([{ opacity: 1, filter: 'none' }, { opacity: 0, filter: 'blur(7px) brightness(2)', translate: '0 -26px' }], { duration: D(620), fill: 'forwards' }).finished; } }));
        await diz(cena, o.aliado ? (sairam.length > 1 ? 'Agora são seus aliados' : 'Agora é seu aliado') : 'A estrada fica mais livre', 600);
      }
      // 3b) o chefe: golpe que você deu, cura, mais Ataque, fora da mesa, queda ou rendição
      if (RA && cena.chefe) {
        const c = cena.chefe, fig = c.e.querySelector('.fig'), venc = !RD || RD.vencido;
        if (venc) {
          cena.setas(depois);   // a seta vermelha do chefe some
          const pal = (RD && RD.palavra) || o.aliado;
          if (RD && RD.vida < c.r.vida) c.mostra(RD.vida);
          if (pal) {   // rendição: a peça se curva, a aura vira ouro
            c.a.animate([{ filter: 'blur(4px) hue-rotate(0deg)' }, { filter: 'blur(6px) hue-rotate(50deg) brightness(1.6)' }], { duration: D(800), fill: 'forwards' });
            fig.animate([{ filter: 'none' }, { filter: 'brightness(1.7) drop-shadow(0 0 16px #ffd36a)' }, { filter: 'brightness(1.15) sepia(.3)' }], { duration: D(1100), fill: 'forwards' });
            c.e.animate([{ scale: '1' }, { scale: '.86' }], { duration: D(900), easing: 'cubic-bezier(.3,.7,.3,1)', fill: 'forwards' });   // encolhe sobre a própria base: o nome continua à vista
            som('vitoria'); await diz(cena, `${RA.nome} baixa a arma`, 1100);
          } else {   // pela Espada: clarão, a coroa salta, a peça tomba e se desfaz
            som('boom'); cena.treme(2.6);
            fig.animate([{ filter: 'none' }, { filter: 'brightness(3) saturate(0)' }, { filter: 'brightness(1.2)' }], { duration: D(420), fill: 'forwards' });
            const cr = c.e.querySelector('.coroa'); if (cr) cr.animate([{ translate: '0 0', rotate: '0deg', opacity: 1 }, { translate: '14px -40px', rotate: '35deg', opacity: 1, offset: .45 }, { translate: '30px 30px', rotate: '120deg', opacity: 0 }], { duration: D(1200), easing: 'cubic-bezier(.3,.5,.4,1)', fill: 'forwards' });
            await espera(350);
            c.a.animate([{ opacity: 1 }, { opacity: 0 }], { duration: D(700), fill: 'forwards' }); c.nm.animate([{ opacity: 1 }, { opacity: 0 }], { duration: D(700), fill: 'forwards' });
            c.s.animate([{ opacity: 1 }, { opacity: 0 }], { duration: D(900), fill: 'forwards' });
            c.e.animate([{ rotate: '0deg', translate: '0 0', opacity: 1, filter: 'none' }, { rotate: '-12deg', translate: '-4px 4px', opacity: 1, offset: .3 }, { rotate: '-80deg', translate: '-26px 22px', opacity: 0, filter: 'grayscale(1) blur(4px)' }], { duration: D(1100), easing: 'cubic-bezier(.5,0,.6,1)', fill: 'forwards' });
            await diz(cena, `${RA.nome} caiu!`, 1100);
          }
        } else if (RD) {
          const dv = c.r.vida - RD.vida;
          if (dv > 0) {   // o golpe que você deu: a peça treme, pisca, e a Vida cai na barra
            c.e.animate([{ translate: '0 0' }, { translate: '-6px 0' }, { translate: '6px 0' }, { translate: '-3px 0' }, { translate: '0 0' }], { duration: D(360) });
            fig.animate([{ filter: 'none' }, { filter: 'brightness(2.4)' }, { filter: 'none' }], { duration: D(380) });
            numero(c.x + 30, c.y - 96, `<span class="dano grande">−${dv}</span>`, 1300); c.mostra(RD.vida); som('boom');
            await diz(cena, `${RA.nome}: −${dv} de Vida (resta ${Math.max(0, RD.vida)})`, 800);
          } else if (dv < 0) {
            fig.animate([{ filter: 'none' }, { filter: 'brightness(1.6) drop-shadow(0 0 10px #7dffa0)' }, { filter: 'none' }], { duration: D(700) });
            numero(c.x + 30, c.y - 96, `<span class="cura">+${-dv}</span>`, 1200); c.mostra(RD.vida);
            await diz(cena, `${RA.nome} recupera ${-dv} de Vida`, 800);
          }
          if (RD.max !== c.r.max) { c.r.max = RD.max; c.mostra(RD.vida); }
          if (RD.atk > c.r.atk) {
            const b = document.createElement('span'); b.className = 'escudo'; b.textContent = `+${RD.atk - c.r.atk}⚔`; c.e.appendChild(b);
            b.animate([{ scale: '0', opacity: 0 }, { scale: '1.3', opacity: 1, offset: .6 }, { scale: '1', opacity: 1 }], { duration: D(420), fill: 'forwards' });
            c.mostra(RD.vida, RD.atk); await diz(cena, `${RA.nome} fica mais forte: Ataque ${RD.atk}`, 800);
          } else if (RD.atk < c.r.atk) c.mostra(RD.vida, RD.atk);
          if (!!RD.fora !== !!RA.fora) {
            c.e.classList.toggle('fora', !!RD.fora); const t = c.e.querySelector('.tfora');
            if (RD.fora && !t) c.e.insertAdjacentHTML('beforeend', '<span class="tfora">fora da mesa</span>'); else if (!RD.fora && t) t.remove();
            await diz(cena, RD.fora ? `${RA.nome} sai da mesa por 1 turno` : `${RA.nome} volta à mesa`, 800);
          }
          // outras viradas do chefe (fases, cabeça que volta): um brilho e a primeira parte do texto do motor
          if (o.fim) for (const g of pas.filter(x => x.t === 'rei' && x.txt)) { const t = g.txt.split(/[:.]/)[0];
            fig.animate([{ filter: 'none' }, { filter: 'brightness(1.8) saturate(1.5) drop-shadow(0 0 14px #ff6a3a)' }, { filter: 'none' }], { duration: D(800) }); cena.treme(1.4);
            if (t.length < 46) await diz(cena, t, 900); }
        }
      }
      // 4) bairros que recuperaram Integridade
      const ganhou = antes.bairros.map((b, i) => depois.bairros[i] && depois.bairros[i].integ > b.integ && cena.B[i] ? i : -1).filter(i => i >= 0);
      if (ganhou.length) { ganhou.forEach(i => { const b = cena.B[i]; b.bx.animate([{ filter: 'none' }, { filter: 'brightness(1.6) drop-shadow(0 0 10px #7dffa0)' }, { filter: 'none' }], { duration: D(700) });
          cena.add('empe', b.q.x + 24, b.q.y - 14, `<span class="cura">+${depois.bairros[i].integ - antes.bairros[i].integ}</span>`); b.b.integ = depois.bairros[i].integ; cena.pips(i); });
        await diz(cena, ganhou.length > 1 ? 'Os bairros se recuperam' : `${OA(cena.B[ganhou[0]].b.nome)} se recupera`, 800); }
      // 5) quem ficou mais forte (Fortificação)
      const fortes = [...A].filter(([u, l]) => B2.get(u) && (B2.get(u).v.fort || 0) > (l.v.fort || 0));
      if (fortes.length) { fortes.forEach(([u]) => { const p = cena.P.get(u); if (!p) return; const b = document.createElement('span'); b.className = 'escudo'; b.textContent = '+1';
          p.e.appendChild(b); b.animate([{ scale: '0', opacity: 0 }, { scale: '1.3', opacity: 1, offset: .6 }, { scale: '1', opacity: 1 }], { duration: D(420), fill: 'forwards' });
          p.e.querySelector('.fig').animate([{ filter: 'none' }, { filter: 'brightness(1.5) saturate(1.4)' }, { filter: 'none' }], { duration: D(600) });
          const st = p.e.querySelector('.st'), nv = B2.get(u).v; if (st) st.innerHTML = `<span class="v">♥${nv.vida}</span><span class="a">⚔${nv.atk}</span>`; });
        await diz(cena, fortes.length > 1 ? 'Eles ficam mais fortes: mais Vida e mais Ataque' : `${fortes[0][1].v.nome} fica mais forte`, 900); }
      // 6) a estrada anda: do mais perto ao mais longe, para os grupos não se cruzarem
      let andou = false;
      for (const z of ['muralha', 'campo']) {
        const vao = [...A].filter(([u, l]) => l.z === z && B2.get(u) && B2.get(u).z && B2.get(u).z !== z);
        if (vao.length && !andou) { andou = true; diz(cena, 'A estrada anda', 0); await espera(450); }
        await Promise.all(vao.map(([u], i) => { const p = cena.P.get(u), d = B2.get(u); if (!p) return null;
          const fim = posNoHex(ZONAS[d.z], d.i, d.n), pts = trecho(ZONAS[z], ZONAS[d.z]); pts[pts.length - 1] = fim; return anda(p, pts, i * 70); }));
      }
      // 7) a Névoa solta quem é novo na estrada
      const novos = [...B2].filter(([u, l]) => l.z && !A.has(u));
      if (novos.length) {
        som('chega'); diz(cena, novos.length > 1 ? 'Da Névoa descem Vultos novos' : `Da Névoa desce: ${novos[0][1].v.nome}`, 0); await espera(450);
        const n0 = centro(...NEVOA);
        await Promise.all(novos.map(([u, l], i) => { const p = cena.figura(l.v, n0.x, n0.y); p.e.animate([{ opacity: 0, filter: 'brightness(.2) blur(4px)' }, { opacity: 1, filter: 'none' }], { duration: D(380), fill: 'backwards', delay: D(i * 120) });
          const fim = posNoHex(ZONAS[l.z], l.i, l.n), pts = trecho(NEVOA, ZONAS[l.z]); pts[pts.length - 1] = fim; return anda(p, pts, 200 + i * 120); }));
        await espera(300);
      }
      // 7b) o chefe surge da Névoa: cresce no alto, desce a estrada a passos largos e pousa à frente da cidade
      if (!RA && RD) {
        som('reiEntra'); diz(cena, `Da Névoa surge ${RD.nome}`, 0);
        const n0 = centro(...NEVOA), c = cena.chefePeca(RD, n0.x, n0.y); cena.chefe = c;
        c.a.style.opacity = c.nm.style.opacity = '0';
        c.e.animate([{ opacity: 0, scale: '.3', filter: 'brightness(.2) blur(6px) drop-shadow(0 0 20px #8a5cff)' }, { opacity: 1, scale: '1.15', filter: 'brightness(1.4) drop-shadow(0 0 24px #b79cff)', offset: .7 }, { opacity: 1, scale: '1', filter: 'none' }], { duration: D(1100) });
        cena.treme(1.5); await espera(1200);
        const pts = CAMINHO.slice(1, idx(ZONAS.portao) + 1).filter((_, i, a) => i % 2 === 1 || i === a.length - 1).map(h => centro(...h)); pts.push({ x: cena.CH.x, y: cena.CH.y });
        await anda(c, pts);
        c.a.style.left = c.nm.style.left = c.x + 'px'; c.a.style.top = c.y + 'px'; c.nm.style.top = (c.y + 36) + 'px';
        c.a.animate([{ opacity: 0 }, { opacity: 1 }], { duration: D(500), fill: 'forwards' }); c.nm.animate([{ opacity: 0 }, { opacity: 1 }], { duration: D(500), fill: 'forwards' });
        som('boom'); cena.treme(2.4); c.e.animate([{ scale: '1.12 .9' }, { scale: '1' }], { duration: D(320), easing: 'cubic-bezier(.2,.8,.3,1.3)' });
        await diz(cena, `${RD.nome}: Vida ${RD.vida}, Ataque ${RD.atk}`, 1200);
      }
      // 8) o que vem: setas do próximo movimento, próximo alvo e a energia do turno novo
      cena.setas(depois);
      if (o.fim) {
        if (pas.some(x => x.t === 'rei') && !RD && !RA) { som('reiEntra'); await diz(cena, 'O chefe chegou', 900); }
        if (o.energia) await diz(cena, `Turno novo: energia sobe para ${o.energia}`, 900);
        const bA = depois.alvo >= 0 && cena.B[depois.alvo] ? depois.bairros[depois.alvo] : null;
        const chefeMira = RD && !RD.vencido && !RD.fora && RD.alvo >= 0 && cena.B[RD.alvo];
        if (bA || !chefeMira) await diz(cena, bA ? (bA.caido ? 'Próximo alvo: você' : `Próximo alvo: ${cena.B[depois.alvo].b.nome}`) : 'Nenhum bairro ameaçado agora', 900);
        if (chefeMira) await diz(cena, `${RD.nome} vai atacar ${oA(cena.B[RD.alvo].b.nome)} e você`, 1000);
      }
    });
  }

  /* Fim do turno: a cena substitui o resumo (pedido do autor, 05/12/2026). */
  TAB.invasao = (antes, depois, opts = {}) => {
    if (reduz() || !antes || !depois) return Promise.resolve(false);
    return naFila(() => cenaMudanca(antes, depois, { titulo: 'Fim do turno', fim: true, ...opts }).then(() => true));
  };
  /* No meio do turno: só quando algo relevante mudou no tabuleiro. atraso: espera a animação da carta acabar. */
  TAB.mudou = (antes, depois, opts = {}) => {
    if (reduz() || !TAB.relevante(antes, depois)) return Promise.resolve(false);
    const A = lugarDe(antes), B = lugarDe(depois), saiu = [...A.keys()].some(u => !B.has(u)), chegou = [...B.keys()].some(u => !A.has(u));
    const ra = antes.rei, rd = depois.rei, chefeCai = ra && (!rd || (rd.vencido && !ra.vencido));
    const titulo = opts.titulo || (chefeCai ? ((rd && rd.palavra) || opts.aliado ? 'O chefe se rende!' : 'Chefe vencido!') : !ra && rd ? 'O chefe chegou' : saiu ? (opts.aliado ? 'Convenceu!' : 'Vulto vencido') : chegou ? 'Chegam Vultos' : ra && rd && rd.vida < ra.vida ? 'Golpe no chefe' : 'No tabuleiro');
    return naFila(() => espera(opts.atraso || 0).then(() => {
      if (document.querySelector('#mao .cm.mirando')) return false;   // quem joga rápido já escolheu a próxima carta: a cena não se põe na frente
      return cenaMudanca(antes, depois, { ...opts, titulo }).then(() => true);
    }));
  };
  /* compatibilidade com a primeira versão */
  TAB.vitoria = (antes, uid, aliado, atraso = 0) => {
    if (!antes) return Promise.resolve(false);
    const depois = JSON.parse(JSON.stringify(antes)); ORDEM.forEach(z => { const o = depois.ondas[z]; if (o) o.vultos = o.vultos.filter(v => v.uid !== uid); });
    return TAB.mudou(antes, depois, { aliado, atraso });
  };

  /* Ganchos do jogo (window.ARC_GANCHOS, desde a 20261205-070458): a foto do estado e as cenas se penduram aqui,
   * sem trocas de texto no jogo. Enquanto o jogo ainda tiver as trocas antigas (window.fxFoto), os ganchos não fazem nada. */
  // o marco da profundeza em que a luta acontece (só na Descida; luta avulsa e treino ficam sem marco)
  const MARCOS = ['criptas', 'rio', 'saloes', 'floresta', 'coracao'];
  const marcoDe = P => { try { const R = global.DESCIDA_DEBUG && global.DESCIDA_DEBUG();
    return P.encontro && !P.encontro.treino && !P.treino && R && R.prof != null ? MARCOS[Math.min(MARCOS.length - 1, R.prof)] : null; } catch (e) { return null; } };
  TAB.foto = ({ P, M }) => {
    const INT = M.intencao(P), vt = v => ({ uid: v.uid, nome: v.nome, fort: v.fort || 0, arte: v.token ? `cartas/jogo/${v.arte || 'twrch_trwyth'}.webp` : `cartas/jogo/${v.carta.id}_vulto.webp`,
      vida: M.vidaV(v) - (v.caminho === 'E' ? v.prog.E : 0), atk: M.atkV(v) }), ondas = {};
    ORDEM.forEach(e => { const o = P.estrada[e]; ondas[e] = o && o.vultos.length ? { dist: o.dist, vultos: o.vultos.map(vt) } : null; });
    // o chefe (e a Elite e o subchefe da Descida): Vida que resta = vida − prog.E; arte da carta pequena (340x512), a ilustração no alto
    const R = P.rei, rei = R ? { nome: R.nome, arte: `cartas/mao/${R.img || R.id}.webp`, vida: Math.max(0, R.vida - ((R.prog && R.prog.E) || 0)), max: R.vida, atk: R.atk,
      fora: R.fora != null && R.fora >= P.rodada, alvo: INT.rei ? INT.rei.dist : -1,
      vencido: P.fim === 'vitoria' || !!P.audiencia, palavra: R.caminho === 'P' || !!R.rendeu || !!P.audiencia } : null;
    return { ondas, acamp: P.dist.map(d => d.acamp.map(vt)), bairros: P.dist.map(d => ({ id: d.id, nome: d.nome, integ: d.integ, max: d.integMax, caido: d.caido, prot: d.defTemp || 0 })),
      alvo: INT.portao ? INT.portao.dist : -1, vida: P.vida, merc: P.merc, rei, marco: marcoDe(P), acabou: !!P.fim };
  };
  const H = global.ARC_GANCHOS = global.ARC_GANCHOS || {};
  const pendura = (nome, f) => (H[nome] = H[nome] || []).push(f);
  const antigo = () => typeof global.fxFoto === 'function';
  const toca = ctx => n => { try { ctx.Som && ctx.Som.toca(n); } catch (e) {} };
  let fotoMeio = null, fotoP = null, fotoFim = null;
  // meio do turno: a cada redesenho, se algo relevante mudou desde a última foto, a cena mostra
  pendura('depoisDoRender', ctx => setTimeout(() => {
    const { P, U } = ctx; if (antigo() || !P || P.treino || !P.estrada || U.invasao || fotoFim || U.ocupado) return;
    const f = TAB.foto(ctx);
    if (fotoP !== P || !fotoMeio) { fotoP = P; fotoMeio = f; return; }   // luta nova: só guarda a foto
    const a = fotoMeio; fotoMeio = f;
    if (TAB.relevante(a, f)) TAB.mudou(a, f, { aliado: !!U.fxConv, atraso: U.fxConv ? 1900 : 1100, som: toca(ctx) });
  }, 0));
  // fim do turno: foto antes do motor; a cena no lugar do resumo (no treino e com "Reduzir movimento", o resumo de sempre)
  pendura('antesDoFimDoTurno', ctx => { fotoFim = !antigo() && ctx.P && !ctx.P.treino && !reduz() ? TAB.foto(ctx) : null; });
  pendura('fimDoTurno', (ctx, pas) => {
    const { P, M } = ctx, a = fotoFim; fotoFim = null;
    if (antigo() || !a || !P || P.treino || reduz()) return;
    const en = !P.fim && P.ritmo && P.rodada > 1 && P.acoesTurno > M.energiaDoTurno({ ritmo: true, rodada: P.rodada - 1 }) ? P.acoesTurno : 0;
    toca(ctx)('sino');
    return TAB.invasao(a, TAB.foto(ctx), { passos: pas, energia: en, som: toca(ctx) }).then(() => { fotoMeio = TAB.foto(ctx); fotoP = P; });
  });

  global.TAB = TAB;
})(window);
