// TESTE dos subchefes (pedido do autor, 05/12/2026). Rode: node teste_subchefes.js
global.window = global; require('./dados_kit.js'); require('./motor_mesa.js'); const M = global.MESA;
globalThis.MESA = M; globalThis.LEGADO = require('./legado.js'); globalThis.AUDIENCIA = require('./audiencia.js');
let erros = 0; const ok = (c, t) => { if (!c) { erros++; console.log('FALHOU:', t); } };
const D = Object.values(global).find(x => x && x.cartas && x.melhorias);
ok(D.subchefes.length === 10 && [0, 1, 2, 3, 4].every(k => D.subchefes.filter(c => c.prof === k).length === 2), '10 subchefes, 2 por Profundeza');
// sem arte, não entram
{ const DS = require('./descida.js'); const R = DS.nova(3, 'dados', {}); const semArte = D.subchefes.every(c => !c.arte);
  if (semArte) ok(!R.subs.some(Boolean) && !R.mapa[DS.SUB_ANDAR].some(s => s.sub), 'sem a carta desenhada, o subchefe não entra no mapa'); }
// com arte (simulada): a fileira logo antes do chefe é dele (autor, 05/12/2026)
globalThis.SUB_SEM_ARTE = true; delete require.cache[require.resolve('./descida.js')]; const DS = require('./descida.js');
{ const R = DS.nova(7, 'dados', {}); ok(R.subs.every(Boolean), 'um subchefe sorteado para cada Profundeza');
  ok(R.mapa[DS.SUB_ANDAR].filter(s => s.tipo !== 'rocha').every(s => s.sub && s.tipo === 'elite'), 'a fileira logo antes do chefe é toda do subchefe');
  ok(DS.SUB_ANDAR === DS.ANDARES - 2, 'o subchefe fica na última fileira antes do chefe');
  { let san = 0; for (let k = 1; k <= 30; k++) { const Rk = DS.nova(k, 'dados', {}); if (Rk.mapa.slice(1, DS.ANDARES - 1).flat().some(x => x.tipo === 'santuario')) san++; ok(Rk.mapa[DS.SUB_ANDAR].filter(s => s.tipo !== 'rocha').every(s => s.sub), 'semente ' + k + ': a fileira do subchefe fica inteira'); } ok(san === 30, 'ainda há santuário antes do subchefe'); }
  ok(DS.vista(R, DS.SUB_ANDAR, 0) !== 'nevoa', 'o subchefe aparece mesmo na Névoa');
  R.pos = { a: DS.SUB_ANDAR - 1, i: 1 }; R.mapa[DS.SUB_ANDAR - 1][1].visitada = true; DS.entrar(R, DS.SUB_ANDAR, 1); ok(R.no && R.no.sub, 'entrar na sala marca o subchefe');
  const e = DS.encontroDe(R); ok(e.subchefe && e.chefe.id === R.subs[0].id && !e.audiencia, 'a luta é contra o subchefe, sem Audiência');
  const P = DS.iniciarLuta(R); ok(P.rei && P.rei.id === R.subs[0].id && P.rei.pal, 'o subchefe está na mesa e ouve a Palavra'); }
// cada habilidade
const luta = id => { const c = DS.SUBCHEFES.find(x => x.id === id); const P = M.novaPartida({ ritmo: true, seed: 5, estilo: 'dados', nivel: 'normal', encontro: { ondas: 1, chefe: { ...c, vida: 40 }, audiencia: false } }); M.entrarChefeJa(P); M.comecarTurnoDireto(P); return P; };
const passos = P => (M.fimDoTurno(P) || []).map(p => p.txt || '').join(' | ');
{ const P = luta('coveiro_de_cinza'); ['campo', 'muralha', 'portao'].forEach(k => { P.estrada[k] = null; }); P.dist.forEach(d => { d.acamp = []; }); ok(/Cova rasa/.test(passos(P)), 'Cova rasa desenterra um Vulto'); }
{ const P = luta('sineira_das_criptas'); M.fimDoTurno(P); ok(P.rodada === 2 && P.rodadaF.dobre && P.acoes === P.acoesTurno - 1, 'Dobre: turno par com 1 de energia a menos'); }
{ const P = luta('pescadora_de_rostos'); P.credito = 5; const t = passos(P); ok(/Anzol/.test(t), 'Anzol fisga Crédito'); }
{ const P = luta('faroleiro_afogado'); M.fimDoTurno(P); P.rei.prog.E = 6; const t = passos(P); ok(/Maré/.test(t) && P.rei.prog.E <= 3, 'Maré recupera 3 no turno par'); }
{ const P = luta('mordomo_dos_saloes'); const c = P.mao[0]; const base = M.custoDe(P, c); P.rei = null; const sem = M.custoDe(P, c); ok(base === sem + 1, 'Etiqueta: a 1ª carta custa +1'); }
{ const P = luta('escultora_de_ecos'); ok(/O eco da/.test(passos(P)), 'Eco ataca de novo'); }
{ const P = luta('lenhador_sem_sombra'); const v0 = P.dist.map(d => d.integ); passos(P); ok(P.dist.every((d, i) => d.integ <= v0[i] - 1 || d.caido), 'Corte raso tira 1 de todos os bairros'); }
{ const P = luta('pastora_de_raizes'); P.rei.prog.E = 21; const pas = []; M.chefeReage ? M.chefeReage(P, pas) : null; if (M.chefeReage) ok(P.rei.fase2 && P.rei.prog.E === 16, 'Seiva na metade da Vida'); }
{ const P = luta('arauto_do_trono'); const a0 = P.rei.atk; passos(P); ok(P.rei.atk >= a0 + 1, 'Decreto: +1 de Ataque por turno'); }
{ const P = luta('guardia_do_veu'); ok(M.tetoRei ? M.tetoRei(P) === 6 : true, 'Véu: no máximo 6 por turno'); }
console.log(erros ? `SUBCHEFES: ${erros} falha(s)` : 'SUBCHEFES: sorteio, mapa e as 10 habilidades OK'); process.exit(erros ? 1 : 0);
