// O Legado: o que fica de uma Descida para a outra (pedido do editor, 04/12/2026).
// Toda Descida, vencida ou perdida, rende Memórias. No Acampamento, as Memórias viram melhorias permanentes.
// A Densidade da Névoa é a dificuldade opcional: mais perigo, mais Memórias (ideia de gênero do Pacto de Punição de Hades).
// Referências e números: LEGADO.md. Guardado no navegador (localStorage), por aparelho.
(function (G) {
  'use strict';

  // melhorias permanentes: cada nível custa mais (como no Rogue Legacy, comprar encarece)
  const MELHORIAS = [
    { id: 'vida', nome: 'Coração Endurecido', texto: '+2 de Vida máxima', custos: [8, 16, 28, 44, 64, 88, 115, 145] },
    { id: 'bolsa', nome: 'Bolsa Herdada', texto: '+4 de Crédito no começo da Descida', custos: [5, 12, 22] },
    { id: 'oleo', nome: 'Lanterna Maior', texto: '+2 de Óleo no começo e +2 no máximo da lanterna', custos: [6, 14, 26] },
    { id: 'aliados', nome: 'Nomes Lembrados', texto: 'Começa a Descida com +1 Aliado', custos: [12, 28, 50] },
    { id: 'guarda', nome: 'Escudo Velho', texto: '+1 de Guarda no começo de cada turno (segura o revide)', custos: [18, 45, 85] },
    { id: 'faisca', nome: 'Primeira Faísca', texto: '+1 de energia no primeiro turno de cada luta', custos: [20, 50, 95] },
    { id: 'brasa', nome: 'Brasa Viva', texto: '+2% de Vultos de Brasa', custos: [15, 35, 60] },
    { id: 'heranca', nome: 'Carta Herdada', texto: 'Começa a Descida com 1 carta rara sorteada', custos: [30] },
    { id: 'lanterna', nome: 'A Última Lanterna', texto: '1 vez por Descida, ao cair, você levanta com metade da Vida', custos: [70] },
  ];
  // Densidade da Névoa: cada nível soma o anterior e multiplica as Memórias
  const DENSIDADE = [
    { nome: 'Névoa rala', texto: 'A Descida normal.', mult: 1 },
    { nome: 'Névoa densa', texto: 'Todo Vulto tem +1 de Ataque.', mult: 1.5 },
    { nome: 'Névoa sufocante', texto: 'E os chefes têm +5 de Vida, e o revide bate +1.', mult: 2 },
    { nome: 'Coração da Névoa', texto: 'E todo Vulto chega com +1 de Fortificação; você começa com −3 de Óleo e −2 de Vida máxima.', mult: 2.5 },
  ];
  const VAZIO = () => ({ memorias: 0, total: 0, niveis: {}, descidas: 0, vitorias: 0, melhorProf: 0, densidadeMax: 0, densidade: 0 });
  const CHAVE = 'arc_legado';

  function carregar() { try { const j = JSON.parse(localStorage.getItem(CHAVE) || 'null'); return j ? { ...VAZIO(), ...j, niveis: { ...(j.niveis || {}) } } : VAZIO(); } catch (e) { return VAZIO(); } }
  function salvar(L) { try { localStorage.setItem(CHAVE, JSON.stringify(L)); } catch (e) {} }
  const nivel = (L, id) => (L && L.niveis[id]) || 0;
  function custo(L, m) { const n = nivel(L, m.id); return n < m.custos.length ? m.custos[n] : null; }
  function comprar(L, id) { const m = MELHORIAS.find(x => x.id === id); const c = m && custo(L, m); if (c == null || L.memorias < c) return false; L.memorias -= c; L.niveis[id] = nivel(L, id) + 1; return true; }

  // Memórias de uma Descida (ganha sempre, vencendo ou perdendo)
  function memoriasDa(R) {
    const h = R.historico || [];
    const lutas = h.filter(x => x.resultado === 'vitoria');
    const por = {
      tentativa: 5,  // toda Descida ensina alguma coisa, mesmo a que acaba na primeira luta
      vultos: R.vultosVencidos || 0,
      lutas: lutas.filter(x => x.tipo === 'luta').length * 2,
      elites: lutas.filter(x => x.tipo === 'elite').length * 5,
      chefes: lutas.filter(x => x.tipo === 'chefe').length * 12 + (R.convertidos || 0) * 6,
      fendas: (R.fendas || 0) * 4,
      desvendar: R.desvendouPts || 0,
      fim: R.fim === 'vitoria' ? 20 : 0,
    };
    const base = Object.values(por).reduce((a, b) => a + b, 0);
    const mult = DENSIDADE[R.densidade || 0].mult;
    return { por, base, mult, total: Math.round(base * mult) };
  }
  // entrega as Memórias de uma Descida terminada (uma vez só)
  function entregar(L, R) {
    if (R.memEntregue) return R.memEntregue;
    const m = memoriasDa(R); R.memEntregue = m;
    L.memorias += m.total; L.total += m.total; L.descidas++;
    L.melhorProf = Math.max(L.melhorProf, R.fim === 'vitoria' ? R.prof + 1 : R.prof);
    if (R.fim === 'vitoria') { L.vitorias++; if ((R.densidade || 0) >= L.densidadeMax && L.densidadeMax < DENSIDADE.length - 1) L.densidadeMax = (R.densidade || 0) + 1; }
    salvar(L); return m;
  }

  G.LEGADO = { MELHORIAS, DENSIDADE, carregar, salvar, nivel, custo, comprar, memoriasDa, entregar, VAZIO };
  if (typeof module !== 'undefined') module.exports = G.LEGADO;
})(typeof globalThis !== 'undefined' ? globalThis : this);
