// Robô da Descida: escolhe o 1º caminho, pega a 1ª carta, descansa se a Vida estiver baixa. Só para checar se a Descida é vencível.
const M = require('./motor_mesa.js'); globalThis.MESA = M; const DS = require('./descida.js');
function jogarLuta(P) {
  for (let t = 0; t < 40 && !P.fim; t++) {
    for (let g = 0; g < 12 && !P.fim; g++) {
      let melhor = null;
      for (const c of P.mao) { if (!M.podeJogar(P, c)) continue; const ef = M.EF[c.id]; if (!ef.cam) continue;
        for (const a of M.alvosDe(P, c)) { const id = a.esp === 'rei' ? 'rei' : a.v.uid; const pv = M.previa(P, c.uid, id); if (!pv) continue;
          const nota = pv.chance * 2 + (a.esp === 'portao' ? .5 : 0) + (pv.cam === 'E' ? (pv.min + pv.dados * .35) / Math.max(1, pv.resta) : .4) - (pv.zera ? .5 : 0);
          if (!melhor || nota > melhor.nota) melhor = { uid: c.uid, alvo: id, nota }; } }
      if (!melhor) break; M.tentar(P, { uid: melhor.uid, alvo: melhor.alvo, reforcos: [] });
    }
    if (!P.fim) M.fimDoTurno(P);
  }
  return P;
}
function run(seed) {
  const R = DS.nova(seed);
  for (let passo = 0; passo < 200 && !R.fim; passo++) {
    const op = DS.opcoesDoMapa(R); const sal = op.map(o => R.mapa[o.a][o.i]);
    let k = sal.findIndex(s => R.vida < 7 && s.tipo === 'santuario'); if (k < 0) k = 0;
    const no = DS.entrar(R, op[k].a, op[k].i), tipo = no.tipo;
    if (['luta', 'elite', 'chefe'].includes(tipo)) { const P = jogarLuta(DS.iniciarLuta(R)); DS.concluirLuta(R, P); if (R.fim) break; if (R.no.premio.cartas[0]) DS.pegarCarta(R, R.no.premio.cartas[0]); }
    else if (tipo === 'santuario') DS.descansar(R);
    else if (tipo === 'evento') DS.aplicarEvento(R, 1);
    DS.seguir(R);
  }
  return R;
}
if (require.main === module) {
  const N = +(process.argv[2] || 100); const prof = [0, 0, 0, 0]; let v = 0;
  for (let s = 0; s < N; s++) { const R = run(1 + s * 7919); if (R.fim === 'vitoria') { v++; prof[3]++; } else prof[R.prof]++; }
  console.log(`Descidas ${N}: venceu ${(100 * v / N).toFixed(0)}% · parou na Profundeza 1/2/3 = ${prof[0]}/${prof[1]}/${prof[2]} · completas ${prof[3]}`);
}

module.exports = { run };
