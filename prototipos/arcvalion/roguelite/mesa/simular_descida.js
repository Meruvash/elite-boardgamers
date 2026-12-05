// Robô da Descida: escolhe o 1º caminho, pega a 1ª carta, descansa se a Vida estiver baixa. Só para checar se a Descida é vencível.
const M = require('./motor_mesa.js'); globalThis.MESA = M; const DS = require('./descida.js');
function jogarLuta(P) {
  for (let t = 0; t < 40 && !P.fim; t++) {
    for (let g = 0; g < 12 && !P.fim; g++) {
      let melhor = null;
      for (const c of P.mao) { if (!M.podeJogar(P, c)) continue; const ef = M.EF[c.id]; if (!ef.cam) continue;
        for (const a of M.alvosDe(P, c)) { const id = a.esp === 'rei' ? 'rei' : a.v.uid; const pv = M.previa(P, c.uid, id); if (!pv) continue;
          let nota = pv.chance * 2 + (a.esp === 'portao' ? .5 : 0) + (pv.cam === 'E' ? (pv.min + pv.dados * .35) / Math.max(1, pv.resta) : .4) - (pv.zera ? .5 : 0);
          // chefe (05/12/2026): o robô escolhe a batalha e não troca de modo sem querer; confundir vale pouco, ameaçar não vale
          if (a.esp === 'rei' && pv.mist) nota = pv.mist === 'confunde' ? 0.15 : 0.02; else if (a.esp === 'rei' && pv.abre === 'audiencia') nota -= 1;
          // SABIDO=1: joga do barato para o caro e puxa ícone com ícone (quem sabe combar)
          const sab = process.env.SABIDO === '1' ? 0.35 * M.degrauDe(P, c) + (M.eloDe(P, c) ? 0.35 : 0) - 0.3 * M.CARTA[c.id].custo + (P.mao.some(o => o !== c && M.CARTA[o.id].custo > M.CARTA[c.id].custo) ? 0.3 : 0) : 0;
          if (!melhor || nota + sab > melhor.nota) melhor = { uid: c.uid, alvo: id, nota: nota + sab }; } }
      if (!melhor) break; M.tentar(P, { uid: melhor.uid, alvo: melhor.alvo, reforcos: [] });
      // Audiência: o robô responde como um jogador mediano (nota 1 em cada uma das 3 objeções)
      if (P.audiencia && P.audiencia.aberta) { const A = require('./audiencia.js'), ro = A.ROTEIRO[P.rei.id]; M.resolverAudiencia(P, (process.env.NOTAS || '1,1,1').split(',').map(Number), (ro ? ro.resistencia : 6) + (globalThis.RESIST_SIM || 0)); }
    }
    if (!P.fim) M.fimDoTurno(P);
  }
  return P;
}
// SABIDO=1: escolhe a carta que completa a curva de custos do baralho (0, 1, 2, 3); sem isso, pega a primeira
function escolheCarta(R, ops) {
  if (process.env.SABIDO !== '1') return ops[0];
  const n = [0, 0, 0, 0]; R.baralho.forEach(b => { n[Math.min(3, M.CARTA[b.id].custo)]++; });
  const alvo = [0.2, 0.45, 0.25, 0.1], tot = R.baralho.length + 1;
  return ops.map(id => { const c = Math.min(3, M.CARTA[id].custo); return { id, nota: alvo[c] - n[c] / tot }; }).sort((a, b) => b.nota - a.nota)[0].id;
}
function pegaMel0(R, ops) { const o = ops && ops[0]; if (!o) return; if (o.esp) { const ks = R.baralho.map((c, k) => k).filter(k => !R.baralho[k].mel[M.MEL[o.esp].enc]); if (ks.length) DS.encaixar(R, o.esp, ks[0]); } else DS.pegarMel(R, o); }
function run(seed) {
  const R = DS.nova(seed, 'dados', globalThis.LEG_SIM || null, globalThis.DENS_SIM || 0);
  for (let passo = 0; passo < 200 && !R.fim; passo++) {
    // Oficina do Arauto (Etapa 2): o robô gasta o que tem, na ordem; SEM_OFICINA=1 mede o jogo sem ela
    if (!globalThis.SEM_OFICINA && R.mp) for (let g = 0; g < 12; g++) { const o = DS.OFICINA.find(o => DS.ofiPode(R, o) && !(o.id === 'banquete' && R.vida > R.vidaMax - 4) && !(o.id === 'provisao' && R.oleo > 4) && o.id !== 'leve' && o.id !== 'breve'); if (!o) break; const cs = DS.ofiCartas(R, o); if (!DS.oficina(R, o.id, cs ? cs[0].k : undefined)) break; R.ofiFeitas = (R.ofiFeitas || 0) + 1; }
    // mapa da Névoa: prefere descer; vai ao santuário quando a Vida está baixa; evita lajes já visitadas
    // a luta final (o Rei-Cinza) acontece na mesma câmara, sem andar
    if (R.no && R.no.final) { const P = jogarLuta(DS.iniciarLuta(R)); DS.concluirLuta(R, P); if (R.fim) break; DS.seguir(R); continue; }
    // dilema aberto (início da Profundeza ou porta do guardião): o robô escolhe ao acaso
    if (R.no && R.no.evento && !R.no.feito) { const pd = DS.aplicarEvento(R, Math.floor(Math.random() * R.no.evento.opcoes.length)); if (pd && pd.mel) pegaMel0(R, pd.mel); DS.seguir(R); continue; }
    let no = R.no && R.no.tipo === 'chefe' && !R.no.final && !R.no.premio ? R.no : null;
    if (!no) {
    const op = DS.opcoesDoMapa(R); const sal = op.map(o => R.mapa[o.a][o.i]);
    let k = sal.findIndex(s => R.vida < 7 && s.tipo === 'santuario' && !s.visitada);
    if (k < 0) { const ord = op.map((o, i) => ({ i, nota: Math.random() + (sal[i].tipo === 'luta' ? 0.3 : 0) })).sort((x, y) => y.nota - x.nota); k = ord[0].i; }
    no = DS.entrar(R, op[k].a, op[k].i); if (!no || no.vazia) continue; }
    if (no.evento && no.portaChefe) continue;  // o dilema da porta é resolvido na próxima volta
    const tipo = no.tipo;
    // melhorias novas: o robô pega uma ao acaso das 3 (uma pessoa escolhe melhor)
    const pegaMel = ops => { if (globalThis.SEM_MEL || !ops || !ops.length) return; const o = ops[Math.floor(Math.random() * ops.length)]; if (o.esp) { const enc = M.MEL[o.esp].enc, ks = R.baralho.map((c, k) => k).filter(k => !R.baralho[k].mel[enc] && (enc === 'inf' ? M.MOLDE(R.baralho[k].id) === 'palavra' : true)); if (ks.length) DS.encaixar(R, o.esp, ks[Math.floor(Math.random() * ks.length)]); } else DS.pegarMel(R, o); };
    if (['luta', 'elite', 'chefe'].includes(tipo)) { const P = jogarLuta(DS.iniciarLuta(R)); DS.concluirLuta(R, P); if (R.fim) break; if (R.no.premio.cartas[0]) DS.pegarCarta(R, escolheCarta(R, R.no.premio.cartas)); for (let b = 0; b < (R.no.premio.baus || 0); b++) pegaMel(DS.oferecerBau(R, 3, R.no.premio.raro ? 1 : 0)); }
    else if (tipo === 'santuario') { if (R.vida < R.vidaMax - 3) DS.descansar(R); else pegaMel(R.no.forja); }
    else if (tipo === 'bau' || tipo === 'fenda') { pegaMel(R.no.premio && R.no.premio.mel); pegaMel(R.no.premio && R.no.premio.esp); }
    else if (tipo === 'mascate') { const L = R.no.loja; if (!globalThis.SEM_MEL) (L.mels || []).forEach((o, i) => DS.comprarMelNova(R, i)); }
    else if (tipo === 'evento') DS.aplicarEvento(R, R.no.evento.dilema ? Math.floor(Math.random() * R.no.evento.opcoes.length) : Math.min(1, R.no.evento.opcoes.length - 1));
    DS.seguir(R);
  }
  return R;
}
if (require.main === module) {
  const N = +(process.argv[2] || 100); const prof = [0, 0, 0, 0]; let v = 0;
  for (let s = 0; s < N; s++) { const R = run(1 + s * 7919); if (R.fim === 'vitoria') { v++; prof[3]++; } else prof[R.prof]++; }
  console.log(`Descidas ${N}: venceu ${(100 * v / N).toFixed(0)}% · parou na Profundeza 1/2/3 = ${prof[0]}/${prof[1]}/${prof[2]} · completas ${prof[3]}`);
}

module.exports = { run };
