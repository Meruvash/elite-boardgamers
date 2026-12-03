// Simula partidas inteiras com o bot.
// Uso: VF=1 AF=1 node simular.js [partidas=300] [modo=firme|ousado]
const A = require('./motor.js');
const { turnoBot } = require('./bot.js');

function partida(classe, seed, modo) {
  const P = A.novaPartida(classe, { seed, modo });
  for (let e = 0; e < A.ENCONTROS.length; e++) {
    const L = A.iniciarLuta(P, A.ENCONTROS[e]);
    while (!L.fim && L.turno < 40) turnoBot(P);
    if (L.fim !== 'vitoria') return { venceu: false, luta: e + 1, vida: 0, aliados: P.aliados.length, credito: P.credito };
    if (e < A.ENCONTROS.length - 1) {
      const op = A.oferecerPremios(P); A.aceitarPremio(P, op[0]); A.descansar(P);
    }
  }
  return { venceu: true, luta: 4, vida: P.vida, aliados: P.aliados.length, credito: P.credito };
}

for (const [k, e] of [['vida', 'VF'], ['ataque', 'AF'], ['palavra', 'PF'], ['chefe', 'CF']]) if (process.env[e]) A.ESCALA[k] = +process.env[e];
const N = +(process.argv[2] || 300), modo = process.argv[3] || 'firme';
for (const classe of Object.keys(A.CLASSES)) {
  const res = []; for (let s = 1; s <= N; s++) res.push(partida(classe, s * 7919, modo));
  const v = res.filter(r => r.venceu).length;
  const onde = [1, 2, 3, 4].map(l => res.filter(r => !r.venceu && r.luta === l).length);
  const vm = res.filter(r => r.venceu).reduce((t, r) => t + r.vida, 0) / Math.max(1, v);
  console.log(`${A.CLASSES[classe].nome.padEnd(9)} vence ${(100 * v / N).toFixed(0).padStart(3)}%  perde na luta 1/2/3/chefe: ${onde.join('/')}  vida média ao vencer ${vm.toFixed(0)}`);
}
