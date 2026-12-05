// TESTE DO TREINO (tutorial jogável): joga o roteiro do Corvo no motor e confere cada lição.
// Rode: node teste_treino.js   (sai com código 1 se o roteiro quebrar)
global.window = global; require('./dados_kit.js'); require('./motor_mesa.js'); const M = global.MESA;
const P = M.treino(); let erros = 0; const ok = (c, t) => { if (!c) { erros++; console.log('FALHOU:', t); } };
const joga = (id, nome) => { const c = P.mao.find(x => x.id === id); ok(!!c, 'carta na mão: ' + id); if (!c) return {};
  const al = nome === 'rei' ? 'rei' : (M.vultosNaMesa(P).find(x => x.v.nome === nome) || { v: {} }).v.uid;
  const antes = { custo: M.custoDe(P, c), elo: M.eloDe(P, c), deg: M.degrauDe(P, c), vida: P.vida, acoes: P.acoes }; const r = M.tentar(P, { uid: c.uid, alvo: al, reforcos: [] }); ok(!!r, 'jogada aceita: ' + id + ' em ' + nome); return { ...antes, r: r || {} }; };
const tem = nome => M.vultosNaMesa(P).some(x => x.v.nome === nome);
// Lição 1: Espada, revide, Elo, Combo, Escada, Embalo
ok(P.acoes === 3 && P.vida === 20 && P.mao.length === 3, 'começo: 3 de energia, 20 de Vida, 3 cartas');
let j = joga('golpe_de_guarda', 'Sombra do Medo'); ok(j.custo === 1 && !j.r.venceu && P.rodadaF.feridos.size === 1, 'Golpe fere a Sombra e ela marca o revide');
j = joga('carrocas_em_barricada', 'Sombra do Medo'); ok(j.custo === 0 && j.elo === 'E' && j.r.venceu && P.rodadaF.guarda === 2, 'Carroças: Elo (custo 0), vence e dá Guarda 2');
ok(P.mao.some(c => c.id === 'golpe_de_guarda_2'), 'a carta da Sombra vem para a mão');
j = joga('investida', 'Lobo da Fumaça'); ok(j.custo === 1 && j.elo === 'E' && j.deg === 1 && j.r.venceu, 'Investida: Elo + Escada, vence o Lobo');
ok(P.acoes === 2 && !M.vultosNaMesa(P).length && !P.fim, 'Embalo deu +1 de energia; estrada limpa; a luta não acaba sozinha');
M.fimDoTurno(P); ok(P.rodada === 2 && !P.fim, 'turno 2');
// Lição 2: Palavra
M.treinoFase(P, 2); ok(tem('Arauto do Rei-Cinza') && P.acoes === 3, 'chega o Arauto');
j = joga('o_espelho_do_amanha', 'Arauto do Rei-Cinza'); const a = M.vultosNaMesa(P)[0].v; ok(a.prog.U === 2 && a.prog.C === 1 && a.prog.V === 0 && !j.r.venceu, 'Espelho: Urgência cheia, 1 de Confiança do dado');
j = joga('proposta_selada', 'Arauto do Rei-Cinza'); ok(j.custo === 2 && j.deg === 1 && j.r.venceu && P.aliados === 1, 'Proposta: Escada na Palavra, convence, +1 Aliado');
// Lição de misturar: Confundir e Ameaçar
M.treinoFase(P, 5); ok(P.acoes === 3 && tem('Saqueador de Celeiro') && tem('Desertor Assustado'), 'misturar: um ferido e um que já ouvia');
const vS = M.vultosNaMesa(P).find(x => x.v.nome === 'Saqueador de Celeiro').v, vD = M.vultosNaMesa(P).find(x => x.v.nome === 'Desertor Assustado').v;
j = joga('palavra_mansa', 'Saqueador de Celeiro'); ok(j.r.modo === 'confunde' && vS.confuso === 2 && vS.prog.E === 4, 'Palavra Mansa confunde: Confuso +2 e o dano fica');
j = joga('golpe_de_guarda', 'Saqueador de Celeiro'); ok(j.r.venceu && !tem('Saqueador de Celeiro'), 'Golpe com o bônus do Confuso derruba o Saqueador');
j = joga('carrocas_em_barricada', 'Desertor Assustado'); ok(j.custo === 0 && j.r.modo === 'ameaca' && vD.prog.U === 2 && vD.prog.C === 1 && vD.prog.E === 0, 'Carroças ameaça: Urgência cheia, −1 Confiança, sem dano');
// "Sozinho" (fim do treino básico): um Vulto e uma Pessoa, cartas do baralho inicial
M.treinoFase(P, 6); ok(P.acoes === 3 && P.mao.length === 5 && tem('Lobo da Fumaça') && tem('Arauto do Rei-Cinza') && !P.fim, 'sozinho: Lobo no Portão, Arauto na Muralha, 5 cartas, 3 de energia');
{ const Q = M.treino(); M.treinoFase(Q, 6); for (let t = 0; t < 8 && M.vultosNaMesa(Q).length && !Q.fim; t++) { for (let k = 0; k < 9; k++) { const c = Q.mao.find(x => M.podeJogar(Q, x) && M.alvosDe(Q, x).length); if (!c) break; const al = M.alvosDe(Q, c)[0]; M.tentar(Q, { uid: c.uid, alvo: al.v.uid, reforcos: [] }); if (!M.vultosNaMesa(Q).length) break; } if (M.vultosNaMesa(Q).length && !Q.fim) M.fimDoTurno(Q); }
  ok(!M.vultosNaMesa(Q).length && Q.fim !== 'derrota' && Q.vida > 0, 'sozinho: jogando qualquer carta que der, a estrada fica limpa sem cair (Vida ' + Q.vida + ')'); }
// Lição 3: o chefe
M.treinoFase(P, 3); ok(P.rei && P.rei.vida === 30 && !M.guardaAberta(P) && P.acoes === 3, 'o chefe entra com a guarda fechada');
j = joga('bolsa_de_viagem', 'Sentinela de Cinza'); ok(j.custo === 0 && j.r.venceu && M.guardaAberta(P), 'Bolsa abre a guarda');
j = joga('golpe_de_guarda', 'rei'); ok(j.custo === 0 && j.deg === 1 && P.vida === j.vida - 1 && j.r.passos.some(p => p.t === 'revide'), 'Golpe no chefe: de graça, com Escada, e ele revida na hora');
j = joga('carrocas_em_barricada', 'rei'); ok(j.custo === 0 && j.deg === 1 && j.r.passos.some(p => p.t === 'revide'), 'Carroças no chefe: mantém o degrau; revide');
j = joga('investida', 'rei'); ok(j.custo === 1 && j.deg === 2 && P.rodadaF.corrente && j.r.passos.some(p => p.t === 'revide'), 'Investida: 3º Elo fecha a Corrente; revide');
ok(P.rei && P.rei.vida - P.rei.prog.E > 0 && !P.fim, 'o chefe continua de pé no turno guiado');
const v0 = P.vida, pas = M.fimDoTurno(P); ok(pas.some(p => p.t === 'chefe') && pas.some(p => p.t === 'devastar') && P.vida < v0, 'fim do turno: o chefe bate em você e na cidade');
// Prova final
M.treinoFase(P, 4); ok(P.vida === P.vidaMax && P.mao.length === 5, 'prova final: Vida cheia e 5 cartas');
for (let t = 0; t < 6 && !P.fim; t++) { for (let k = 0; k < 9 && !P.fim; k++) { const c = P.mao.find(x => M.podeJogar(P, x) && M.alvosDe(P, x).length); if (!c) break; const al = M.alvosDe(P, c)[0]; M.tentar(P, { uid: c.uid, alvo: al.esp === 'rei' ? 'rei' : al.v.uid, reforcos: [] }); } if (!P.fim) M.fimDoTurno(P); }
ok(P.fim === 'vitoria', 'a prova final termina em vitória jogando qualquer carta que der');
console.log(erros ? `TREINO: ${erros} falha(s)` : 'TREINO: roteiro inteiro OK'); process.exit(erros ? 1 : 0);
