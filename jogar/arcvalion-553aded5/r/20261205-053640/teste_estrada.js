// TESTE: o turno do jogador nunca começa com a estrada vazia (defeito achado pelo autor, 05/12/2026). Rode: node teste_estrada.js
global.window = global; require('./dados_kit.js'); require('./motor_mesa.js'); const M = global.MESA;
let erros = 0; const ok = (c, t) => { if (!c) { erros++; console.log('FALHOU:', t); } };
const limpa = P => { for (const e of ['campo', 'muralha', 'portao']) P.estrada[e] = null; P.dist.forEach(d => { d.acamp = []; }); };
// 1) estrada vazia, ainda há ondas e cartas: um Vulto aparece no começo do turno
for (let s = 1; s <= 20; s++) {
  const P = M.novaPartida({ ritmo: true, seed: s, estilo: 'dados', nivel: 'normal', encontro: { ondas: 6 } }); M.comecarTurnoDireto(P);
  limpa(P); P.invasaoDesc.push(...P.invasao.splice(0)); P.pularExplorar = 1;   // a Invasão deste turno não traz ninguém
  M.fimDoTurno(P);
  ok(P.fim || M.vultosNaMesa(P).length > 0, `semente ${s}: começou o turno sem nenhum Vulto (ondas restantes ${P.ondasRest})`);
}
// 2) estrada vazia e o monte acabou: a luta segue (vitória sem chefe), não trava
{ const P = M.novaPartida({ ritmo: true, seed: 3, estilo: 'dados', nivel: 'normal', encontro: { ondas: 6 } }); M.comecarTurnoDireto(P);
  limpa(P); P.brumas = []; P.descarte = []; P.mao = []; P.pularExplorar = 1; M.fimDoTurno(P);
  ok(P.fim === 'vitoria' || M.vultosNaMesa(P).length > 0, 'sem cartas para virar Vulto: a luta termina em vitória (' + P.fim + ')'); }
// 3) com chefe: estrada vazia e sem ondas, o chefe entra
{ const P = M.novaPartida({ ritmo: true, seed: 5, estilo: 'dados', nivel: 'normal', encontro: { ondas: 2, chefe: { nome: 'Teste', id: 'teste', vida: 20, atk: 2 } } }); M.comecarTurnoDireto(P);
  limpa(P); P.rei = null; P.ondasRest = 0; P.brumas = []; P.descarte = []; P.mao = []; M.fimDoTurno(P);
  ok(P.fim || P.rei || M.vultosNaMesa(P).length > 0, 'com chefe: estrada vazia e sem ondas, o chefe entra'); }
console.log(erros ? `ESTRADA: ${erros} falha(s)` : 'ESTRADA: o turno nunca começa vazio'); process.exit(erros ? 1 : 0);
