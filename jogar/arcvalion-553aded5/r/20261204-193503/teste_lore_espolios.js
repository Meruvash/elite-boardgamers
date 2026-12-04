// TESTE dos Espólios que mudam como a carta joga e dos dilemas da Forração (ESPOLIOS.md, LORE.md).
// Rode: node teste_lore_espolios.js   (sai com código 1 se algo quebrar; a publicação do site depende dele)
global.window = global; require('./dados_kit.js'); require('./motor_mesa.js'); const M = global.MESA;
globalThis.MESA = M; globalThis.LEGADO = require('./legado.js'); globalThis.AUDIENCIA = require('./audiencia.js'); const DS = require('./descida.js');
let erros = 0; const ok = (c, t) => { if (!c) { erros++; console.log('FALHOU:', t); } };

// ---------- Espólios ----------
function mesa(mao, chefe) {
  const P = M.treino(); M.treinoFase(P, chefe ? 3 : 1); P.dadosFixos = Array(60).fill(20); P.acoes = 9;
  P.mao = mao.map(([id, esp], i) => ({ uid: 9100 + i, id, mel: { sup: esp || null, inf: null } }));
  if (chefe) ['campo', 'muralha', 'portao'].forEach(k => { if (P.estrada[k]) P.estrada[k].vultos = []; });
  return P;
}
const joga = (P, k, alvo) => { const c = P.mao.find(x => x.uid === 9100 + k), al = alvo === 'rei' ? 'rei' : M.vultosNaMesa(P)[alvo || 0].v.uid; const a = { custo: M.custoDe(P, c), deg: M.degrauDe(P, c), elo: M.eloDe(P, c) }; return { ...a, r: M.tentar(P, { uid: c.uid, alvo: al, reforcos: [] }) }; };
let P, x;
P = mesa([['golpe_de_guarda', 'escudo_de_carvalho']]); joga(P, 0); ok(P.rodadaF.guarda === 2, 'Escudo de Carvalho: 2 de Guarda ao jogar');
P = mesa([['golpe_de_guarda', 'couraca_amassada']]); joga(P, 0); ok(P.rodadaF.guarda === 3, 'Couraça Amassada: 3 de Guarda ao jogar');
P = mesa([['golpe_de_guarda', 'escudo_de_ferro_batido']]); joga(P, 0); ok(P.rodadaF.guarda === 1, 'Escudo de Ferro Batido: 1 de Guarda');
P = mesa([['golpe_de_guarda', 'elmo_de_vigia']]); P.descarte = [{ uid: 1, id: 'investida', mel: { sup: null, inf: null } }]; joga(P, 0); ok(P.mao.some(c => c.id === 'investida'), 'Elmo de Vigia: compra 1 carta');
P = mesa([['investida', null], ['golpe_de_guarda', 'botas_de_estrada']]); P.estrada.portao.vultos[0].vidaBase = 40; joga(P, 0, 1); x = joga(P, 1, 1); ok(x.deg === 1, 'Botas de Estrada: sobe degrau mesmo custando menos');
P = mesa([['golpe_de_guarda', 'cinto_de_couro_cru']]); P.estrada.portao.vultos[0].vidaBase = 1; const a0 = P.acoes; joga(P, 0, 1); ok(P.acoes === a0 - 1 + 1, 'Cinto de Couro Cru: +1 de energia ao vencer');
P = mesa([['investida', 'bainha_oleada']]); ok(M.custoDe(P, P.mao[0]) === 1, 'Bainha Oleada: Investida custa 1');
P = mesa([['golpe_de_guarda', 'amuleto_de_ervas']]); P.estrada.portao.vultos[0].vidaBase = 1; P.vida = 10; joga(P, 0, 1); ok(P.vida === 12, 'Amuleto de Ervas: +2 de Vida ao vencer');
P = mesa([['golpe_de_guarda', null], ['proposta_selada', 'anel_de_guilda']]); joga(P, 0); ok(M.custoDe(P, P.mao.find(c => c.id === 'proposta_selada')) === 1, 'Anel de Guilda: faz Elo sem ícone em comum');
P = mesa([['golpe_de_guarda', 'gancho_de_ferro']]); P.estrada.portao.vultos[0].vidaBase = 40; joga(P, 0, 1); ok(P.mao.some(c => c.uid === 9100), 'Gancho de Ferro: volta à mão na 1ª vez'); joga(P, 0, 1); ok(!P.mao.some(c => c.uid === 9100), 'Gancho de Ferro: só uma vez por luta');

// ---------- Dilemas ----------
const D = DS.DILEMAS, chefes = ['carpideira', 'senhora_meio_dia', 'barqueiro', 'baba_yaga', 'cavaleiro_verde', 'koschei', 'arawn', 'rei_cinza'];
for (const id of chefes) {
  ok(D[id] && D[id].length >= 7, 'pelo menos 7 dilemas para ' + id + ' (tem ' + (D[id] || []).length + ')'); ok(new Set((D[id] || []).map(x => x.id)).size === (D[id] || []).length, 'ids sem repetir em ' + id);
  for (const d of D[id] || []) { ok(d.opcoes.length === 3, d.id + ': 3 opções');
    d.opcoes.forEach((o, i) => { ok(o.txt && o.res && o.eco && o.chefe, `${d.id} opção ${i + 1}: texto, resultado, eco e efeito no guardião`); ok(Object.values(o.chefe).some(v => v), `${d.id} opção ${i + 1}: muda a luta`); });
    ok(d.opcoes.some(o => o.depois), d.id + ': pelo menos uma consequência adiada'); ok(d.titulo && d.local && d.texto.length > 120, d.id + ': título, local e texto'); }
}
// o sorteio: em 300 partidas, todo dilema de todo guardião aparece, e as duas histórias de uma Profundeza nunca são a mesma
{ const visto = {}; let repetiu = 0;
  for (let sd = 1; sd <= 300; sd++) { const R = DS.nova(sd * 7919, 'dados', null, 0); for (let pf = 0; pf < DS.PROF.length; pf++) { R.prof = pf; const idc = DS.chefeDe(R).id; const a = DS.proximoDilema(R); R.dil.n[pf] = 1; const b = DS.proximoDilema(R); R.dil.n[pf] = 2; const c = DS.proximoDilema(R); if (!a || !b || a.id === b.id) repetiu++; if (c) repetiu++; (visto[idc] = visto[idc] || new Set()).add(a.id).add(b.id); } }
  ok(!repetiu, 'cada Profundeza sorteia 2 dilemas diferentes e só 2'); for (const id of chefes) ok(visto[id] && visto[id].size === D[id].length, `todos os dilemas de ${id} aparecem no sorteio (${visto[id] ? visto[id].size : 0} de ${D[id].length})`); }
// o motor: a Descida abre com o 1º dilema; a consequência volta salas adiante; o guardião muda
const R = DS.nova(4242, 'dados', null, 0); const ch = DS.chefeDe(R);
ok(R.no && R.no.evento && R.no.evento.dilema && R.no.inicioProf, 'a Profundeza abre com o 1º dilema do guardião');
const d1 = R.no.evento, oi = d1.opcoes.findIndex(o => o.depois); const v0 = R.vida, c0 = R.credito, vm0 = R.vidaMax;
DS.aplicarEvento(R, oi); ok(R.dil.pend.length === 1 && R.no.feito && R.no.res, 'a escolha guarda a consequência'); DS.seguir(R); ok(!R.no, 'depois do dilema, o mapa');
const md = DS.modsDoChefe(R, ch.id), o = d1.opcoes[oi]; ok(md.vida === (o.chefe.vida || 0) && md.atk === (o.chefe.atk || 0) && md.resist === (o.chefe.resist || 0), 'o efeito no guardião foi registrado');
let passos = 0; while (R.dil.pend.length && passos < 6) { const op = DS.opcoesDoMapa(R)[0]; R.mapa[op.a][op.i].tipo = 'corredor'; DS.entrar(R, op.a, op.i); passos++; }
ok(!R.dil.pend.length && (R.avisos || []).length === 1 && passos === o.depois.em, `a consequência voltou depois de ${o.depois.em} sala(s) (levou ${passos})`);
// na porta do guardião, o 2º dilema que ainda falta; depois, a luta com os números mudados
R.pos = { a: DS.ANDARES - 2, i: 0 }; const alvo = DS.opcoesDoMapa(R).find(q => R.mapa[q.a][q.i].tipo === 'chefe'); DS.entrar(R, alvo.a, alvo.i);
ok(R.no.evento && R.no.portaChefe, 'o 2º dilema acontece na porta do guardião'); DS.aplicarEvento(R, 0); DS.seguir(R); ok(R.no && R.no.tipo === 'chefe', 'depois do dilema da porta, a sala do guardião');
const md2 = DS.modsDoChefe(R, ch.id), PL = DS.iniciarLuta(R); ok(PL.rei && PL.rei.atk === Math.max(1, ch.atk + md2.atk), 'o Ataque do guardião segue as escolhas'); ok(PL.rei.vida === Math.max(6, ch.vida + md2.vida), 'a Vida do guardião segue as escolhas');
console.log(erros ? `LORE E ESPÓLIOS: ${erros} falha(s)` : 'LORE E ESPÓLIOS: tudo OK'); process.exit(erros ? 1 : 0);
