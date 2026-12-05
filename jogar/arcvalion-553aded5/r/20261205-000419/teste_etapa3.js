// TESTE das 12 cartas da Etapa 3 (kit/cartas_etapa3.py; PROFUNDIDADE.md). Rode: node teste_etapa3.js
global.window = global; require('./dados_kit.js'); require('./motor_mesa.js'); const M = global.MESA;
let erros = 0; const ok = (c, t) => { if (!c) { erros++; console.log('FALHOU:', t); } };
const ids = ['isca', 'meias_verdades', 'golpe_certeiro', 'punho_na_mesa', 'ultimato', 'cerco_paciente', 'elo_final', 'avanco_em_linha', 'mao_firme', 'palavra_pesada', 'trato_fechado', 'discurso_na_praca'];
const zeros = ['cumprimento', 'deixa_no_ar', 'carta_na_manga', 'empurrao', 'provocacao']; ok(zeros.every(id => M.CARTA[id] && M.EF[id] && M.CARTA[id].custo === 0), 'as 5 cartas de custo 0 existem'); ok(zeros.filter(id => M.EF[id].cam === 'P').length === 3, '3 delas são de Palavra');
ok(ids.every(id => M.CARTA[id] && M.EF[id]), 'as 12 cartas existem com efeito'); const custos = ids.map(id => M.CARTA[id].custo); ok(custos.filter(c => c === 1).length === 3 && custos.filter(c => c === 2).length === 7 && custos.filter(c => c === 3).length === 2, 'curva: 3 de custo 1, 7 de custo 2, 2 de custo 3');
// uma Pessoa de teste, com Vida e trilhas grandes
function mesa(mao) { const P = M.treino(); M.treinoFase(P, 2); P.acoes = 12; P.dadosFixos = Array(80).fill(1); P.mao = mao.map((id, i) => ({ uid: 9100 + i, id, mel: { sup: null, inf: null } })); const z = M.vultosNaMesa(P).find(q => M.palV(q.v)).v; z.vidaBase = 80; z.palBase = { C: 4, V: 5, U: 4 }; return { P, z }; }
const joga = (P, k, z) => M.tentar(P, { uid: 9100 + k, alvo: z.uid, reforcos: [] });
let t, r, P0;
t = mesa(['isca', 'isca']); t.z.caminho = 'E'; t.z.prog.E = 3; joga(t.P, 0, t.z); ok(t.z.confuso === 2, 'Isca: Confundir dá 1 + 1 (' + t.z.confuso + ')');
t = mesa(['meias_verdades']); t.z.caminho = 'E'; t.z.prog.E = 3; joga(t.P, 0, t.z); ok(t.z.confuso === 3, 'Meias Verdades: Confundir dá 1 + 2 (' + t.z.confuso + ')');
t = mesa(['golpe_certeiro']); t.z.caminho = 'E'; t.z.prog.E = 3; t.z.confuso = 3; const pv = M.previa(t.P, 9100, t.z.uid); r = joga(t.P, 0, t.z); ok(t.z.prog.E === 3 + 3 + 6 + 2 && pv.min === 3 + 6, 'Golpe Certeiro: Confuso 3 vale 6 (dano ' + (t.z.prog.E - 3) + ', prévia ' + pv.min + ')'); ok(r.passos.some(p => /^Atordoado/.test(p.txt || '')), 'e conta como Atordoado (6)');
t = mesa(['punho_na_mesa']); t.z.caminho = 'P'; t.z.prog = { E: 0, C: 2, V: 0, U: 0 }; r = joga(t.P, 0, t.z); ok(r.modo === 'ameaca' && t.z.prog.U === 2 + 1 && t.z.prog.C === 1, 'Punho na Mesa: ameaça com +1 Urgência (U ' + t.z.prog.U + ')');
t = mesa(['ultimato']); t.z.caminho = 'P'; t.z.prog = { E: 0, C: 2, V: 0, U: 3 }; r = joga(t.P, 0, t.z); ok(r.modo === 'ameaca' && t.z.prog.C === 2 && t.z.prog.U === 4 && t.z.prog.V === 2, 'Ultimato: não tira Confiança e a sobra vira Valor (V ' + t.z.prog.V + ')');
t = mesa(['golpe_de_guarda', 'investida', 'cerco_paciente']); joga(t.P, 0, t.z); joga(t.P, 1, t.z); const c3 = t.P.mao.find(c => c.uid === 9102), dg = M.degrauDe(t.P, c3), e0 = t.z.prog.E; joga(t.P, 2, t.z); ok(dg === 2 && t.z.prog.E - e0 === 5 + 2 * dg + 2 + 2, 'Cerco Paciente: degrau 2 vale +4 (dano ' + (t.z.prog.E - e0) + ')');
t = mesa(['elo_final']); const pA = M.previa(t.P, 9100, t.z.uid).min; t.P.rodadaF.nElos = 2; ok(M.previa(t.P, 9100, t.z.uid).min === pA + 3, 'Elo Final: +3 com 2 Elos no turno');
t = mesa(['golpe_de_guarda', 'golpe_de_guarda', 'avanco_em_linha']); joga(t.P, 0, t.z); joga(t.P, 1, t.z); const g0 = t.P.rodadaF.guarda || 0; joga(t.P, 2, t.z); ok((t.P.rodadaF.guarda || 0) === g0 + 2, 'Avanço em Linha: +1 de Guarda por carta já jogada (2)');
t = mesa(['mao_firme', 'golpe_de_guarda']); ok(M.previa(t.P, 9100, t.z.uid).dados === M.previa(t.P, 9101, t.z.uid).dados + 2, 'Mão Firme: 2 dados a mais');
t = mesa(['palavra_pesada', 'o_espelho_do_amanha']); t.z.avancos = 1; ok(M.previa(t.P, 9100, t.z.uid).dados === M.previa(t.P, 9101, t.z.uid).dados + 1, 'Palavra Pesada: 1 dado a mais');
t = mesa(['trato_fechado']); t.z.palBase = { C: 0, V: 2, U: 0 }; t.P.descarte = [{ uid: 1, id: 'investida', mel: { sup: null, inf: null } }]; const cr = t.P.credito; r = joga(t.P, 0, t.z); ok(r.venceu && t.P.credito >= cr + 3 && t.P.mao.some(c => c.id === 'investida'), 'Trato Fechado: ao convencer, +3 Crédito e 1 carta');
t = mesa(['discurso_na_praca']); joga(t.P, 0, t.z); ok(t.z.prog.U === 2 && t.z.prog.C === 2, 'Discurso na Praça: +2 Urgência e +2 Confiança (o Valor espera o cadeado)');
// custo 0
t = mesa(['cumprimento', 'cumprimento']); t.z.avancos = 1; P0 = t.P; joga(t.P, 0, t.z); const s1 = t.z.prog.C + t.z.prog.U + t.z.prog.V; joga(t.P, 1, t.z); const s2 = t.z.prog.C + t.z.prog.U + t.z.prog.V - s1; ok(s1 === 2 && s2 >= 1 && s2 <= 2 && t.P.acoes === 12, `Cumprimento: de graça; a primeira do turno dá 1 ícone a mais (${s1}, depois ${s2})`);
t = mesa(['deixa_no_ar', 'golpe_de_guarda']); joga(t.P, 0, t.z); ok(t.z.prog.U === 1 && M.custoDe(t.P, t.P.mao[0]) === 0, 'Deixa no Ar: +1 Urgência e a próxima carta faz Elo (Golpe custa 0)');
t = mesa(['carta_na_manga']); joga(t.P, 0, t.z); ok(t.z.prog.C + t.z.prog.U === 2 && (t.P.esgotadas || []).some(c => c.id === 'carta_na_manga'), 'Carta na Manga: +2 ícones e se esgota');
t = mesa(['empurrao']); const gE = t.P.rodadaF.guarda || 0; joga(t.P, 0, t.z); ok((t.P.rodadaF.guarda || 0) === gE + 1 && t.z.prog.E >= 1, 'Empurrão: Espada +1 e 1 de Guarda');
t = mesa(['provocacao']); t.z.caminho = 'P'; t.z.prog = { E: 0, C: 2, V: 0, U: 0 }; r = joga(t.P, 0, t.z); ok(r.modo === 'ameaca' && t.z.prog.U === 4, 'Provocação: ameaça com +2 Urgência a mais (U ' + t.z.prog.U + ')');
console.log(erros ? `ETAPA 3: ${erros} falha(s)` : 'ETAPA 3: as 17 cartas OK'); process.exit(erros ? 1 : 0);
