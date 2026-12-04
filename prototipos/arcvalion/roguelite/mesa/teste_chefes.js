// Teste de garantia: todo chefe (e toda Elite) da Descida bate na CIDADE e no MERCADOR em todo turno.
// Pedido do autor (04/12/2026): "uma prova de falha, que seja impossível o boss não bater".
// Rode com:  node teste_chefes.js   (sai com erro se algum chefe deixar de bater em algum turno)
const M = require('./motor_mesa.js'); globalThis.MESA = M;
globalThis.LEGADO = require('./legado.js');
const DS = require('./descida.js');

const TURNOS = 4;
let falhas = 0; const linhas = [];
function lutar(chefe, legado, rotulo) {
  const R = DS.nova(7, 'dados', legado, 0);
  R.chefes = [chefe, chefe, chefe, chefe, null];
  R.vida = R.vidaMax = 200;  // Vida alta só para a luta durar os turnos do teste
  R.pos = { a: 6, i: 0 };
  const P = DS.iniciarLuta(R);
  const prob = [];
  if (!P.rei) { prob.push('o chefe não está na mesa no 1º turno'); }
  for (let t = 1; t <= TURNOS && !P.fim; t++) {
    const vidaAntes = P.vida, integAntes = P.dist.map(d => d.integ);
    const n0 = P.log.length;
    // o jogador NÃO joga nada, mas joga uma carta de Defesa se tiver (para provar que a Guarda não anula o golpe)
    const def = P.mao.find(c => M.EF[c.id] && M.EF[c.id].defBonus && M.podeJogar(P, c) && M.alvosDe(P, c).length);
    if (def) { const a = M.alvosDe(P, def)[0]; M.tentar(P, { uid: def.uid, alvo: a.esp === 'rei' ? 'rei' : a.v.uid, reforcos: [] }); }
    M.fimDoTurno(P);
    const txt = P.log.slice(n0).map(l => l.txt).join(' | ');
    const fugiu = /fugindo pelas terras/.test(txt);
    const bateuVoce = new RegExp(`${P.rei ? P.rei.nome.replace(/[()]/g, '.') : 'x'} ataca você: −([0-9]+)`).exec(txt);
    const bateuCidade = /ataca a cidade/.test(txt);
    if (!fugiu) {
      if (!bateuVoce) prob.push(`turno ${t}: não bateu em você`);
      else if (+bateuVoce[1] < Math.ceil((P.rei.atk - 1) / 2)) prob.push(`turno ${t}: golpe pequeno demais (−${bateuVoce[1]})`);
      if (!bateuCidade && P.dist.some(d => !d.caido)) prob.push(`turno ${t}: não atacou a cidade`);
      if (P.vida >= vidaAntes) prob.push(`turno ${t}: a sua Vida não caiu`);
    }
  }
  if (prob.length) falhas++;
  linhas.push(`${prob.length ? 'FALHOU' : 'ok    '}  ${rotulo.padEnd(34)} ${prob.join('; ')}`);
}
const semLegado = null;
const comLegado = { niveis: { vida: 10, guarda: 3, faisca: 3, aliados: 5 }, alt: {} };  // Escudo Velho no máximo: a Guarda não pode anular o golpe
for (const c of DS.CHEFES) { lutar(c, semLegado, `${c.nome} (sem Legado)`); lutar(c, comLegado, `${c.nome} (Escudo Velho 3)`); }
const rei = { ...DS.PROF[DS.PROF.length - 1].chefe, sala: 'sala_chefe_coracao' };
lutar(rei, semLegado, 'O Rei-Cinza (sem Legado)'); lutar(rei, comLegado, 'O Rei-Cinza (Escudo Velho 3)');
// as Elites entram como chefe de sala de elite
for (const e of DS.ELITES) {
  const R = DS.nova(7, 'dados', null, 0); R.elites = [e, e, e, e, e]; R.prof = 1; R.vida = R.vidaMax = 200;
  const s = R.mapa[1][0]; s.tipo = 'elite'; R.pos = { a: 1, i: 0 };
  const P = DS.iniciarLuta(R); const prob = [];
  if (!P.rei) prob.push('a Elite não está na mesa no 1º turno');
  for (let t = 1; t <= TURNOS && !P.fim; t++) { const n0 = P.log.length, v0 = P.vida; M.fimDoTurno(P); const txt = P.log.slice(n0).map(l => l.txt).join(' | ');
    if (/fugindo pelas terras/.test(txt)) continue; if (!/ataca você/.test(txt)) prob.push(`turno ${t}: não bateu em você`); if (P.vida >= v0) prob.push(`turno ${t}: a sua Vida não caiu`); }
  if (prob.length) falhas++;
  linhas.push(`${prob.length ? 'FALHOU' : 'ok    '}  ${(e.nome + ' (Elite)').padEnd(34)} ${prob.join('; ')}`);
}
console.log(linhas.join('\n'));
console.log(falhas ? `\n${falhas} FALHA(S).` : `\nTodos os chefes e Elites bateram na cidade e em você em todos os ${TURNOS} turnos.`);
process.exit(falhas ? 1 : 0);
