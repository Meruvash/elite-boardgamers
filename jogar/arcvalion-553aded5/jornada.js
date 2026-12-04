// Jornada: o roguelite POR CIMA do Teste 1 solo (decisão do editor, 03/12/2026).
// Cada Trecho é uma partida inteira com as regras do jogo de mesa (motor_mesa.js, sem mudança).
// Entre os Trechos, um mapa com paradas que dão prêmios: melhorias, Ofícios e cartas novas.
// PROPOSTA (não está no SISTEMA_DO_JOGO.md): número de Trechos, o que passa de um para o outro e as paradas.
(function (G) {
  'use strict';
  const M = G.MESA || (typeof require !== 'undefined' ? require('./motor_mesa.js') : null);
  const D = M.D;

  const TRECHOS = [
    // nivel: com as Regras do kit; nivelRitmo: com o Ritmo roguelite (o baralho cresce com as recompensas, então a dificuldade sobe mais)
    { nome: 'O Cerco Começa', nivel: null, nivelRitmo: 'aprendiz', texto: 'As regras do Teste 1, como no kit.', textoRitmo: 'Nível Aprendiz: a partir da 3ª rodada chegam 2 Vultos por Explorar.' },
    { nome: 'As Ondas Engrossam', nivel: 'aprendiz', nivelRitmo: 'normal', texto: 'Nível Aprendiz: a partir da 3ª rodada chegam 2 Vultos por Explorar.', textoRitmo: 'Nível Normal: a partir da 2ª rodada chegam 2 Vultos por Explorar.' },
    { nome: 'O Rei Desperto', nivel: 'normal', nivelRitmo: 'pesadelo', texto: 'Nível Normal: a partir da 2ª rodada chegam 2 Vultos por Explorar.', textoRitmo: 'Nível Pesadelo: chegam 2 Vultos por Explorar desde a 1ª rodada.' },
  ];
  const PARADAS = {
    ferreiro: { nome: 'Ferreiro', texto: 'Escolha 1 de 3 melhorias e encaixe de graça numa carta.' },
    guilda: { nome: 'Guilda', texto: 'Escolha 1 de 2 Ofícios: a carta nova entra no seu baralho, com o Vulto dela no verso.' },
    mercado: { nome: 'Mercado da Estrada', texto: 'Compre melhorias com o seu Crédito, quantas puder.' },
    taverna: { nome: 'Taverna', texto: '+3 Crédito.' },
    poco: { nome: 'Poço Fundo', texto: 'Tire 1 carta do seu baralho para sempre (um Vício, por exemplo).' },
  };
  const MIN_BARALHO = 8;
  // Mochila: antes de cada Trecho você leva só 10 cartas; o resto fica na Carroça.
  // Motivo (robô, 03/12/2026): levando o baralho inteiro, as Brumas demoram a esvaziar, a Vigília sobe devagar
  // e o Trecho 2 cai de 14% para 3% de vitórias. Com a Mochila de 10, sobe para 41%.
  const MOCHILA = 10;
  const inicial = () => D.cartas.filter(c => c.origem === 'inicial').map(c => ({ id: c.id, mel: { sup: null, inf: null } }));

  function novaJornada(seed = 1, estilo = 'dados', ritmo = true) {
    const r = M.rng(seed);
    return {
      seed, r, estilo, ritmo, trecho: 0, baralho: inicial(), mochila: null, credito: 0, prestigio: 0, suspeitaPerdida: 0,
      historico: [], mapa: null, parada: null, fim: null,
    };
  }
  // Começa a partida do Trecho atual
  function iniciarTrecho(J, extra = {}) {
    const t = TRECHOS[J.trecho];
    return M.novaPartida({ seed: (J.seed * 31 + J.trecho * 977) >>> 0, estilo: J.estilo, ritmo: J.ritmo, nivel: J.ritmo ? t.nivelRitmo : t.nivel, baralho: levar(J), credito: J.credito, ...extra });
  }
  // as cartas que vão para o Trecho (com ref = índice na coleção)
  function levar(J) {
    if (!J.mochila || J.mochila.length !== Math.min(MOCHILA, J.baralho.length)) J.mochila = sugerirMochila(J);  // a tela só deixa começar com a Mochila cheia
    return J.mochila.map(i => ({ ...J.baralho[i], mel: { ...J.baralho[i].mel }, ref: i }));
  }
  function notaCarta(c) { const o = D.cartas.find(x => x.id === c.id); return (o.tipo === 'Vício' || /^vicio/.test(c.id) ? -9 : 0) + (c.mel.sup ? 1 : 0) + (c.mel.inf ? 1 : 0) + (o.origem !== 'inicial' ? 1 : 0); }
  function sugerirMochila(J) { return J.baralho.map((c, i) => i).sort((a, b) => notaCarta(J.baralho[b]) - notaCarta(J.baralho[a]) || a - b).slice(0, MOCHILA); }
  function alternarMochila(J, i) {
    if (!J.mochila) J.mochila = sugerirMochila(J);
    const k = J.mochila.indexOf(i);
    if (k >= 0) { J.mochila.splice(k, 1); return true; }
    if (J.mochila.length >= MOCHILA || !J.baralho[i]) return false;
    J.mochila.push(i); return true;
  }
  // Fecha o Trecho: guarda o baralho, o Crédito e o Prestígio
  function concluirTrecho(J, P) {
    const susp = Math.max(0, P.suspeita - 2);
    J.historico.push({ trecho: J.trecho, nome: TRECHOS[J.trecho].nome, resultado: P.fim, motivo: P.motivo, rodadas: P.rodada, prestigio: P.prestigio, suspeita: P.suspeita, vultos: P.vultosVencidos });
    J.prestigio += P.prestigio - susp; J.suspeitaPerdida += susp;
    if (P.fim !== 'vitoria') { J.fim = 'derrota'; return J; }
    for (const c of M.baralhoDe(P)) { if (c.ref != null && J.baralho[c.ref]) J.baralho[c.ref].mel = c.mel; else J.baralho.push({ id: c.id, mel: c.mel }); }
    J.credito = P.credito; J.mochila = null;
    if (J.trecho === TRECHOS.length - 1) { J.fim = 'vitoria'; return J; }
    J.mapa = gerarMapa(J); J.passo = 0;
    return J;
  }
  function placarFinal(J) { return J.prestigio + Math.floor(J.credito / 2); }

  // Mapa entre Trechos: 2 camadas de 3 paradas, escolha 1 por camada
  function gerarMapa(J) {
    const tipos = Object.keys(PARADAS), cam = [];
    for (let k = 0; k < 2; k++) {
      const pool = tipos.slice(); for (let i = pool.length - 1; i > 0; i--) { const j = Math.floor(J.r() * (i + 1)); [pool[i], pool[j]] = [pool[j], pool[i]]; }
      cam.push(pool.slice(0, 3));
    }
    return cam;
  }
  function escolherParada(J, i) {
    if (!J.mapa || J.parada) return null;
    const tipo = J.mapa[J.passo][i]; if (!tipo) return null;
    const p = { tipo, ofertas: [] };
    if (tipo === 'ferreiro') p.ofertas = sortear(J, D.melhorias.map(m => m.id), 3);
    if (tipo === 'mercado') p.ofertas = sortear(J, D.melhorias.map(m => m.id), 4);
    if (tipo === 'guilda') { const tem = new Set(J.baralho.map(b => b.id)); p.ofertas = sortear(J, D.cartas.filter(c => c.origem !== 'inicial' && !tem.has(c.id)).map(c => c.id), 2); }
    if (tipo === 'taverna') { J.credito += 3; p.feito = true; }
    J.parada = p; return p;
  }
  function sortear(J, arr, n) { const a = arr.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(J.r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a.slice(0, n); }
  // melhoria: do Ferreiro (de graça) ou do Mercado (com Crédito), encaixada na carta de índice ci do baralho
  function encaixar(J, melId, ci) {
    const p = J.parada; if (!p || !p.ofertas.includes(melId)) return false;
    const m = M.MEL[melId], c = J.baralho[ci]; if (!c || c.mel[m.enc]) return false;
    if (p.tipo === 'mercado') { if (J.credito < m.custo) return false; J.credito -= m.custo; p.ofertas = p.ofertas.filter(x => x !== melId); }
    else if (p.tipo === 'ferreiro') { if (p.feito) return false; p.feito = true; }
    else return false;
    c.mel[m.enc] = melId; return true;
  }
  function recrutarGuilda(J, id) { const p = J.parada; if (!p || p.tipo !== 'guilda' || p.feito || !p.ofertas.includes(id)) return false; J.baralho.push({ id, mel: { sup: null, inf: null } }); p.feito = true; return true; }
  function tirarCarta(J, ci) { const p = J.parada; if (!p || p.tipo !== 'poco' || p.feito || J.baralho.length <= MIN_BARALHO || !J.baralho[ci]) return false; J.baralho.splice(ci, 1); J.mochila = null; p.feito = true; return true; }
  // sai da parada e anda no mapa; no fim do mapa, o próximo Trecho
  function seguir(J) {
    if (!J.parada) return false;
    J.parada = null; J.passo++;
    if (J.passo >= J.mapa.length) { J.mapa = null; J.trecho++; }
    return true;
  }

  G.JORNADA = { TRECHOS, PARADAS, MIN_BARALHO, MOCHILA, levar, sugerirMochila, alternarMochila, novaJornada, iniciarTrecho, concluirTrecho, placarFinal, escolherParada, encaixar, recrutarGuilda, tirarCarta, seguir };
  if (typeof module !== 'undefined') module.exports = G.JORNADA;
})(typeof globalThis !== 'undefined' ? globalThis : this);
