// Diagnóstico: vida perdida e turnos por luta, por classe
const A = require('./motor.js');
const { turnoBot } = require('./bot.js');
for (const [k, e] of [['vida', 'VF'], ['ataque', 'AF'], ['palavra', 'PF'], ['chefe', 'CF'], ['chefeAtaque', 'CA']]) if (process.env[e]) A.ESCALA[k] = +process.env[e];
for (const classe of Object.keys(A.CLASSES)) {
  const perda = [0, 0, 0, 0], turnos = [0, 0, 0, 0], n = [0, 0, 0, 0], dano = [0, 0, 0, 0]; let N = 40;
  for (let s = 1; s <= N; s++) {
    const P = A.novaPartida(classe, { seed: s * 31, modo: 'firme' });
    for (let e = 0; e < 4; e++) {
      const v0 = P.vida, L = A.iniciarLuta(P, P.estrada[e]);
      const hp0 = L.fila.reduce((t, v) => t + v.vida, 0);
      while (!L.fim && L.turno < 40) turnoBot(P);
      perda[e] += v0 - Math.max(0, P.vida); turnos[e] += L.turno; n[e]++;
      if (L.fim !== 'vitoria') break;
      const op = A.oferecerPremios(P); A.aceitarPremio(P, op[0]); A.descansar(P);
    }
  }
  console.log(A.CLASSES[classe].nome.padEnd(9), 'vida perdida', perda.map((p, i) => (p / Math.max(1, n[i])).toFixed(0)).join('/'), ' turnos', turnos.map((p, i) => (p / Math.max(1, n[i])).toFixed(1)).join('/'));
}
