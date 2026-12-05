// TESTE dos eventos de lugar, da aposta e das aberturas novas (pedido do autor, 05/12/2026). Rode: node teste_eventos_lugar.js
global.window = global; require('./dados_kit.js'); require('./motor_mesa.js'); const M = global.MESA;
globalThis.MESA = M; globalThis.LEGADO = require('./legado.js'); globalThis.AUDIENCIA = require('./audiencia.js');
let erros = 0; const ok = (c, t) => { if (!c) { erros++; console.log('FALHOU:', t); } };
const EL = require('./eventos_lugar.js'), D = Object.values(global).find(x => x && x.cartas && x.melhorias);
ok([0, 1, 2, 3, 4].every(k => EL.LUGAR[k].length === 4 && EL.INTROS_LUGAR[k].length === 3) && EL.ABERTURAS_NOVAS.length === 6, '4 eventos e 3 entradas por Profundeza, 6 aberturas');
const PROIBIDO = /\b(cruz|pentagrama|hexagrama|igreja|padre|anjo|demônio|diabo|deus|opcional)\b/i;
ok(!PROIBIDO.test(JSON.stringify(EL)), 'nenhuma palavra proibida');
const sem = Object.values(EL.LUGAR).flat().filter(e => !(D.eventos_arte || []).includes(e.id)).length;
{ const DS = require('./descida.js'); const R = DS.nova(4, 'dados', {}); const vistos = new Set(); for (let k = 0; k < 12; k++) { const e = DS.eventoComum ? DS.eventoComum(R) : null; if (e) vistos.add(e.id); }
  if (DS.eventoComum && sem === 20) ok(![...vistos].some(id => EL.LUGAR[0].some(e => e.id === id)), 'sem ilustração, o evento de lugar não entra'); }
globalThis.EV_SEM_ARTE = true; delete require.cache[require.resolve('./descida.js')]; const DS = require('./descida.js');
{ const R = DS.nova(9, 'dados', {}); const ids = []; for (let k = 0; k < 9; k++) { R.no = { tipo: 'evento' }; const e = DS.eventoComum(R); ids.push(e.id); }
  ok(ids.some(id => EL.LUGAR[0].some(e => e.id === id)), 'com ilustração, os eventos de lugar entram no sorteio da 1ª Profundeza'); }
// a aposta
{ let deu = 0, nao = 0; for (let s = 1; s <= 40; s++) { const R = DS.nova(s, 'dados', {}); const c0 = R.credito; const ev = EL.LUGAR[0].find(e => e.id === 'jogo_dos_ossinhos'); R.no = { tipo: 'evento', evento: { ...ev, andar: true, lugar: true } };
    const pend = DS.aplicarEvento(R, 0); if (pend.sorte.deu) { deu++; ok(R.credito === c0 + 6, 'sorte: +6 Crédito'); } else { nao++; ok(R.credito === Math.max(0, c0 - 3), 'azar: −3 Crédito'); } ok(R.no.res.length > 30, 'a frase do resultado aparece'); }
  ok(deu > 8 && nao > 8, `a aposta dá certo mais ou menos metade das vezes (${deu} de 40)`); }
ok(/Sorte: \+6 Crédito · Azar: −3 Crédito/.test(DS.efTxt({ sorte: { ok: { credito: 6 }, mal: { credito: -3 } } })), 'o botão explica a aposta');
{ const R = DS.nova(2, 'dados', {}); const todas = new Set(); for (let s = 1; s <= 60; s++) todas.add(DS.aberturaDescida(DS.nova(s, 'dados', {}))); ok(EL.ABERTURAS_NOVAS.some(a => todas.has(a)), 'as aberturas novas aparecem'); }
console.log(erros ? `EVENTOS DE LUGAR: ${erros} falha(s)` : 'EVENTOS DE LUGAR: sorteio, aposta e aberturas OK'); process.exit(erros ? 1 : 0);
