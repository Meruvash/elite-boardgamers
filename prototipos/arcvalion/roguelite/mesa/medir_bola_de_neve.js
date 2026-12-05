// MEDIDOR DA BOLA DE NEVE (feedback de jogador, 05/12/2026). Rode: SABIDO=1 node medir_bola_de_neve.js 150
// Por turno da luta: energia, cartas jogadas, dano de Espada, Vida perdida. Por Profundeza: lutas e chefes (vence, turnos, Vida perdida).
// CURTO=nome dá uma linha só. Para testar valores: XM (teto de energia extra), RA (rampa), FV/FA/FP (força), VP, CP (Vida dos chefes por Profundeza).
// mede a "bola de neve": por turno da luta (energia, dano causado, Vida perdida) e por Profundeza (Vida perdida por luta)
for (const [k, e] of [['EXTRA_MAX_SIM','XM'],['RAMPA_SIM','RA'],['FORCA_VIDA_SIM','FV'],['FORCA_ATK_SIM','FA'],['FORCA_PAL_SIM','FP'],['VIDA_PROF_SIM','VP'],['CHEFE_PROF_SIM','CP']]) if (process.env[e] != null) globalThis[k] = process.env[e];
const path = __dirname + '/';
global.window = global; require(path + 'dados_kit.js'); const M = require(path + 'motor_mesa.js'); globalThis.MESA = M;
globalThis.LEGADO = require(path + 'legado.js'); globalThis.AUDIENCIA = require(path + 'audiencia.js');
const DS = require(path + 'descida.js');
const porTurno = {}, porProf = {}; let cur = null;
const tentar0 = M.tentar; M.tentar = (P, o) => { const r = tentar0(P, o); if (r && cur) { const pr = (r.passos || []).find(p => p.t === 'progresso'); const t = Math.min(P.rodada, 8); const e = porTurno[t] = porTurno[t] || { n: 0, dano: 0, cartas: 0, energia: 0, vida: 0, turnos: new Set() }; e.cartas++; if (pr && pr.cam === 'E') e.dano += pr.ganho || 0; if (r.venceu) e.dano += 0; } return r; };
const fim0 = M.fimDoTurno; M.fimDoTurno = P => { const v0 = P.vida, t = Math.min(P.rodada, 8); const e = porTurno[t] = porTurno[t] || { n: 0, dano: 0, cartas: 0, energia: 0, vida: 0, turnos: new Set() }; e.n++; e.energia += P.acoesTurno || 0; const pas = fim0(P); e.vida += Math.max(0, v0 - P.vida); return pas; };
const ini0 = DS.iniciarLuta; DS.iniciarLuta = (R, x) => { const P = ini0(R, x); cur = { prof: R.prof, v0: R.vida, tipo: R.no && R.no.tipo }; return P; };
const conc0 = DS.concluirLuta; DS.concluirLuta = (R, P) => { if (cur) { const k = cur.prof + ':' + (cur.tipo === 'chefe' ? 'chefe' : 'luta'); const e = porProf[k] = porProf[k] || { n: 0, perde: 0, turnos: 0, venceu: 0 }; e.n++; e.perde += Math.max(0, cur.v0 - P.vida); e.turnos += P.rodada; if (P.fim === 'vitoria') e.venceu++; } cur = null; return conc0(R, P); };
const { run } = require(path + 'simular_descida.js');
const N = +(process.argv[2] || 200); for (let s = 0; s < N; s++) run(1 + s * 7919);
if (process.env.CURTO) { const t = k => porTurno[k] ? (porTurno[k].dano / porTurno[k].n).toFixed(0) + '/' + (porTurno[k].cartas / porTurno[k].n).toFixed(1) : '-'; const pr = k => { const e = porProf[k]; return e ? (100 * e.venceu / e.n).toFixed(0) + '%/' + (e.turnos / e.n).toFixed(1) + 't/-' + (e.perde / e.n).toFixed(1) : '-'; };
  console.log(`${process.env.CURTO} | dano/cartas T1 ${t(1)} T3 ${t(3)} T5 ${t(5)} | luta P1 ${pr('0:luta')} P3 ${pr('2:luta')} P5 ${pr('4:luta')} | chefe ${[0,1,2,3,4].map(p => pr(p + ':chefe')).join(' ')}`); process.exit(0); }
console.log('TURNO | energia | cartas jogadas | dano de Espada causado | Vida perdida no fim do turno (média por turno)');
Object.keys(porTurno).sort((a, b) => a - b).forEach(t => { const e = porTurno[t]; if (!e.n) return; console.log(` ${t}${t == 8 ? '+' : ' '}  | ${(e.energia / e.n).toFixed(1)} | ${(e.cartas / e.n).toFixed(1)} | ${(e.dano / e.n).toFixed(1)} | ${(e.vida / e.n).toFixed(2)}  (${e.n} turnos)`); });
console.log('PROFUNDEZA | lutas | turnos por luta | Vida perdida por luta | vence');
Object.keys(porProf).sort().forEach(k => { const e = porProf[k]; console.log(` ${k} | ${e.n} | ${(e.turnos / e.n).toFixed(1)} | ${(e.perde / e.n).toFixed(1)} | ${(100 * e.venceu / e.n).toFixed(0)}%`); });
