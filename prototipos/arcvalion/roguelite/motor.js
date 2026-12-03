// Motor do Arcvalion roguelite: o mesmo código roda no simulador (node) e no jogo (navegador).
// Regras centrais:
//  - Turno: mana 3, mão 5. Cartas custam de 0 a 3 (o lacre).
//  - Cadência: jogar custo maior em 1 que a carta anterior sobe a Cadência crescente; repetir o custo sobe a repetida.
//    Crescente paga do jeito da classe (Lâmina: Fúria; Arauto: Palavra; Mercador: Crédito). Repetida dá Defesa a todos.
//  - Golpe = Força × Fúria. Fúria começa em 1. Ousado rola 1d20 por golpe: 1-4 perde 1 de Fúria, 16-19 ganha 1, 20 dobra.
//  - Vultos em fila: só o do Portão (frente) ataca; os Rápidos atacam também da 2ª posição. Aliados apanham primeiro.
(function (G) {
  'use strict';

  // ---------- sorte com semente ----------
  function rng(seed) {
    let a = seed >>> 0;
    return function () {
      a = (a + 0x6D2B79F5) >>> 0; let t = a;
      t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  const d20 = r => 1 + Math.floor(r() * 20);
  function embaralhar(arr, r) { for (let i = arr.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [arr[i], arr[j]] = [arr[j], arr[i]]; } return arr; }

  // ---------- cartas ----------
  // tipo: golpe (Força, alvo frente|fila), guarda (Defesa), palavra (ícones C/M/U num Vulto à escolha), tecnica (efeito)
  const CARTAS = {
    // Lâmina
    corte:      { nome: 'Corte', custo: 0, tipo: 'golpe', forca: 2, texto: 'Golpe: Força 2.' },
    estocada:   { nome: 'Estocada', custo: 1, tipo: 'golpe', forca: 4, texto: 'Golpe: Força 4.' },
    varrida:    { nome: 'Varrida', custo: 2, tipo: 'golpe', forca: 3, alvo: 'fila', texto: 'Golpe em toda a fila: Força 3.' },
    golpe_pesado: { nome: 'Golpe Pesado', custo: 3, tipo: 'golpe', forca: 8, texto: 'Golpe: Força 8.' },
    aparar:     { nome: 'Aparar', custo: 1, tipo: 'guarda', defesa: 6, texto: '+6 Defesa.' },
    grito:      { nome: 'Grito de Guerra', custo: 0, tipo: 'tecnica', efeito: 'grito', texto: 'O próximo golpe: +2 Fúria.' },
    // prêmios da Lâmina
    investida:  { nome: 'Investida', custo: 2, tipo: 'golpe', forca: 6, efeito: 'empurrar_atras', texto: 'Golpe: Força 6. Se não matar, o Vulto vai para o fim da fila.' },
    lamina_dupla: { nome: 'Lâmina Dupla', custo: 1, tipo: 'golpe', forca: 2, vezes: 2, texto: 'Golpe duas vezes: Força 2.' },
    furia_rubra: { nome: 'Fúria Rubra', custo: 2, tipo: 'tecnica', efeito: 'furia_rubra', texto: 'Ímpeto +2 nesta luta.' },
    escudo_carvalho: { nome: 'Escudo de Carvalho', custo: 1, tipo: 'guarda', defesa: 7, texto: '+7 Defesa.' },
    execucao:   { nome: 'Execução', custo: 3, tipo: 'golpe', forca: 5, efeito: 'execucao', texto: 'Golpe: Força 5. Fúria ×2 se o Vulto estiver ferido.' },

    // Arauto
    palavra_mansa: { nome: 'Palavra Mansa', custo: 0, tipo: 'palavra', icones: { C: 1 }, texto: '+1 Confiança num Vulto.' },
    promessa:   { nome: 'Promessa', custo: 1, tipo: 'palavra', icones: { M: 1, C: 1 }, texto: '+1 Valor e +1 Confiança num Vulto.' },
    prazo:      { nome: 'Prazo', custo: 1, tipo: 'palavra', icones: { U: 2 }, texto: '+2 Urgência num Vulto.' },
    argumento:  { nome: 'Argumento', custo: 2, tipo: 'palavra', icones: { C: 1, M: 1, U: 1 }, texto: '+1 de cada Palavra num Vulto.' },
    escuta:     { nome: 'Escuta', custo: 0, tipo: 'guarda', defesa: 3, texto: '+3 Defesa.' },
    cajado:     { nome: 'Cajado', custo: 1, tipo: 'golpe', forca: 3, texto: 'Golpe: Força 3.' },
    // prêmios do Arauto
    juramento:  { nome: 'Juramento', custo: 2, tipo: 'palavra', icones: { M: 2, C: 1 }, texto: '+2 Valor e +1 Confiança num Vulto.' },
    clamor:     { nome: 'Clamor', custo: 1, tipo: 'tecnica', efeito: 'clamor', texto: 'Seus Aliados atacam agora.' },
    abrigo:     { nome: 'Abrigo', custo: 1, tipo: 'tecnica', efeito: 'abrigo', texto: 'Cada Aliado recupera 4 de Vida. +3 Defesa.' },
    sermao:     { nome: 'Sermão', custo: 3, tipo: 'palavra', icones: { C: 2, M: 2, U: 2 }, texto: '+2 de cada Palavra num Vulto.' },
    eco:        { nome: 'Eco', custo: 0, tipo: 'palavra', icones: { U: 1 }, compra: 1, texto: '+1 Urgência. Compre 1 carta.' },

    // Mercador
    moeda:      { nome: 'Moeda', custo: 0, tipo: 'tecnica', credito: 1, texto: '+1 Crédito.' },
    contrato:   { nome: 'Contrato', custo: 1, tipo: 'tecnica', credito: 2, compra: 1, texto: '+2 Crédito. Compre 1 carta.' },
    lamina_contratada: { nome: 'Lâmina Contratada', custo: 1, tipo: 'golpe', forca: 3, texto: 'Golpe: Força 3.' },
    suborno:    { nome: 'Suborno', custo: 0, tipo: 'tecnica', efeito: 'suborno', texto: 'Pague 2 Crédito: o Vulto da frente vai para o fim da fila.' },
    bolsa_pesada: { nome: 'Bolsa Pesada', custo: 2, tipo: 'golpe', forca: 0, efeito: 'bolsa', texto: 'Golpe: Força igual à metade do seu Crédito.' },
    balcao_guarda: { nome: 'Muralha Paga', custo: 1, tipo: 'guarda', defesa: 4, efeito: 'muralha_paga', texto: '+4 Defesa. +1 Defesa por 3 Crédito que você tem.' },
    // catálogo do Balcão (o Mercador compra no meio da luta)
    besta:      { nome: 'Besta de Repetição', custo: 1, tipo: 'golpe', forca: 3, vezes: 2, preco: 4, texto: 'Golpe duas vezes: Força 3.' },
    mercenario: { nome: 'Mercenário', custo: 2, tipo: 'golpe', forca: 9, preco: 4, texto: 'Golpe: Força 7.' },
    pavio:      { nome: 'Barril de Pólvora', custo: 2, tipo: 'golpe', forca: 4, alvo: 'fila', preco: 5, texto: 'Golpe em toda a fila: Força 4.' },
    escudeiro:  { nome: 'Escudeiro Pago', custo: 0, tipo: 'guarda', defesa: 6, preco: 3, texto: '+6 Defesa.' },
    agiota:     { nome: 'Agiota', custo: 0, tipo: 'tecnica', credito: 3, preco: 3, texto: '+3 Crédito.' },
    lucro:      { nome: 'Lucro Rápido', custo: 1, tipo: 'tecnica', credito: 1, compra: 2, preco: 3, texto: '+1 Crédito. Compre 2 cartas.' },
  };

  // ---------- classes (heróis) ----------
  const CLASSES = {
    lamina: {
      nome: 'Lâmina', vida: 56, poder: 'Ímpeto',
      resumo: 'Mata. A Cadência crescente dá +2 Fúria por degrau. Cada Vulto morto dá +1 Ímpeto (Fúria em todo golpe até o fim da luta) e Sangue Quente: +2 Vida.',
      baralho: ['corte', 'corte', 'corte', 'estocada', 'estocada', 'varrida', 'golpe_pesado', 'aparar', 'aparar', 'grito'],
      premios: ['investida', 'lamina_dupla', 'furia_rubra', 'escudo_carvalho', 'execucao', 'estocada', 'varrida'],
      cadencia: 'furia', degrau: 2,
    },
    arauto: {
      nome: 'Arauto', vida: 44, poder: 'Aliados',
      resumo: 'Convence. Completar a Palavra de um Vulto o torna Aliado: ele ataca o Vulto do Portão no fim de cada turno, segura os golpes dos Vultos de trás e continua nas próximas lutas (até 4). A Cadência crescente dá +1 Palavra por degrau. Fala com qualquer Vulto da fila.',
      baralho: ['palavra_mansa', 'palavra_mansa', 'promessa', 'promessa', 'prazo', 'argumento', 'escuta', 'escuta', 'cajado', 'cajado'],
      premios: ['juramento', 'clamor', 'abrigo', 'sermao', 'eco', 'argumento', 'prazo'],
      cadencia: 'palavra', degrau: 1, maxAliados: 4,
    },
    mercador: {
      nome: 'Mercador', vida: 46, poder: 'Balcão',
      resumo: 'Compra. Capital: cada 9 de Crédito guardado dá +1 Fúria em todo golpe. No meio da luta, gasta Crédito no Balcão: a carta comprada vai para a mão e fica no baralho. Suborna Vultos para o fim da fila. A Bolsa Pesada bate com metade do Crédito guardado. A Cadência crescente dá +1 Crédito por degrau.',
      baralho: ['moeda', 'moeda', 'moeda', 'contrato', 'contrato', 'lamina_contratada', 'lamina_contratada', 'suborno', 'bolsa_pesada', 'balcao_guarda'],
      premios: ['contrato', 'lamina_contratada', 'bolsa_pesada', 'suborno', 'balcao_guarda'],
      catalogo: ['besta', 'mercenario', 'pavio', 'escudeiro', 'agiota', 'lucro'],
      cadencia: 'credito', degrau: 1, creditoInicial: 4, capital: 9,
    },
  };

  // ---------- Vultos ----------
  // palavra: o que o Arauto precisa completar; null = não negocia
  const VULTOS = {
    cinzento:  { nome: 'Cinzento', vida: 9, ataque: 3, palavra: { C: 2 }, credito: 1 },
    uivante:   { nome: 'Uivante', vida: 7, ataque: 3, rapido: true, palavra: { U: 2 }, credito: 1 },
    sentinela: { nome: 'Sentinela Oca', vida: 13, ataque: 3, escudo: 2, palavra: { C: 1, M: 1, U: 1 }, credito: 2 },
    brutamontes: { nome: 'Brutamontes de Cinza', vida: 20, ataque: 6, palavra: { M: 2, C: 2 }, credito: 2 },
    lobo_cinza: { nome: 'Lobo de Cinza', vida: 10, ataque: 4, rapido: true, palavra: { U: 2, C: 1 }, credito: 1 },
    vigia:     { nome: 'O Vigia dos Mil Olhos', vida: 70, ataque: 7, fortifica: 1, palavra: null, chefe: true, invoca: 'cinzento', credito: 6,
                 regra: 'Mil Olhos: a cada 2 turnos chama um Cinzento para o fim da fila. Ganha +1 Ataque por turno.' },
  };
  const ENCONTROS = [
    ['cinzento', 'cinzento', 'uivante'],
    ['sentinela', 'cinzento', 'uivante'],
    ['brutamontes', 'cinzento', 'lobo_cinza'],
    ['vigia'],
  ];

  // ---------- estado ----------
  let UID = 1;
  function instCarta(id) { return { uid: UID++, id, mel: [null, null] }; }
  const ESCALA = { vida: 5, ataque: 2.8, palavra: 3.5, chefe: 3.8 };  // calibrado no simulador (bot ~50% por classe)
  function instVulto(id) { const v = VULTOS[id]; const fv = v.chefe ? ESCALA.chefe : ESCALA.vida, fa = v.chefe ? 1 : ESCALA.ataque; const vd = Math.round(v.vida * fv); return { uid: UID++, id, vida: vd, vidaMax: vd, ataque: Math.round(v.ataque * fa), pal: v.palavra ? Object.fromEntries(Object.entries(v.palavra).map(([k, n]) => [k, Math.round(n * ESCALA.palavra)])) : null, prog: { C: 0, M: 0, U: 0 } }; }

  function novaPartida(classe, opt = {}) {
    const c = CLASSES[classe], r = rng(opt.seed ?? 1);
    return {
      classe, modo: opt.modo || 'firme', r, vida: c.vida, vidaMax: c.vida, credito: c.creditoInicial || 0,
      baralho: c.baralho.map(instCarta), aliados: [], luta: 0, fim: null, log: [],
    };
  }

  function iniciarLuta(P, ids) {
    const L = {
      fila: ids.map(instVulto), compra: embaralhar(P.baralho.slice(), P.r), mao: [], descarte: [],
      mana: 3, manaMax: 3, defesa: 0, impeto: 0, furiaProx: 0, turno: 0,
      cad: { ultimo: null, cresc: 1, rep: 1 }, balcao: [], fim: null,
    };
    P.L = L; P.luta++;
    novoTurno(P);
    return L;
  }

  function comprar(P, n) {
    const L = P.L;
    for (let i = 0; i < n; i++) {
      if (!L.compra.length) { if (!L.descarte.length) return; L.compra = embaralhar(L.descarte, P.r); L.descarte = []; }
      L.mao.push(L.compra.pop());
    }
  }

  function novoTurno(P) {
    const L = P.L; L.turno++; L.mana = L.manaMax; L.defesa = 0; L.furiaProx = 0; L.cad = { ultimo: null, cresc: 1, rep: 1 };
    comprar(P, 5 - L.mao.length);
    if (P.classe === 'mercador') {
      const cat = CLASSES.mercador.catalogo; L.balcao = [];
      while (L.balcao.length < 2) { const id = cat[Math.floor(P.r() * cat.length)]; if (!L.balcao.includes(id)) L.balcao.push(id); }
    }
    const ch = L.fila.find(v => VULTOS[v.id].invoca);
    if (ch && L.turno > 1 && L.turno % 2 === 1) L.fila.push(instVulto(VULTOS[ch.id].invoca));
  }

  // melhorias: {forca, furia, xfuria, defesa, icone:{...}, credito, compra}
  function somaMel(carta, k) { return carta.mel.reduce((s, m) => s + (m && m[k] ? m[k] : 0), 0); }

  // Joga a carta da mão no índice i. alvo = índice na fila (palavra) ; devolve os passos (para a conta animada) ou null
  function jogar(P, i, alvo = 0) {
    const L = P.L, carta = L.mao[i]; if (!carta) return null;
    const d = CARTAS[carta.id], C = CLASSES[P.classe];
    if (d.custo > L.mana) return null;
    if (d.efeito === 'suborno' && (P.credito < 2 || L.fila.length < 2)) return null;
    L.mana -= d.custo; L.mao.splice(i, 1);
    const passos = [{ t: 'carta', nome: d.nome }];
    // Cadência
    const cad = L.cad;
    if (cad.ultimo === null) { cad.cresc = 1; cad.rep = 1; }
    else if (d.custo === cad.ultimo + 1) { cad.cresc++; cad.rep = 1; }
    else if (d.custo === cad.ultimo) { cad.rep++; cad.cresc = 1; }
    else { cad.cresc = 1; cad.rep = 1; }
    cad.ultimo = d.custo;
    const degraus = cad.cresc - 1;
    if (cad.rep > 1) { const dd = 2 * (cad.rep - 1); L.defesa += dd; passos.push({ t: 'cad', txt: `Cadência repetida ×${cad.rep}`, defesa: dd }); }
    let extraFuria = 0, extraPalavra = 0;
    if (degraus > 0) {
      const v = degraus * C.degrau;
      if (C.cadencia === 'furia') { extraFuria = v; passos.push({ t: 'cad', txt: `Cadência crescente ${cad.cresc}`, furia: v }); }
      if (C.cadencia === 'palavra') { extraPalavra = v; passos.push({ t: 'cad', txt: `Cadência crescente ${cad.cresc}`, palavra: v }); }
      if (C.cadencia === 'credito') { P.credito += v; passos.push({ t: 'cad', txt: `Cadência crescente ${cad.cresc}`, credito: v }); }
    }
    // efeito por tipo
    if (d.tipo === 'golpe') {
      let forca = (d.efeito === 'bolsa' ? Math.floor(P.credito / 2) : d.forca) + somaMel(carta, 'forca');
      let furia = 1 + extraFuria + L.impeto + L.furiaProx + somaMel(carta, 'furia') + (C.capital ? Math.floor(P.credito / C.capital) : 0);
      L.furiaProx = 0;
      const xf = carta.mel.reduce((s, m) => s * (m && m.xfuria ? m.xfuria : 1), 1);
      furia *= xf;
      const vezes = d.vezes || 1;
      for (let k = 0; k < vezes; k++) {
        if (!L.fila.length) break;
        let f = furia;
        if (d.efeito === 'execucao' && L.fila[0].vida < L.fila[0].vidaMax) f *= 2;
        if (P.modo === 'ousado') {
          const n = d20(P.r); let nf = f;
          if (n === 20) nf = f * 2; else if (n >= 16) nf = f + 1; else if (n <= 4) nf = Math.max(1, f - 1);
          passos.push({ t: 'd20', n, antes: f, depois: nf }); f = nf;
        }
        const dano = forca * f;
        passos.push({ t: 'golpe', forca, furia: f, dano });
        const alvos = d.alvo === 'fila' ? L.fila.slice() : [L.fila[0]];
        for (const v of alvos) ferir(P, v, dano, passos);
        if (d.efeito === 'empurrar_atras' && L.fila.length > 1 && alvos[0].vida > 0) { L.fila.push(L.fila.shift()); passos.push({ t: 'efeito', txt: 'Vulto empurrado para o fim da fila' }); }
      }
    }
    if (d.tipo === 'guarda') {
      let df = d.defesa + somaMel(carta, 'defesa');
      if (d.efeito === 'muralha_paga') df += Math.floor(P.credito / 3);
      L.defesa += df; passos.push({ t: 'defesa', v: df });
    }
    if (d.tipo === 'palavra') {
      const v = L.fila[Math.min(alvo, L.fila.length - 1)];
      if (v) {
        const ic = Object.assign({}, d.icones);
        const mi = carta.mel.reduce((o, m) => { if (m && m.icone) for (const k in m.icone) o[k] = (o[k] || 0) + m.icone[k]; return o; }, {});
        for (const k in mi) ic[k] = (ic[k] || 0) + mi[k];
        if (extraPalavra) { const falta = faltaPalavra(v); const k = falta.length ? falta[0] : Object.keys(ic)[0]; ic[k] = (ic[k] || 0) + extraPalavra; }
        falar(P, v, ic, passos);
      }
    }
    if (d.credito) { P.credito += d.credito + somaMel(carta, 'credito'); passos.push({ t: 'credito', v: d.credito }); }
    if (d.efeito === 'grito') { L.furiaProx += 2; passos.push({ t: 'efeito', txt: 'Próximo golpe +2 Fúria' }); }
    if (d.efeito === 'furia_rubra') { L.impeto += 2; passos.push({ t: 'efeito', txt: 'Ímpeto +2' }); }
    if (d.efeito === 'suborno') { P.credito -= 2; L.fila.push(L.fila.shift()); passos.push({ t: 'efeito', txt: 'Subornado: o Vulto foi para o fim da fila' }); }
    if (d.efeito === 'clamor') ataqueAliados(P, passos);
    if (d.efeito === 'abrigo') { P.aliados.forEach(a => a.vida = Math.min(a.vidaMax, a.vida + 4)); L.defesa += 3; passos.push({ t: 'efeito', txt: 'Aliados +4 Vida, +3 Defesa' }); }
    const cp = (d.compra || 0) + somaMel(carta, 'compra'); if (cp) comprar(P, cp);
    L.descarte.push(carta);
    checarFim(P);
    return passos;
  }

  function faltaPalavra(v) {
    const pal = v.pal; if (!pal) return [];
    return Object.keys(pal).filter(k => v.prog[k] < pal[k]);
  }
  function falar(P, v, ic, passos) {
    const pal = v.pal;
    if (!pal) { passos.push({ t: 'efeito', txt: `${VULTOS[v.id].nome} não negocia` }); return; }
    for (const k in ic) v.prog[k] = Math.min(pal[k] || 0, v.prog[k] + ic[k]);
    passos.push({ t: 'palavra', ic, alvo: VULTOS[v.id].nome });
    if (!faltaPalavra(v).length) converter(P, v, passos);
  }
  function converter(P, v, passos) {
    const L = P.L; L.fila.splice(L.fila.indexOf(v), 1);
    const max = CLASSES[P.classe].maxAliados || 0;
    if (P.aliados.length < max) { P.aliados.push({ uid: v.uid, id: v.id, nome: VULTOS[v.id].nome, vida: Math.max(v.vida, 6), vidaMax: v.vidaMax, ataque: Math.ceil(v.ataque * 0.75) }); passos.push({ t: 'aliado', nome: VULTOS[v.id].nome }); }
    else passos.push({ t: 'efeito', txt: `${VULTOS[v.id].nome} foi embora em paz` });
    P.credito += VULTOS[v.id].credito;
  }
  function ferir(P, v, dano, passos) {
    const L = P.L, esc = VULTOS[v.id].escudo || 0, d = Math.max(0, dano - esc);
    v.vida -= d;
    if (v.vida <= 0) {
      L.fila.splice(L.fila.indexOf(v), 1); P.credito += VULTOS[v.id].credito;
      passos.push({ t: 'morte', nome: VULTOS[v.id].nome });
      if (P.classe === 'lamina') { L.impeto++; const c = Math.min(2, P.vidaMax - P.vida); P.vida += c; passos.push({ t: 'efeito', txt: `Ímpeto ${L.impeto}` + (c ? `, +${c} Vida` : '') }); }
    }
  }
  function ataqueAliados(P, passos) {
    const L = P.L;
    for (const a of P.aliados) { if (!L.fila.length) break; passos.push({ t: 'aliado_ataca', nome: a.nome, dano: a.ataque }); ferir(P, L.fila[0], a.ataque, passos); }
  }

  // Balcão do Mercador
  function comprarBalcao(P, j) {
    const L = P.L, id = L.balcao[j]; if (!id) return false;
    const preco = CARTAS[id].preco; if (P.credito < preco) return false;
    P.credito -= preco; L.balcao.splice(j, 1);
    const c = instCarta(id); L.mao.push(c); P.baralho.push(c);
    return true;
  }

  // O que os Vultos vão fazer no fim do turno (para mostrar a intenção e para o bot)
  function intencao(P) {
    const L = P.L, at = [];
    L.fila.forEach((v, i) => { if (i === 0 || (i === 1 && VULTOS[v.id].rapido)) at.push({ uid: v.uid, dano: v.ataque }); });
    return at;
  }

  function encerrarTurno(P) {
    const L = P.L, passos = [];
    ataqueAliados(P, passos);
    if (!checarFim(P)) {
      intencao(P).forEach((a, n) => {
        let dano = a.dano;
        // o Vulto da frente mira o herói; os outros que atacam miram o primeiro Aliado, se houver
        if (n > 0 && P.aliados.length) {
          const al = P.aliados[0]; al.vida -= dano;
          if (al.vida <= 0) { P.aliados.shift(); passos.push({ t: 'efeito', txt: `${al.nome} caiu` }); }
          return;
        }
        const b = Math.min(L.defesa, dano); L.defesa -= b; dano -= b;
        if (dano > 0) { P.vida -= dano; passos.push({ t: 'dano', v: dano }); }
      });
      L.fila.forEach(v => { if (VULTOS[v.id].fortifica) v.ataque += VULTOS[v.id].fortifica; });
      L.descarte.push(...L.mao); L.mao = [];
      if (!checarFim(P)) novoTurno(P);
    }
    return passos;
  }

  function checarFim(P) {
    const L = P.L;
    if (P.vida <= 0) { L.fim = 'derrota'; P.fim = 'derrota'; return true; }
    if (!L.fila.length) { L.fim = 'vitoria'; return true; }
    return false;
  }

  // Depois de cada vitória: descanso e prêmio (1 de 3 cartas da classe)
  function oferecerPremios(P) {
    const pool = CLASSES[P.classe].premios.slice(); embaralhar(pool, P.r); return pool.slice(0, 3);
  }
  function aceitarPremio(P, id) { if (id) P.baralho.push(instCarta(id)); }
  function descansar(P) { P.vida = Math.min(P.vidaMax, P.vida + Math.round(P.vidaMax * 0.3)); P.aliados.forEach(a => a.vida = Math.min(a.vidaMax, a.vida + Math.round(a.vidaMax * 0.3))); P.credito += Math.min(5, Math.floor(P.credito / 5)); }

  // cópia leve do estado, para o bot testar jogadas
  function clonar(P) {
    const L = P.L;
    const cv = v => ({ ...v, prog: { ...v.prog } });  // pal não muda, pode ser compartilhado
    const cc = c => ({ ...c, mel: c.mel.slice() });
    const Q = { ...P, modo: 'firme', aliados: P.aliados.map(a => ({ ...a })), baralho: P.baralho, r: rng(12345) };
    Q.L = { ...L, fila: L.fila.map(cv), compra: L.compra.slice(), mao: L.mao.map(cc), descarte: L.descarte.slice(), cad: { ...L.cad }, balcao: L.balcao.slice() };
    return Q;
  }

  G.ARC = { ESCALA, rng, d20, CARTAS, CLASSES, VULTOS, ENCONTROS, novaPartida, iniciarLuta, jogar, encerrarTurno, intencao,
            comprarBalcao, oferecerPremios, aceitarPremio, descansar, clonar, faltaPalavra };
  if (typeof module !== 'undefined') module.exports = G.ARC;
})(typeof globalThis !== 'undefined' ? globalThis : this);
