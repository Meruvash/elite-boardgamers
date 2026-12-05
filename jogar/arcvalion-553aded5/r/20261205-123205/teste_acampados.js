// TESTE: acampados atacam todo turno, mesmo sem onda no Portão (defeito achado pelo autor, 05/12/2026). Rode: node teste_acampados.js
global.window = global; require('./dados_kit.js'); require('./motor_mesa.js'); const M = global.MESA;
let erros = 0; const ok = (c, t) => { if (!c) { erros++; console.log('FALHOU:', t); } };
function prepara(caido) {
  const P = M.novaPartida({ ritmo: true, seed: 7, estilo: 'dados', nivel: 'normal' }); M.comecarTurnoDireto(P);
  const v = M.vultosNaMesa(P)[0].v; ['campo', 'muralha', 'portao'].forEach(k => { P.estrada[k] = null; });
  const di = P.dist.findIndex(d => d.id !== 'muralha'); const d = P.dist[di]; d.acamp = [v]; v.vidaBase = 99;
  if (caido) { d.caido = true; d.integ = 0; }
  return { P, d, v };
}
{ const { P, d } = prepara(false); const i0 = d.integ; const int = M.intencao(P); const a = int.acamp.find(Boolean);
  ok(a && a.ataque > 0 && !a.emVoce, 'a tela avisa que os acampados vão atacar o bairro');
  M.fimDoTurno(P); ok(d.integ < i0 || d.caido, `bairro sem onda no Portão perde vida (${i0} → ${d.integ})`); }
{ const { P } = prepara(true); const v0 = P.vida; const a = M.intencao(P).acamp.find(Boolean);
  ok(a && a.emVoce, 'bairro caído: a tela avisa que atacam você');
  M.fimDoTurno(P); ok(P.vida < v0 || P.fim, `bairro caído: os acampados atacam você (${v0} → ${P.vida})`); }
console.log(erros ? `ACAMPADOS: ${erros} falha(s)` : 'ACAMPADOS: atacam o bairro (ou você) todo turno OK'); process.exit(erros ? 1 : 0);
