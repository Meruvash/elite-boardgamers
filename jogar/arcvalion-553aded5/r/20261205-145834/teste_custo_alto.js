// TESTE da energia que cresce por turno e das 8 cartas de custo 4 a 7 (kit/cartas_custo_alto.py). Rode: node teste_custo_alto.js
global.window = global; require('./dados_kit.js'); require('./motor_mesa.js'); const M = global.MESA;
let erros = 0; const ok = (c, t) => { if (!c) { erros++; console.log('FALHOU:', t); } };
const ids = ['brado_da_muralha', 'assembleia_no_mercado', 'malho_do_mestre_ferreiro', 'promessa_diante_de_todos', 'carga_dos_lanceiros', 'palavra_do_conselho', 'golpe_decisivo', 'o_grande_acordo'];
ok(ids.every(id => M.CARTA[id] && M.EF[id]), 'as 8 cartas existem com efeito');
ok([4, 5, 6, 7].every(c => ids.filter(id => M.CARTA[id].custo === c).length === 2), 'duas de cada custo, de 4 a 7');
// a energia: 3, 4, 5, 6, 7, 7...
const E = [1, 2, 3, 4, 5, 6, 7, 9].map(r => M.energiaDoTurno({ ritmo: true, rodada: r }));
ok(E.join() === '3,4,5,5,6,6,7,7', 'energia por turno (decisão do autor, 05/12/2026: chega a 7, mais devagar): ' + E.join());
ok(M.energiaDoTurno({ ritmo: false, rodada: 5 }) === M.REGRAS.acoes, 'modo antigo (sem ritmo) não muda');
// numa luta de verdade, o turno 2 começa com 4
{ const P = M.novaPartida({ ritmo: true, seed: 3, estilo: 'dados', nivel: 'normal' }); M.comecarTurnoDireto(P); ok(P.acoes === 3 && P.acoesTurno === 3, 'turno 1: 3 de energia (' + P.acoes + ')');
  M.fimDoTurno(P); ok(!P.fim && P.rodada === 2 && P.acoesTurno === 4, 'turno 2: 4 de energia (' + P.acoesTurno + ')'); }
function mesa(mao, pal) { const P = M.treino(); M.treinoFase(P, 2); P.acoes = 12; P.dadosFixos = Array(80).fill(1); P.mao = mao.map((id, i) => ({ uid: 9100 + i, id, mel: { sup: null, inf: null } })); const z = M.vultosNaMesa(P).find(q => M.palV(q.v)).v; z.vidaBase = 80; z.palBase = pal || { C: 6, V: 6, U: 6 }; return { P, z }; }
const joga = (P, k, z) => M.tentar(P, { uid: 9100 + k, alvo: z.uid, reforcos: [] });
let t, r;
t = mesa(['malho_do_mestre_ferreiro']); joga(t.P, 0, t.z); ok(t.z.prog.E >= 9, 'Malho do Mestre-Ferreiro: Espada +9 (' + t.z.prog.E + ')'); ok(t.P.acoes === 12 - 5, 'custa 5');
t = mesa(['brado_da_muralha']); const outros = M.vultosNaMesa(t.P).filter(q => q.v !== t.z); outros.forEach(q => { q.v.vidaBase = 80; }); joga(t.P, 0, t.z); ok(t.z.prog.E >= 6 && outros.every(q => q.v.prog.E >= 3), 'Brado da Muralha: +6 no alvo e +3 nos outros');
t = mesa(['carga_dos_lanceiros']); const g0 = t.P.dist[t.P.merc].defTemp; joga(t.P, 0, t.z); ok(t.z.prog.E >= 8 && t.P.dist[t.P.merc].defTemp === g0 + 3, 'Carga dos Lanceiros: +8 e 3 de Guarda');
t = mesa(['golpe_decisivo']); t.z.caminho = 'E'; t.z.prog.E = 1; t.z.confuso = 2; const e0 = t.z.prog.E; joga(t.P, 0, t.z); ok(t.z.prog.E - e0 >= 12 + 4, 'Golpe Decisivo: +12 e o Confuso 2 vale 4 (' + (t.z.prog.E - e0) + ')');
t = mesa(['assembleia_no_mercado']); t.P.descarte = [{ uid: 1, id: 'investida', mel: { sup: null, inf: null } }]; joga(t.P, 0, t.z); ok(t.z.prog.C + t.z.prog.U + t.z.prog.V === 4 && t.P.mao.some(c => c.id === 'investida'), 'Assembleia no Mercado: +4 ícones e compra 1');
t = mesa(['promessa_diante_de_todos']); joga(t.P, 0, t.z); ok(t.z.prog.U === 3 && t.z.prog.C === 2, 'Promessa Diante de Todos: +3 Urgência e +2 Confiança');
t = mesa(['palavra_do_conselho', 'o_espelho_do_amanha']); t.z.avancos = 1; ok(M.previa(t.P, 9100, t.z.uid).dados === M.previa(t.P, 9101, t.z.uid).dados + 2, 'Palavra do Conselho: 2 dados a mais');
t = mesa(['o_grande_acordo'], { C: 3, V: 3, U: 3 }); t.P.descarte = [{ uid: 1, id: 'investida', mel: { sup: null, inf: null } }, { uid: 2, id: 'folego', mel: { sup: null, inf: null } }]; const cr = t.P.credito; r = joga(t.P, 0, t.z); ok(r.venceu && t.P.credito >= cr + 5 && t.P.mao.length >= 2, 'O Grande Acordo: convence, +5 Crédito e 2 cartas');
{ globalThis.MESA = M; globalThis.LEGADO = require('./legado.js'); globalThis.AUDIENCIA = require('./audiencia.js'); const DS = require('./descida.js'); const D = Object.values(global).find(x => x && x.cartas && x.melhorias);
  const comArte = ids.filter(id => (D.cartas.find(c => c.id === id) || {}).arte);
  ok(comArte.every(id => DS.raridade(id) === 'rara'), 'as cartas com arte entram nas ofertas raras (' + comArte.length + ' de 8)'); }
console.log(erros ? `CUSTO ALTO: ${erros} falha(s)` : 'CUSTO ALTO: energia por turno e as 8 cartas OK'); process.exit(erros ? 1 : 0);
