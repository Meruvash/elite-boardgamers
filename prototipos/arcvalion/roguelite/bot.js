// Bot: testa as ordens de jogada possíveis no turno e escolhe a de melhor resultado depois do ataque dos Vultos.
const A = require('./motor.js');

function alvoPalavra(Q, id) {
  const d = A.CARTAS[id]; if (d.tipo !== 'palavra') return 0;
  let melhor = 0, sc = -1e9;
  Q.L.fila.forEach((v, i) => {
    const pal = v.pal; if (!pal) return;
    let ajuda = 0, falta = 0;
    for (const k in pal) { const f = pal[k] - v.prog[k]; falta += f; ajuda += Math.min(f, d.icones[k] || 0); }
    const s = ajuda * 10 - falta + (i === 0 ? 2 : 0) + v.ataque * 0.5;
    if (s > sc) { sc = s; melhor = i; }
  });
  return melhor;
}

function avaliar(Q) {
  if (Q.fim === 'derrota' || Q.vida <= 0) return -1e6;
  const L = Q.L; if (L.fim === 'vitoria') return 1e5 + Q.vida * 10;
  let s = Q.vida * 4 + Q.aliados.reduce((t, a) => t + a.vida + a.ataque * 3, 0) + L.impeto * 6;
  for (const v of L.fila) {
    s -= v.vida * 1.5 + v.ataque * 3 + 10;
    const pal = v.pal;
    if (Q.classe === 'arauto' && pal) for (const k in pal) s -= (pal[k] - v.prog[k]) * 6;
  }
  if (Q.classe === 'mercador') s += Math.min(Q.credito, 20) * 1.2;
  return s;
}

function melhorSequencia(P) {
  let melhor = { s: -1e9, seq: [] }, nos = 0;
  function dfs(Q, seq) {
    if (++nos > 4000) return;
    const R = A.clonar(Q); A.encerrarTurno(R);
    const s = avaliar(R); if (s > melhor.s) melhor = { s, seq: seq.slice() };
    if (Q.L.fim) return;
    const vistos = new Set();
    Q.L.mao.forEach((c, i) => {
      const d = A.CARTAS[c.id]; if (d.custo > Q.L.mana || vistos.has(c.id)) return; vistos.add(c.id);
      const alvo = alvoPalavra(Q, c.id);
      const N = A.clonar(Q); if (!A.jogar(N, i, alvo)) return;
      seq.push([i, alvo]); dfs(N, seq); seq.pop();
    });
  }
  dfs(P, []);
  return melhor.seq;
}

function turnoBot(P) {
  const L = P.L;
  if (P.classe === 'mercador') {
    // compra o que puder, mantendo 4 de reserva para a Bolsa Pesada e o Suborno
    for (let j = L.balcao.length - 1; j >= 0; j--) { const id = L.balcao[j]; if (P.credito - A.CARTAS[id].preco >= 6) A.comprarBalcao(P, j); }
  }
  // joga a melhor sequência; os índices valem para a mão no momento de cada jogada
  const seq = melhorSequencia(P);
  for (const [i, alvo] of seq) { if (L.fim) break; A.jogar(P, i, alvo); }
  if (!L.fim) A.encerrarTurno(P);
}

module.exports = { turnoBot, avaliar, melhorSequencia };
