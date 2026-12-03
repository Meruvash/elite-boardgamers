// Robô do turno direto (o fluxo que a tela usa): joga a carta com maior chance de vencer, senão a de mais dano no Vulto da frente.
// Uso: node simular_direto.js N [nivel]
const M = require('./motor_mesa.js');
function partida(seed, extra = {}) {
  const P = M.novaPartida({ seed, ritmo: true, ...extra }); M.comecarTurnoDireto(P);
  for (let t = 0; t < 40 && !P.fim; t++) {
    for (let g = 0; g < 12 && !P.fim; g++) {
      if (P.recompensa) M.escolherRecompensa(P, P.recompensa[0]);
      if (P.loja && !P.recompensa) { const L = P.loja;
        for (const id of L.mel.slice()) { const m = M.MEL[id]; if (P.credito < m.custo) continue; const c = M.todasCartas(P).find(x => M.EF[x.id].cam && !x.mel[m.enc]); if (c) M.comprarMelLoja(P, id, c.uid); }
        if (L.cartas[0] && P.credito >= M.REGRAS.ritmo.precoCarta) M.comprarCartaLoja(P, L.cartas[0]);
        const v = M.todasCartas(P).find(x => x.id === 'vicio_medo_de_insistir'); if (v && P.credito >= M.REGRAS.ritmo.precoRemover) M.removerCartaLoja(P, v.uid);
        M.fecharLoja(P); }
      while (P.baus && P.baus.length) { const b = M.abrirBau(P); const c = M.todasCartas(P).find(x => !x.mel[M.MEL[b.ofertas[0]].enc]); if (c) M.encaixarBau(P, b.ofertas[0], c.uid); else M.trocarBau(P); }
      let melhor = null;
      for (const c of P.mao) {
        if (!M.podeJogar(P, c)) continue; const ef = M.EF[c.id];
        if (ef.efeito && ef.efeito !== 'trocaCaminho') { if (ef.efeito !== 'vicio') { const n = { uid: c.uid, nota: .3 }; if (!melhor || n.nota > melhor.nota) melhor = n; } continue; }
        for (const a of M.alvosDe(P, c)) { const id = a.esp === 'rei' ? 'rei' : a.v.uid; const pv = M.previa(P, c.uid, id); if (!pv) continue;
          const nota = pv.chance * 2 + (a.esp === 'portao' ? .5 : 0) + (pv.cam === 'E' ? (pv.min + pv.dados * .35) / Math.max(1, pv.resta) : .4) - (pv.zera ? .5 : 0);
          if (!melhor || nota > melhor.nota) melhor = { uid: c.uid, alvo: id, nota }; }
      }
      if (!melhor) break;
      if (melhor.alvo != null) M.tentar(P, { uid: melhor.uid, alvo: melhor.alvo, reforcos: [] }); else M.efeito(P, { uid: melhor.uid });
    }
    if (!P.fim) M.fimDoTurno(P);
  }
  return P;
}
if (require.main === module) {
  const N = +(process.argv[2] || 300), nivel = process.argv[3] && process.argv[3] !== '-' ? process.argv[3] : null;
  let v = 0, turnos = 0, vit = 0; const mot = {};
  for (let s = 0; s < N; s++) { const P = partida(1 + s * 7919, { nivel }); if (P.fim === 'vitoria') v++; else mot[P.motivo || 'não terminou'] = (mot[P.motivo || 'não terminou'] || 0) + 1; turnos += P.rodada; vit += P.vultosVencidos; }
  console.log(`Turno direto${nivel ? ', ' + nivel : ''}: vitórias ${(100 * v / N).toFixed(0)}%  turnos (média) ${(turnos / N).toFixed(1)}  Vultos vencidos (média) ${(vit / N).toFixed(1)}`, JSON.stringify(mot));
}
module.exports = { partida };
