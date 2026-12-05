// TESTE das regras contra a bola de neve (feedback de jogador, 05/12/2026; PLANO_FEEDBACK.md, item 3). Rode: node teste_bola_de_neve.js
// A medição completa, com o robô, é o medir_bola_de_neve.js (lento, fora da bateria da publicação).
global.window = global; require('./dados_kit.js'); const M = require('./motor_mesa.js'); globalThis.MESA = M;
globalThis.LEGADO = require('./legado.js'); globalThis.AUDIENCIA = require('./audiencia.js'); const DS = require('./descida.js');
let erros = 0; const ok = (c, t) => { if (!c) { erros++; console.log('FALHOU:', t); } };
// 1. a rampa chega a 7, mais devagar depois do 3º turno
ok([1, 2, 3, 4, 5, 6, 7, 12].map(r => M.energiaDoTurno({ ritmo: true, rodada: r })).join() === '3,4,5,5,6,6,7,7', 'rampa 3,4,5,5,6,6,7');
// 2. energia extra: no máximo 2 por turno, somando Embalo, Brasa, Coroa, Corrente e Cinto
{ const P = { rodadaF: {} }; const g = [M.ganhaExtra(P, 1), M.ganhaExtra(P, 2), M.ganhaExtra(P, 1)]; ok(M.EXTRA.max === 2 && g.join() === '1,1,0' && P.rodadaF.extra === 2, 'teto de energia extra: ' + g.join());
  const P2 = M.novaPartida({ ritmo: true, seed: 4, estilo: 'dados', nivel: 'normal' }); M.comecarTurnoDireto(P2); P2.rodadaF.extra = 2; M.fimDoTurno(P2); ok(!P2.rodadaF.extra, 'o teto zera no turno seguinte'); }
// 3. a força da Profundeza: Vultos mais fortes ao descer
{ const R = DS.nova(5, 'dados', {}); R.prof = 3; const op = DS.opcoesDoMapa(R)[0]; R.mapa[op.a][op.i].tipo = 'luta'; DS.entrar(R, op.a, op.i);
  const e = DS.encontroDe(R); ok(e.forca && e.forca.vida === 6 && e.forca.atk === 1 && e.forca.pal === 1, 'Profundeza 4: Vultos com +6 Vida, +1 Ataque, +1 na Palavra (' + JSON.stringify(e.forca) + ')');
  const P = DS.iniciarLuta(R); const v = M.vultosNaMesa(P)[0].v; ok(v.vidaBase >= M.CARTA[v.carta.id].vulto.vida + 6, 'o Vulto na mesa já vem com a força');
  const R0 = DS.nova(5, 'dados', {}); const op0 = DS.opcoesDoMapa(R0)[0]; R0.mapa[op0.a][op0.i].tipo = 'luta'; DS.entrar(R0, op0.a, op0.i); ok(DS.encontroDe(R0).forca.vida === 0, 'Profundeza 1: sem força a mais'); }
console.log(erros ? `BOLA DE NEVE: ${erros} falha(s)` : 'BOLA DE NEVE: rampa, teto de energia extra e força da Profundeza OK'); process.exit(erros ? 1 : 0);
