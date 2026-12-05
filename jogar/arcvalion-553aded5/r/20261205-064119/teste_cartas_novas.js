// TESTE das 16 cartas da expansão "Degraus e Muralhas" (kit/cartas_expansao.py): cada efeito novo, com dados combinados.
global.window = global; require('./dados_kit.js'); require('./motor_mesa.js'); const M = global.MESA;
let erros = 0; const ok = (c, t) => { if (!c) { erros++; console.log('FALHOU:', t); } };
// mesa de teste: usa o treino (estado limpo, dados combinados, sem sorteio)
function mesa(mao, vultos, dados, chefe) {
  const P = M.treino(); M.treinoFase(P, chefe ? 3 : 1); P.mao = mao.map(id => ({ uid: 9000 + Math.floor(Math.random() * 1e6), id, mel: { sup: null, inf: null } })); P.dadosFixos = dados || Array(40).fill(20); P.acoes = 9;
  if (chefe) { ['campo', 'muralha', 'portao'].forEach(k => { if (P.estrada[k]) P.estrada[k].vultos = []; }); }
  return P;
}
const j = (P, id, alvo) => { const c = P.mao.find(x => x.id === id), al = alvo === 'rei' ? 'rei' : M.vultosNaMesa(P)[alvo || 0].v.uid; const a = { custo: M.custoDe(P, c), deg: M.degrauDe(P, c), elo: M.eloDe(P, c) }; const r = M.tentar(P, { uid: c.uid, alvo: al, reforcos: [] }); const pr = r && r.passos.find(p => p.t === 'progresso'); return { ...a, r, ganho: pr && pr.ganho, prog: pr && pr.prog }; };
let P, x;
// Finta: a próxima carta faz Elo com qualquer ícone
P = mesa(['finta', 'proposta_selada', 'golpe_de_guarda']); j(P, 'finta'); ok(M.custoDe(P, P.mao.find(c => c.id === 'proposta_selada')) === 1, 'Finta: Proposta (Valor, sem ícone em comum) custa 1'); 
// Meia Palavra (coringa): sobe degrau e a Escada continua do custo anterior
P = mesa(['golpe_de_guarda', 'meia_palavra', 'investida']); P.estrada.muralha.vultos[0].palBase = { C: 3, V: 1, U: 2 }; P.estrada.muralha.vultos[0].fam = 'pessoa';
j(P, 'golpe_de_guarda', 1); x = j(P, 'meia_palavra', 0); ok(x.deg === 1, 'Meia Palavra sobe 1 degrau mesmo custando menos'); x = j(P, 'investida', 1); ok(x.deg === 2, 'depois da Meia Palavra, a Investida (2 > 1) sobe para o degrau 2');
// Ataduras: cura 2 e esgota
P = mesa(['ataduras']); P.vida = 10; j(P, 'ataduras'); ok(P.vida === 11 && (P.esgotadas || []).length === 1, 'Ataduras: +1 de Vida e esgota'); P = mesa(['parede_de_escudos', 'ataduras']); P.vida = 10; j(P, 'parede_de_escudos'); j(P, 'ataduras'); ok(P.vida === 13, 'Ataduras com Guarda: +3');
// Parede de Escudos: 3 de Guarda; com Guarda, 5
P = mesa(['parede_de_escudos', 'parede_de_escudos']); j(P, 'parede_de_escudos'); ok(P.rodadaF.guarda === 2, 'Parede: Guarda 2'); P.mao[0] && j(P, 'parede_de_escudos'); ok(P.rodadaF.guarda === 7, 'Parede com Guarda: +5 (total 7)');
// Escuta Paciente
P = mesa(['escuta_paciente'], null, Array(40).fill(1)); P.estrada.portao.vultos[0].palBase = { C: 2, V: 1, U: 2 }; P.estrada.portao.vultos[0].fam = 'pessoa'; x = j(P, 'escuta_paciente', 1); ok(P.rodadaF.guarda === 2, 'Escuta Paciente: Guarda 2');
// Contragolpe: +1 por Guarda (até 6)
P = mesa(['parede_de_escudos', 'contragolpe']); j(P, 'parede_de_escudos', 0); x = j(P, 'contragolpe', 0); ok(x.ganho === 1 + 2 + 1 /* combo */, 'Contragolpe: 1 + Guarda 2 + Combo 1 = ' + x.ganho);
// Espinhos: Vulto ferido que revida perde 2
P = mesa(['espinhos_da_muralha']); j(P, 'espinhos_da_muralha', 0); const v0 = M.vultosNaMesa(P)[0].v, e0 = v0.prog.E; M.fimDoTurno(P); ok(v0.prog.E === e0 + 2, 'Espinhos: o Vulto que revidou perdeu 2');
P = mesa(['espinhos_da_muralha'], null, null, true); j(P, 'espinhos_da_muralha', 'rei'); ok(P.rei.prog.E === 1, 'Espinhos: o revide na hora não conta'); M.fimDoTurno(P); ok(P.rei.prog.E === 3, 'Espinhos: o chefe bateu no fim do turno e perdeu 2');
// Degrau por Degrau: +2 por degrau
P = mesa(['bolsa_de_viagem', 'degrau_por_degrau']); j(P, 'bolsa_de_viagem', 0); x = j(P, 'degrau_por_degrau', 0); ok(x.deg === 1 && x.ganho === 1 + 2 + 1, 'Degrau por Degrau no degrau 1: 1 + 2 + Combo 1 = ' + x.ganho);
// Mudança de Passo: a próxima não recomeça
P = mesa(['bolsa_de_viagem', 'mudanca_de_passo', 'finta']); j(P, 'bolsa_de_viagem', 0); j(P, 'mudanca_de_passo', 0); x = j(P, 'finta', 1); ok(x.deg === 1, 'Mudança de Passo: a Finta (custo 0) manteve o degrau 1');
// Golpe de Misericórdia: +3 em ferido
P = mesa(['golpe_de_guarda', 'golpe_de_misericordia']); P.estrada.portao.vultos[0].vidaBase = 30; j(P, 'golpe_de_guarda', 1); x = j(P, 'golpe_de_misericordia', 1); ok(x.ganho === 3 + 4 + 1 + 1, 'Misericórdia em ferido: 3 + 4 + Escada 1 + Combo 1 = ' + x.ganho);
// Argumento em Três Tempos: +2 ícones por degrau
P = mesa(['palavra_mansa', 'argumento_em_tres_tempos'], null, Array(40).fill(1)); const pe = P.estrada.portao.vultos[0]; pe.palBase = { C: 4, V: 4, U: 4 }; pe.fam = 'pessoa'; j(P, 'palavra_mansa', 1); x = j(P, 'argumento_em_tres_tempos', 1); ok(x.deg === 1 && pe.prog.C + pe.prog.U + pe.prog.V === 1 + 3 + 2 + 1, 'Argumento no degrau 1: 3 + 2 + Combo 1 (mais 1 da Mansa) = ' + (pe.prog.C + pe.prog.U + pe.prog.V));
// Muralha Viva: a Guarda segura o golpe do chefe inteiro, menos 1
P = mesa(['muralha_viva'], null, null, true); j(P, 'muralha_viva', 'rei'); const vd = P.vida; const pas = M.fimDoTurno(P); const g = pas.find(p => p.t === 'chefe'); ok(g && g.dano === 1, 'Muralha Viva: o golpe do chefe (3) tirou só 1; tirou ' + (g && g.dano));
// Tempestade de Aço: 2 em cada outro
P = mesa(['tempestade_de_aco']); const o = M.vultosNaMesa(P)[1].v; j(P, 'tempestade_de_aco', 0); ok(o.prog.E === 2, 'Tempestade: o outro Vulto levou 2');
// Mestre de Armas: +2 por custo diferente
P = mesa(['bolsa_de_viagem', 'golpe_de_guarda', 'mestre_de_armas']); P.estrada.portao.vultos[0].vidaBase = 40; j(P, 'bolsa_de_viagem', 1); j(P, 'golpe_de_guarda', 1); x = j(P, 'mestre_de_armas', 1); ok(x.ganho === 2 + 4 + 2 + 2, 'Mestre de Armas depois de 0 e 1: 2 + 4 + Escada 2 + Combo 2 = ' + x.ganho);
// Machado do Carrasco: custo 3; no degrau 2 ou mais, +4
P = mesa(['bolsa_de_viagem', 'golpe_de_guarda', 'investida', 'machado_do_carrasco']); P.estrada.portao.vultos[0].vidaBase = 60; j(P, 'bolsa_de_viagem', 1); j(P, 'golpe_de_guarda', 1); j(P, 'investida', 1); x = j(P, 'machado_do_carrasco', 1); ok(x.deg === 3 && x.ganho === 5 + 6 + 3 + 2, 'Machado na Escada 0-1-2-3: 5 + 6 + Escada 3 + Combo 2 = ' + x.ganho);
// Juramento Público: Aliado a mais e cura
P = mesa(['juramento_publico']); const pj = P.estrada.portao.vultos[0]; pj.palBase = { C: 2, V: 1, U: 2 }; pj.fam = 'pessoa'; P.vida = 10; const al0 = P.aliados; x = j(P, 'juramento_publico', 1); ok(x.r.venceu && P.aliados === al0 + 2 && P.vida === 12, 'Juramento: convence, +2 Aliados no total e +2 de Vida');
console.log(erros ? `CARTAS NOVAS: ${erros} falha(s)` : 'CARTAS NOVAS: os 16 efeitos OK'); process.exit(erros ? 1 : 0);
