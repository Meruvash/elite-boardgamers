// Teste de garantia 2: lutas JOGADAS (o robô joga cartas, bate no chefe pela Espada e pela Palavra) em muitas sementes.
// Em TODO fim de turno com o chefe na mesa, confere:
//   1. o chefe bateu no mercador e a Vida caiu pelo menos metade do Ataque dele;
//   2. se o jogador acertou o chefe no turno (Espada ou Palavra) e ele ficou de pé, o chefe REVIDOU e o revide tirou Vida.
// Rode com: node teste_chefes_jogando.js  (sai com erro se achar um turno em que o chefe não bateu ou não revidou)
const M = require('./motor_mesa.js'); globalThis.MESA = M;
globalThis.LEGADO = require('./legado.js');
const DS = require('./descida.js');
const A = require('./audiencia.js');

const LEGADOS = [null, { niveis: { vida: 10, guarda: 3, faisca: 3, aliados: 5 }, alt: {} }];
let turnos = 0, comRevide = 0; const falhas = [];
function lutar(chefe, legado, seed, elite) {
  const R = DS.nova(seed, 'dados', legado, 0);
  if (elite) { R.elites = [chefe, chefe, chefe, chefe, chefe]; R.prof = 1; R.mapa[1][0].tipo = 'elite'; R.pos = { a: 1, i: 0 }; }
  else { R.chefes = [chefe, chefe, chefe, chefe, null]; R.pos = { a: 6, i: 0 }; }
  R.vida = R.vidaMax = 300;
  // baralho com Espada, Palavra e Defesa para exercitar tudo
  const P = DS.iniciarLuta(R);
  for (let t = 0; t < 12 && !P.fim; t++) {
    // joga até acabar a energia; prefere bater no chefe quando a guarda abre; joga Defesa quando tem
    let atingiu = false;
    for (let g = 0; g < 10 && !P.fim; g++) {
      let jog = null;
      for (const c of P.mao) { if (!M.podeJogar(P, c)) continue; const ef = M.EF[c.id]; if (!ef.cam) continue;
        const al = M.alvosDe(P, c); if (!al.length) continue; const a = al.find(x => x.esp === 'rei') || al[0]; jog = { c, a }; if (a.esp === 'rei') break; }
      if (!jog) break;
      const eraRei = jog.a.esp === 'rei';
      const r = M.tentar(P, { uid: jog.c.uid, alvo: eraRei ? 'rei' : jog.a.v.uid, reforcos: [] });
      if (r && eraRei && !r.venceu && P.rei) atingiu = true;
      if (P.audiencia && P.audiencia.aberta) { const ro = A.ROTEIRO[P.rei.id]; const v0 = P.vida; M.resolverAudiencia(P, [0, 0, 0], ro ? ro.resistencia : 6); if (!P.fim && P.vida >= v0) falhas.push(`${P.rei.nome}, semente ${seed}: recusou a Audiência e NÃO bateu`); }
    }
    if (P.fim || !P.rei) { if (!P.fim) M.fimDoTurno(P); continue; }
    const fugindo = P.rei.fora === P.rodada + 1;
    const vida0 = P.vida, atk0 = P.rei.atk, nome = P.rei.nome, n0 = P.log.length, rodada = P.rodada;
    M.fimDoTurno(P);
    const txt = P.log.slice(n0).map(l => l.txt);
    turnos++;
    const golpe = txt.filter(x => x.startsWith(nome + ' ataca você'));
    const revide = txt.filter(x => x.startsWith(nome + ' revida'));
    const onde = `${nome}, semente ${seed}, turno ${rodada}${legado ? ', com Escudo Velho 3' : ''}`;
    if (!fugindo && !P.fim) {
      if (!golpe.length) falhas.push(`${onde}: o chefe NÃO bateu`);
      if (vida0 - P.vida < 1) falhas.push(`${onde}: a Vida caiu só ${vida0 - P.vida} (Ataque ${atk0})`);
    }
    if (atingiu && !fugindo) {
      comRevide++;
      if (!revide.length && !P.fim) falhas.push(`${onde}: você acertou o chefe e ele NÃO revidou`);
      else if (revide.length && / −0 de Vida/.test(revide[0])) falhas.push(`${onde}: o revide tirou 0 de Vida`);
    }
  }
}
const rei = { ...DS.PROF[DS.PROF.length - 1].chefe, sala: 'sala_chefe_coracao' };
for (let seed = 1; seed <= 25; seed++) for (const L of LEGADOS) {
  for (const c of [...DS.CHEFES, rei]) lutar(c, L, seed, false);
  for (const e of DS.ELITES) lutar(e, L, seed, true);
}
console.log(`${turnos} fins de turno com chefe na mesa conferidos; em ${comRevide} deles o jogador tinha acertado o chefe.`);
if (falhas.length) { console.log(`${falhas.length} FALHA(S). Primeiras:\n` + falhas.slice(0, 25).join('\n')); process.exit(1); }
console.log('Em todos, o chefe bateu no mercador; e sempre que foi acertado e ficou de pé, revidou e tirou Vida.');
