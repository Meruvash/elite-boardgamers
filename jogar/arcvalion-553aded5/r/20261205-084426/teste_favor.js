// TESTE do Favor das Casas (legado.js e descida.js; decisão do autor, 05/12/2026). Rode: node teste_favor.js
global.window = global; require('./dados_kit.js'); require('./motor_mesa.js'); const M = global.MESA;
globalThis.MESA = M; const LG = globalThis.LEGADO = require('./legado.js'); globalThis.AUDIENCIA = require('./audiencia.js'); const DS = require('./descida.js');
let erros = 0; const ok = (c, t) => { if (!c) { erros++; console.log('FALHOU:', t); } };
const tudo = n => Object.fromEntries(LG.CASAS_FAVOR.map(c => [c.mp, n === 0 ? 0 : LG.FAVOR_PONTOS[c.mp][n - 1]]));
ok(LG.CASAS_FAVOR.length === 6 && LG.CASAS_FAVOR.every(c => LG.favorDegraus(c).length === 4 && LG.favorDegraus(c).every(Boolean)), '6 Casas, 4 degraus cada, todos com texto');
// pontos e degraus
{ const L = LG.VAZIO(); ok(LG.favorNivel(L, 'sal') === 0, 'conta nova: Favor 0');
  const R = { historico: [], fim: 'derrota', prof: 1, mpGanho: { sal: 16, ferro: 3 }, baralho: [] }; const m = LG.entregar(L, R);
  ok(L.favor.sal === 16 && L.favor.ferro === 3 && LG.favorNivel(L, 'sal') === 1, 'a Descida soma o que ganhou (Sal 16 = degrau 1)');
  ok(m.favorNovos.length === 1 && m.favorNovos[0].casa === 'Corwen' && m.favorNovos[0].nivel === 1, 'e anuncia o degrau novo');
  LG.entregar(L, R); ok(L.favor.sal === 16, 'entregar duas vezes a mesma Descida não soma de novo'); }
// o câmbio do Mascate não conta
{ const R = DS.nova(5, 'dados', { favor: {} }); R.no = { loja: true }; R.credito = 9; DS.cambio(R, 'ferro'); ok(!(R.mpGanho && R.mpGanho.ferro), 'câmbio do Mascate não soma no Favor'); DS.ganharMP(R, { ferro: 2 }); ok(R.mpGanho.ferro === 2, 'ganhar soma'); }
// degrau 1: começa com 1 de cada
{ const R1 = DS.nova(5, 'dados', { favor: tudo(1) }); R1.no = { loja: true }; R1.credito = 2; ok(DS.cambioPreco(R1, 'sal') === 2 && DS.cambio(R1, 'sal') && R1.credito === 0, 'degrau 1: no Mascate a matéria-prima da Casa sai por 2 de Crédito'); }
// degrau 2: Oficina 1 mais barata
{ const R0 = DS.nova(5, 'dados', { favor: {} }), R2 = DS.nova(5, 'dados', { favor: tudo(2) }); const af = DS.OFICINA.find(o => o.id === 'afiada'); ok(DS.ofiCusto(R2, af) === DS.ofiCusto(R0, af) - 1, 'degrau 2: forjar custa 1 a menos'); }
// degrau 3
{ const R = DS.nova(5, 'dados', { favor: tudo(3) }); const m = DS.mpDe(R); Object.keys(m).forEach(k => { m[k] = 40; });
  const k = R.baralho.findIndex(c => c.id === 'golpe_de_guarda' && !c.mel.forja); ok(DS.oficina(R, 'afiada', k) && R.baralho[k].mel.forjaMais === 1, 'Têmpera: a Afiada vale +2');
  const v0 = R.vidaMax; DS.oficina(R, 'banquete'); ok(R.vidaMax === v0 + 3, 'Mesa farta: +3 de Vida máxima');
  const g0 = m.grao; ok(DS.oficina(R, 'salga') && m.grao === g0 + 1, 'Salga: 2 de Sal viram 1 de Grão');
  ok(DS.oficina(R, 'escora') && DS.oficina(R, 'escora') && DS.oficina(R, 'escora') && !DS.oficina(R, 'escora'), 'Escora dupla: Escorar 3 vezes, não 4');
  const R0 = DS.nova(5, 'dados', { favor: {} }); Object.keys(DS.mpDe(R0)).forEach(q => { DS.mpDe(R0)[q] = 40; }); ok(!DS.oficina(R0, 'salga'), 'sem o Favor de Corwen não há Salga'); }
// forja +2 no motor
{ const P = M.treino(); M.treinoFase(P, 2); P.acoes = 12; P.dadosFixos = Array(40).fill(1); P.mao = [{ uid: 9100, id: 'golpe_de_guarda', mel: { sup: null, inf: null, forja: 'afiada', forjaMais: 1 } }, { uid: 9101, id: 'golpe_de_guarda', mel: { sup: null, inf: null } }]; const z = M.vultosNaMesa(P)[0].v;
  ok(M.previa(P, 9100, z.uid).min === M.previa(P, 9101, z.uid).min + 2, 'no motor, a Afiada com Têmpera dá +2'); }
// selos
{ const R = DS.nova(5, 'dados', { favor: tudo(4) });
  ok(R.baralho.some(c => c.id === 'golpe_de_guarda' && c.mel.forja === 'afiada' && c.mel.forjaMais) && R.baralho.some(c => c.id === 'palavra_mansa' && c.mel.forja === 'clara'), 'Selos de Therion e Lenmark: cartas iniciais já forjadas');
  Object.keys(DS.mpDe(R)).forEach(q => { DS.mpDe(R)[q] = 40; }); DS.oficina(R, 'rastro'); ok(R.rastroSal === 2, 'Selo de Corwen: Rastro para 2 lutas');
  R.mapa = R.mapa || DS.nova(5).mapa; const op = DS.opcoesDoMapa(R)[0]; R.mapa[op.a][op.i].tipo = 'luta'; DS.entrar(R, op.a, op.i); const P = DS.iniciarLuta(R);
  { const P0 = M.novaPartida({ ritmo: true, seed: 1, estilo: 'dados', nivel: 'normal', encontro: { ondas: 2 } }), base = Object.fromEntries(P0.dist.map(d => [d.id, d.integMax]));
  ok(P.dist.every(d => d.integMax === base[d.id] + (d.id === 'muralha' ? 1 : 0)) && P.dist.some(d => d.id === 'muralha'), 'Selo de Druvar: a Muralha com +1 de vida'); } ok(P.rastroSal && R.rastroSal === 1, 'o Rastro gastou 1 de 2');
  P.fim = 'vitoria'; R.vida = R.vidaMax - 5; P.vida = R.vida; DS.concluirLuta(R, P); ok(R.vida >= R.vidaMax - 4, 'Selo de Vhalden: luta vencida cura 1'); }
console.log(erros ? `FAVOR: ${erros} falha(s)` : 'FAVOR DAS CASAS: pontos, degraus e selos OK'); process.exit(erros ? 1 : 0);
