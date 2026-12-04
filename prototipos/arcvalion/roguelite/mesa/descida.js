// A Descida: o roguelite do Arcvalion. O mercador desce às masmorras sob Valderren para desvendar a Névoa e os Vultos.
// Modelo de progressão do Slay the Spire (mapa com caminhos que se cruzam, lutas, elite, loja, descanso, eventos e chefe),
// com tema e regras próprias. PROPOSTA de 03/12/2026, pedida pelo editor. Cada luta é um encontro do motor_mesa.js.
(function (G) {
  'use strict';
  const M = G.MESA || (typeof require !== 'undefined' ? require('./motor_mesa.js') : null);
  const D = M.D;

  // As três Profundezas. Cada chefe tem a ver com o lugar e com a história.
  const PROF = [
    { nome: 'As Criptas sob Valderren', nivel: null,
      intro: 'Sob o Celeiro, uma escada esquecida desce para as criptas. Dali sobem os Vultos todas as noites. Você acende a lanterna e desce.',
      chefe: { id: 'carpideira', img: 'carpideira', nome: 'A Carpideira da Névoa', vida: 13, atk: 3, pal: { C: 2, V: 2, U: 3 }, efeito: 'lamento',
        habil: 'Lamento: enquanto houver Vulto na estrada, ela recupera 2 de Vida por turno.',
        fala: '“Choro por todos que a Névoa levou. Logo chorarei por você.”',
        vitoria: 'O lamento cessa. Atrás dela, um rio de cinza corre ainda mais fundo.' } },
    { nome: 'O Rio de Cinza', nivel: 'aprendiz',
      intro: 'O rio subterrâneo não corre com água, e sim com cinza morna. Os barcos que passam levam rostos que você conheceu.',
      chefe: { id: 'barqueiro', img: 'barqueiro', nome: 'O Barqueiro sem Rosto', vida: 17, atk: 4, pal: { C: 3, V: 3, U: 3 }, efeito: 'pedagio',
        habil: 'Pedágio: a cada turno, cobra 1 Crédito; sem Crédito, cobra 1 de Vida.',
        fala: '“Toda travessia tem preço. O seu já foi pago por outros.”',
        vitoria: 'O barco encalha. Na outra margem, a Névoa pulsa como um coração.' } },
    { nome: 'O Coração da Névoa', nivel: 'normal',
      intro: 'Aqui a Névoa nasce. Cada passo pesa. No fundo, um trono de cinza espera quem o mereça.',
      chefe: { id: 'rei_cinza', nome: 'O Rei-Cinza', vida: 20, atk: 4, pal: { C: 3, V: 4, U: 4 }, efeito: null, img: 'rei_cinza',
        habil: 'Devasta o Distrito mais forte a cada 2 turnos.',
        fala: '“Valderren já é minha. Você só chegou tarde.”',
        vitoria: 'O Rei-Cinza se desfaz em cinza fria. A Névoa recua, e pela primeira vez em anos amanhece sobre Valderren.' } },
  ];

  const NO = {
    luta: { nome: 'Luta', texto: 'Vultos no caminho.', icone: 'ataque' },
    elite: { nome: 'Elite', texto: 'Vultos fortificados. Melhor prêmio.', icone: 'fortificacao' },
    mascate: { nome: 'Mascate', texto: 'Compre cartas e melhorias, ou tire uma carta.', icone: 'credito' },
    santuario: { nome: 'Santuário', texto: 'Descanse (+4 Vida) ou forje uma melhoria.', icone: 'esperanca' },
    bau: { nome: 'Baú', texto: 'Um Espólio para encaixar numa carta.', icone: 'facanha' },
    evento: { nome: 'Mistério', texto: 'Algo aconteceu aqui.', icone: 'olhar' },
    chefe: { nome: 'Chefe', texto: 'O guardião desta Profundeza.', icone: 'reves' },
  };

  // Eventos com história e uma escolha. Cada escolha tem efeito claro.
  const EVENTOS = [
    { id: 'lanterna', titulo: 'A Lanterna Esquecida', texto: 'Numa reentrância, uma lanterna ainda acesa. Ninguém a deixou ali há pouco tempo; a cera é de outro século.',
      opcoes: [{ txt: 'Levar a lanterna: +1 melhoria à escolha', ef: { melhoria: 1 } }, { txt: 'Aquecer as mãos e seguir: +3 Vida', ef: { vida: 3 } }] },
    { id: 'eco', titulo: 'O Eco de um Vulto', texto: 'Uma voz repete a última frase de alguém que você perdeu. Se ouvir até o fim, ela leva algo de você.',
      opcoes: [{ txt: 'Ouvir até o fim: tire 1 carta do baralho', ef: { remover: 1 } }, { txt: 'Tapar os ouvidos e correr: −2 Vida, +3 Crédito', ef: { vida: -2, credito: 3 } }] },
    { id: 'inscricoes', titulo: 'Inscrições na Parede', texto: 'Arranhados na pedra: “A Névoa não nasce. Ela é chamada.” Abaixo, uma lista de nomes. O último é o seu.',
      opcoes: [{ txt: 'Copiar os nomes: escolha 1 de 3 cartas', ef: { carta: 1 } }, { txt: 'Raspar o seu nome: +4 Crédito', ef: { credito: 4 } }] },
    { id: 'mercador', titulo: 'O Mercador que Não Envelhece', texto: 'Um homem idêntico a você oferece um negócio. “Sangue por sabedoria. Sempre foi assim.”',
      opcoes: [{ txt: 'Aceitar: −3 Vida e uma carta rara', ef: { vida: -3, rara: 1 } }, { txt: 'Recusar e seguir', ef: {} }] },
    { id: 'altar', titulo: 'A Pedra Fria', texto: 'Uma pedra lisa, morna ao toque, cercada de oferendas de cinza. Quem deixou isso ainda volta aqui.',
      opcoes: [{ txt: 'Deixar 3 Crédito: +5 Vida', ef: { credito: -3, vida: 5 } }, { txt: 'Levar uma oferenda: +1 baú, −1 Vida', ef: { bau: 1, vida: -1 } }] },
    { id: 'poco', titulo: 'O Poço sem Fundo', texto: 'Você joga uma pedra e não ouve a queda. Lá embaixo, algo pisca de volta.',
      opcoes: [{ txt: 'Jogar uma carta no poço: tire 1 carta e ganhe 2 Crédito', ef: { remover: 1, credito: 2 } }, { txt: 'Afastar-se', ef: {} }] },
  ];

  const ANDARES = 7; // 0..5 normais, 6 = chefe
  const VIDA_MAX = 16;
  // raridade das cartas oferecidas: as 30 de OFERTA (kit/cartas.py, campo rar) mais os Ofícios do Guardião (incomuns) e do Vigia-Mor (raros)
  const CARTAS_POR_RAR = {
    comum: D.cartas.filter(c => c.origem === 'oferta' && c.rar === 'comum').map(c => c.id),
    incomum: D.cartas.filter(c => (c.origem === 'oferta' && c.rar === 'incomum') || c.origem === 'guardiao').map(c => c.id),
    rara: D.cartas.filter(c => (c.origem === 'oferta' && c.rar === 'rara') || c.origem === 'vigiamor').map(c => c.id),
  };

  function nova(seed = 1, estilo = 'dados') {
    const r = M.rng(seed);
    const R = { seed, r, estilo, prof: 0, vida: VIDA_MAX, vidaMax: VIDA_MAX, credito: 0, baralho: M.baralhoInicial(true), mapa: null, pos: null, no: null, fim: null, historico: [], lutas: 0 };
    R.mapa = gerarMapa(R); return R;
  }
  function sortear(R, arr, n) { const a = arr.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(R.r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a.slice(0, n); }
  function pesoTipo(R, andar) {
    if (andar === 0) return 'luta';
    if (andar === ANDARES - 2) return 'santuario';
    const x = R.r();
    if (andar >= 2 && x < 0.14) return 'elite';
    if (x < 0.30) return 'evento';
    if (x < 0.40) return 'mascate';
    if (x < 0.47) return 'bau';
    if (x < 0.55) return 'santuario';
    return 'luta';
  }
  // Mapa: andares de cima para baixo; cada andar tem 2 a 4 salas em 4 colunas; cada sala liga a 1 ou 2 salas do andar de baixo.
  function gerarMapa(R) {
    const andares = [];
    for (let a = 0; a < ANDARES; a++) {
      if (a === ANDARES - 1) { andares.push([{ a, col: 1.5, tipo: 'chefe', liga: [] }]); continue; }
      const n = a === 0 ? 3 : 2 + Math.floor(R.r() * 3);
      const cols = sortear(R, [0, 1, 2, 3], n).sort((x, y) => x - y);
      andares.push(cols.map(col => ({ a, col, tipo: pesoTipo(R, a), liga: [] })));
    }
    for (let a = 0; a < ANDARES - 1; a++) {
      const baixo = andares[a + 1];
      andares[a].forEach(s => {
        const ord = baixo.map((b, i) => ({ i, d: Math.abs(b.col - s.col) })).sort((x, y) => x.d - y.d);
        s.liga = [ord[0].i]; if (ord[1] && ord[1].d <= 1.5 && R.r() < 0.55) s.liga.push(ord[1].i);
      });
      baixo.forEach((b, i) => { if (!andares[a].some(s => s.liga.includes(i))) { const p = andares[a].map((s, k) => ({ k, d: Math.abs(s.col - b.col) })).sort((x, y) => x.d - y.d)[0]; andares[a][p.k].liga.push(i); } });
    }
    return andares;
  }
  function opcoesDoMapa(R) {
    if (!R.pos) return R.mapa[0].map((_, i) => ({ a: 0, i }));
    const s = R.mapa[R.pos.a][R.pos.i]; return s.liga.map(i => ({ a: R.pos.a + 1, i }));
  }
  // entrar numa sala
  function entrar(R, a, i) {
    if (!opcoesDoMapa(R).some(o => o.a === a && o.i === i)) return null;
    R.pos = { a, i }; const s = R.mapa[a][i]; s.visitada = true;
    R.no = { tipo: s.tipo, feito: false };
    if (s.tipo === 'evento') R.no.evento = EVENTOS[Math.floor(R.r() * EVENTOS.length)];
    if (s.tipo === 'mascate') R.no.loja = { cartas: sortear(R, [...CARTAS_POR_RAR.incomum, ...CARTAS_POR_RAR.rara, ...CARTAS_POR_RAR.comum], 3), mel: sortear(R, D.melhorias.map(m => m.id), 3), removeu: false };
    if (s.tipo === 'bau') R.no.premio = { mel: sortear(R, D.melhorias.filter(m => m.tipo === 'Espólio').map(m => m.id), 3) };
    if (s.tipo === 'santuario') R.no.forja = sortear(R, D.melhorias.map(m => m.id), 3);
    return R.no;
  }
  // a luta da sala atual
  function encontroDe(R) {
    const s = R.mapa[R.pos.a][R.pos.i], P0 = PROF[R.prof];
    if (s.tipo === 'chefe') return { ondas: 3, chefe: P0.chefe, nivel: P0.nivel };
    if (s.tipo === 'elite') return { ondas: 4, elite: true, nivel: P0.nivel };
    return { ondas: 3 + Math.min(1, Math.floor(R.pos.a / 3)), nivel: P0.nivel };
  }
  function iniciarLuta(R, extra = {}) {
    const e = encontroDe(R);
    const P = M.novaPartida({ seed: (R.seed * 131 + R.prof * 977 + R.pos.a * 31 + R.pos.i) >>> 0, estilo: R.estilo, ritmo: true, nivel: e.nivel, encontro: e, baralho: R.baralho, credito: R.credito, vida: R.vida, vidaMax: R.vidaMax, ...extra });
    M.comecarTurnoDireto(P); return P;
  }
  // depois da luta: guarda o baralho, a Vida e o Crédito; prepara o prêmio
  function concluirLuta(R, P) {
    const s = R.mapa[R.pos.a][R.pos.i];
    R.historico.push({ prof: R.prof, andar: R.pos.a, tipo: s.tipo, resultado: P.fim, motivo: P.motivo, turnos: P.rodada });
    R.vida = Math.max(0, P.vida); R.credito = P.credito; R.baralho = M.baralhoDe(P).map(c => ({ id: c.id, mel: c.mel }));
    if (P.fim !== 'vitoria') { R.fim = 'derrota'; return R; }
    R.lutas++;
    const cred = s.tipo === 'chefe' ? 10 : s.tipo === 'elite' ? 6 : 3;
    R.credito += cred;
    const pr = { credito: cred, cartas: ofertaCartas(R, s.tipo), baus: P.baus.length + (s.tipo === 'elite' ? 1 : 0), raro: s.tipo === 'elite' || s.tipo === 'chefe', escolheu: false };
    if (s.tipo === 'chefe') { R.vida = R.vidaMax; pr.cura = true; }
    R.no = { tipo: s.tipo, premio: pr, feito: false };
    return R;
  }
  // a raridade das cartas oferecidas sobe com a profundidade (o baralho fica melhor à medida que se desce)
  function ofertaCartas(R, tipo) {
    const out = [];
    for (let k = 0; k < 3; k++) {
      const x = R.r(), fundo = R.prof * 0.2 + (tipo === 'elite' ? 0.25 : 0) + (tipo === 'chefe' ? 0.5 : 0);
      const rar = x < 0.12 + fundo * 0.6 ? 'rara' : x < 0.55 + fundo * 0.3 ? 'incomum' : 'comum';
      const pool = CARTAS_POR_RAR[rar].filter(id => !out.includes(id));
      out.push(pool[Math.floor(R.r() * pool.length)] || CARTAS_POR_RAR.incomum[0]);
    }
    return out;
  }
  function raridade(id) { return CARTAS_POR_RAR.rara.includes(id) ? 'rara' : CARTAS_POR_RAR.incomum.includes(id) ? 'incomum' : 'comum'; }
  function pegarCarta(R, id) { R.baralho.push({ id, mel: { sup: null, inf: null } }); }
  function trocarCarta(R, k, id) { if (!R.baralho[k]) return false; R.baralho[k] = { id, mel: { sup: null, inf: null } }; return true; }
  function tirarCarta(R, k) { if (R.baralho.length <= 6 || !R.baralho[k]) return false; R.baralho.splice(k, 1); return true; }
  function encaixar(R, melId, k) { const m = M.MEL[melId], c = R.baralho[k]; if (!c || c.mel[m.enc]) return false; c.mel[m.enc] = melId; return true; }
  function comprarCarta(R, id) { const L = R.no.loja; if (!L || !L.cartas.includes(id)) return false; const p = precoCarta(id); if (R.credito < p) return false; R.credito -= p; L.cartas = L.cartas.filter(x => x !== id); pegarCarta(R, id); return true; }
  function precoCarta(id) { return { comum: 3, incomum: 5, rara: 8 }[raridade(id)]; }
  function comprarMel(R, melId, k) { const L = R.no.loja; if (!L || !L.mel.includes(melId)) return false; const m = M.MEL[melId]; if (R.credito < m.custo || !encaixar(R, melId, k)) return false; R.credito -= m.custo; L.mel = L.mel.filter(x => x !== melId); return true; }
  function removerNaLoja(R, k) { const L = R.no.loja; if (!L || L.removeu || R.credito < 4 || !tirarCarta(R, k)) return false; R.credito -= 4; L.removeu = true; return true; }
  function descansar(R) { R.vida = Math.min(R.vidaMax, R.vida + 4); R.no.feito = true; }
  function aplicarEvento(R, oi) {
    const ef = R.no.evento.opcoes[oi].ef; const pend = {};
    if (ef.vida) R.vida = Math.max(1, Math.min(R.vidaMax, R.vida + ef.vida));
    if (ef.credito) R.credito = Math.max(0, R.credito + ef.credito);
    if (ef.melhoria) pend.mel = sortear(R, D.melhorias.map(m => m.id), 3);
    if (ef.bau) pend.mel = sortear(R, D.melhorias.filter(m => m.tipo === 'Espólio').map(m => m.id), 3);
    if (ef.carta) pend.cartas = ofertaCartas(R, 'luta');
    if (ef.rara) { const id = CARTAS_POR_RAR.rara[Math.floor(R.r() * CARTAS_POR_RAR.rara.length)]; pegarCarta(R, id); pend.ganhou = id; }
    if (ef.remover) pend.remover = true;
    R.no.feito = true; R.no.pend = pend; return pend;
  }
  // segue: depois do chefe, desce para a próxima Profundeza
  function seguir(R) {
    const s = R.mapa[R.pos.a][R.pos.i];
    if (s.tipo === 'chefe') {
      if (R.prof === PROF.length - 1) { R.fim = 'vitoria'; return R; }
      R.prof++; R.mapa = gerarMapa(R); R.pos = null; R.no = null; R.novaProf = true; return R;
    }
    R.no = null; return R;
  }

  G.DESCIDA = { PROF, NO, EVENTOS, ANDARES, nova, opcoesDoMapa, entrar, encontroDe, iniciarLuta, concluirLuta, raridade, pegarCarta, trocarCarta, tirarCarta, encaixar, comprarCarta, precoCarta, comprarMel, removerNaLoja, descansar, aplicarEvento, seguir };
  if (typeof module !== 'undefined') module.exports = G.DESCIDA;
})(typeof globalThis !== 'undefined' ? globalThis : this);
