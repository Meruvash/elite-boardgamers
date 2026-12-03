// Robô da Jornada: 3 Trechos seguidos, com escolhas simples no mapa.
// Uso: node simular_jornada.js N [dados|firme] [seed0]
const M = require('./motor_mesa.js'); globalThis.MESA = M;
const J_ = require('./jornada.js');
const { partida } = require('./simular_mesa.js');

function jornada(seed, estilo, ritmo) {
  const J = J_.novaJornada(seed, estilo, ritmo);
  while (!J.fim) {
    const t = J_.TRECHOS[J.trecho];
    const res = partida((seed * 31 + J.trecho * 977) >>> 0, estilo, { nivel: J.ritmo ? t.nivelRitmo : t.nivel, ritmo: J.ritmo, baralho: J_.levar(J), credito: J.credito });
    if (!res.P.fim) { res.P.fim = 'derrota'; res.P.motivo = 'não terminou'; }
    J_.concluirTrecho(J, res.P);
    while (J.mapa) {
      const op = J.mapa[J.passo];
      const pref = ['ferreiro', 'guilda', 'poco', 'mercado', 'taverna'];
      const i = op.indexOf(pref.find(x => op.includes(x)));
      const p = J_.escolherParada(J, i);
      const livre = (enc) => J.baralho.findIndex(c => c.id !== 'vicio_medo_de_insistir' && !c.mel[enc]);
      if (p.tipo === 'ferreiro') { const m = p.ofertas[0]; J_.encaixar(J, m, livre(M.MEL[m].enc)); }
      if (p.tipo === 'mercado') for (const m of p.ofertas.slice()) J_.encaixar(J, m, livre(M.MEL[m].enc));
      if (p.tipo === 'guilda' && p.ofertas.length) J_.recrutarGuilda(J, p.ofertas[0]);
      if (p.tipo === 'poco') { const v = J.baralho.findIndex(c => c.id === 'vicio_medo_de_insistir'); J_.tirarCarta(J, v >= 0 ? v : 0); }
      J_.seguir(J);
    }
  }
  return J;
}
if (require.main === module) {
  const N = +(process.argv[2] || 300), estilo = process.argv[3] || 'dados', s0 = +(process.argv[4] || 1), ritmo = process.argv[5] !== 'kit';
  const js = []; for (let s = 0; s < N; s++) js.push(jornada(s0 + s * 7919, estilo, ritmo));
  const chegou = [0, 0, 0, 0]; js.forEach(J => { const v = J.historico.filter(h => h.resultado === 'vitoria').length; chegou[v]++; });
  console.log(`Jornadas ${N} (${estilo}, ${ritmo ? 'ritmo roguelite' : 'regras do kit'}): venceu 0/1/2/3 Trechos = ${chegou.join(' / ')}  -> Jornada completa ${(100 * chegou[3] / N).toFixed(1)}%`);
  const tam = js.filter(J => J.baralho).map(J => J.baralho.length); if (tam.length) console.log('Baralho ao fim (média):', (tam.reduce((a, b) => a + b, 0) / tam.length).toFixed(1));
}
module.exports = { jornada };
