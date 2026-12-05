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

// ---------- Misturar os caminhos: Confundir e Ameaçar (pedido do autor, 04/12/2026) ----------
{ const mesa0 = mesa; const mesa2 = mao => { const Q = mesa0(mao); M.treinoFase(Q, 2); Q.dadosFixos = []; Q.acoes = 9; Q.mao = mao.map(([id, esp], i) => ({ uid: 9100 + i, id, mel: { sup: esp || null, inf: null } })); return Q; };
  // Palavra em Vulto ferido: não zera o dano, deixa Confuso; a próxima Espada gasta o bônus
  P = mesa2([['golpe_de_guarda', null], ['palavra_mansa', null], ['golpe_de_guarda', null]]); const ix = M.vultosNaMesa(P).findIndex(q => M.palV(q.v)), v = M.vultosNaMesa(P)[ix].v; v.vidaBase = 40; P.dadosFixos = Array(60).fill(1);
  joga(P, 0, ix); const d0 = v.prog.E; ok(d0 > 0 && v.caminho === 'E', 'Espada fere a Pessoa');
  const pv = M.previa(P, 9101, v.uid); ok(pv && pv.mist === 'confunde', 'a prévia avisa que a Palavra vai confundir');
  x = joga(P, 1, ix); ok(v.prog.E === d0 && v.caminho === 'E' && v.confuso >= 1, 'Confundir: o dano fica e o Vulto fica Confuso (' + v.confuso + ')'); ok(x.r.modo === 'confunde' && !x.r.venceu, 'Confundir não vence nem pune');
  const cf = v.confuso, semBonus = M.previa(P, 9102, v.uid).min - cf; x = joga(P, 2, ix); ok(v.confuso === 0 && x.r.passos.some(q => /está confuso: \+/.test(q.txt || '')) && v.prog.E >= d0 + semBonus + cf, 'a próxima Espada ganha +' + cf + ' e a confusão acaba (dano ' + d0 + '→' + v.prog.E + ')');
  // Espada em Vulto sendo convencido: não zera a Palavra, +Urgência e −1 Confiança, sem dano
  P = mesa2([['palavra_mansa', null], ['proposta_selada', null], ['golpe_de_guarda', null]]); const i2 = M.vultosNaMesa(P).findIndex(q => M.palV(q.v)), w = M.vultosNaMesa(P)[i2].v; w.palBase = { C: 4, V: 4, U: 6 }; P.dadosFixos = Array(60).fill(9);
  joga(P, 0, i2); joga(P, 1, i2); const a = { ...w.prog }; ok(w.caminho === 'P' && a.C > 0, 'a Palavra avança (Confiança ' + a.C + ')');
  const pv2 = M.previa(P, 9102, w.uid); ok(pv2 && pv2.mist === 'ameaca' && pv2.uMin >= 1, 'a prévia avisa que a Espada vai ameaçar');
  x = joga(P, 2, i2); ok(x.r.modo === 'ameaca' && w.caminho === 'P' && w.prog.E === 0, 'Ameaçar: fica na Palavra e não fere'); ok(w.prog.U > a.U && w.prog.C === a.C - 1 && w.prog.V === a.V, `Ameaçar: Urgência ${a.U}→${w.prog.U}, Confiança ${a.C}→${w.prog.C}`);
  // SEQUÊNCIA de Confundir: cada Confundir seguido soma +1 a mais; gastar 3 ou mais deixa Atordoado
  P = mesa2([['palavra_mansa', null], ['palavra_mansa', null], ['palavra_mansa', null], ['golpe_de_guarda', null]]); { const k = M.vultosNaMesa(P).findIndex(q => M.palV(q.v)), z = M.vultosNaMesa(P)[k].v; z.vidaBase = 60; z.caminho = 'E'; z.prog.E = 3; P.dadosFixos = Array(60).fill(1);
    joga(P, 0, k); const c1 = z.confuso; joga(P, 1, k); const c2 = z.confuso; joga(P, 2, k); const c3 = z.confuso; ok(c2 - c1 > c1 && c3 - c2 > c2 - c1, `Confundir em sequência cresce cada vez mais: ${c1}, ${c2}, ${c3}`); ok(c3 >= M.MISTURA.atordoado, 'três Confundir passam do Atordoado (' + c3 + ')');
    const en = P.acoes, cu = M.custoDe(P, P.mao.find(q => q.uid === 9103)); x = joga(P, 3, k); ok(z.confuso === 0 && P.acoes === en - cu, 'Atordoado não dá mais energia (estado único, 05/12/2026)'); ok((!P.rodadaF.feridos || !P.rodadaF.feridos.has(z.uid)) && P.rodadaF.naoDevasta.has(z.uid), 'Atordoado: ele não revida e não ataca neste turno'); }
  // SEQUÊNCIA de Ameaçar: só a 1ª custa Confiança; da 2ª em diante a Urgência que sobra vira Valor; a 3ª deixa Atordoado
  P = mesa2([['palavra_mansa', null], ['golpe_de_guarda', null], ['golpe_de_guarda', null], ['golpe_de_guarda', null]]); { const k = M.vultosNaMesa(P).findIndex(q => M.palV(q.v)), z = M.vultosNaMesa(P)[k].v; z.palBase = { C: 3, V: 4, U: 2 }; z.caminho = 'P'; z.prog = { E: 0, C: 3, V: 0, U: 1 }; P.dadosFixos = Array(60).fill(1);
    joga(P, 1, k); ok(z.prog.C === 2 && z.prog.U === 2 && z.prog.V === 0, 'a 1ª Ameaça custa 1 de Confiança e a sobra não vira Valor'); joga(P, 2, k); ok(z.prog.C === 2 && z.prog.V > 0, 'a 2ª Ameaça não custa Confiança e a Urgência que sobra vira Valor (' + z.prog.V + ')');
    x = joga(P, 3, k); ok(x.r.venceu || P.rodadaF.naoDevasta.has(z.uid), 'a 3ª Ameaça deixa Atordoado (ou já convenceu)'); }
  // CHEFES (05/12/2026): batalha ou Audiência. A carta do outro tipo só confunde ou ameaça; 4 seguidas trocam o modo. Koschei: os dois juntos.
  { const acha = id => { for (let pf = 0; pf < DS.PROF.length; pf++) for (let sd = 1; sd < 400; sd++) { const Q = DS.nova(sd * 31, 'dados', null, 0); Q.prof = pf; if (DS.chefeDe(Q).id === id) return DS.chefeDe(Q); } };
    const arma = (id, mao) => { const ch = acha(id); const Q = mesa(mao.map(c => [c, null]), true); Q.rei = { ...Q.rei, id: ch.id, nome: ch.nome, efeito: ch.efeito, pal: { C: 6, V: 6, U: 6 }, vida: 90, ovo: false, prog: { E: 0, C: 0, V: 0, U: 0 }, caminho: null }; Q.encontro = { ...Q.encontro, audiencia: true }; Q.dadosFixos = Array(200).fill(9); Q.vida = Q.vidaMax = 200; Q.acoes = 60; return Q; };
    let Q = arma('barqueiro', ['golpe_de_guarda', 'palavra_mansa', 'golpe_de_guarda', 'palavra_mansa', 'palavra_mansa', 'palavra_mansa', 'palavra_mansa', 'palavra_mansa', 'golpe_de_guarda', 'golpe_de_guarda', 'golpe_de_guarda', 'golpe_de_guarda', 'golpe_de_guarda']);
    joga(Q, 0, 'rei'); const e0 = Q.rei.prog.E; ok(e0 > 0 && Q.rei.caminho === 'E', 'chefe: a primeira carta (Espada) escolhe a batalha');
    ok(M.previa(Q, 9101, 'rei').mist === 'confunde' && M.previa(Q, 9101, 'rei').troca.join('/') === '1/4', 'chefe: a prévia avisa Confunde e a troca 1/4');
    x = joga(Q, 1, 'rei'); ok(x.r.modo === 'confunde' && Q.rei.confuso >= 1 && Q.rei.prog.E === e0 && Q.rei.prog.C + Q.rei.prog.U + Q.rei.prog.V === 0 && Q.rei.troca === 1, 'chefe em batalha: a Palavra só confunde, não avança a Audiência (troca 1 de 4)');
    const cf = Q.rei.confuso; x = joga(Q, 2, 'rei'); ok(Q.rei.prog.E > e0 + cf && Q.rei.confuso === 0 && Q.rei.troca === 0, 'chefe: a Espada gasta o Confuso e zera a contagem da troca'); const e1 = Q.rei.prog.E;
    for (const k of [3, 4, 5]) joga(Q, k, 'rei'); ok(Q.rei.caminho === 'E' && Q.rei.troca === 3, 'chefe: 3 Palavras seguidas ainda não trocam'); x = joga(Q, 6, 'rei'); ok(Q.rei.caminho === 'P' && Q.rei.troca === 0 && Q.rei.confuso === 0 && x.r.passos.some(q => /aceita conversar/.test(q.txt || '')), 'chefe: a 4ª Palavra seguida troca a batalha pela Audiência');
    x = joga(Q, 7, 'rei'); ok(!x.r.modo && Q.rei.prog.C + Q.rei.prog.U > 0 && Q.rei.prog.E === e1, 'chefe em Audiência: a Palavra avança e o dano fica guardado'); const u0 = Q.rei.prog.U;
    x = joga(Q, 8, 'rei'); ok(x.r.modo === 'ameaca' && Q.rei.prog.E === e1 && Q.rei.prog.U >= u0 && Q.rei.troca === 1, 'chefe em Audiência: a Espada só ameaça, não fere (troca 1 de 4)');
    for (const k of [9, 10, 11]) joga(Q, k, 'rei'); ok(Q.rei.caminho === 'E' && x.r, 'chefe: 4 Espadas seguidas voltam à batalha'); x = joga(Q, 12, 'rei'); ok(!x.r.modo && Q.rei.prog.E > e1, 'de volta à batalha, a Espada fere');
    Q = arma('koschei', ['golpe_de_guarda', 'palavra_mansa', 'golpe_de_guarda']); joga(Q, 0, 'rei'); const k0 = Q.rei.prog.E; x = joga(Q, 1, 'rei'); ok(!x.r.modo && Q.rei.prog.E === k0 && Q.rei.prog.C + Q.rei.prog.U > 0 && !Q.rei.confuso, 'Koschei: a Palavra avança e o dano fica; ele não se confunde'); x = joga(Q, 2, 'rei'); ok(!x.r.modo && Q.rei.prog.E > k0, 'Koschei: a Espada fere mesmo com a conversa andando'); }
  // Vulto sem progresso nenhum: a carta só troca o caminho, como sempre
  P = mesa([['golpe_de_guarda', null]]); ok(!M.misturaDe(M.vultosNaMesa(P)[0].v, 'E', false), 'sem progresso, não há mistura'); }

// ---------- Preceitos que mudam como a carta joga (Etapa 1) ----------
{ const m2 = mao => { const Q = mesa(mao.map(([id]) => [id, null])); M.treinoFase(Q, 2); Q.acoes = 9; Q.dadosFixos = Array(60).fill(1);
    Q.mao = mao.map(([id, sup, inf], i) => ({ uid: 9100 + i, id, mel: { sup: sup || null, inf: inf || null } })); const k = M.vultosNaMesa(Q).findIndex(q => M.palV(q.v)), z = M.vultosNaMesa(Q)[k].v; z.vidaBase = 60; z.palBase = { C: 3, V: 3, U: 3 }; return { Q, k, z }; };
  let t = m2([['proposta_selada', null, 'a_porta_aberta']]); P = t.Q; const pv0 = M.previa(P, 9100, t.z.uid).dados; t.z.avancos = 1; ok(pv0 === M.previa(P, 9100, t.z.uid).dados + 1, 'A Porta Aberta: +1 dado na primeira carta no alvo');
  t = m2([['proposta_selada', null, 'o_sinal_verde']]); P = t.Q; joga(P, 0, t.k); ok(t.z.prog.V > 0 && t.z.prog.U < 3, 'O Sinal Verde: o Valor conta sem a Urgência cheia (V ' + t.z.prog.V + ')');
  t = m2([['o_espelho_do_amanha', null, 'a_sombra_do_vizinho']]); P = t.Q; t.z.prog.U = 2; t.z.caminho = 'P'; joga(P, 0, t.k); ok(t.z.prog.U === 3 && t.z.prog.V >= 2, 'A Sombra do Vizinho: a Urgência que sobra vira Valor (V ' + t.z.prog.V + ')');
  t = m2([['palavra_mansa', null, 'o_caminho_desenhado']]); P = t.Q; t.z.prog.C = 3; t.z.caminho = 'P'; const ant = t.z.prog.U + t.z.prog.V; joga(P, 0, t.k); ok(t.z.prog.U + t.z.prog.V >= ant + 3, 'O Caminho Desenhado: com a Confiança cheia, +2 ícones à escolha');
  t = m2([['palavra_mansa', null, 'o_fio_de_ariadne']]); P = t.Q; t.z.palBase = { C: 1, V: 0, U: 0 }; P.descarte = [{ uid: 1, id: 'investida', mel: { sup: null, inf: null } }]; x = joga(P, 0, t.k); ok(x.r.venceu && P.mao.some(c => c.id === 'investida'), 'O Fio de Ariadne: ao convencer, compra 1 carta');
  t = m2([['palavra_mansa', null, 'o_alivio_vendido']]); P = t.Q; t.z.palBase = { C: 1, V: 0, U: 0 }; P.vida = 10; x = joga(P, 0, t.k); ok(x.r.venceu && P.vida === 12, 'O Alívio Vendido: ao convencer, +2 de Vida');
  t = m2([['golpe_de_guarda', null, 'o_peso_do_silencio']]); P = t.Q; t.z.caminho = 'P'; t.z.prog = { E: 0, C: 2, V: 0, U: 0 }; x = joga(P, 0, t.k); ok(x.r.modo === 'ameaca' && t.z.prog.C === 2 && t.z.prog.U >= 2, 'O Peso do Silêncio: ameaçar não tira Confiança, e o ícone do Preceito entra (U ' + t.z.prog.U + ')');
  t = m2([['palavra_mansa', null, 'a_acusacao_honesta'], ['palavra_mansa', 'lamina_dentada', null]]); P = t.Q; t.z.caminho = 'E'; t.z.prog.E = 3; joga(P, 0, t.k); const cA = t.z.confuso; ok(cA >= 3, 'A Acusação Honesta: +2 de Confuso ao confundir (' + cA + ')');
  joga(P, 1, t.k); ok(t.z.confuso - cA >= 1 + 2 + 1, 'Espólio de Espada em carta de Palavra soma no Confuso (' + cA + '→' + t.z.confuso + ')');
  // a oferta traz os dois tipos
  let mist = 0; for (let sd = 1; sd <= 60; sd++) { const R = DS.nova(sd * 13, 'dados', null, 0); const o = DS.sortearEsp(R, 3), tp = new Set(o.map(id => M.MEL[id].tipo)); if (tp.size === 2) mist++; } ok(mist === 60, 'toda oferta de 3 tem Espólio e Preceito (' + mist + ' de 60)'); }

// ---------- Etapa 2: matérias-primas das Casas, Oficina do Arauto e forja ----------
{ const R = DS.nova(77, 'dados', null, 0); ok(DS.MP_ORDEM.length === 6 && DS.MP_ORDEM.every(k => R.mp[k] === 0), 'a Descida começa com as 6 matérias-primas em zero');
  DS.aplicarEvento(R, 0); ok(R.mp.cera === 1 && R.no.mp && R.no.mp.cera === 1, 'dilema resolvido: +1 Cera'); DS.seguir(R);
  for (const [tipo, k, n] of [['bau', 'sal', DS.MP_GANHO.bau], ['santuario', 'grao', DS.MP_GANHO.santuario], ['fenda', 'sal', DS.MP_GANHO.fenda]]) { const antes = R.mp[k], op = DS.opcoesDoMapa(R)[0]; R.mapa[op.a][op.i].tipo = tipo; DS.entrar(R, op.a, op.i); ok(R.mp[k] === antes + n, `${tipo}: +${n} ${DS.MP[k].nome}`); R.no = null; }
  // luta: Madeira sem perder bairro; Ferro com 2 Vultos pela Espada; Pergaminho por Pessoa convencida; guardião dá 2 da Casa dele
  { const op = DS.opcoesDoMapa(R)[0]; R.mapa[op.a][op.i].tipo = 'luta'; DS.entrar(R, op.a, op.i); const PL = DS.iniciarLuta(R), m0 = { ...R.mp }; PL.fim = 'vitoria'; PL.vultosVencidos = 3; PL.aliados = (R.aliados || 0) + 1; DS.concluirLuta(R, PL);
    ok(R.mp.ferro === m0.ferro + 1 && R.mp.pergaminho === m0.pergaminho + 1 && R.mp.madeira === m0.madeira + 1 && R.no.premio.mp.madeira === 1, 'luta: +1 Ferro (2 pela Espada), +1 Pergaminho (1 convencido), +1 Madeira (nenhum bairro caiu)'); R.no = null; }
  // Oficina
  R.mp = { ferro: 6, pergaminho: 6, madeira: 10, grao: 5, sal: 5, cera: 10 };
  const esp = DS.ofiCartas(R, DS.OFICINA.find(o => o.id === 'afiada')), pal = DS.ofiCartas(R, DS.OFICINA.find(o => o.id === 'clara'));
  ok(DS.oficina(R, 'afiada', esp[0].k) && R.baralho[esp[0].k].mel.forja === 'afiada' && R.mp.ferro === 3, 'Forjar Afiada: gasta 3 de Ferro e marca a carta'); ok(!DS.oficina(R, 'leve', esp[0].k), 'cada carta só é forjada uma vez');
  ok(DS.oficina(R, 'leve', esp[1].k) && R.mp.ferro === 0, 'Forjar Leve'); ok(DS.oficina(R, 'clara', pal[0].k) && DS.oficina(R, 'breve', pal[1].k) && R.mp.pergaminho === 0, 'Redigir Clara e Breve');
  ok(DS.oficina(R, 'escora') && DS.oficina(R, 'escora') && !DS.oficina(R, 'escora') && R.mp.madeira === 0 && R.ofi.escora === 2, 'Escorar: 4 e depois 6 de Madeira, no máximo 2');
  const vm = R.vidaMax; R.vida = 5; ok(DS.oficina(R, 'banquete') && R.vidaMax === vm + 2 && R.vida === 11, 'Banquete: +6 de Vida e +2 de Vida máxima'); R.oleo = 2; ok(DS.oficina(R, 'provisao') && R.oleo === 5, 'Provisão: +3 de Óleo');
  ok(DS.oficina(R, 'rastro') && R.rastroSal && R.mp.sal === 0, 'Rastro de sal marcado para a próxima luta'); ok(DS.oficina(R, 'vigilia') && DS.oficina(R, 'vigilia') && R.mp.cera === 0 && R.ofi.vigilia === 2, 'Vigília: 4 e depois 6 de Cera');
  // os efeitos chegam à luta
  { const op = DS.opcoesDoMapa(R)[0]; R.mapa[op.a][op.i].tipo = 'luta'; DS.entrar(R, op.a, op.i); const R0 = DS.nova(77, 'dados', null, 0), mao0 = M.REGRAS.ritmo.maoInicial; const PL = DS.iniciarLuta(R);
    ok(PL.mao.length === mao0 + 2, 'Vigília ×2: 2 cartas a mais na mão inicial (' + PL.mao.length + ')'); ok(PL.leg && PL.leg.mel && PL.leg.mel.sorte >= 1 && !R.rastroSal, 'Rastro de sal: +1 dado nesta luta, e só nesta');
    const todas = [...PL.mao, ...PL.brumas, ...PL.descarte, ...M.vultosNaMesa(PL).map(q => q.v.carta).filter(Boolean)], af = todas.find(c => c.mel.forja === 'afiada'), lv = todas.find(c => c.mel.forja === 'leve'), cl = todas.find(c => c.mel.forja === 'clara');
    ok(af && lv && cl, 'as cartas forjadas entram na luta'); if (af && lv && cl) { ok(M.MEL && true, ''); const semF = { ...lv, mel: { sup: null, inf: null }, uid: 99999 };
      ok(M.custoDe(PL, lv) === Math.max(0, M.custoDe(PL, semF) - 1), 'Leve: custa 1 a menos'); lv.forjaUsada = true; ok(M.custoDe(PL, lv) === M.custoDe(PL, semF), 'Leve: só na primeira vez da luta'); } }
  { const Q = DS.nova(78, 'dados', null, 0); DS.aplicarEvento(Q, 0); DS.seguir(Q); const op = DS.opcoesDoMapa(Q)[0]; Q.mapa[op.a][op.i].tipo = 'mascate'; DS.entrar(Q, op.a, op.i); Q.credito = 7; ok(DS.cambio(Q, 'ferro') && DS.cambio(Q, 'cera') && !DS.cambio(Q, 'sal') && Q.credito === 1 && Q.mp.ferro === 1, 'câmbio do Mascate: 3 de Crédito por 1 matéria-prima'); }
  for (const id of Object.keys(DS.MP_GUARDIAO)) ok(id === 'rei_cinza' || DS.MP[DS.MP_GUARDIAO[id]], 'guardião ' + id + ' entrega matéria-prima de uma Casa'); }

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
// a história de cada andar: 4 aberturas da Descida, 3 por guardião, 5 eventos comuns por guardião, sorteados sem repetir
{ ok(DS.ABERTURAS.length >= 4, '4 aberturas da Descida'); const ab = new Set(), an = {}, evs = {};
  for (const id of chefes) { const a = DS.ANDAR[id]; ok(a && a.aberturas.length >= 3 && a.comuns.length >= 5, 'andar de ' + id + ': 3 aberturas e 5 eventos comuns');
    for (const e of (a || {}).comuns || []) ok(e.titulo && e.local && e.texto.length > 120 && e.opcoes.length >= 2 && e.opcoes.every(o => o.txt && o.res && o.ef), e.id + ': evento comum completo'); }
  for (let sd = 1; sd <= 300; sd++) { const R = DS.nova(sd * 7919, 'dados', null, 0); ab.add(DS.aberturaDescida(R)); ok(DS.aberturaDescida(R) === DS.aberturaDescida(R), 'a abertura não muda dentro da partida');
    for (let pf = 0; pf < DS.PROF.length; pf++) { R.prof = pf; const id = DS.chefeDe(R).id; (an[id] = an[id] || new Set()).add(DS.aberturaAndar(R)); const a = DS.eventoComum(R), b = DS.eventoComum(R); ok(a.andar && b.andar && a.id !== b.id && a.chefeId === id, 'eventos comuns do guardião, sem repetir'); (evs[id] = evs[id] || new Set()).add(a.id).add(b.id); } }
  ok(ab.size === DS.ABERTURAS.length + require('./eventos_lugar.js').ABERTURAS_NOVAS.length, 'todas as aberturas da Descida aparecem (as antigas e as 6 novas)'); for (const id of chefes) ok(an[id].size >= 3 && evs[id].size >= 5, 'todas as aberturas e eventos de ' + id + ' aparecem');
  const R = DS.nova(99, 'dados', null, 0); ok(DS.rumorDe(R) === null, 'sem dilema feito, sem rumor'); DS.aplicarEvento(R, 0); const rm = DS.rumorDe(R); ok(rm && rm.eco && rm.titulo, 'depois do dilema, o evento comum cita a escolha'); }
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
const md2 = DS.modsDoChefe(R, ch.id), PL = DS.iniciarLuta(R); ok(PL.rei && PL.rei.atk === Math.max(1, ch.atk + md2.atk), 'o Ataque do guardião segue as escolhas'); ok(PL.rei.vida === Math.max(6, ch.vida + md2.vida + DS.VIDA_PROF * R.prof + (R.prof === 0 ? DS.VIDA_CHEFE1 : 0)), 'a Vida do guardião segue as escolhas');
console.log(erros ? `LORE E ESPÓLIOS: ${erros} falha(s)` : 'LORE E ESPÓLIOS: tudo OK'); process.exit(erros ? 1 : 0);
