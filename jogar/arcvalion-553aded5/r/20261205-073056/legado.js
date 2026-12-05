// O Legado: o que fica de uma Descida para a outra (pedido do editor, 04/12/2026; Acampamento 2.0 no mesmo dia).
// Ideias de gênero do Hades (LEGADO.md): várias moedas, cada uma vinda de uma fonte, e cada uma comprando uma parte do Acampamento.
//   Memórias (toda Descida)          -> a Fogueira dos Nomes (talentos, cada um com uma versão alternativa)
//   Chaves de Ferro (cada chefe)     -> abrir fileiras e versões da Fogueira, refazer a Fogueira, subir Lembranças
//   Pedras da Névoa (Fendas, Elites) -> as Obras do Acampamento
//   Cinza Fria (vencer o Rei-Cinza)  -> os Aspectos do baralho inicial
//   Lembranças: o poder de cada chefe convencido, 1 equipada por Descida; Profecias: objetivos que pagam as moedas raras.
// Meta do autor: maximizar tudo leva cerca de 200 Descidas (custos calibrados com a renda medida por Descida, 04/12/2026); com tudo no máximo, vencer o Rei-Cinza fica perto de 40% (o teto).
// Guardado no navegador (localStorage), por aparelho.
(function (G) {
  'use strict';

  // ---------- a Fogueira dos Nomes (Memórias) ----------
  // fila: 1 já aberta; 2 e 3 se abrem com Chaves. alt: a versão alternativa (abre com Chaves; usa os mesmos níveis).
  const FILAS = { 1: 0, 2: 40, 3: 120 };
  const MELHORIAS = [
    { id: 'vida', fila: 1, nome: 'Coração Endurecido', texto: '+1 de Vida máxima por nível', custos: [15, 30, 50, 75, 110, 170, 240, 320, 420, 530],
      alt: { nome: 'Fôlego', texto: '+1 de Vida ao vencer cada luta, por nível' } },
    { id: 'bolsa', fila: 1, nome: 'Bolsa Herdada', texto: '+4 de Crédito no começo da Descida, por nível', custos: [10, 30, 65, 125, 225],
      alt: { nome: 'Faro do Mascate', texto: 'No Mascate, cartas custam 1 a menos por nível' } },
    { id: 'oleo', fila: 1, nome: 'Lanterna Maior', texto: '+2 de Óleo no começo e no máximo, por nível', custos: [10, 30, 65, 125, 225],
      alt: { nome: 'Pés Leves', texto: '+1 passo sem gastar Óleo em cada Profundeza, por nível' } },
    { id: 'aliados', fila: 2, nome: 'Nomes Lembrados', texto: '+1 Aliado no começo da Descida, por nível', custos: [20, 55, 125, 240, 390],
      alt: { nome: 'Voz Firme', texto: 'Na Audiência, o chefe resiste 1 a menos por nível' } },
    { id: 'guarda', fila: 2, nome: 'Escudo Velho', texto: '+1 de Guarda no começo de cada turno, por nível', custos: [55, 210, 560],
      alt: { nome: 'Pele Grossa', texto: 'O revide dos Vultos bate 1 a menos por nível' } },
    { id: 'faisca', fila: 2, nome: 'Primeira Faísca', texto: '+1 de energia no primeiro turno de cada luta, por nível', custos: [70, 250, 630],
      alt: { nome: 'Mão Cheia', texto: '+1 carta na primeira mão de cada luta, por nível' } },
    { id: 'brasa', fila: 3, nome: 'Brasa Viva', texto: '+2% de Vultos de Brasa por nível', custos: [20, 55, 125, 240, 390],
      alt: { nome: 'Elo Longo', texto: '+1 Elo por turno, por nível' } },
    { id: 'heranca', fila: 3, nome: 'Carta Herdada', texto: 'Começa com 1 carta rara sorteada por nível', custos: [55, 350],
      alt: { nome: 'Baralho Enxuto', texto: 'Começa sem 1 carta inicial fraca por nível' } },
    { id: 'lanterna', fila: 3, nome: 'A Última Lanterna', texto: '1 vez por Descida, ao cair, você levanta com metade da Vida', custos: [140] },
  ];
  const CUSTO_ALT = 50;  // Chaves para abrir cada versão alternativa
  const CUSTO_REFAZER = 1;  // Chave para refazer a Fogueira (devolve as Memórias)

  // ---------- as Obras do Acampamento (Pedras da Névoa + Memórias) ----------
  const OBRAS = [
    { id: 'escolha', nome: 'Mesa de Mapas', texto: 'Nos prêmios de luta, +1 carta para escolher', pedras: [390], memorias: [560] },
    { id: 'santuario', nome: 'Poço de Água Limpa', texto: 'O Santuário cura +2 de Vida por nível', pedras: [130, 290, 520], memorias: [140, 280, 490] },
    { id: 'mascate', nome: 'Barraca do Mascate', texto: 'O Mascate traz +1 carta à venda por nível', pedras: [195, 455], memorias: [210, 420] },
    { id: 'oleo', nome: 'Prensa de Óleo', texto: '+1 de Óleo depois de cada luta, por nível', pedras: [160, 390], memorias: [170, 365] },
    { id: 'tocha', nome: 'Tocheiro', texto: 'Cada Profundeza começa com 1 Clarear de graça', pedras: [325], memorias: [420] },
    { id: 'fenda', nome: 'Mapa dos Esconderijos', texto: '+1 Fenda escondida em cada Profundeza', pedras: [585], memorias: [700] },
  ];

  // ---------- os Aspectos do baralho inicial (Cinza Fria + Memórias); 1 equipado por Descida ----------
  const ASPECTOS = [
    { id: 'espadachim', nome: 'Aspecto do Espadachim', texto: 'A 1ª carta de Espada de cada turno ganha +1 de dano (+2 no nível 3, +3 no nível 5)' },
    { id: 'negociante', nome: 'Aspecto do Negociante', texto: 'A 1ª carta de Palavra de cada turno ganha +1 ícone que falta (+2 no nível 3, +3 no nível 5)' },
    { id: 'mascate', nome: 'Aspecto do Mascate', texto: '+2 de Crédito por luta vencida, por nível' },
  ];
  const ASP_CINZA = [13, 26, 40, 53, 66], ASP_MEM = [140, 280, 490, 770, 1120];

  // ---------- as Lembranças (o poder de cada chefe convencido); 1 equipada por Descida ----------
  // Nv1 ao convencer; Nv2 e Nv3 com Chaves e Memórias. Nv2: +1 Aliado. Nv3: +2 de Vida máxima.
  const LEMB_CHAVES = [35, 90], LEMB_MEM = [210, 560];
  const LEMBRANCA_REI = { id: 'coroa_de_cinza', texto: 'A coroa do Rei-Cinza: começa a Descida com +6 de Crédito e +1 Aliado.' };

  // ---------- o Favor das Casas (decisão do autor, 05/12/2026: "quero o favor das casas") ----------
  // Toda matéria-prima GANHA numa Descida (gasta ou não; o câmbio do Mascate não conta) soma no Favor da Casa dela, para sempre.
  // O Favor sobe sozinho por degraus; não se compra nada. Ideia de gênero do Hades e do Dead Cells: a partida rende a moeda
  // que a conta guarda (fontes em PROFUNDIDADE.md, seção 12). Contar o ganho, e não a sobra, é de propósito: se só a sobra
  // contasse, o jogador economizaria na Oficina e jogaria pior. Os líderes e brasões são os aprovados pelo autor (04/12/2026).
  // Pontos acumulados de cada Casa para cada degrau. Calibrados com o ganho medido por Descida (robô, 05/12/2026: de 3 a 6 de Sal
  // e de Grão, de 6 a 13 de Ferro, de 8 a 15 de Madeira e Pergaminho, de 5 a 9 de Cera): o 1º degrau chega por volta da
  // 3ª Descida e o Selo por volta da 60ª, em toda Casa. O Acampamento inteiro leva cerca de 200.
  const FAVOR_PONTOS = { ferro: [25, 100, 250, 500], pergaminho: [35, 140, 350, 700], madeira: [35, 130, 330, 650], grao: [15, 60, 150, 300], sal: [15, 60, 150, 300], cera: [20, 80, 200, 400] };
  const CASAS_FAVOR = [
    { mp: 'ferro', casa: 'Therion', lider: 'Mestre Ordan Therion', titulo: 'mestre-ferreiro', fala: 'Ferro bom se paga antes. Você pagou.',
      d3: 'Têmpera: a forja Afiada dá +2 de Espada em vez de +1.', selo: 'Selo de Therion: começa a Descida com o Golpe de Guarda já forjado Afiado.' },
    { mp: 'pergaminho', casa: 'Lenmark', lider: 'Dama Isolde Lenmark', titulo: 'a Escrivã-mor', fala: 'Agora está escrito. Agora existe.',
      d3: 'Letra firme: a redação Clara dá +2 ícones à escolha em vez de +1.', selo: 'Selo de Lenmark: começa a Descida com a Palavra Mansa já redigida Clara.' },
    { mp: 'madeira', casa: 'Druvar', lider: 'Capitã Harla Druvar', titulo: 'das Lanças', fala: 'Quem segura a Muralha sou eu. Hoje, você também.',
      d3: 'Escora dupla: na Oficina, Escorar pode ser feito 3 vezes (eram 2).', selo: 'Selo de Druvar: a Muralha tem +1 de Integridade.' },
    { mp: 'grao', casa: 'Vhalden', lider: 'Lorde Aldric Vhalden', titulo: 'o Celeireiro', fala: 'A colheita não espera. Mas guarda um prato para quem volta.',
      d3: 'Mesa farta: o Banquete cura 9 de Vida e dá +3 de Vida máxima (eram 6 e +2).', selo: 'Selo de Vhalden: toda luta vencida cura 1 de Vida.' },
    { mp: 'sal', casa: 'Corwen', lider: 'Mestra Brida Corwen', titulo: 'a Salineira', fala: 'Sal conserva. Agora, a promessa também.',
      d3: 'Salga: obra nova na Oficina, 2 de Sal viram 1 de Grão.', selo: 'Selo de Corwen: o Rastro de sal vale para as 2 lutas seguintes.' },
    { mp: 'cera', casa: 'Sevrin', lider: 'Guardiã Maelle Sevrin', titulo: 'a Cereira', fala: 'O fogo é da cidade. Você ajudou a não deixar apagar.',
      d3: 'Vela longa: na Oficina, a Vigília pode ser feita 3 vezes (eram 2).', selo: 'Selo de Sevrin: +4% de Vultos de Brasa.' },
  ];
  const favorDegraus = c => [
    `Conhecido: no Mascate, 1 de ${({ ferro: 'Ferro', pergaminho: 'Pergaminho', madeira: 'Madeira', grao: 'Grão', sal: 'Sal', cera: 'Cera' })[c.mp]} custa 2 de Crédito em vez de 3.`,
    `Freguês: as obras de ${({ ferro: 'Ferro', pergaminho: 'Pergaminho', madeira: 'Madeira', grao: 'Grão', sal: 'Sal', cera: 'Cera' })[c.mp]} na Oficina custam 1 a menos.`,
    c.d3, c.selo];
  const favorPts = (L, mp) => (L && L.favor && L.favor[mp]) || 0;
  const favorNivel = (L, mp) => (FAVOR_PONTOS[mp] || []).filter(p => favorPts(L, mp) >= p).length;

  // ---------- Densidade da Névoa (o desafio por escolha) ----------
  const DENSIDADE = [
    { nome: 'Névoa rala', texto: 'A Descida normal.', mult: 1 },
    { nome: 'Névoa densa', texto: 'Todo Vulto tem +1 de Ataque.', mult: 1.5 },
    { nome: 'Névoa sufocante', texto: 'E os chefes têm +5 de Vida, e o revide bate +1.', mult: 2 },
    { nome: 'Coração da Névoa', texto: 'E todo Vulto chega com +1 de Fortificação; você começa com −3 de Óleo e −2 de Vida máxima.', mult: 2.5 },
  ];

  // ---------- Profecias (objetivos que pagam as moedas raras) ----------
  const CHEFES_IDS = ['carpideira', 'senhora_meio_dia', 'barqueiro', 'baba_yaga', 'cavaleiro_verde', 'koschei', 'arawn'];
  const NOMES = { carpideira: 'a Carpideira', senhora_meio_dia: 'a Senhora do Meio-Dia', barqueiro: 'o Barqueiro', baba_yaga: 'a Baba Yaga', cavaleiro_verde: 'o Cavaleiro Verde', koschei: 'Koschei', arawn: 'Arawn', rei_cinza: 'o Rei-Cinza' };
  const PROFECIAS = [
    { id: 'primeira', texto: 'Desça pela primeira vez', premio: { chaves: 2 }, ok: (L) => L.descidas >= 1 },
    { id: 'elite', texto: 'Vença uma Elite', premio: { pedras: 5 }, ok: (L) => L.stats.elites >= 1 },
    { id: 'prof3', texto: 'Chegue à Profundeza 3', premio: { chaves: 3 }, ok: (L) => L.melhorProf >= 2 },
    { id: 'prof5', texto: 'Chegue à Profundeza 5', premio: { chaves: 5 }, ok: (L) => L.melhorProf >= 4 },
    { id: 'fendas', texto: 'Ache 10 Fendas (somando as Descidas)', premio: { pedras: 15 }, ok: (L) => L.stats.fendas >= 10 },
    { id: 'vultos', texto: 'Vença 300 Vultos (somando as Descidas)', premio: { pedras: 20 }, ok: (L) => L.stats.vultos >= 300 },
    { id: 'rei', texto: 'Vença o Rei-Cinza', premio: { cinza: 5 }, ok: (L) => L.vitorias >= 1 },
    { id: 'rei5', texto: 'Vença o Rei-Cinza 5 vezes', premio: { cinza: 10 }, ok: (L) => L.vitorias >= 5 },
    ...CHEFES_IDS.concat('rei_cinza').map(id => ({ id: 'conv_' + id, texto: `Convença ${NOMES[id]} na Audiência`, premio: id === 'rei_cinza' ? { cinza: 8 } : { chaves: 4 }, ok: (L) => !!L.lembrancas[id] })),
    ...ASPECTOS.map(a => ({ id: 'asp_' + a.id, texto: `Vença o Rei-Cinza com o ${a.nome}`, premio: { cinza: 5 }, ok: (L) => !!(L.stats.vitAsp || {})[a.id] })),
    ...[1, 2, 3].map(d => ({ id: 'dens' + d, texto: `Vença na ${DENSIDADE[d].nome}`, premio: d === 3 ? { cinza: 10 } : { chaves: 5 * d }, ok: (L) => !!(L.stats.vitDens || {})[d] })),
  ];

  const VAZIO = () => ({ memorias: 0, total: 0, chaves: 0, pedras: 0, cinza: 0, niveis: {}, alt: {}, altAberta: {}, filas: { 1: true }, obras: {}, aspectos: {}, aspecto: null,
    lembrancas: {}, lembranca: null, profecias: {}, stats: { elites: 0, fendas: 0, vultos: 0, vitAsp: {}, vitDens: {} }, descidas: 0, vitorias: 0, melhorProf: 0, densidadeMax: 0, densidade: 0, favor: {} });
  const CHAVE = 'arc_legado';

  function carregar() {
    try { const j = JSON.parse(localStorage.getItem(CHAVE) || 'null'); if (!j) return VAZIO(); const v = VAZIO();
      return { ...v, ...j, niveis: { ...(j.niveis || {}) }, alt: { ...(j.alt || {}) }, altAberta: { ...(j.altAberta || {}) }, filas: { 1: true, ...(j.filas || {}) }, obras: { ...(j.obras || {}) }, aspectos: { ...(j.aspectos || {}) },
        lembrancas: { ...(j.lembrancas || {}) }, favor: { ...(j.favor || {}) }, profecias: { ...(j.profecias || {}) }, stats: { ...v.stats, ...(j.stats || {}) } };
    } catch (e) { return VAZIO(); }
  }
  function salvar(L) { try { localStorage.setItem(CHAVE, JSON.stringify(L)); } catch (e) {} }
  const nivel = (L, id) => (L && L.niveis && L.niveis[id]) || 0;
  function custo(L, m) { const n = nivel(L, m.id); return n < m.custos.length ? m.custos[n] : null; }
  const filaAberta = (L, m) => m.fila === 1 || !!(L.filas && L.filas[m.fila]);
  function comprar(L, id) { const m = MELHORIAS.find(x => x.id === id); const c = m && custo(L, m); if (c == null || L.memorias < c || !filaAberta(L, m)) return false; L.memorias -= c; L.niveis[id] = nivel(L, id) + 1; return true; }
  function abrirFila(L, f) { const c = FILAS[f]; if (L.filas[f] || L.chaves < c) return false; L.chaves -= c; L.filas[f] = true; return true; }
  function abrirAlt(L, id) { if (L.altAberta[id] || L.chaves < CUSTO_ALT) return false; L.chaves -= CUSTO_ALT; L.altAberta[id] = true; return true; }
  function trocarAlt(L, id) { if (!L.altAberta[id]) return false; L.alt[id] = !L.alt[id]; return true; }
  function gastoFogueira(L) { return MELHORIAS.reduce((s, m) => s + m.custos.slice(0, nivel(L, m.id)).reduce((a, b) => a + b, 0), 0); }
  function refazer(L) { if (L.chaves < CUSTO_REFAZER) return false; const g = gastoFogueira(L); if (!g) return false; L.chaves -= CUSTO_REFAZER; L.memorias += g; L.niveis = {}; return true; }
  const obraNivel = (L, id) => (L && L.obras && L.obras[id]) || 0;
  function custoObra(L, o) { const n = obraNivel(L, o.id); return n < o.pedras.length ? { pedras: o.pedras[n], memorias: o.memorias[n] } : null; }
  function comprarObra(L, id) { const o = OBRAS.find(x => x.id === id), c = o && custoObra(L, o); if (!c || L.pedras < c.pedras || L.memorias < c.memorias) return false; L.pedras -= c.pedras; L.memorias -= c.memorias; L.obras[id] = obraNivel(L, id) + 1; return true; }
  const aspNivel = (L, id) => (L && L.aspectos && L.aspectos[id]) || 0;
  function custoAsp(L, id) { const n = aspNivel(L, id); return n < ASP_CINZA.length ? { cinza: ASP_CINZA[n], memorias: ASP_MEM[n] } : null; }
  function comprarAsp(L, id) { const c = custoAsp(L, id); if (!c || L.cinza < c.cinza || L.memorias < c.memorias) return false; L.cinza -= c.cinza; L.memorias -= c.memorias; L.aspectos[id] = aspNivel(L, id) + 1; if (!L.aspecto) L.aspecto = id; return true; }
  function custoLemb(L, id) { const l = L.lembrancas[id]; if (!l || l.nv >= 3) return null; return { chaves: LEMB_CHAVES[l.nv - 1], memorias: LEMB_MEM[l.nv - 1] }; }
  function subirLemb(L, id) { const c = custoLemb(L, id); if (!c || L.chaves < c.chaves || L.memorias < c.memorias) return false; L.chaves -= c.chaves; L.memorias -= c.memorias; L.lembrancas[id].nv++; return true; }

  // tudo o que o Legado muda numa Descida (descida.js lê isto). Aceita também { niveis } simples (simulador).
  function efeitos(L) {
    const n = id => nivel(L, id), alt = id => !!(L && L.alt && L.alt[id]), v = (id, sim) => (alt(id) === sim ? n(id) : 0);
    const lemb = L && L.lembranca && L.lembrancas && L.lembrancas[L.lembranca] ? { id: L.lembranca, nv: L.lembrancas[L.lembranca].nv } : null;
    const asp = L && L.aspecto && aspNivel(L, L.aspecto) ? { id: L.aspecto, nv: aspNivel(L, L.aspecto), bonus: 1 + Math.floor((aspNivel(L, L.aspecto) - 1) / 2) } : null;
    return {
      vida: v('vida', false), curaLuta: v('vida', true),
      credito: 4 * v('bolsa', false), descontoMascate: v('bolsa', true),
      oleo: 2 * v('oleo', false), passosProf: v('oleo', true),
      aliados: v('aliados', false), vozFirme: v('aliados', true),
      guarda: v('guarda', false), peleGrossa: v('guarda', true),
      faisca: v('faisca', false), maoExtra: v('faisca', true),
      brasa: 0.02 * v('brasa', false), eloExtra: v('brasa', true),
      heranca: v('heranca', false), enxuto: v('heranca', true),
      lanterna: n('lanterna') > 0,
      escolhaExtra: obraNivel(L, 'escolha'), santuarioExtra: 2 * obraNivel(L, 'santuario'), mascateExtra: obraNivel(L, 'mascate'),
      oleoLuta: obraNivel(L, 'oleo'), tocha: obraNivel(L, 'tocha') > 0, fendaExtra: obraNivel(L, 'fenda'),
      lembranca: lemb, aspecto: asp,
      favor: Object.fromEntries(CASAS_FAVOR.map(c => [c.mp, favorNivel(L, c.mp)])),
    };
  }

  // Memórias de uma Descida (ganha sempre, vencendo ou perdendo)
  function memoriasDa(R) {
    const h = R.historico || [];
    const lutas = h.filter(x => x.resultado === 'vitoria');
    const por = {
      tentativa: 5,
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
  // as outras moedas de uma Descida
  function moedasDa(R) {
    if (R.ganhos) return { chaves: R.ganhos.chaves || 0, pedras: R.ganhos.pedras || 0, cinza: R.ganhos.cinza || 0 };  // ganhas durante a Descida (descida.js)
    const h = R.historico || [], vit = h.filter(x => x.resultado === 'vitoria');
    const conv = R.convertidosIds || [];
    return {
      chaves: vit.filter(x => x.tipo === 'chefe').length,
      pedras: (R.fendas || 0) * 3 + vit.filter(x => x.tipo === 'elite').length + (R.desvendouPremios || 0),
      cinza: (R.fim === 'vitoria' ? 3 : 0) + (conv.includes('rei_cinza') ? 5 : 0),
    };
  }
  // entrega o que uma Descida terminada rende (uma vez só), registra as Lembranças novas e confere as Profecias
  function entregar(L, R) {
    if (R.memEntregue) return R.memEntregue;
    const m = memoriasDa(R), md = moedasDa(R); R.memEntregue = m; m.moedas = md;
    L.memorias += m.total; L.total += m.total; L.descidas++;
    L.chaves += md.chaves; L.pedras += md.pedras; L.cinza += md.cinza;
    // o Favor das Casas: soma o que a Descida ganhou de cada matéria-prima e anota os degraus novos
    m.favorNovos = []; m.favorGanho = { ...(R.mpGanho || {}) }; L.favor = L.favor || {};
    CASAS_FAVOR.forEach(c => { const g = (R.mpGanho || {})[c.mp] || 0; if (!g) return; const n0 = favorNivel(L, c.mp); L.favor[c.mp] = favorPts(L, c.mp) + g; const n1 = favorNivel(L, c.mp); for (let n = n0 + 1; n <= n1; n++) m.favorNovos.push({ mp: c.mp, casa: c.casa, nivel: n, texto: favorDegraus(c)[n - 1] }); });
    L.melhorProf = Math.max(L.melhorProf, R.fim === 'vitoria' ? R.prof + 1 : R.prof);
    const vit = (R.historico || []).filter(x => x.resultado === 'vitoria');
    L.stats.elites += vit.filter(x => x.tipo === 'elite').length; L.stats.fendas += R.fendas || 0; L.stats.vultos += R.vultosVencidos || 0;
    m.lembNovas = [];
    (R.convertidosIds || []).forEach(id => { if (!L.lembrancas[id]) { L.lembrancas[id] = { nv: 1, usos: 0 }; m.lembNovas.push(id); } });
    if (L.lembranca && L.lembrancas[L.lembranca]) L.lembrancas[L.lembranca].usos = (L.lembrancas[L.lembranca].usos || 0) + 1;
    // REGISTRO DE USO (PROFUNDIDADE.md, Etapa 6 adiantada): em quantas Descidas cada carta, Espólio, Preceito e melhoria esteve, e em quantas delas houve vitória.
    // Fica só no aparelho. Serve para calibrar a dificuldade com partidas reais, sem depender do robô.
    try { const u = L.uso = L.uso || {}, ids = new Set(); (R.baralho || []).forEach(c => { ids.add(c.id); if (c.mel) { c.mel.sup && ids.add(c.mel.sup); c.mel.inf && ids.add(c.mel.inf); } }); Object.keys(R.mels || {}).forEach(k => ids.add('mel:' + k));
      ids.forEach(id => { const x = u[id] = u[id] || [0, 0]; x[0]++; if (R.fim === 'vitoria') x[1]++; }); const d = L.usoDens = L.usoDens || {}, kd = String(R.densidade || 0), y = d[kd] = d[kd] || [0, 0]; y[0]++; if (R.fim === 'vitoria') y[1]++; } catch (e) {}
    if (R.fim === 'vitoria') {
      L.vitorias++;
      if (R.aspecto) L.stats.vitAsp[R.aspecto] = true;
      L.stats.vitDens[R.densidade || 0] = true;
      if ((R.densidade || 0) >= L.densidadeMax && L.densidadeMax < DENSIDADE.length - 1) L.densidadeMax = (R.densidade || 0) + 1;
    }
    m.profecias = [];
    PROFECIAS.forEach(p => { if (!L.profecias[p.id] && p.ok(L)) { L.profecias[p.id] = true; for (const k in p.premio) L[k] += p.premio[k]; m.profecias.push(p); } });
    salvar(L); return m;
  }

  G.LEGADO = { FAVOR_PONTOS, CASAS_FAVOR, favorDegraus, favorPts, favorNivel, MELHORIAS, FILAS, CUSTO_ALT, CUSTO_REFAZER, OBRAS, ASPECTOS, ASP_CINZA, ASP_MEM, LEMB_CHAVES, LEMB_MEM, LEMBRANCA_REI, DENSIDADE, PROFECIAS, NOMES,
    carregar, salvar, nivel, custo, comprar, filaAberta, abrirFila, abrirAlt, trocarAlt, refazer, gastoFogueira, obraNivel, custoObra, comprarObra, aspNivel, custoAsp, comprarAsp, custoLemb, subirLemb,
    efeitos, memoriasDa, moedasDa, entregar, VAZIO };
  if (typeof module !== 'undefined') module.exports = G.LEGADO;
})(typeof globalThis !== 'undefined' ? globalThis : this);
