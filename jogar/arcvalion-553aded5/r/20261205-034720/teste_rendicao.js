// TESTE da Rendição pelo medo (motor_mesa.js, RENDICAO; pedido do autor, 05/12/2026). Rode: node teste_rendicao.js
global.window = global; require('./dados_kit.js'); require('./motor_mesa.js'); const M = global.MESA;
let erros = 0; const ok = (c, t) => { if (!c) { erros++; console.log('FALHOU:', t); } };
function mesa(mao) { const P = M.treino(); M.treinoFase(P, 2); P.acoes = 12; P.dadosFixos = Array(80).fill(1); P.mao = mao.map((id, i) => ({ uid: 9100 + i, id, mel: { sup: null, inf: null } })); const z = M.vultosNaMesa(P).find(q => M.palV(q.v)).v; z.vidaBase = 80; z.palBase = { C: 5, V: 5, U: 5 }; z.caminho = 'P'; z.prog = { E: 0, C: 2, V: 0, U: 0 }; return { P, z }; }
const joga = (P, k, z) => M.tentar(P, { uid: 9100 + k, alvo: z.uid, reforcos: [] });
let t, r;
// a chance aparece na prévia: 20% em todo Vulto
t = mesa(['golpe_de_guarda', 'golpe_de_guarda']); t.P.rendFixo = 99;
const ch = []; for (let k = 0; k < 2; k++) { ch.push(M.previa(t.P, 9100 + k, t.z.uid).rend); joga(t.P, k, t.z); }
ok(ch.every(c => c === 20), 'chance de 20% em cada Ameaça: ' + ch.join(', '));
// sorteio abaixo da chance: rende e vira Aliado
t = mesa(['golpe_de_guarda']); t.P.rendFixo = 0; const al0 = t.P.aliados || 0; r = joga(t.P, 0, t.z);
ok(r.venceu && t.z.rendeu && (t.P.aliados || 0) === al0 + 1, 'Rendição: conta como convencido (Aliado ' + al0 + ' → ' + t.P.aliados + ')');
ok(r.passos.some(p => p.rend), 'e avisa "Rendição pelo medo"');
// sorteio em cima da chance: não rende
t = mesa(['golpe_de_guarda']); t.P.rendFixo = 20; r = joga(t.P, 0, t.z); ok(!r.venceu, 'sorteio 20 com chance 20%: não rende');
// chefe: nunca se rende
ok(M.chanceRendicao({ rei: { efeito: 'meio_dia' } }, { prog: { U: 0 } }, { U: 5 }, 3, true) === 0, 'chefes não se rendem');
console.log(erros ? `RENDIÇÃO: ${erros} falha(s)` : 'RENDIÇÃO PELO MEDO: chance, vitória e chefes OK'); process.exit(erros ? 1 : 0);
