// TESTE da Rendição pelo medo (motor_mesa.js, RENDICAO; pedido do autor, 05/12/2026). Rode: node teste_rendicao.js
global.window = global; require('./dados_kit.js'); require('./motor_mesa.js'); const M = global.MESA;
let erros = 0; const ok = (c, t) => { if (!c) { erros++; console.log('FALHOU:', t); } };
function mesa(mao) { const P = M.treino(); M.treinoFase(P, 2); P.acoes = 12; P.dadosFixos = Array(80).fill(1); P.mao = mao.map((id, i) => ({ uid: 9100 + i, id, mel: { sup: null, inf: null } })); const z = M.vultosNaMesa(P).find(q => M.palV(q.v)).v; z.vidaBase = 80; z.palBase = { C: 5, V: 5, U: 5 }; z.caminho = 'P'; z.prog = { E: 0, C: 2, V: 0, U: 0 }; return { P, z }; }
const joga = (P, k, z) => M.tentar(P, { uid: 9100 + k, alvo: z.uid, reforcos: [] });
let t, r;
// a chance aparece na prévia e cresce com Ameaças seguidas
t = mesa(['golpe_de_guarda', 'golpe_de_guarda', 'golpe_de_guarda', 'golpe_de_guarda']); t.P.rendFixo = 99;
const ch = []; for (let k = 0; k < 4; k++) { ch.push(M.previa(t.P, 9100 + k, t.z.uid).rend); joga(t.P, k, t.z); }
ok(ch[0] === 3 && ch[1] >= 6 && ch[2] >= 9 && ch[3] <= M.RENDICAO.teto + M.RENDICAO.urgenciaCheia, 'chance por Ameaça seguida: ' + ch.join(', '));
ok(!M.vultosNaMesa(t.P).every(q => q.v !== t.z) || t.z.rendeu !== true, 'com o sorteio alto, ninguém se rende');
// sorteio abaixo da chance: rende e vira Aliado
t = mesa(['golpe_de_guarda']); t.P.rendFixo = 0; const al0 = t.P.aliados || 0; r = joga(t.P, 0, t.z);
ok(r.venceu && t.z.rendeu && (t.P.aliados || 0) === al0 + 1, 'Rendição: conta como convencido (Aliado ' + al0 + ' → ' + t.P.aliados + ')');
ok(r.passos.some(p => p.rend), 'e avisa "Rendição pelo medo"');
// sorteio em cima da chance: não rende
t = mesa(['golpe_de_guarda']); t.P.rendFixo = 3; r = joga(t.P, 0, t.z); ok(!r.venceu, 'sorteio 3 com chance 3%: não rende');
// chefe: um terço, até 5%; Rei-Cinza e Koschei nunca
const z = { prog: { U: 0 } }, need = { U: 5 };
ok(M.chanceRendicao({ rei: { efeito: 'meio_dia' } }, z, need, 3, true) === 3 && M.chanceRendicao({ rei: { efeito: 'meio_dia' } }, z, need, 9, true) <= 4, 'chefe: um terço da chance, até 4%');
ok(M.chanceRendicao({ rei: { efeito: 'rei_fases' } }, z, need, 3, true) === 0 && M.chanceRendicao({ rei: { efeito: 'ovo' } }, z, need, 3, true) === 0, 'Rei-Cinza e Koschei não se rendem');
console.log(erros ? `RENDIÇÃO: ${erros} falha(s)` : 'RENDIÇÃO PELO MEDO: chance, vitória e chefes OK'); process.exit(erros ? 1 : 0);
