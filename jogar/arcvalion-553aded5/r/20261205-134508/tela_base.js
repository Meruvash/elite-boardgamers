// Arcvalion, tela do jogo: ajudantes, ícones e o desenho das cartas.
// Parte do código que antes ficava dentro do index.html (organização do código, decisão do autor, 05/12/2026).
// Os arquivos tela_*.js são scripts comuns carregados em ordem: o que é declarado no topo de um vale para os outros.
  const M = window.MESA, C = M.CARTA, $ = document.getElementById('app');
  // as cartas que mudaram no digital mostram o texto novo em toda a tela (a imagem impressa ainda tem o antigo até ser renderizada de novo)
  for (const id in (M.TEXTO_NOVO || {})) if (C[id]) C[id].ef = M.TEXTO_NOVO[id];
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const semTag = s => String(s ?? '').replace(/<[^>]+>/g, '');
  // ícones de clareza (sessão de arte, 05/12/2026: lotes 1 a 4) ficam em img/ic_<id>.png, com o mesmo nome dos antigos que substituíram
  const IC = n => `<img class="ic" src="img/ic_${n}.png" alt="">`;
  // arte da Descida pela Névoa (kit_web/descida, sessão das cartas): salas reveladas, rastros e câmaras dos chefes
  const SALA_IMG = { luta: 'sala_luta', elite: 'sala_elite', bau: 'sala_bau', mascate: 'sala_mascate', santuario: 'sala_santuario', evento: 'sala_misterio', fenda: 'sala_fenda', corredor: 'sala_corredor', entrada: 'sala_escada' };
  const RASTRO_IMG = { luta: 'rastro_garras', elite: 'rastro_marcas', bau: 'rastro_metal', mascate: 'rastro_moedas', santuario: 'rastro_brasa', evento: 'rastro_eco' };
  // mapa temático de cada Profundeza (pedido do autor, 05/12/2026): o fundo da luta e o chão do tabuleiro animado mudam com a fase.
  // Enquanto a imagem não chega (KIT_DADOS.mapas_arte), fica o fundo de masmorra de sempre.
  const LUGARES = ['criptas', 'rio', 'saloes', 'floresta', 'coracao'], MAPAS = (window.KIT_DADOS && window.KIT_DADOS.mapas_arte) || [];
  const lugarDaFase = () => (typeof DR !== 'undefined' && DR && !DR.fim ? LUGARES[DR.prof] : null);
  const CHEFE_SALA = ['sala_chefe_criptas', 'sala_chefe_rio', 'sala_chefe_rio', 'sala_chefe_criptas', 'sala_chefe_coracao'], CORTE = ['corte_criptas', 'corte_rio', 'corte_saloes', 'corte_floresta', 'corte_coracao'];
  const ICP = { E: 'espada', C: 'confianca', V: 'valor', U: 'urgencia' };
  // cartas renderizadas pela sessão das cartas (kit_web, de kit/cartas.py): frentes, versos de Vulto, Rei-Cinza e melhorias
  // as cartas de oferta ainda não têm arte renderizada: usam a carta em texto (frente) e um painel (verso) até chegarem
  const COM_IMG = new Set(M.D.cartas.filter(c => c.arte).map(c => c.id));
  let CX = null; fetch('cartas/manifesto.json').then(r => r.json()).then(j => { CX = j.cartas; }).catch(() => {});
  const FASE_CURTO = { crescimento: 'Cresc.', rapidas: 'Rápidas', invasao: 'Invasão', lentas: 'Lentas', mercado: 'Mercado', tempo: 'Tempo' };
  const FASE_NOME = { crescimento: 'Crescimento', rapidas: 'Rápidas', invasao: 'Invasão', lentas: 'Lentas', mercado: 'Mercado', tempo: 'Tempo', reabastecer: 'Tempo' };
  let P = null, U = { folha: null, sel: null, rasc: null, res: null, cresc: { op: null, uids: [], mover: null }, reab: [] };
  let OPT = { estilo: 'dados', distrito: 1, ritmo: true, seed: (Date.now() % 1e6) | 0 };
  let J = null, JU = { tela: null, sel: null, alvo: null };
  // GANCHOS estáveis para a sessão de gráficos (proposta dela, 05/12/2026): o fx.js e o tabuleiro.js penduram funções aqui,
  // em vez de trocar texto no código. Cada gancho recebe ctx = { P, M, U, Som, render } e roda dentro de try/catch:
  // um erro num gancho nunca para o jogo. Lista: depoisDoRender, antesDoFimDoTurno, fimDoTurno(ctx, passos) (se algum
  // devolver uma Promise, o jogo espera e não abre o resumo), antesDoVoo(ctx, carta, alvo), noImpacto(ctx, info), aoVencer(ctx, vulto, modo).
  // SEGURAR A CARTA (autor, 05/12/2026): no Chrome, segurar uma carta abria o menu de imagem por cima da carta ampliada.
  // Dentro do jogo não há menu de contexto nem arrastar imagem (fora de campos de texto).
  document.addEventListener('contextmenu', e => { if (!(e.target.closest && e.target.closest('textarea, input, a[href]'))) e.preventDefault(); }, true);
  document.addEventListener('dragstart', e => { if (e.target && e.target.tagName === 'IMG') e.preventDefault(); }, true);
  const ARC_GANCHOS = window.ARC_GANCHOS = window.ARC_GANCHOS || {};   // o tabuleiro.js e o fx.js carregam antes e já penduram aqui: completa, não troca
  ['depoisDoRender', 'antesDoFimDoTurno', 'fimDoTurno', 'antesDoVoo', 'noImpacto', 'aoVencer'].forEach(k => { if (!Array.isArray(ARC_GANCHOS[k])) ARC_GANCHOS[k] = []; });
  // PRESSA (autor, 05/12/2026: "se a pessoa clica numa carta durante a animação, ela está com pressa: as próximas animações
  // desse turno têm de ser mais rápidas"). Tocar numa carta, na cena do tabuleiro ou nos dados enquanto uma animação passa liga
  // o modo rápido: FX.velocidade e TAB.velocidade (os botões de ritmo do fx.js e do tabuleiro.js) ficam PRESSA.fator vezes maiores,
  // e os dados rolam mais curto. Vale até o fim do turno, a cena do fim do turno inclusive; no turno seguinte, volta ao normal.
  const PRESSA = { fator: 2.2, base: null };
  function pressaLiga() {
    if (U.pressa || !P || P.treino) return;
    U.pressa = true; U.pressaR = P.rodada; U.pressaP = P;
    PRESSA.base = { fx: window.FX ? FX.velocidade || 1 : 1, tab: window.TAB ? TAB.velocidade || 1 : 1 };
    if (window.FX) FX.velocidade = PRESSA.base.fx * PRESSA.fator; if (window.TAB) TAB.velocidade = PRESSA.base.tab * PRESSA.fator;
  }
  function pressaDesliga() {
    if (!U.pressa) return; U.pressa = false;
    if (PRESSA.base) { if (window.FX) FX.velocidade = PRESSA.base.fx; if (window.TAB) TAB.velocidade = PRESSA.base.tab; } PRESSA.base = null;
  }
  document.addEventListener('pointerdown', e => {
    if (!P || P.treino || U.pressa || !e.target || !e.target.closest) return;
    const anim = document.querySelector('.tab-cena, .rolagem, .golpe-chefe, .cm-voa, .voando, .fx-voo');
    if (anim && e.target.closest('#mao, .mao, .tab-cena, .rolagem, .golpe-chefe')) pressaLiga();
  }, true);
  function gancho(nome, ...args) {
    const fs = ARC_GANCHOS[nome]; if (!fs || !fs.length) return [];
    const ctx = { P, M: window.MESA, U, Som: typeof Som !== 'undefined' ? Som : null, render: () => render() }, out = [];
    fs.forEach(f => { try { const r = f(ctx, ...args); if (r && typeof r.then === 'function') out.push(r.catch(e => console.warn('gancho', nome, e))); } catch (e) { console.warn('gancho', nome, e); } });
    return out;
  }
  let DR = null, DU = { tela: null };  // a Descida
  const DS = window.DESCIDA;  // Jornada (roguelite por cima)
  const JR = window.JORNADA;
  try { const o = JSON.parse(localStorage.getItem('arc_mesa_opt') || 'null'); if (o) OPT = { ...OPT, ...o, ritmo: true, seed: OPT.seed }; } catch (e) {}

  // ---------- cartas ----------
  function cartaHTML(inst, cls = '', extra = '', tam = 'mao') {
    const c = C[inst.id];
    const mel = ['sup', 'inf'].map(k => inst.mel[k] ? `<img class="mel" src="cartas/${tam}/${inst.mel[k]}_frente.webp" alt="" draggable="false">` : '').join('');
    const corpo = COM_IMG.has(inst.id) ? `${mel}<img src="cartas/${tam}/${inst.id}.webp" alt="" draggable="false">`
      : `<span class="cd"><span class="cu">${c.custo}</span><span class="no">${esc(c.nome)}</span><span class="tx">${semTag(c.ef)}</span><span class="ti">${c.vel === 'R' ? 'Rápida' : 'Lenta'} · ${esc(c.alc)} · Apoio: ${esc(c.ap ? c.ap[1] : '—')}</span></span>`;
    const melTxt = ['sup', 'inf'].filter(k => inst.mel[k]).map(k => M.MEL[inst.mel[k]].nome).join(', ');
    const fj = inst.mel && inst.mel.forja, fjTxt = { afiada: '+1 Espada', leve: 'custa 1 a menos na 1ª vez em cada luta', clara: '+1 ícone à escolha', breve: 'custa 1 a menos na 1ª vez em cada luta' }[fj];
    return `<button class="cm ${cls}" data-uid="${inst.uid}" ${extra} aria-label="${esc(c.nome)}, custo ${c.custo}, ${c.vel === 'R' ? 'Rápida' : 'Lenta'}. ${esc(semTag(c.ef))}${melTxt ? '. Melhorias: ' + esc(melTxt) : ''}${fj ? '. Forjada: ' + fjTxt : ''}">${corpo}${fj ? `<span class="fj ${fj}" title="Forjada na Oficina: ${fjTxt}">${DS.FORJA_NOME[fj]}</span>` : ''}</button>`;
  }
  function vultoMini(v, cls = '') {
    const pal = M.palV(v), E = v.caminho === 'P' ? null : `${v.prog.E}/${M.vidaV(v)}`;
    const palTxt = pal ? ['C', 'V', 'U'].filter(k => pal[k]).map(k => `${IC(ICP[k])}${v.caminho === 'P' ? v.prog[k] + '/' : ''}${pal[k]}`).join(' ') : '';
    const frac = v.caminho === 'P' && pal ? ['C', 'V', 'U'].reduce((s, k) => s + v.prog[k], 0) / Math.max(1, ['C', 'V', 'U'].reduce((s, k) => s + pal[k], 0)) : v.prog.E / M.vidaV(v);
    return `<button class="vm ${v.caido ? 'caido' : v.fam} ${cls}" data-v="${v.uid}" aria-label="${esc(v.nome)}">
      <span class="nm">${esc(v.caido ? v.caidoNome : v.nome)}</span>
      <span class="st"><span>${IC('vida')}${E || M.vidaV(v)}</span><span>${IC('ataque')}${M.atkV(v)}</span>${v.fort ? `<span class="fort">${IC('fortificacao')}+${v.fort} forte</span>` : ''}</span>
      ${palTxt ? `<span class="st">${palTxt}</span>` : ''}
      ${v.caminho ? `<span class="bar ${v.caminho === 'P' ? 'p' : ''}"><i style="width:${Math.min(100, 100 * frac)}%"></i></span>` : ''}</button>`;
  }

  // a mão ocupa a largura da tela: cartas grandes, sobrepostas quando são muitas (estilo Slay the Spire)
  function maoEstilo() {
    const n = Math.max(1, P.mao.length), larg = Math.min(innerWidth, 560) - 34, alt = innerHeight;
    const w = Math.round(Math.max(96, Math.min(140, alt * 0.165)));
    const sob = n > 1 ? Math.min(6, Math.floor((larg - n * w) / (n - 1))) : 6;
    const zoom = Math.max(1.3, Math.min(innerWidth * 0.72 / w, alt * (alt < 700 ? 0.53 : 0.5) / (w * 1.506)));
    return `--w:${w}px;--sob:${Math.max(sob, -Math.round(w * 0.62))}px;--zoom:${zoom.toFixed(2)}`;
  }
  addEventListener('resize', () => { if (P && !U.folha) render(); });
  function marcasDe(v) { const pal = M.palV(v);
    return [v.caminho === 'P' && pal ? ['C', 'V', 'U'].filter(k => pal[k]).map(k => `${IC(ICP[k])}${v.prog[k]}/${pal[k]}`).join(' ') : '', v.fort ? `+${v.fort} mais forte` : '', v.caido ? 'Caído' : '']; }
  function javaliHTML(v, resta) { return `<div class="verso chefep vultop"><div class="cp-nome">${esc(v.nome)}</div><div class="cp-arte" style="background:url(cartas/jogo/${v.arte || 'twrch_trwyth'}.webp) ${v.pos || '50% 22%'} / ${v.tam || '160%'} auto"><span></span></div><div class="cp-num"><b>${IC('vida')}${resta}</b><b>${IC('ataque')}${M.atkV(v)}</b></div><div class="cp-txt">${esc(v.habil)}</div><div></div></div>`; }
  // embaixo de cada monstro: o que falta para convencer (Confiança, Valor, Urgência) e o que a carta escolhida sobe
  function reqHTML(v, alvoId, pal) {
    if (!pal) return `<div class="req so-e">${IC('espada')} Só Espada</div>`;
    const pv = U.mira && (alvoId === 'rei' ? U.mira.alvos.has('rei') : U.mira.alvos.has(alvoId)) ? M.previa(P, U.mira.uid, alvoId) : null;
    const sobe = pv && pv.cam !== 'E' ? pv.base : null, emP = v.caminho === 'P';
    const uCheia = !pal.U || (emP ? v.prog.U : 0) >= pal.U;
    const chips = ['U', 'C', 'V'].filter(k => pal[k]).map(k => { const t = emP ? v.prog[k] : 0, ok = t >= pal[k], tranca = k === 'V' && !uCheia;
      return `<span class="rq rq-${k} ${ok ? 'ok' : ''} ${tranca ? 'tranca' : ''} ${sobe && sobe[k] ? 'sobe' : ''}" title="${tranca ? 'O Valor só conta depois da Urgência cheia' : ''}">${IC(ICP[k])}${t}/${pal[k]}${tranca ? `<i class="cad">${IC('cadeado')}</i>` : ''}${sobe && sobe[k] ? `<b>+${sobe[k]}</b>` : ''}</span>`; }).join('');
    return `<div class="req">${chips}${pv && pv.cam !== 'E' && pv.qualquer ? `<span class="rq sobe">★<b>+${pv.qualquer}</b></span>` : ''}</div>`;
  }
  function vultoCarta(v, frente) {
    const alvo = U.mira && U.mira.alvos.has(v.uid), vida = M.vidaV(v), resta = v.caminho === 'E' ? vida - v.prog.E : vida;
    return `<button class="vc ${v.fam} ${alvo ? 'alvo' : U.mira ? 'apaga' : ''} ${frente ? 'frente' : ''}" data-v="${v.uid}" aria-label="${esc(v.caido ? v.caidoNome : v.nome)}, Vida ${resta}, Ataque ${M.atkV(v)}">${frente ? '<span class="tagf">MAIS PERTO</span>' : ''}${P.rodadaF && P.rodadaF.feridos && P.rodadaF.feridos.has(v.uid) ? `<span class="revide" title="Você atacou e ele ficou de pé: no fim do turno ele bate em você">REVIDA −${M.revideDe(P, v)}</span>` : ''}${v.confuso ? `<span class="confuso" title="Confuso: a próxima Espada nele ganha +${v.confuso}">${IC('confuso')}CONFUSO +${v.confuso}</span>` : ''}${v.brasa ? '<span class="brasa" title=""Vulto de Brasa: vencer dá +1 de energia e a carta volta de graça neste turno">BRASA +1</span>' : ''}${v.token ? javaliHTML(v, resta) : versoHTML(v.carta, resta, M.atkV(v), marcasDe(v))}<span class="hp"><i style="width:${100 * resta / vida}%"></i></span>${reqHTML(v, v.uid, M.palV(v))}${alvo ? previaBadge(U.mira.uid, v.uid) : ''}</button>`;
  }
  // o resultado previsto da carta selecionada neste alvo (como o número de dano do Slay the Spire)
  // O AVISO SOBRE O ALVO (auditoria de clareza, 05/12/2026: "até uma criança de 5 anos tem que entender as opções e as consequências
  // de jogar cada carta"). Diz em palavras o que acontece se a carta for jogada ali: quanto tira ou enche, se vence, e o que custa (revide).
  const faixa = (a, b) => b > a ? `${a} a ${b}` : `${a}`;
  function previaBadge(uid, alvo) {
    const pv = M.previa(P, uid, alvo); if (!pv) return '';
    const pct = Math.round(pv.chance * 100), rei = alvo === 'rei', v = rei ? null : (M.vultosNaMesa(P).find(x => x.v.uid === alvo) || {}).v;
    const troca = pv.troca ? `<small>${IC('troca_modo')} troca ${pv.troca[0]} de ${pv.troca[1]}</small>` : '';
    const rv = rei ? (P.encontro && P.encontro.chefe ? M.revideRei(P) : 0) : v ? M.revideDe(P, v) : 0;
    const revide = rv ? `<small class="rv">${IC('revide')} −${rv} ${IC('vida')}</small>` : '';
    if (pv.mist === 'confunde') return `<span class="prev p mist"><b>${IC('confuso')} Confunde</b><small>próxima ${IC('espada')} +${pv.max > pv.min ? `${pv.min}–${pv.max}` : pv.min}</small>${troca}</span>`;
    if (pv.mist === 'ameaca') return `<span class="prev e mist"><b>${IC('ameaca')} Ameaça</b><small>+${pv.uMax > pv.uMin ? `${pv.uMin}–${pv.uMax}` : pv.uMin} ${IC('urgencia')}${pv.perdeC ? ` −${pv.perdeC} ${IC('confianca')}` : ''}</small>${pv.rend ? `<small>${IC('rendicao')} ${pv.rend}%</small>` : ''}${troca}</span>`;
    if (pv.cam === 'E') return `<span class="prev e"><b>${IC('espada')} ${pv.max > pv.min ? `${pv.min}–${pv.max}` : pv.min}</b><small class="${pct >= 100 ? 'ok' : ''}">${pv.ovo ? 'ache o ovo' : pct >= 100 ? 'VENCE!' : pct ? `${pct}% vence` : 'não vence'}</small>${pct >= 100 || pv.ovo ? '' : revide}${pv.abre ? '<small>começa a Batalha</small>' : ''}</span>`;
    return `<span class="prev p"><b>${IC('palavra')} ${pct >= 100 ? 'Convence!' : 'Conversa'}</b>${pct >= 100 ? '' : `<small>${pct ? `${pct}% convence` : 'não convence'}</small>`}${pv.abre ? '<small>começa a Audiência</small>' : ''}</span>`;
  }
