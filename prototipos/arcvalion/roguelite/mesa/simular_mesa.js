// Robô guloso que joga o Teste 1 solo pelo motor_mesa.js (as mesmas funções da tela).
// Uso: node simular_mesa.js [partidas=500] [dados|firme] [semente0=1]
const M = require('./motor_mesa.js');
const C = M.CARTA;

function valor(inst, cam) { const e = M.EF[inst.id]; if (!e || e.cam !== cam) return 0; return cam === 'E' ? (e.E || 0) : Object.values(e.ic || {}).reduce((s, n) => s + n, 0); }

function jogarFase(P) {
  for (let guarda = 0; guarda < 12 && !P.fim; guarda++) {
    if (P.recompensa) M.escolherRecompensa(P, P.recompensa[0]);
    const jog = P.mao.filter(c => M.podeJogar(P, c));
    if (!jog.length) return;
    // cartas de efeito simples
    const bolsa = jog.find(c => c.id === 'bolsa_de_viagem'); if (bolsa) { M.efeito(P, { uid: bolsa.uid }); continue; }
    const ameaca = P.estrada.muralha && P.estrada.muralha.dist === P.merc && P.fase === 'rapidas';
    const defc = jog.find(c => M.EF[c.id].efeito === 'defesa'); if (defc && ameaca) { M.efeito(P, { uid: defc.uid }); continue; }
    // tentativas: melhor par (carta, alvo)
    let melhor = null;
    for (const c of jog) {
      const ef = M.EF[c.id]; if (!ef.cam) continue;
      for (const a of M.alvosDe(P, c)) {
        const v = a.v, rei = a.esp === 'rei';
        const falta = rei ? (ef.cam === 'E' ? P.rei.vida - P.rei.prog.E : ['C', 'V', 'U'].reduce((s, k) => s + Math.max(0, P.rei.pal[k] - P.rei.prog[k]), 0))
          : (ef.cam === 'E' ? M.vidaV(v) - (v.caminho === 'E' ? v.prog.E : 0) : ['C', 'V', 'U'].reduce((s, k) => s + Math.max(0, M.palV(v)[k] - (v.caminho === 'P' ? v.prog[k] : 0)), 0));
        const pri = (a.esp === 'portao' ? 0 : a.esp === 'acamp' ? 1 : a.esp === 'muralha' ? 2 : a.esp === 'rei' ? -1 : 3) * 10 + falta - valor(c, ef.cam) - (v.caminho === ef.cam ? 3 : 0);
        if (!melhor || pri < melhor.pri) melhor = { c, a, pri, falta };
      }
    }
    if (!melhor) return;
    const nd = M.REGRAS.dados[P.vigilia];
    const esperado = valor(melhor.c, M.EF[melhor.c.id].cam) + nd * 0.35;
    const refs = P.mao.filter(x => x !== melhor.c && x.id !== 'vicio_medo_de_insistir' && M.reforcoDe(x))
      .sort((a, b) => (M.reforcoDe(b).n || 0) - (M.reforcoDe(a).n || 0));
    const usar = []; let soma = 0;
    for (const x of refs) { if (melhor.falta - esperado - soma <= 0.5 || usar.length >= 2) break; const rf = M.reforcoDe(x); if (rf.paga && P.credito < rf.paga) continue; usar.push(x.uid); soma += (rf.n || 0) + (rf.dados || 0) * 0.35; }
    const r = M.tentar(P, { uid: melhor.c.uid, alvo: melhor.a.esp === 'rei' ? 'rei' : melhor.a.v.uid, reforcos: usar });
    if (!r) return;
  }
}

function mercado(P) {
  // Espólio de graça vai na carta de Espada mais forte
  while (P.espoliosGratis > 0) {
    const i = P.mercado.findIndex(id => M.MEL[id].tipo === 'Espólio'); if (i < 0) break;
    const alvo = [...P.mao, ...P.descarte].filter(c => !c.mel.sup && M.EF[c.id].cam === 'E').sort((a, b) => valor(b, 'E') - valor(a, 'E'))[0];
    if (!alvo || !M.comprarMelhoria(P, i, alvo.uid, true)) break;
  }
  if (M.podeRecrutar(P) && P.credito >= M.REGRAS.recrutar[P.vigilia] + 2) M.recrutar(P);
  for (let g = 0; g < 4; g++) {
    const livres = P.dist.map((d, i) => i).filter(i => !P.dist[i].caido && P.dist[i].torres.length < 2);
    if (!livres.length) break;
    const prox = [P.estrada.campo, P.estrada.muralha].filter(Boolean).map(o => o.dist).find(d => livres.includes(d));
    const di = prox ?? livres.sort((a, b) => P.dist[a].integ - P.dist[b].integ)[0];
    if (P.credito >= 3 && !P.dist[di].torres.includes('balestra')) { if (!M.construirTorre(P, di, 'balestra')) break; }
    else if (P.credito >= 2) { if (!M.construirTorre(P, di, 'muralha')) break; }
    else break;
  }
}

function partida(seed, estilo, extra = {}) {
  const P = M.novaPartida({ seed, estilo, distrito: 1, ...extra });
  let guarda = 0;
  while (!P.fim && P.rodada <= 30 && guarda++ < 400) {
    if (P.recompensa) M.escolherRecompensa(P, P.recompensa[0]);
    if (P.fase === 'crescimento') {
      // há alvo fora do alcance de todas as cartas? use o Chamar das Brumas para andar 1 Distrito rumo a ele
      const mesa = M.vultosNaMesa(P), alcancaveis = P.mao.some(c => M.alvosDe(P, c).length);
      const longe = mesa.filter(x => x.dist !== P.merc).sort((a, b) => (a.esp === 'acamp' || a.esp === 'portao' ? 0 : 1) - (b.esp === 'acamp' || b.esp === 'portao' ? 0 : 1))[0];
      if (!alcancaveis && longe && (P.brumas.length || P.descarte.length)) {
        const d = longe.dist, viz = [(P.merc + 1) % 4, (P.merc + 3) % 4];
        const passo = viz.includes(d) ? d : viz.sort((a, b) => Math.min((d - a + 4) % 4, (a - d + 4) % 4) - Math.min((d - b + 4) % 4, (b - d + 4) % 4))[0];
        M.crescer(P, 'chamar', { mover: passo });
      } else if (P.mao.length <= 2 && P.descarte.length) M.crescer(P, 'recolher', { uids: P.descarte.slice(-2).map(c => c.uid) });
      else M.crescer(P, 'investir');
      M.avancar(P);
    } else if (P.fase === 'rapidas' || P.fase === 'lentas') { jogarFase(P); M.avancar(P); }
    else if (P.fase === 'mercado') { mercado(P); M.avancar(P); }
    else if (P.fase === 'reabastecer') M.reabastecer(P, []);
    else M.avancar(P);
  }
  return { v: P.fim === 'vitoria', r: P.rodada, motivo: P.motivo || 'não terminou', vig: P.vigilia, vit: P.vultosVencidos, placar: M.placar(P), rei: !!P.rei, P };
}

if (require.main === module) {
  const N = +(process.argv[2] || 500), estilo = process.argv[3] || 'dados', s0 = +(process.argv[4] || 1), nivel = process.argv[5] && process.argv[5] !== '-' ? process.argv[5] : null, ritmo = process.argv[6] === 'ritmo';
  const res = []; for (let s = 0; s < N; s++) res.push(partida(s0 + s * 7919, estilo, { nivel, ritmo }));
  const v = res.filter(x => x.v);
  const med = a => { const b = a.slice().sort((x, y) => x - y); return b[Math.floor(b.length / 2)]; };
  console.log(`Estilo ${estilo}${ritmo ? ' (ritmo roguelite)' : ''}${nivel ? ', ' + nivel : ''}: vitórias ${(100 * v.length / N).toFixed(0)}% (${v.length}/${N})`);
  if (v.length) console.log('Rodadas até vencer, mediana:', med(v.map(x => x.r)), 'faixa', Math.min(...v.map(x => x.r)), '-', Math.max(...v.map(x => x.r)));
  const mot = {}; res.filter(x => !x.v).forEach(x => { mot[x.motivo] = (mot[x.motivo] || 0) + 1; }); console.log('Derrotas:', mot);
  console.log('Vigília ao fim:', [0, 1, 2].map(k => res.filter(x => x.vig === k).length).join('/'), ' Vultos vencidos (média):', (res.reduce((s, x) => s + x.vit, 0) / N).toFixed(1), ' Rei em campo:', res.filter(x => x.rei).length);
}
module.exports = { partida };
