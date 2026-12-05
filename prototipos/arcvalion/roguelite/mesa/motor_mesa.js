// Motor do Arcvalion, jogo de mesa, Teste 1 SOLO (kit/README.md e SISTEMA_DO_JOGO.md), para o playtest digital.
// Regras: as do documento "Arcvalion: sistema do jogo v0.2" + o pacote das 4 regras aprovado em 03/12/2026.
// As cartas vêm de dados_kit.js, gerado de kit/cartas.py (fonte única). Tudo que é leitura nossa de um texto
// ambíguo está marcado com INTERPRETAÇÃO e listado em mesa/INTERPRETACOES.md.
(function (G) {
  'use strict';
  const D = G.KIT_DADOS || (typeof require !== 'undefined' ? require('./dados_kit.js') : null);

  // ---------- sorte com semente ----------
  function rng(seed) {
    let a = seed >>> 0;
    return function () { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  }
  const d20 = r => 1 + Math.floor(r() * 20);
  function embaralhar(a, r) { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
  // Face do d20 (SISTEMA_DO_JOGO.md, "O dado é o d20 comum"): 1-7 Espada, 8-10 Confiança, 11-13 Valor, 14-16 Urgência, 17-20 Estrela da Manhã.
  const face = n => n <= 7 ? 'E' : n <= 10 ? 'C' : n <= 13 ? 'V' : n <= 16 ? 'U' : 'X';

  // ---------- regras fixas do Teste 1 solo ----------
  const REGRAS = {
    vida: 10, acoes: 3, maoInicial: 3, relogio: 8, zonaVermelha: 2, integridade: 3, bastioes: 2,
    reservaCinza: 4,                  // 2 por jogador, mais 2
    dados: [2, 3, 4],                  // Sentinela, Guardião, Vigia-Mor
    limiteMao: [4, 5, 6],              // pacote das 4, regra 2
    // RITMO ROGUELITE (PROPOSTA do editor, 03/12/2026: "tem que ter carta disponível o tempo todo", combos estilo Slay the Spire).
    // Não está no SISTEMA_DO_JOGO.md. Com ritmo desligado, o jogo é o Teste 1 do kit sem mudança.
    ritmo: { revide: true, revideMenos: 1, venceAcao: 0, embaloCada: 2, embaloMax: 99, brasaChance: 0.04, brasaAcao: 1, acoesMax: 12, maoInicial: 5, compra: [5, 5, 5], comboMax: 2, fonte: 'descarte', compraVence: false, ondasIniciais: 2, recompensa: 3, acoes: 3, faseLivre: true, alcanceLivre: true, bauCredito: 3, reiAtk: 4, reiCada: 2, integridade: 4, etapa: 3, precoCarta: 4, precoRemover: 3, guardaSoEstrada: true, danoQueda: 3, descartaMao: true, ganhoSemPena: 3 },
    recrutar: [null, 3, 4],            // Crédito por degrau (Sentinela não recruta: os Ofícios são do Guardião e do Vigia-Mor)
    torres: { balestra: { nome: 'Balestra', custo: 3 }, muralha: { nome: 'Muralha Reforçada', custo: 2 }, tenda: { nome: 'Tenda de Parlamento', custo: 3 } },
    distritosTeste: ['celeiro', 'mercado', 'forja', 'muralha'],
    vigilia: ['Sentinela', 'Guardião', 'Vigia-Mor'],
  };
  // ENERGIA QUE CRESCE (decisão do autor, 05/12/2026: "Energias pros custos mais elevados aumenta a cada turno").
  // 1º turno da luta: 3; cada turno seguinte, +1; teto 7 (o custo mais alto planejado). Ideia de gênero dos jogos de cartas
  // com recurso crescente por turno. Fica fora do modo antigo (ritmo desligado = o Teste 1 do kit, sem mudança).
  const RAMPA = { cada: 1, teto: 7, tabela: globalThis.RAMPA_SIM ? String(globalThis.RAMPA_SIM).split(',').map(Number) : [3, 4, 5, 5, 6, 6, 7] };   // decisão do autor (05/12/2026): chega a 7, mais devagar depois do 3º turno   // tabela: energia de cada turno (o último valor se repete)
  function energiaDoTurno(P) {
    if (!P.ritmo) return REGRAS.acoes;
    if (globalThis.SEM_RAMPA || P.treino) return REGRAS.ritmo.acoes;   // no treino as lições contam com 3
    if (RAMPA.tabela) { const t = RAMPA.tabela; return t[Math.min(t.length, P.rodada || 1) - 1]; }
    return Math.min(RAMPA.teto, REGRAS.ritmo.acoes + RAMPA.cada * Math.max(0, (P.rodada || 1) - 1));
  }
  // BAIRRO COM UM NÚMERO SÓ (decisão do autor, 05/12/2026: "Integridade e defesa do bairro virar um número só").
  // No jogo digital (ritmo), a Defesa fixa do bairro entra na vida dele: cada ponto de Defesa vira 2 losangos (bairro comum 6,
  // Muralha 8). O ataque tira losangos igual ao Ataque. A "Defesa" das cartas vira losangos dourados extras que apanham primeiro
  // e somem no fim do turno (defTemp); a Defesa permanente vira +1 losango de verdade. O modo antigo (kit da mesa) não muda.
  const BAIRRO_DEF_VIDA = 2;
  const escudoBairro = d => d.defesa + d.defTemp + d.defPerm + d.torres.filter(t => t === 'muralha').length * 2;
  const PAL = ['C', 'V', 'U'];
  const NIVEIS = { aprendiz: { nome: 'Aprendiz', de: 3 }, normal: { nome: 'Normal', de: 2 }, pesadelo: { nome: 'Pesadelo', de: 1 } };
  const NOME_IC = { E: 'Espada', C: 'Confiança', V: 'Valor', U: 'Urgência', X: 'Estrela da Manhã' };

  // ---------- o que cada carta de mercador faz (texto em kit/cartas.py) ----------
  // tentativa: cam E/P, E = Espada, ic = ícones da Palavra ('CU' = C ou U, à escolha), mais efeitos.
  // texto das cartas que mudaram no digital (a carta impressa ainda mostra o texto antigo até a sessão das cartas renderizar de novo)
  const TEXTO_NOVO = {
    carrocas_em_barricada: 'Espada +2 contra 1 Vulto. O Distrito onde você está ganha +2 Defesa neste turno.',
    escudo_da_muralha: 'Espada +2 contra 1 Vulto. O Distrito onde você está ganha +3 Defesa neste turno e você recupera 2 de Vida.',
    bolsa_de_viagem: 'Espada +1 contra 1 Vulto. Ganhe 2 Crédito.',
    tregua_armada: 'Palavra: +1 ícone à escolha em 1 Pessoa. Se ela estava na Espada, passa para a Palavra sem perder o progresso.',
  };
  const EF = {
    golpe_de_guarda: { cam: 'E', E: 2, fortEmVez: true },
    golpe_de_guarda_2: { cam: 'E', E: 2, fortEmVez: true },
    investida: { cam: 'E', E: 4, move: true, vitEsp: 1 },
    // Digital v0.3 (pedido do editor, 03/12/2026: toda carta tem de causar dano ou avançar a Palavra): Carroças, Escudo, Bolsa e Trégua mudaram.
    carrocas_em_barricada: { cam: 'E', E: 2, defBonus: 2 },
    tregua_armada: { cam: 'P', ic: { T: 1 }, troca: true },
    palavra_mansa: { cam: 'P', ic: { CU: 1 }, dadoPrimeiro: 1 },
    o_espelho_do_amanha: { cam: 'P', ic: { U: 2 }, naoDevasta: true },
    proposta_selada: { cam: 'P', ic: { V: 2 }, vitCred: 2 },
    ouvir_nas_tavernas: { cam: 'P', ic: { C: 1 }, olhar: 'brumas_ou_invasao' },
    bolsa_de_viagem: { cam: 'E', E: 1, credJogar: 2 },
    vicio_medo_de_insistir: { efeito: 'vicio' },
    lamina_de_aluguel: { cam: 'E', E: 3 },
    grito_de_guerra: { cam: 'E', E: 4, vitTiraFort: 1 },
    escudo_da_muralha: { cam: 'E', E: 2, defBonus: 3, cura: 2 },
    conversa_ao_pe_do_fogo: { cam: 'P', ic: { C: 2, U: 1 } },
    a_promessa_cumprida: { cam: 'P', ic: { U: 2, V: 2 } },
    mapa_das_brumas: { cam: 'P', ic: { C: 1, U: 1 }, olhar: 'brumas_fundo' },
    golpe_do_cacador: { cam: 'E', E: 4, tiraFortAntes: 1 },
    carga_ao_portao: { cam: 'E', E: 5, soPortao: true, vitInteg: 1 },
    a_palavra_do_cacador: { cam: 'P', ic: { C: 2, U: 1, V: 1 } },
    aperto_de_mao_no_portao: { cam: 'P', ic: { U: 2, V: 2 }, vitEsp: 1 },
  };
  const MOEDA = c => c.elem.includes('M');
  const CARTA = {}; D.cartas.forEach(c => { CARTA[c.id] = c; });
  const MEL = {}; D.melhorias.forEach(m => { MEL[m.id] = m; });
  // Cartas de OFERTA (recompensas e loja, kit/cartas.py): o efeito vem do resumo efx de cada carta.
  D.cartas.filter(c => (c.origem === 'oferta' || c.origem === 'exclusiva') && c.efx).forEach(c => { const x = { ...c.efx }; if (x.def_) { x.defBonus = x.def_; delete x.def_; } if (x.cred) { x.credJogar = x.cred; delete x.cred; } EF[c.id] = x; });
  // molde da carta (espada, palavra ou mercador): é o que as condições "se já jogou carta de ..." leem
  function MOLDE(id) { const c = CARTA[id]; if (c && c.molde) return c.molde; const ef = EF[id] || {}; return ef.cam === 'E' ? 'espada' : ef.cam === 'P' ? 'palavra' : 'mercador'; }
  // ESPÓLIOS que mudam COMO a carta joga (04/12/2026; ESPOLIOS.md). Os de número (+Espada, +ícone, +dado) seguem pelo fr da carta.
  // PRECEITOS que mudam como a carta joga (Etapa 1 de PROFUNDIDADE.md, 04/12/2026). O ícone impresso continua valendo (melSoma).
  const PRECEITO = { a_porta_aberta: { dadoPrimeiro: 1 }, o_fio_de_ariadne: { vitCompra: 1 }, o_peso_do_silencio: { ameacaLimpa: true }, o_sinal_verde: { semCadeado: true },
    a_sombra_do_vizinho: { sobraValor: true }, o_caminho_desenhado: { seConfianca: 2 }, o_alivio_vendido: { vitCuraP: 2 }, a_acusacao_honesta: { confusoMais: 2 } };
  const ESP = { ...PRECEITO, escudo_de_carvalho: { guarda: 2 }, couraca_amassada: { guarda: 3 }, escudo_de_ferro_batido: { guarda: 1 }, elmo_de_vigia: { compra: 1 }, botas_de_estrada: { coringa: true },
    cinto_de_couro_cru: { vitAcao: 1 }, bainha_oleada: { custo: -1 }, amuleto_de_ervas: { vitCura: 2 }, anel_de_guilda: { elo: true }, gancho_de_ferro: { volta: true } };
  const espDe = (inst, k) => { let s = 0; for (const l of ['sup', 'inf']) { const e = inst.mel && inst.mel[l] && ESP[inst.mel[l]]; if (e && e[k]) s += e[k] === true ? 1 : e[k]; } return s; };
  // FORJA (Oficina do Arauto, Etapa 2): mel.forja = 'afiada' (+1 Espada), 'clara' (+1 ícone à escolha), 'leve' ou 'breve' (custa 1 a menos na 1ª vez em cada luta)
  const forjaLeve = inst => !!(inst.mel && (inst.mel.forja === 'leve' || inst.mel.forja === 'breve') && !inst.forjaUsada);
  function custoBase(P, inst) { const c = CARTA[inst.id], d = P.rodadaF && P.rodadaF.desconto; if (inst.pronta === P.rodada) return 0; return Math.max(0, c.custo + espDe(inst, 'custo') - (forjaLeve(inst) ? 1 : 0) - (d && MOLDE(inst.id) === d.molde ? d.n : 0)); }
  // O Elo (combo por ícones, 04/12/2026; COMBO.md): a carta que tem um ícone em comum com a carta jogada antes dela
  // custa 1 a menos. Cada ícone (Espada, Confiança, Valor, Urgência) só faz elo uma vez por turno: para seguir a corrente,
  // é preciso trocar de ícone, e as cartas com 2 ou 3 ícones são as pontes. Os 4 elos no mesmo turno fecham a Corrente: +1 de energia e 1 carta.
  const ICONES = id => [...new Set((CARTA[id].elem || '').split(''))];
  function eloDe(P, inst) {
    const rf = P.rodadaF; if (!P.ritmo || REGRAS.ritmo.elo === false || !rf || !rf.ultimaElem || custoBase(P, inst) <= 0) return null;
    if ((rf.nElos || 0) >= eloMax(P)) return null;
    if (rf.eloLivre || espDe(inst, 'elo')) return ICONES(inst.id)[0] || null;   // Finta: a próxima carta faz Elo com qualquer ícone
    return ICONES(inst.id).find(k => rf.ultimaElem.includes(k)) || null;
  }
  const ELO_MAX = 3;  // até 3 elos por turno (revisto a pedido do autor: dava para combar só 1 vez)
  const eloMax = P => ELO_MAX + ((P.leg && P.leg.eloExtra) || 0);
  function custoDe(P, inst) { return Math.max(0, custoBase(P, inst) - (eloDe(P, inst) ? 1 : 0)) + (P.rei && P.rei.efeito === 'etiqueta' && P.rodadaF && !P.rodadaF.jogou.total ? 1 : 0); }   // Etiqueta (subchefe): a 1ª carta do turno custa +1
  // A Escada (04/12/2026; COMBO.md; ideia de gênero do Vampire Crawlers): jogar cartas em ordem crescente do custo IMPRESSO.
  // Custo maior que a carta anterior sobe 1 degrau; custo igual mantém; custo menor recomeça. Cada carta ganha +1 por degrau:
  // na Espada, +1 de dano por degrau; na Palavra, +1 ícone que falta (estrela) por degrau. Até 3 degraus.
  const ESCADA_MAX = 3;
  function degrauDe(P, inst) {
    const rf = P.rodadaF; if (!P.ritmo || !rf || !rf.escada) return 0;
    const c = CARTA[inst.id].custo, e = rf.escada, ef = EF[inst.id] || {};
    if (ef.coringa || espDe(inst, 'coringa')) return Math.min(ESCADA_MAX, e.deg + 1);            // Meia Palavra: sempre sobe 1 degrau
    if (c < e.ult && rf.escadaSegura) return e.deg;                     // Mudança de Passo: a carta mais barata não recomeça
    return Math.min(ESCADA_MAX, c > e.ult ? e.deg + 1 : c === e.ult ? e.deg : 0);
  }
  const degMult = P => (P.leg && P.leg.mel && P.leg.mel.degrau ? 2 : 1);
  function registrarEscada(P, inst, deg) {
    const rf = P.rodadaF, e = rf.escada, c = CARTA[inst.id].custo, ef = EF[inst.id] || {};
    const mantem = e && (ef.coringa || espDe(inst, 'coringa') || (c < e.ult && rf.escadaSegura));   // a Escada continua do custo da carta anterior
    rf.custosAntes = (rf.custos || new Set()).size; (rf.custos = rf.custos || new Set()).add(c);
    rf.escada = { ult: mantem ? e.ult : c, deg }; rf.escadaSegura = false;
  }
  const NOME_ELO = { E: 'Espada', C: 'Confiança', M: 'Valor', U: 'Urgência' };
  function registrarElo(P, inst, elo, pas) {
    const rf = P.rodadaF; rf.elos = rf.elos || new Set();
    if (elo) { rf.elos.add(elo); rf.nElos = (rf.nElos || 0) + 1; pas.push({ t: 'combo', txt: `Elo de ${NOME_ELO[elo]}: ${CARTA[inst.id].nome} custou 1 a menos.` }); }
    rf.ultimaElem = ICONES(inst.id).join(''); rf.eloLivre = false;
    if ((rf.nElos || 0) >= eloMax(P) && !rf.corrente) { rf.corrente = true; comprar(P, 1, pas); if (P.leg && P.leg.mel && P.leg.mel.corrente) P.acoes += ganhaExtra(P, 1); pas.push({ t: 'energia', txt: `Corrente completa (${eloMax(P)} elos): +1 carta${P.leg && P.leg.mel && P.leg.mel.corrente ? ' e +1 de energia (Corrente Dourada)' : ''}.` }); }
  }
  // "Compre 1 carta": 1 carta do descarte, ao acaso (sem descarte, das Brumas)
  function comprar(P, n, pas) { let k = 0; for (let j = 0; j < n; j++) { let c = null; if (P.descarte.length) c = P.descarte.splice(Math.floor(P.r() * P.descarte.length), 1)[0]; else c = tirarDasBrumas(P, pas); if (!c) break; P.mao.push(c); k++; } if (k && pas) pas.push({ t: 'compra', txt: `Comprou ${k} carta${k > 1 ? 's' : ''}.` }); return k; }
  const IC_MEL = { E: 'E', C: 'C', M: 'V', U: 'U' };

  // Reforço: "cada uma soma ao caminho o número de Apoio impresso nela (+1 ou +2)".
  // INTERPRETAÇÃO: o número é o primeiro "+N" do Apoio; na Palavra ele vale ícone à escolha (como a Estrela).
  // Apoio que fala em dados dá dados extras; "Falhou: sem penalidade" tira a penalidade; "+2 Defesa" protege ao falhar.
  function reforcoDe(inst) {
    const c = CARTA[inst.id]; if (!c.ap) return null;
    const t = c.ap[1], cinto = 0;   // o Cinto de Couro Cru agora dá energia ao vencer (ESP.vitAcao), não Reforço
    if (/dados/.test(t)) { const n = +(t.match(/\+(\d)\s*dados/) || [0, 2])[1]; return { dados: n, paga: /Pague 2/.test(t) ? 2 : 0, n: cinto, texto: t }; }
    if (/sem penalidade/.test(t)) return { semPena: true, n: cinto, texto: t };
    const n = +(t.match(/\+(\d)/) || [0, 0])[1];
    const def = +((t.match(/\+(\d) Defesa/) || [0, 0])[1]);
    return { n: n + cinto, def, texto: t };
  }

  // ---------- instâncias ----------
  let UID = 1;
  const novaCarta = id => ({ uid: UID++, id, mel: { sup: null, inf: null } });
  // O Vulto no verso, com as faces de trás das melhorias encaixadas.
  // Vulto de Brasa (pedido do editor, 04/12/2026): uma parte dos Vultos carrega uma brasa visível; vencê-lo dá energia extra
  // e a carta volta pronta (custo 0 neste turno). Embalo: cada vitória pode devolver energia (REGRAS.ritmo.venceAcao).
  // TETO DE ENERGIA EXTRA (feedback de jogador, 05/12/2026: bola de neve). Embalo, Brasa, Coroa de Brasa, Corrente e Cinto
  // somam no máximo EXTRA.max de energia por turno. As cartas que dizem "+N ação" no próprio texto ficam fora do teto.
  const EXTRA = { max: globalThis.EXTRA_MAX_SIM != null ? +globalThis.EXTRA_MAX_SIM : 2 };
  function ganhaExtra(P, n) { if (!P.rodadaF) return n; const ja = P.rodadaF.extra || 0, d = Math.max(0, Math.min(n, EXTRA.max - ja)); P.rodadaF.extra = ja + d; return d; }
  // FORÇA DA PROFUNDEZA: na Descida, os Vultos de cada luta ganham Vida, Ataque e Palavra (encontro.forca), para a luta comum
  // ficar mais difícil ao descer, como o jogador fica mais forte.
  function forcaProf(P, v) { const f = P.encontro && P.encontro.forca; if (!f || v.forcaOk) return; v.forcaOk = true; v.vidaBase += f.vida || 0; v.atkBase += f.atk || 0; if (v.palBase && f.pal) for (const k of ['C', 'V', 'U']) v.palBase[k] += f.pal; }
  function marcarBrasa(P, v) { forcaProf(P, v); if (P.ritmo && P.r() < (REGRAS.ritmo.brasaChance || 0) + ((P.leg && P.leg.brasaBonus) || 0)) v.brasa = true; if (P.leg && P.leg.atkExtra) v.atkBase += P.leg.atkExtra; if (P.leg && P.leg.fortExtra) v.fort += P.leg.fortExtra; return v; }
  function vultoDaCarta(inst) {
    const b = CARTA[inst.id].vulto, criatura = !b.pal;
    let vida = b.vida, atk = b.atk; const pal = b.pal ? { C: b.pal.C || 0, V: b.pal.V || 0, U: b.pal.U || 0 } : null;
    for (const k of ['sup', 'inf']) {
      const m = inst.mel[k] && MEL[inst.mel[k]]; if (!m) continue;
      if (m.vu === 'V') vida++; else if (m.vu === 'A') atk++;
      else if (criatura) vida++;                         // REGRA_ENCAIXE: Preceito no verso de Criatura vale +1 Vida
      else pal[IC_MEL[m.vu]]++;
    }
    return { uid: UID++, carta: inst, nome: b.nome, fam: criatura ? 'criatura' : 'pessoa', nv: b.nv, vidaBase: vida, atkBase: atk, palBase: pal,
      fort: 0, caido: false, caminho: null, prog: { E: 0, C: 0, V: 0, U: 0 }, avancos: 0, habil: b.habil || '', esp: b.esp, social: b.social || '', caidoNome: b.caido || null };
  }
  const vidaV = v => v.vidaBase + 2 * v.fort;
  const atkV = v => Math.max(0, v.atkBase + v.fort + (v.caido ? 1 : 0) - (v.atkMenos || 0));
  function palV(v) {                                     // Fortificação: +1 ícone, repete o primeiro exigido
    if (!v.palBase || v.caido) return null;
    const p = { ...v.palBase }, k1 = PAL.find(k => p[k] > 0);
    if (k1) p[k1] += v.fort;
    return p;
  }
  const temPalavra = v => !!palV(v);
  function falta(v) { if (v.caminho === 'E') return Math.max(0, vidaV(v) - v.prog.E); const p = palV(v); return p ? PAL.reduce((s, k) => s + Math.max(0, p[k] - v.prog[k]), 0) : 0; }

  // ---------- partida ----------
  // Baralho inicial. No digital (v0.3) o Vício sai — carta que não causa dano nem avança a Palavra não entra — e no lugar vem um 2º Golpe de Guarda.
  function baralhoInicial(digital) {
    const ids = D.cartas.filter(c => c.origem === 'inicial').map(c => c.id);
    const lista = ids.filter(id => id !== 'vicio_medo_de_insistir');
    return lista.map(id => ({ id, mel: { sup: null, inf: null } }));
  }
  function novaPartida(opt = {}) {
    UID = 1;
    const r = rng(opt.seed ?? 1);
    // Jornada (roguelite por cima): a partida pode receber o baralho, o Crédito e o nível vindos de fora.
    const base = opt.baralho || baralhoInicial(!!opt.ritmo);
    const ini = embaralhar(base.map(b => { const x = novaCarta(b.id); x.mel = { sup: b.mel?.sup || null, inf: b.mel?.inf || null }; if (b.mel?.forja) x.mel.forja = b.mel.forja; if (b.ref != null) x.ref = b.ref; if (b.cresce) x.cresce = b.cresce; return x; }), r);
    const tem = new Set(base.map(b => b.id));
    const dist = REGRAS.distritosTeste.map(id => {
      const d = D.distritos.find(x => x.id === id);
      return { id, nome: d.nome, bonus: d.bonus, defesa: opt.ritmo ? 0 : d.defesa, integ: (opt.ritmo ? REGRAS.ritmo.integridade + BAIRRO_DEF_VIDA * d.defesa : REGRAS.integridade) + (id === 'muralha' ? opt.integExtra || 0 : 0), integMax: (opt.ritmo ? REGRAS.ritmo.integridade + BAIRRO_DEF_VIDA * d.defesa : REGRAS.integridade) + (id === 'muralha' ? opt.integExtra || 0 : 0) /* integExtra: Selo de Druvar, só na Muralha */, caido: false, torres: [], acamp: [], defTemp: 0, defPerm: 0 };
    });
    // INTERPRETAÇÃO: as 3 cartas da mão inicial ("escolhidas pela Origem") são sorteadas, até a Origem do Arauto ser definida.
    const P = {
      r, seed: opt.seed ?? 1, estilo: opt.estilo || 'dados', rodada: 0, fase: 'inicio', acoes: 0,
      nivel: opt.nivel || null, vida: opt.vida ?? REGRAS.vida, vidaMax: opt.vidaMax || REGRAS.vida, encontro: opt.encontro || null, ondasRest: opt.encontro ? opt.encontro.ondas : 0, credito: opt.credito || 0, prestigio: 0, esperanca: 0, esperancaTotal: 0, suspeita: 0, vigilia: opt.vigilia || 0, aliados: opt.aliados || 0, poderes: opt.poderes || [], cintoUnico: !!opt.cintoUnico, cintoGasto: !!opt.cintoGasto, leg: { guardaTurno: opt.guardaTurno || 0, faisca: opt.faisca || 0, brasaBonus: opt.brasaBonus || 0, atkExtra: opt.atkExtra || 0, revideExtra: opt.revideExtra || 0, fortExtra: opt.fortExtra || 0, lanterna: !!opt.lanterna, peleGrossa: opt.peleGrossa || 0, eloExtra: opt.eloExtra || 0, aspecto: opt.aspecto || null, mel: opt.mel || {} },
      ritmo: !!opt.ritmo, combo: 0, baus: [], bauAberto: null, etapa: { vencidos: 0, n: 1 }, loja: null,
      mao: ini.slice(0, (opt.ritmo ? REGRAS.ritmo.maoInicial : REGRAS.maoInicial) + (opt.maoExtra || 0)), brumas: ini.slice((opt.ritmo ? REGRAS.ritmo.maoInicial : REGRAS.maoInicial) + (opt.maoExtra || 0)), descarte: [], jogadas: [],
      dist, merc: opt.distrito ?? 1,
      estrada: { campo: null, muralha: null, portao: null },
      invasao: embaralhar(D.invasao.slice(), r), invasaoDesc: [],
      relogio: 0, cinza: 0, rei: null, corridaGanha: false,
      mercado: [], mercadoPilha: embaralhar(D.melhorias.filter(m => m.arte !== false).map(m => m.id), r), descontoMel: 0, espoliosGratis: 0,
      oficios: { 1: embaralhar(D.cartas.filter(c => c.arte !== false && (c.origem === 'guardiao' || c.origem === 'oferta') && !tem.has(c.id)).map(c => c.id), r), 2: embaralhar(D.cartas.filter(c => c.arte !== false && c.origem === 'vigiamor' && !tem.has(c.id)).map(c => c.id), r) },
      esperancaPilha: embaralhar(D.esperanca.map(e => e.id), r), pularExplorar: 0,
      rodadaF: {}, log: [], fim: null, motivo: null, vultosVencidos: 0, tentativas: 0,
    };
    while (P.mercado.length < 6 && P.mercadoPilha.length) P.mercado.push(P.mercadoPilha.pop());
    registrar(P, `Partida nova (semente ${P.seed}). Mão inicial: ${P.mao.map(c => CARTA[c.id].nome).join(', ')}. Mercador no ${dist[P.merc].nome}.`);
    // Ritmo roguelite: a estrada já começa com Vultos (uma onda na Muralha e uma no Campo), para haver luta desde a 1ª rodada.
    if (P.ritmo && REGRAS.ritmo.ondasIniciais) {
      for (const esp of ['muralha', 'campo'].slice(0, REGRAS.ritmo.ondasIniciais)) {
        if (P.encontro) { if (P.ondasRest <= 0) break; P.ondasRest--; }
        const ci = P.invasao.shift(); P.invasaoDesc.push(ci);
        const c = tirarDasBrumas(P); const vs = c ? [marcarBrasa(P, vultoDaCarta(c))] : []; if (P.encontro && P.encontro.elite) vs.forEach(v => { v.fort++; });
        P.estrada[esp] = { carta: ci, dist: P.dist.findIndex(d => d.nome === ci.distrito), vultos: vs };
        registrar(P, `Ritmo: a estrada já começa com ${vs.map(v => v.nome).join(', ') || 'nada'} (${ci.nome}).`);
      }
    }
    novaRodada(P);
    return P;
  }

  function registrar(P, txt, tipo = 'info') { P.log.push({ r: P.rodada, fase: P.fase, txt, tipo }); }

  // ---------- rodada ----------
  const FASES = ['crescimento', 'rapidas', 'invasao', 'lentas', 'mercado', 'tempo'];
  function novaRodada(P) {
    P.rodada++; P.acoesTurno = energiaDoTurno(P); P.acoes = P.acoesTurno; P.fase = 'crescimento'; P.combo = 0; P.rodadaF = { cresceu: false, forja: false, mercadoDesc: false, estrela: false, moeda: 0, naoDevasta: new Set(), semDevastar: new Set(), jogou: { espada: 0, palavra: 0, mercador: 0, total: 0 }, proxima: null, moedaCred: 0, desconto: null, semTeto: false };
    if (P.estrada) vultosNaMesa(P).forEach(x => { x.v.atkMenos = 0; });
    // Legado: Guarda de todo turno e a Primeira Faísca (+energia no 1º turno da luta)
    if (P.leg) { if (P.leg.guardaTurno) P.rodadaF.guarda = P.leg.guardaTurno; if (P.leg.faisca && P.rodada === 1) P.acoes += P.leg.faisca; if (P.leg.mel && P.leg.mel.folego && P.rodada <= P.leg.mel.folego) P.acoes++; }
    P.dist.forEach(d => { d.defTemp = 0; });
    if (P.rei && P.rei.efeito === 'matilha' && P.estrada && !vultosNaMesa(P).some(x => x.v.cao)) { soltarNaEstrada(P, [CAO()]); registrar(P, `A matilha: um Cão Branco do ${P.rei.nome} entra na estrada.`, 'invasao'); P.rodadaF.matilha = true; }
    if (P.rei && P.rei.efeito === 'dobre' && P.rodada % 2 === 0 && P.acoes > 0) { P.acoes--; registrar(P, `Dobre: o sino da ${P.rei.nome} toca e você perde 1 de energia neste turno.`, 'invasao'); P.rodadaF.dobre = true; }
    registrar(P, `Rodada ${P.rodada}. Relógio ${P.relogio}/${REGRAS.relogio}.`, 'rodada');
  }

  // Fase 1: Crescimento (uma opção: Recolher 2 do descarte, Investir +2 Crédito, ou Chamar das Brumas e mover 1).
  function crescer(P, opcao, arg = {}) {
    if (P.fase !== 'crescimento' || P.rodadaF.cresceu || P.fim) return false;
    const d = P.dist[P.merc];
    if (d.id === 'celeiro' && !d.caido) { const c = Math.min(1, REGRAS.vida - P.vida); if (c) { P.vida += c; registrar(P, 'Celeiro: +1 Vida.'); } }
    if (opcao === 'recolher') {
      const uids = (arg.uids || []).slice(0, 2);
      for (const u of uids) { const i = P.descarte.findIndex(c => c.uid === u); if (i >= 0) P.mao.push(P.descarte.splice(i, 1)[0]); }
      registrar(P, `Recolher: ${uids.length} carta(s) do descarte para a mão.`);
    } else if (opcao === 'investir') { P.credito += 2; registrar(P, 'Investir: +2 Crédito.'); }
    else if (opcao === 'chamar') {
      // INTERPRETAÇÃO: o Vulto chamado fica Acampado no seu Distrito (é enfrentado ali) e depois você move 1 Distrito, se quiser.
      const c = tirarDasBrumas(P);
      if (c) { const v = marcarBrasa(P, vultoDaCarta(c)); d.acamp.push(v); registrar(P, `Chamar das Brumas: ${v.nome} entra no ${d.nome}.`); }
      if (arg.mover != null && vizinho(P.merc, arg.mover)) { P.merc = arg.mover; registrar(P, `Mercador vai para o ${P.dist[P.merc].nome}.`); }
    } else return false;
    P.rodadaF.cresceu = true; return true;
  }
  const vizinho = (a, b) => b === (a + 1) % 4 || b === (a + 3) % 4;

  // Avança para a próxima fase. A Invasão e o Tempo se resolvem sozinhos.
  function avancar(P) {
    if (P.fim) return [];
    if (P.fase === 'crescimento' && !P.rodadaF.cresceu) crescer(P, 'investir');
    const i = FASES.indexOf(P.fase);
    const prox = FASES[i + 1];
    let passos = [];
    if (prox === 'invasao') { P.fase = 'invasao'; passos = invasao(P); if (!P.fim) P.fase = 'lentas'; }
    else if (prox === 'tempo') { P.fase = 'tempo'; passos = tempo(P); }
    else if (prox) P.fase = prox;
    return passos;
  }

  // Turno direto (digital): o jogador só joga cartas; ao encerrar, Invasão, Tempo e a compra rodam sozinhos
  // até o próximo turno. Sem Crescimento, sem fase Lenta e sem Mercado dentro da luta (o Mercado fica nas paradas da Jornada).
  function fimDoTurno(P) {
    const passos = [];
    for (let guarda = 0; guarda < 12 && !P.fim; guarda++) {
      if (P.fase === 'reabastecer') { const n0 = P.log.length; reabastecer(P, []); P.log.slice(n0).forEach(l => passos.push({ t: 'compra', txt: l.txt })); continue; }
      if (P.fase === 'crescimento') {
        const d = P.dist[P.merc];
        if (d.id === 'celeiro' && !d.caido && P.vida < REGRAS.vida) { P.vida++; registrar(P, 'Celeiro: +1 Vida.'); }
        P.rodadaF.cresceu = true; P.fase = 'rapidas'; inicioDoTurnoChefe(P); estradaNuncaVazia(P, passos); break;
      }
      passos.push(...avancar(P));
    }
    return passos;
  }
  // ESTRADA NUNCA VAZIA (defeito achado pelo autor, 05/12/2026: "não apareceu nenhum monstro e eu tive que passar o turno").
  // Os Vultos saem do mesmo monte das cartas; com o monte vazio na Invasão, a onda chegava sem ninguém. Agora, se o turno do
  // jogador começa sem Vulto nenhum e sem chefe, a próxima onda chega na hora. Sem cartas para virar Vulto, as ondas acabam:
  // entra o chefe (se houver) ou a luta termina em vitória.
  function estradaNuncaVazia(P, pas) {
    if (!P.encontro || P.fim || P.treino || P.rei || vultosNaMesa(P).length) return;
    for (let g = 0; g < 3 && P.ondasRest > 0 && !vultosNaMesa(P).length; g++) {
      P.ondasRest--;
      if (!P.invasao.length) P.invasao = embaralhar(P.invasaoDesc.splice(0), P.r);
      const ci = P.invasao.shift() || P.invasaoDesc[0]; if (ci) P.invasaoDesc.push(ci);
      const c = tirarDasBrumas(P, pas); if (!c) { P.ondasRest = 0; break; }
      const v = marcarBrasa(P, vultoDaCarta(c)); if (P.encontro.elite) v.fort++;
      P.estrada.campo = { carta: ci, dist: ci ? P.dist.findIndex(d => d.nome === ci.distrito) : P.merc, vultos: [v] };
      pas.push({ t: 'explorar', rumo: ci ? ci.distrito : '', nomes: [v.nome], efeito: '', txt: `A estrada estava vazia: ${v.nome} sai da Névoa agora.` });
    }
    if (!vultosNaMesa(P).length && P.ondasRest <= 0) { if (P.encontro.chefe && !P.rei) entraChefe(P, pas); else checar(P); }
  }
  // começa a partida já no turno de jogar cartas
  // na Descida o chefe (ou a Elite) já está na mesa desde o 1º turno; as ondas de Vultos vêm junto
  function entrarChefeJa(P) { if (P.encontro && P.encontro.chefe && !P.rei) { const pas = []; entraChefe(P, pas); pas.forEach(p => registrar(P, p.txt, 'tempo')); } }
  function comecarTurnoDireto(P) { if (P.fase === 'crescimento') { P.rodadaF.cresceu = true; P.fase = 'rapidas'; } }

  // ---------- alvos e alcance ----------
  function vultosNaMesa(P) {
    const out = [];
    for (const esp of ['campo', 'muralha', 'portao']) { const o = P.estrada[esp]; if (o) o.vultos.forEach(v => out.push({ v, esp, dist: o.dist, onda: o })); }
    P.dist.forEach((d, i) => d.acamp.forEach(v => out.push({ v, esp: 'acamp', dist: i })));
    return out;
  }
  const PASSO = { 'Aqui': 0, 'Vizinho': 1, 'Qualquer': 2, '—': -1 };
  function alcanceDe(inst) { const c = CARTA[inst.id]; let a = PASSO[c.alc] ?? 0; if (a >= 0 && inst.mel.sup === 'botas_de_estrada') a = Math.min(2, a + 1); return a; }
  function noAlcance(P, inst, dist) {
    const a = alcanceDe(inst), ef = EF[inst.id];
    if (ef.move) return vizinho(P.merc, dist) || dist === P.merc;      // Investida: move a um vizinho e luta lá
    if (a === 2) return true; if (a === 1) return dist === P.merc || vizinho(P.merc, dist); return dist === P.merc;
  }
  // Alvos válidos para uma carta (Vultos e, com a Guarda aberta, o Rei-Cinza)
  function alvosDe(P, inst) {
    const ef = EF[inst.id]; if (!ef || !ef.cam && ef.efeito !== 'trocaCaminho') return [];
    const out = vultosNaMesa(P).filter(x => (P.ritmo && REGRAS.ritmo.alcanceLivre || noAlcance(P, inst, x.dist)) && !(ef.soPortao && !['portao', 'acamp'].includes(x.esp))
      && (ef.efeito === 'trocaCaminho' ? x.v.caminho && temPalavra(x.v) : ef.cam === 'E' || ef.cam === 'EP' || temPalavra(x.v)));
    if (P.rei && guardaAberta(P) && ef.cam && !(ef.cam === 'P' && !P.rei.pal) && !(P.rei.fora >= P.rodada)) out.push({ v: P.rei, esp: 'rei', dist: null });
    return out;
  }
  // Guarda: nada na estrada nem Acampado. No Ritmo com guardaSoEstrada, os Acampados não seguram a Guarda.
  const guardaAberta = P => !vultosNaMesa(P).filter(x => !(P.ritmo && REGRAS.ritmo.guardaSoEstrada && x.esp === 'acamp')).length;

  function podeJogar(P, inst) {
    const c = CARTA[inst.id];
    if (P.fim || !['rapidas', 'lentas'].includes(P.fase)) return false;
    if (!(P.ritmo && REGRAS.ritmo.faseLivre) && (P.fase === 'rapidas') !== (c.vel === 'R')) return false;
    return custoDe(P, inst) <= P.acoes;
  }

  // ---------- tentativa (Espada ou Palavra) ----------
  // arg: { uid: carta jogada, alvo: uid do Vulto ou 'rei', caminho: 'E'|'P', reforcos: [uids], escolha: 'C'|'U' }
  function tentar(P, arg) {
    const i = P.mao.findIndex(c => c.uid === arg.uid); if (i < 0) return null;
    const inst = P.mao[i], c = CARTA[inst.id]; let ef = EF[inst.id];
    if (!podeJogar(P, inst) || !ef.cam) return null;
    const alvos = alvosDe(P, inst), al = alvos.find(x => (arg.alvo === 'rei' ? x.esp === 'rei' : x.v.uid === arg.alvo)); if (!al) return null;
    const v = al.v, rei = al.esp === 'rei';
    let cam = ef.cam;
    // carta de escolha (Espada OU Palavra): segue o caminho em que o Vulto já está; Criatura e chefe pela Espada; Pessoa nova pela Palavra
    if (cam === 'EP') cam = arg.caminho || (rei || !temPalavra(v) ? 'E' : v.caminho === 'E' ? 'E' : 'P');
    if (arg.caminho && arg.caminho !== cam) return null;     // a carta define o caminho pelos ícones
    if (cam === 'P' && !rei && !temPalavra(v)) return null;
    const pas = []; let modo = null; if (rei) v.desnorteado = null;   // no chefe, o Desnorteado vale só para o golpe que gasta o Confuso
    // MISTURAR OS CAMINHOS (pedido do autor, 04/12/2026): Palavra em Vulto já ferido CONFUNDE (a próxima Espada nele bate mais forte);
    // Espada em Vulto que já está sendo convencido AMEAÇA (+Urgência, −1 Confiança). Nenhuma das duas zera o progresso.
    if (v.caminho && v.caminho !== cam && ef.troca_sem_zerar && !rei) {
      if (cam === 'P') { const p = palV(v); let n = v.prog.E; v.prog = { E: 0, C: 0, V: 0, U: 0 }; for (const k of ['U', 'C', 'V']) { const q = Math.min(n, p[k]); v.prog[k] = q; n -= q; } }
      else v.prog = { E: v.prog.C + v.prog.V + v.prog.U, C: 0, V: 0, U: 0 };
      pas.push({ t: 'efeito', txt: `${CARTA[inst.id].nome}: troca de caminho sem perder o progresso.` });
    } else if (v.caminho && v.caminho !== cam && ef.troca && cam === 'P' && !rei) {
      const p = palV(v); let n = v.prog.E; v.prog = { E: 0, C: 0, V: 0, U: 0 }; for (const k of ['U', 'C', 'V']) { const q = Math.min(n, p[k]); v.prog[k] = q; n -= q; }
      pas.push({ t: 'efeito', txt: `${CARTA[inst.id].nome}: ${v.nome} passa para a Palavra sem perder o progresso.` });
    } else if (misturaDe(v, cam, rei, P) === 'junto') { /* Koschei: Espada e Palavra andam juntas nele, sem zerar e sem misturar */ }
    else if (misturaDe(v, cam, rei, P)) modo = misturaDe(v, cam, rei, P);
    else if (v.caminho && v.caminho !== cam) { v.prog = { E: 0, C: 0, V: 0, U: 0 }; pas.push({ t: 'zera', txt: 'Trocou de caminho: o progresso zerou.' }); }
    if (!modo) { v.caminho = cam; if (rei) v.troca = 0; }
    const jog = P.rodadaF.jogou, molde = MOLDE(inst.id), primeira = jog.total === 0;
    const elo = eloDe(P, inst), deg = degrauDe(P, inst); P.acoes -= custoDe(P, inst); if (forjaLeve(inst)) { inst.forjaUsada = true; pas.push({ t: 'efeito', txt: 'Forja: esta carta custou 1 a menos (1ª vez nesta luta).' }); } P.mao.splice(i, 1); P.jogadas.push(inst); P.tentativas++; batida(P, pas); registrarElo(P, inst, elo, pas); registrarEscada(P, inst, deg);
    if (deg) pas.push({ t: 'combo', txt: `Escada, degrau ${deg}: +${deg} ${cam === 'E' ? 'de Espada' : (deg === 1 ? 'ícone que falta' : 'ícones que faltam')}.` });
    const comboAntes = P.combo;
    if (ef.perde_vida) { P.vida -= ef.perde_vida; pas.push({ t: 'dano', txt: `${c.nome}: −${ef.perde_vida} de Vida.` }); }
    if (P.rodadaF.moedaCred && /M/.test(c.elem || '')) { P.credito++; pas.push({ t: 'cred', txt: '+1 Crédito (Bolsa Cheia).' }); }
    if (ef.move && al.dist != null && al.dist !== P.merc) { P.merc = al.dist; pas.push({ t: 'move', txt: `Mercador vai para o ${P.dist[P.merc].nome}.` }); }
    if (inst.mel.sup === 'cinto_de_fivela_de_bronze') { P.credito++; pas.push({ t: 'cred', txt: '+1 Crédito (Cinto de Fivela de Bronze).' }); }
    if (ef.credJogar) { P.credito += ef.credJogar; pas.push({ t: 'cred', txt: `+${ef.credJogar} Crédito (${c.nome}).` }); }
    if (ef.defBonus) { if (ef.def_se_guarda && (P.rodadaF.guarda || 0) > 0) ef = { ...ef, defBonus: ef.defBonus + ef.def_se_guarda }; const d = P.dist[P.merc]; d.defTemp += ef.defBonus; P.rodadaF.ganhouDefesa = true; pas.push({ t: 'efeito', txt: `${d.nome} +${ef.defBonus} Defesa neste turno.` });
      if (P.ritmo && REGRAS.ritmo.revide) { P.rodadaF.guarda = (P.rodadaF.guarda || 0) + ef.defBonus; pas.push({ t: 'efeito', txt: `+${ef.defBonus} Guarda: segura o revide dos Vultos neste turno.` }); } }
    if (ef.guarda_por_jogada && P.ritmo) { const g = Math.min(ef.max || 99, jog.total * ef.guarda_por_jogada); if (g) { P.rodadaF.guarda = (P.rodadaF.guarda || 0) + g; P.rodadaF.ganhouDefesa = true; pas.push({ t: 'efeito', txt: `${c.nome}: +${g} de Guarda (cartas já jogadas neste turno).` }); } }
    if (ef.guarda_cheia) { P.rodadaF.guardaCheia = true; pas.push({ t: 'efeito', txt: 'Muralha Viva: neste turno a Guarda segura o golpe do chefe inteiro, menos 1.' }); }
    if (ef.espinhos) { P.rodadaF.espinhos = (P.rodadaF.espinhos || 0) + ef.espinhos; pas.push({ t: 'efeito', txt: `Espinhos: quem bater em você neste turno perde ${P.rodadaF.espinhos} de Vida.` }); }
    if (ef.cura) { const antes = P.vida; P.vida = Math.min(P.vidaMax || REGRAS.vida, P.vida + (ef.cura_se_guarda && (P.rodadaF.guarda || 0) > 0 ? ef.cura_se_guarda : ef.cura)); if (P.vida > antes) pas.push({ t: 'efeito', txt: `+${P.vida - antes} Vida.` }); }
    { const eg = espDe(inst, 'guarda'); if (eg && P.ritmo) { P.rodadaF.guarda = (P.rodadaF.guarda || 0) + eg; P.rodadaF.ganhouDefesa = true; pas.push({ t: 'efeito', txt: `Espólio: +${eg} de Guarda.` }); } }
    olharMel(P, inst, pas);
    // reforços (até 2, da mão, sem ação)
    const refs = (arg.reforcos || []).slice(0, 2).map(u => P.mao.find(x => x.uid === u)).filter(x => x && reforcoDe(x));
    let somaRef = 0, dadosRef = 0, defRef = 0, semPena = false;
    for (const x of refs) {
      const rf = reforcoDe(x);
      if (rf.paga && P.credito < rf.paga) continue;
      P.mao.splice(P.mao.indexOf(x), 1); P.descarte.push(x);
      if (rf.paga) P.credito -= rf.paga;
      somaRef += rf.n || 0; dadosRef += rf.dados || 0; defRef += rf.def || 0; if (rf.semPena) semPena = true;
      pas.push({ t: 'reforco', txt: `Reforço: ${CARTA[x.id].nome} (${rf.texto}).` });
    }
    // valor da carta
    let E = 0; const ic = { C: 0, V: 0, U: 0 }; let qualquer = 0;
    if (cam === 'E') {
      E = ef.E || 0;
      if (ef.tiraFortAntes && v.fort) { v.fort--; pas.push({ t: 'fort', txt: `${v.nome} perde 1 Fortificação.` }); }
      if (ef.fortEmVez && v.fort) { v.fort--; E = 0; pas.push({ t: 'fort', txt: `${v.nome} perde 1 Fortificação (em vez de somar Espada).` }); }
      E += melSoma(inst, 'E') + bonusEspada(P, inst, ef, v, molde, pas, false, deg);
      if (!modo && v.confuso) { const cf = v.confuso * (ef.confusoDobro ? 2 : 1); if (ef.confusoDobro) pas.push({ t: 'efeito', txt: `${CARTA[inst.id].nome}: o Confuso vale em dobro.` }); E += cf; pas.push({ t: 'bonus', txt: `${v.nome} está confuso: +${cf} de Espada.` }); v.confuso = 0;
        if (cf >= MISTURA.atordoado) atordoar(P, v, rei, pas); }
      if (P.dist[P.merc].id === 'forja' && !P.dist[P.merc].caido && !P.rodadaF.forja) { P.rodadaF.forja = true; E++; pas.push({ t: 'bonus', txt: 'Forja: +1 Espada.' }); }
      if (P.temCompanheiro) E += 1;
      E += somaRef + comboDe(P, pas, 'Espada') + deg * degMult(P);
      const mlE = P.leg && P.leg.mel && P.leg.mel.lamina; if (mlE && !P.rodadaF.laminaUsada) { P.rodadaF.laminaUsada = true; E += mlE; pas.push({ t: 'combo', txt: `Lâmina Afiada: +${mlE} de Espada.` }); }
      const asE = P.leg && P.leg.aspecto; if (asE && asE.id === 'espadachim' && !P.rodadaF.aspUsado) { P.rodadaF.aspUsado = true; E += asE.bonus || 1; pas.push({ t: 'combo', txt: `Aspecto do Espadachim: +${asE.bonus || 1} de Espada.` }); }
    } else {
      const icBase = ef.se_jogou && ef.ic_se && jog[ef.se_jogou] > 0 ? ef.ic_se : (ef.ic || {});
      if (ef.se_credito && ef.ic_mais && P.credito >= ef.se_credito) for (const k in ef.ic_mais) ic[k] += ef.ic_mais[k];
      if (ef.qualquer) qualquer += ef.qualquer;
      if (ef.primeira_qualquer && primeira) { qualquer += ef.primeira_qualquer; pas.push({ t: 'efeito', txt: `${c.nome}: primeira carta do turno, +${ef.primeira_qualquer} ícone à escolha.` }); }
      if (ef.qualquer_por_degrau) qualquer += ef.qualquer_por_degrau * deg;
      if (ef.qualquer_por_jogada) qualquer += Math.min(ef.max || 99, jog.total * ef.qualquer_por_jogada);
      if (ef.qualquer_por_descarte) qualquer += Math.min(ef.max || 99, P.descarte.filter(x => MOLDE(x.id) === ef.qualquer_por_descarte).length);
      if (ef.qualquer_por_credito) qualquer += Math.min(ef.max || 99, Math.floor(P.credito / ef.qualquer_por_credito));
      for (const k in icBase) {
        if (k === 'CU') { const p = rei ? REI_PAL(P) : palV(v); const kk = arg.escolha || (p.C - v.prog.C >= p.U - v.prog.U ? 'C' : 'U'); ic[kk] += icBase[k]; }
        else if (k === 'T') qualquer += icBase[k];
        else ic[k] += icBase[k];
      }
      for (const k of ['C', 'V', 'U']) ic[k] += melSoma(inst, k);
      qualquer += melSoma(inst, 'T') + somaRef + comboDe(P, pas, 'ícone que falta') + deg * degMult(P);
      const mlP = P.leg && P.leg.mel && P.leg.mel.lingua; if (mlP && !P.rodadaF.linguaUsada) { P.rodadaF.linguaUsada = true; qualquer += mlP; pas.push({ t: 'combo', txt: `Língua de Prata: +${mlP} ${mlP === 1 ? 'ícone' : 'ícones'}.` }); }
      const asP = P.leg && P.leg.aspecto; if (asP && asP.id === 'negociante' && !P.rodadaF.aspUsado) { P.rodadaF.aspUsado = true; qualquer += asP.bonus || 1; pas.push({ t: 'combo', txt: `Aspecto do Negociante: +${asP.bonus || 1} ${(asP.bonus || 1) === 1 ? 'ícone' : 'ícones'}.` }); }
    }
    // dados
    let nd = REGRAS.dados[P.vigilia] + dadosRef + melDados(inst, cam) + ((P.leg && P.leg.mel && P.leg.mel.sorte) || 0);
    if (ef.dadoPrimeiro && v.avancos === 0) nd++;
    if (ef.dadoExtra) nd += ef.dadoExtra;
    if (espDe(inst, 'dadoPrimeiro') && v.avancos === 0) { nd += espDe(inst, 'dadoPrimeiro'); pas.push({ t: 'efeito', txt: 'A Porta Aberta: primeira carta neste alvo, +1 dado.' }); }
    if (cam === 'P' && P.mao.some(x => x.id === 'vicio_medo_de_insistir')) {
      const p = rei ? REI_PAL(P) : palV(v); if (p.U > v.prog.U) { nd = Math.max(0, nd - 1); pas.push({ t: 'vicio', txt: 'Medo de Insistir na mão: 1 dado a menos (Urgência).' }); }
    }
    const rol = [];
    if (P.estilo === 'firme') { const h = Math.floor(nd / 2); for (let k = 0; k < h; k++) rol.push({ n: null, f: cam === 'E' ? 'E' : 'X' }); pas.push({ t: 'firme', txt: `Firme: ${h} acerto(s) sem rolar.` }); }
    else for (let k = 0; k < nd; k++) { const n = P.dadosFixos && P.dadosFixos.length ? P.dadosFixos.shift() : d20(P.r); rol.push({ n, f: face(n) }); }
    pas.push({ t: 'dados', rol, cam });
    if (rol.some(x => x.f === 'X') && !P.rodadaF.estrela && P.brumas.length) { P.rodadaF.estrela = true; pas.push({ t: 'estrela', txt: `Estrela da Manhã: o próximo Vulto das Brumas é ${CARTA[P.brumas[0].id].vulto.nome}.` }); }
    // aplica o progresso
    v.avancos++;
    let venceu = false, camVenceu = null;
    if (modo === 'confunde') {
      confundir(P, v, ic.C + ic.V + ic.U + qualquer + rol.filter(x => x.f !== 'E').length, pas, false, inst);
    } else if (modo === 'ameaca') {
      const need = rei ? REI_PAL(P) : palV(v), antes = { ...v.prog };
      const chRend = chanceRendicao(P, v, need, (v.mist && v.mist.rodada === P.rodada ? v.mist.ame : 0) + 1, rei);
      ameacar(P, v, E + rol.filter(x => x.f === 'E').length, need, pas, false, inst);
      venceu = PAL.every(k => v.prog[k] >= need[k]);
      if (!venceu && chRend > 0 && !(P.treino && P.rendFixo == null)) { const sorte = P.rendFixo != null ? P.rendFixo : Math.floor(P.r() * 100);
        if (sorte < chRend) { PAL.forEach(k => { v.prog[k] = need[k]; }); venceu = true; v.rendeu = true; pas.push({ t: 'efeito', rend: true, txt: `Rendição pelo medo! ${rei ? P.rei.nome : v.nome} baixa a guarda e aceita o acordo (chance de ${chRend}%).` }); } }
      pas.push({ t: 'progresso', cam: 'P', antes, prog: { ...v.prog }, precisa: need });
    } else if (cam === 'E') {
      const ganho = E + rol.filter(x => x.f === 'E').length; P._ganho = ganho;
      v.prog.E += ganho;
      if (rei) {
        const teto = tetoRei(P);
        if (teto != null) { const pode = Math.max(0, teto - (P.rodadaF.danoRei || 0)); if (ganho > pode) { v.prog.E -= ganho - pode; pas.push({ t: 'efeito', txt: `${P.rei.nome} não perde mais de ${teto} de Vida por turno: só ${pode} entrou.` }); } P.rodadaF.danoRei = (P.rodadaF.danoRei || 0) + Math.min(ganho, pode); }
        else P.rodadaF.danoRei = (P.rodadaF.danoRei || 0) + ganho;
      }
      if (rei && P.rei.efeito === 'ovo' && !P.rei.ovo && v.prog.E >= P.rei.vida) { v.prog.E = P.rei.vida - 1; pas.push({ t: 'efeito', txt: `A morte no ovo: ${P.rei.nome} não cai pela Espada enquanto você não completar uma trilha de Palavra nele.` }); }
      pas.push({ t: 'progresso', cam, ganho, total: v.prog.E, precisa: rei ? P.rei.vida : vidaV(v) });
      venceu = v.prog.E >= (rei ? P.rei.vida : vidaV(v));
      if (venceu && rei && P.rei.efeito === 'golpe_por_golpe' && !P.rei.voltou) { venceu = false; P.rei.voltou = true; v.prog.E = Math.floor(P.rei.vida / 2); pas.push({ t: 'rei', txt: `A cabeça volta: ${P.rei.nome} pega a própria cabeça do chão e se levanta com metade da Vida.` }); }
      if (venceu && rei && P.rei.efeito === 'rei_fases' && (P.rei.fase || 1) === 1) { venceu = false; P.rei.fase = 2; v.prog.E = Math.floor(P.rei.vida * 0.2); P.rei.atk++; pas.push({ t: 'rei', txt: `A Cinza se levanta: ${P.rei.nome} renasce com ${P.rei.vida - Math.floor(P.rei.vida * 0.2)} de Vida e +1 de Ataque.` }); }
    } else {
      const need = rei ? REI_PAL(P) : palV(v);
      for (const x of rol) if (x.f === 'C' || x.f === 'V' || x.f === 'U') ic[x.f]++; else if (x.f === 'X') qualquer++;
      // Portão: Urgência primeiro; o Valor só conta com a Urgência cheia. O "qualquer" vai para o que falta, na ordem U, C, V.
      const antes = { ...v.prog };
      if (espDe(inst, 'seConfianca') && v.prog.C >= need.C) { qualquer += espDe(inst, 'seConfianca'); pas.push({ t: 'efeito', txt: `O Caminho Desenhado: a Confiança já estava cheia, +${espDe(inst, 'seConfianca')} ícones à escolha.` }); }
      if (espDe(inst, 'sobraValor')) { const sb = Math.max(0, v.prog.U + ic.U - need.U); if (sb) { ic.V += sb; pas.push({ t: 'efeito', txt: `A Sombra do Vizinho: a Urgência que sobrou vira +${sb} Valor.` }); } }
      v.prog.U = Math.min(need.U, v.prog.U + ic.U); v.prog.C = Math.min(need.C, v.prog.C + ic.C);
      for (const k of ['U', 'C']) while (qualquer > 0 && v.prog[k] < need[k]) { v.prog[k]++; qualquer--; }
      if (v.prog.U < need.U && espDe(inst, 'semCadeado') && (ic.V || qualquer)) pas.push({ t: 'efeito', txt: 'O Sinal Verde: esta carta passa pelo cadeado, o Valor conta mesmo sem a Urgência cheia.' });
      if (v.prog.U >= need.U || espDe(inst, 'semCadeado')) { v.prog.V = Math.min(need.V, v.prog.V + ic.V); while (qualquer > 0 && v.prog.V < need.V) { v.prog.V++; qualquer--; } }
      else if (ic.V) pas.push({ t: 'portao', txt: `Portão: o Valor (${ic.V}) não conta, a Urgência não está cheia.` });
      pas.push({ t: 'progresso', cam, antes, prog: { ...v.prog }, precisa: need });
      venceu = PAL.every(k => v.prog[k] >= need[k]);
      if (rei && P.rei.efeito === 'ovo' && !P.rei.ovo && PAL.some(k => v.prog[k] >= need[k])) { P.rei.ovo = true; pas.push({ t: 'efeito', txt: `Você achou o ovo: agora a Espada pode derrubar ${P.rei.nome}.` }); }
      if (ef.naoDevasta && v.prog.U >= need.U && !rei) { P.rodadaF.naoDevasta.add(v.uid); pas.push({ t: 'efeito', txt: `${v.nome} não devasta nesta rodada (Urgência completa).` }); }
    }
    if (rei && modo && !venceu) { v.troca = (v.troca || 0) + 1;
      if (v.troca >= MISTURA.trocaChefe) { v.caminho = cam; v.troca = 0; v.confuso = 0; pas.push({ t: 'rei', txt: cam === 'P' ? `${MISTURA.trocaChefe} cartas de Palavra seguidas: ${v.nome} baixa a arma e aceita conversar. Agora a Palavra avança a Audiência, e a Espada só ameaça.` : `${MISTURA.trocaChefe} cartas de Espada seguidas: a conversa acabou. ${v.nome} volta à batalha. Agora a Espada fere, e a Palavra só confunde.` }); }
      else pas.push({ t: 'efeito', txt: `${v.troca} de ${MISTURA.trocaChefe} cartas seguidas para trocar ${cam === 'P' ? 'a batalha pela Audiência' : 'a Audiência pela batalha'}.` }); }
    if (venceu) vencer(P, v, al, camVenceu || (modo === 'ameaca' ? 'P' : cam), ef, inst, pas);
    else if (!modo) falhar(P, v, cam, rei, inst, defRef, semPena || !!ef.sem_pena, pas);
    // Revide: o Vulto que você atacou e continua de pé bate em você no fim do turno
    if (rei && !venceu && P.rei) {
      chefeReage(P, pas);
      // REVIDE NA HORA (pedido do autor, 04/12/2026): o chefe acertado que fica de pé bate de volta imediatamente
      if (P.ritmo && REGRAS.ritmo.revide && P.encontro && P.encontro.chefe && !P.fim) { if (P.rei.desnorteado === P.rodada) P.rei.desnorteado = null; else golpearChefe(P, revideRei(P), P.rei.nome, pas, true); P.rodadaF.reiFerido = true; }
      else if (P.ritmo && REGRAS.ritmo.revide) P.rodadaF.reiFeridoFim = true;
    }
    if (!venceu && !rei && P.ritmo && REGRAS.ritmo.revide) { P.rodadaF.feridos = P.rodadaF.feridos || new Set(); if (v.desnorteado === P.rodada) P.rodadaF.feridos.delete(v.uid); else P.rodadaF.feridos.add(v.uid); }
    if (P.ritmo) P.combo = comboAntes + (ef.combo_conta || 1);
    efeitosDepois(P, inst, ef, v, al, venceu, cam, primeira, pas);
    jog[molde]++; jog.total++;
    const saiu = P.jogadas.splice(P.jogadas.indexOf(inst), 1);
    if (espDe(inst, 'volta') && !inst.ganchoUsado && !ef.esgota && !P.fim && saiu.length) { inst.ganchoUsado = true; P.mao.push(...saiu.splice(0)); pas.push({ t: 'efeito', txt: `Gancho de Ferro: ${c.nome} volta para a sua mão.` }); }
    if (saiu.length && P.leg && P.leg.mel && P.leg.mel.eco && !P.rodadaF.ecoUsado && !ef.esgota && !P.fim) { P.rodadaF.ecoUsado = true; P.mao.push(...saiu.splice(0)); pas.push({ t: 'efeito', txt: `Eco: ${c.nome} volta para a sua mão.` }); }
    if (ef.esgota) { P.esgotadas = P.esgotadas || []; P.esgotadas.push(...saiu); pas.push({ t: 'efeito', txt: `${c.nome} se esgota até o fim da luta.` }); } else P.descarte.push(...saiu);
    checar(P);
    return { venceu, passos: pas, alvo: v, rei, caminho: cam, modo };
  }
  const REI_PAL = P => P.rei.pal;
  // Prévia (só leitura): o que a carta faria neste alvo agora: bônus fixo, dados e chance de vencer.
  // Serve para a tela mostrar a decisão com clareza (como o dano previsto do Slay the Spire). Não muda o estado.
  function previa(P, uid, alvoId) {
    const inst = P.mao.find(c => c.uid === uid); if (!inst) return null;
    const ef = EF[inst.id]; if (!ef || !ef.cam) return null;
    const al = alvosDe(P, inst).find(x => (alvoId === 'rei' ? x.esp === 'rei' : x.v.uid === alvoId)); if (!al) return null;
    const v = al.v, rei = al.esp === 'rei', firme = P.estilo === 'firme';
    const cam = ef.cam === 'EP' ? (rei || !temPalavra(v) ? 'E' : v.caminho === 'E' ? 'E' : 'P') : ef.cam;
    const combo = P.ritmo ? Math.min(REGRAS.ritmo.comboMax, P.combo) : 0;
    let nd = REGRAS.dados[P.vigilia] + melDados(inst, cam) + (ef.dadoPrimeiro && v.avancos === 0 ? 1 : 0) + (ef.dadoExtra || 0) + ((P.leg && P.leg.mel && P.leg.mel.sorte) || 0);
    const mesmo = v.caminho === cam, mistB = ef.troca_sem_zerar || (ef.troca && cam === 'P' && !rei) ? null : misturaDe(v, cam, rei, P), mist = mistB === 'junto' ? null : mistB, junto = mistB === 'junto';
    if (mist === 'confunde') {
      const need = rei ? REI_PAL(P) : palV(v), icB = ef.ic || {}; let fixo = (ef.qualquer || 0) + combo + degrauDe(P, inst) * degMult(P) + melSoma(inst, 'T'); for (const k in icB) fixo += icB[k]; for (const k of PAL) fixo += melSoma(inst, k);
      const ja = (v.confuso || 0) + (v.mist && v.mist.rodada === P.rodada ? v.mist.conf : 0), f = x => ja + Math.max(1, Math.ceil(x / MISTURA.iconesPorConfuso)); return { troca: rei ? [(v.troca || 0) + 1, MISTURA.trocaChefe] : null, cam: 'P', mist, dados: nd, min: f(fixo + (firme ? Math.floor(nd / 2) : 0)), max: f(fixo + (firme ? Math.floor(nd / 2) : nd)), chance: 0, need, prog: { C: 0, V: 0, U: 0 }, base: { C: 0, V: 0, U: 0 }, qualquer: 0, combo };
    }
    if (cam === 'E') {
      let E = ef.E || 0; if (ef.fortEmVez && v.fort) E = 0;
      const forja = P.dist[P.merc].id === 'forja' && !P.dist[P.merc].caido && !P.rodadaF.forja ? 1 : 0;
      E += degrauDe(P, inst) * degMult(P) + (P.leg && P.leg.mel && P.leg.mel.lamina && !P.rodadaF.laminaUsada ? P.leg.mel.lamina : 0) + (P.leg && P.leg.aspecto && P.leg.aspecto.id === 'espadachim' && !P.rodadaF.aspUsado ? (P.leg.aspecto.bonus || 1) : 0) + melSoma(inst, 'E') + combo + forja + (P.temCompanheiro ? 1 : 0) + bonusEspada(P, inst, ef, v, MOLDE(inst.id), null, true);
      if (!mist && v.confuso) E += v.confuso * (ef.confusoDobro ? 2 : 1);
      if (mist === 'ameaca') { const need = rei ? REI_PAL(P) : palV(v), u = x => Math.max(1, Math.ceil(x / MISTURA.danoPorUrgencia)), n = (v.mist && v.mist.rodada === P.rodada ? v.mist.ame : 0) + 1; return { troca: rei ? [(v.troca || 0) + 1, MISTURA.trocaChefe] : null, cam: 'E', mist, dados: nd, uMin: u(E), uMax: u(E + (firme ? Math.floor(nd / 2) : nd)), perdeC: n === 1 ? Math.min(v.prog.C, MISTURA.perdeConfianca) : 0, seq: n, viraValor: n >= MISTURA.sobraViraValor, apavora: n === MISTURA.ameacasAtordoa, rend: chanceRendicao(P, v, need, n, rei), chance: 0, min: 0, max: 0 }; }
      const total = rei ? P.rei.vida : vidaV(v), feito = mesmo || junto ? v.prog.E : 0, resta = total - feito;
      let chance;
      if (firme) chance = E + Math.floor(nd / 2) >= resta ? 1 : 0;
      else { const k = Math.max(0, resta - E); chance = 0; for (let j = k; j <= nd; j++) chance += binom(nd, j) * Math.pow(0.35, j) * Math.pow(0.65, nd - j); if (k === 0) chance = 1; }
      const ovo = rei && P.rei.efeito === 'ovo' && !P.rei.ovo; if (ovo) chance = 0;
      return { abre: rei && P.rei.pal && !v.caminho && P.rei.efeito !== 'ovo' ? 'batalha' : null, cam, fixo: E, combo, forja, dados: nd, min: E, max: E + (firme ? Math.floor(nd / 2) : nd), resta, total, chance: Math.min(1, chance), ovo, zera: v.caminho === 'P' && !junto, fortEmVez: !!(ef.fortEmVez && v.fort) };
    }
    const need = rei ? REI_PAL(P) : palV(v); if (!need) return null;
    const base = { C: 0, V: 0, U: 0 }; const prog0 = mesmo || junto ? { C: v.prog.C, V: v.prog.V, U: v.prog.U } : (ef.troca && v.caminho === 'E' && !rei ? (() => { let n = v.prog.E; const o = { C: 0, V: 0, U: 0 }; for (const k of ['U', 'C', 'V']) { const q = Math.min(n, need[k]); o[k] = q; n -= q; } return o; })() : { C: 0, V: 0, U: 0 });
    const jog = P.rodadaF.jogou, icB = ef.se_jogou && ef.ic_se && jog[ef.se_jogou] > 0 ? ef.ic_se : (ef.ic || {});
    let qT = (ef.qualquer || 0) + (ef.primeira_qualquer && jog.total === 0 ? ef.primeira_qualquer : 0) + (ef.qualquer_por_degrau ? ef.qualquer_por_degrau * degrauDe(P, inst) : 0) + (ef.qualquer_por_jogada ? Math.min(ef.max || 99, jog.total) : 0) + (ef.qualquer_por_descarte ? Math.min(ef.max || 99, P.descarte.filter(x => MOLDE(x.id) === ef.qualquer_por_descarte).length) : 0) + (ef.qualquer_por_credito ? Math.min(ef.max || 99, Math.floor(P.credito / ef.qualquer_por_credito)) : 0);
    for (const k in icB) { if (k === 'CU') base[need.C - prog0.C >= need.U - prog0.U ? 'C' : 'U'] += icB[k]; else if (k === 'T') qT += icB[k]; else base[k] += icB[k]; }
    if (ef.se_credito && ef.ic_mais && P.credito >= ef.se_credito) for (const k in ef.ic_mais) base[k] += ef.ic_mais[k];
    for (const k of PAL) base[k] += melSoma(inst, k);
    const qualq0 = melSoma(inst, 'T') + combo + qT + degrauDe(P, inst) * degMult(P) + (P.leg && P.leg.mel && P.leg.mel.lingua && !P.rodadaF.linguaUsada ? P.leg.mel.lingua : 0) + (P.leg && P.leg.aspecto && P.leg.aspecto.id === 'negociante' && !P.rodadaF.aspUsado ? (P.leg.aspecto.bonus || 1) : 0);
    if (P.mao.some(x => x.id === 'vicio_medo_de_insistir') && need.U > prog0.U) nd = Math.max(0, nd - 1);
    nd += v.avancos === 0 ? espDe(inst, 'dadoPrimeiro') : 0; const semCad = !!espDe(inst, 'semCadeado'), sbV = !!espDe(inst, 'sobraValor'), seC = prog0.C >= need.C ? espDe(inst, 'seConfianca') : 0;
    const N = 600; let ok = 0;
    for (let t = 0; t < N; t++) {
      const ic = { ...base }; let q = qualq0 + seC;
      if (firme) q += Math.floor(nd / 2);
      else for (let d = 0; d < nd; d++) { const f = face(1 + Math.floor(Math.random() * 20)); if (f === 'C' || f === 'V' || f === 'U') ic[f]++; else if (f === 'X') q++; }
      const pr = { ...prog0 }; if (sbV) ic.V += Math.max(0, pr.U + ic.U - need.U);
      pr.U = Math.min(need.U, pr.U + ic.U); pr.C = Math.min(need.C, pr.C + ic.C);
      for (const k of ['U', 'C']) while (q > 0 && pr[k] < need[k]) { pr[k]++; q--; }
      if (pr.U >= need.U || semCad) { pr.V = Math.min(need.V, pr.V + ic.V); while (q > 0 && pr.V < need.V) { pr.V++; q--; } }
      if (PAL.every(k => pr[k] >= need[k])) ok++;
    }
    return { abre: rei && !v.caminho && P.rei.efeito !== 'ovo' ? 'audiencia' : null, cam, base, qualquer: qualq0, combo, dados: nd, need, prog: prog0, chance: ok / N, zera: v.caminho === 'E' && !ef.troca && !junto };
  }
  // Intenção (só leitura): o que cada onda fará quando o turno acabar, para a tela mostrar como o Slay the Spire mostra a intenção do inimigo.
  function intencao(P) {
    const out = {};
    const op = P.estrada.portao;
    if (op && op.vultos.length) {
      const d = P.dist[op.dist];
      const atac = op.vultos.filter(v => !P.rodadaF.naoDevasta.has(v.uid)).map(v => atkV(v) + (v.fam === 'pessoa' && !v.caido ? 1 : 0));
      const soma = atac.reduce((a, b) => a + b, 0) + d.acamp.reduce((a, v) => a + atkV(v), 0) + (op.carta.id === 'ariete_na_muralha' ? op.vultos.length : 0);
      const def = escudoBairro(d);
      const dano = d.caido ? 0 : Math.max(0, soma - def) + (soma > def && op.carta.id === 'fome_no_celeiro' ? 1 : 0);
      out.portao = { tipo: 'devasta', dist: op.dist, distNome: d.nome, ataque: soma, defesa: def, dano, cai: !d.caido && dano >= d.integ, mercAqui: P.merc === op.dist && dano > 0 };
    }
    if (P.ritmo) out.acamp = P.dist.map((d, di) => { if (!d.acamp.length || (op && op.vultos.length && op.dist === di)) return null; const at = acampAtaque(P, d), def = escudoBairro(d), dano = d.caido ? at : Math.max(0, at - def); return { dist: di, distNome: d.nome, ataque: at, dano, emVoce: !!d.caido, cai: !d.caido && dano >= d.integ }; });
    if (P.estrada.muralha && P.estrada.muralha.vultos.length) out.muralha = { tipo: 'fortifica', dist: P.estrada.muralha.dist, distNome: P.dist[P.estrada.muralha.dist].nome };
    if (P.estrada.campo && P.estrada.campo.vultos.length) out.campo = { tipo: 'avanca', dist: P.estrada.campo.dist, distNome: P.dist[P.estrada.campo.dist].nome };
    if (P.rei) { const vivos = P.dist.map((d, i) => i).filter(i => !P.dist[i].caido); if (vivos.length) { const di = vivos.sort((a, b) => P.dist[b].integ - P.dist[a].integ)[0], d = P.dist[di]; const def = escudoBairro(d); const md = atkReiMod(P), at = Math.max(0, P.rei.atk + md.n); if (!md.pula) out.rei = { dist: di, distNome: d.nome, ataque: at, defesa: def, dano: Math.max(0, at - def) }; } }
    return out;
  }
  function binom(n, k) { let r = 1; for (let i = 1; i <= k; i++) r = r * (n - k + i) / i; return r; }
  // Ritmo roguelite: Combo. Cada carta já jogada nesta rodada dá +1 na próxima tentativa (até +2).
  function comboDe(P, pas, nome) {
    if (!P.ritmo) return 0;
    const n = P.rodadaF.semTeto ? P.combo : Math.min(REGRAS.ritmo.comboMax, P.combo);
    if (n) pas.push({ t: 'combo', n, txt: `Combo: +${n} ${nome} (${P.combo} carta${P.combo > 1 ? 's' : ''} já jogada${P.combo > 1 ? 's' : ''} nesta rodada).` });
    return n;
  }
  // bônus de Espada das cartas de OFERTA (condições do efx)
  function bonusEspada(P, inst, ef, v, molde, pas, simular, deg) {
    const jog = P.rodadaF.jogou, rf = P.rodadaF; let b = 0;
    // expansão Degraus e Muralhas (kit/cartas_expansao.py)
    if (deg == null) deg = degrauDe(P, inst);
    if (ef.E_por_degrau) b += ef.E_por_degrau * deg;
    if (ef.se_elos && (rf.nElos || 0) >= ef.se_elos) b += ef.E_elos || 0;
    if (ef.se_degrau && deg >= ef.se_degrau) b += ef.E_degrau || 0;
    if (ef.E_por_guarda) b += Math.min(ef.max || 99, (rf.guarda || 0) * ef.E_por_guarda);
    if (ef.se_ferido && v && v.prog.E > 0 && (v === P.rei ? (rf.danoRei || 0) > 0 : !!(rf.feridos && rf.feridos.has(v.uid)))) b += ef.se_ferido;
    if (ef.por_custos) b += Math.min(ef.max || 99, (simular ? (rf.custos || new Set()).size : (rf.custosAntes || 0)) * ef.por_custos);
    if (ef.se_jogou && jog[ef.se_jogou] > 0) { if (ef.E_se != null) b += ef.E_se - (ef.E || 0); if (ef.E_mais) b += ef.E_mais; }
    if (ef.por_jogada && ef.E_por) b += jog[ef.por_jogada] * ef.E_por;
    if (ef.por_descarte && ef.E_por) b += Math.min(ef.max || 99, P.descarte.filter(x => MOLDE(x.id) === ef.por_descarte).length * ef.E_por);
    if (ef.por_vida_faltando) b += Math.min(ef.max || 99, Math.floor(Math.max(0, (P.vidaMax || REGRAS.vida) - P.vida) / ef.por_vida_faltando));
    if (ef.tira_toda_fort && v.fort) { b += ef.E_se_fort || 0; if (!simular) { v.fort = 0; pas.push({ t: 'fort', txt: `${v.nome} perde toda a Fortificação.` }); } }
    if (ef.se_pessoa_ic && v.fam === 'pessoa' && !v.caido) b += 1;   // no digital, vira +1 Espada contra Pessoa (o Vulto já está na Espada)
    if (P.rodadaF.proxima && molde === P.rodadaF.proxima.molde) { b += P.rodadaF.proxima.E; if (!simular) { pas.push({ t: 'bonus', txt: `+${P.rodadaF.proxima.E} Espada (Escudo Erguido).` }); P.rodadaF.proxima = null; } }
    if (inst.cresce) b += inst.cresce;
    return b;
  }
  // o que a carta de OFERTA faz depois da tentativa (compra, ação, segundo alvo, crescer...)
  function efeitosDepois(P, inst, ef, v, al, venceu, cam, primeira, pas) {
    if (ef.compra) comprar(P, ef.compra, pas);
    if (espDe(inst, 'compra') && !(P.rodadaF.espCompra && P.rodadaF.espCompra.has(inst.uid))) { (P.rodadaF.espCompra = P.rodadaF.espCompra || new Set()).add(inst.uid); pas.push({ t: 'efeito', txt: 'Elmo de Vigia:' }); comprar(P, 1, pas); }
    if (venceu && cam === 'P' && espDe(inst, 'vitCompra')) { pas.push({ t: 'efeito', txt: 'O Fio de Ariadne: convenceu, compre 1 carta.' }); comprar(P, espDe(inst, 'vitCompra'), pas); }
    if (venceu && cam === 'P' && espDe(inst, 'vitCuraP')) { const a0 = P.vida; P.vida = Math.min(P.vidaMax || REGRAS.vida, P.vida + espDe(inst, 'vitCuraP')); if (P.vida > a0) pas.push({ t: 'efeito', txt: `O Alívio Vendido: convenceu, +${P.vida - a0} de Vida.` }); }
    if (venceu && espDe(inst, 'vitAcao')) { P.acoes += ganhaExtra(P, espDe(inst, 'vitAcao')); pas.push({ t: 'energia', txt: 'Cinto de Couro Cru: +1 de energia.' }); }
    if (venceu && espDe(inst, 'vitCura')) { const a0 = P.vida; P.vida = Math.min(P.vidaMax || REGRAS.vida, P.vida + espDe(inst, 'vitCura')); if (P.vida > a0) pas.push({ t: 'efeito', txt: `Amuleto de Ervas: +${P.vida - a0} de Vida.` }); }
    if (ef.acao) { P.acoes += ef.acao; pas.push({ t: 'efeito', txt: `+${ef.acao} ação.` }); }
    if (ef.proxima) P.rodadaF.proxima = { ...ef.proxima };
    if (ef.elo_livre) { P.rodadaF.eloLivre = true; pas.push({ t: 'efeito', txt: `${CARTA[inst.id].nome}: a próxima carta faz Elo com qualquer ícone.` }); }
    if (ef.segura_escada) { P.rodadaF.escadaSegura = true; pas.push({ t: 'efeito', txt: 'Mudança de Passo: a próxima carta não recomeça a Escada.' }); }
    if (venceu && cam === 'P' && al.esp !== 'rei' && ef.vit_aliado) { P.aliados += ef.vit_aliado; pas.push({ t: 'efeito', txt: `${CARTA[inst.id].nome}: +${ef.vit_aliado} Aliado.` }); }
    if (venceu && cam === 'P' && ef.vit_credito) { P.credito += ef.vit_credito; pas.push({ t: 'cred', txt: `${CARTA[inst.id].nome}: +${ef.vit_credito} Crédito.` }); }
    // (05/12/2026) o vit_compra rodava aqui e de novo mais abaixo: vencer pela Palavra comprava o dobro. Fica só o de baixo.
    if (venceu && ef.vit_cura) { const a0 = P.vida; P.vida = Math.min(P.vidaMax || REGRAS.vida, P.vida + ef.vit_cura); if (P.vida > a0) pas.push({ t: 'efeito', txt: `+${P.vida - a0} Vida.` }); }
    if (ef.todos && cam === 'E' && !P.fim) vultosNaMesa(P).filter(x => x.v !== v).forEach(x => { const v2 = x.v; if (v2.caminho === 'P') v2.prog = { E: 0, C: 0, V: 0, U: 0 }; v2.caminho = 'E'; v2.prog.E += ef.todos; pas.push({ t: 'efeito', txt: `${CARTA[inst.id].nome}: Espada +${ef.todos} em ${v2.nome}.` }); if (v2.prog.E >= vidaV(v2)) vencer(P, v2, x, 'E', {}, v2.carta, pas); else (P.rodadaF.feridos = P.rodadaF.feridos || new Set()).add(v2.uid); });
    if (ef.turno_moeda_cred) P.rodadaF.moedaCred = ef.turno_moeda_cred;
    if (ef.turno_desconto) { P.rodadaF.desconto = { ...ef.turno_desconto }; pas.push({ t: 'efeito', txt: `Cartas de ${ef.turno_desconto.molde === 'palavra' ? 'Palavra' : ef.turno_desconto.molde} custam ${ef.turno_desconto.n} a menos neste turno.` }); }
    if (ef.combo_sem_teto) { P.rodadaF.semTeto = true; pas.push({ t: 'efeito', txt: 'O Combo não tem teto neste turno.' }); }
    if (ef.ataque_menos && v && al.esp !== 'rei') { v.atkMenos = (v.atkMenos || 0) + ef.ataque_menos; pas.push({ t: 'efeito', txt: `${v.nome}: −${ef.ataque_menos} de Ataque neste turno.` }); }
    if (ef.se_primeira_compra && primeira) comprar(P, ef.se_primeira_compra, pas);
    if (ef.compra_se && ef.se_credito && P.credito >= ef.se_credito) comprar(P, ef.compra_se, pas);
    if (ef.opcional && P.vida > (ef.opcional.perde_vida || 0) + 3) { P.vida -= ef.opcional.perde_vida || 0; pas.push({ t: 'dano', txt: `−${ef.opcional.perde_vida} de Vida.` }); comprar(P, ef.opcional.compra || 0, pas); }
    if (venceu && ef.vit_acao) { P.acoes += ef.vit_acao; pas.push({ t: 'efeito', txt: `+${ef.vit_acao} ação.` }); }
    if (venceu && ef.vit_compra) comprar(P, ef.vit_compra, pas);
    if (venceu && ef.cresce_ao_vencer) { inst.cresce = (inst.cresce || 0) + ef.cresce_ao_vencer; pas.push({ t: 'efeito', txt: `${CARTA[inst.id].nome} cresce: agora +${inst.cresce} Espada.` }); }
    const segundo = ef.segundo_alvo || (venceu && ef.vit_segundo_alvo);
    if (segundo && cam === 'E' && al.esp !== 'rei' && !P.fim) {
      const outros = vultosNaMesa(P).filter(x => x.v !== v && (x.onda && al.onda ? x.onda === al.onda : false || x.dist === al.dist));
      const alvo2 = outros.sort((a, b) => (vidaV(a.v) - a.v.prog.E) - (vidaV(b.v) - b.v.prog.E))[0];
      if (alvo2) { const v2 = alvo2.v; if (v2.caminho === 'P') v2.prog = { E: 0, C: 0, V: 0, U: 0 }; v2.caminho = 'E'; v2.prog.E += segundo;
        pas.push({ t: 'efeito', txt: `${CARTA[inst.id].nome}: Espada +${segundo} em ${v2.nome}.` });
        if (v2.prog.E >= vidaV(v2)) vencer(P, v2, alvo2, 'E', {}, v2.carta, pas); }
    }
  }
  function melSoma(inst, k) {
    let s = 0; const fj = inst.mel && inst.mel.forja; if ((fj === 'afiada' && k === 'E') || (fj === 'clara' && k === 'T')) s += 1 + (inst.mel.forjaMais || 0);   // forjaMais: Favor de Therion/Lenmark, degrau 3
    for (const lado of ['sup', 'inf']) { const m = inst.mel[lado] && MEL[inst.mel[lado]]; if (!m) continue; for (const [n, i] of m.fr) { if (!n) continue; if ((IC_MEL[i] || i) === k || i === k) s += +n; } }
    return s;
  }
  function melDados(inst, cam) {
    let s = 0;
    for (const lado of ['sup', 'inf']) { const m = inst.mel[lado] && MEL[inst.mel[lado]]; if (!m) continue;
      if (m.id === 'elmo_rachado' && cam === 'E') s++;
      if ((m.id === 'o_fio_de_ariadne' || m.id === 'o_peso_do_silencio') && cam === 'P') s++; }
    return s;
  }
  // Texto canônico (04/12/2026): os escudos dão Guarda ao jogar (ESP.guarda). A Defesa antiga ao falhar saiu.
  function melDefesa(inst) {
    return 0;
    let s = 0;
    for (const lado of ['sup', 'inf']) { const m = inst.mel[lado] && MEL[inst.mel[lado]]; if (m) for (const [n, i] of m.fr) if (i === 'S') s += +n; }
    return s;
  }
  // Texto canônico (04/12/2026): A Porta Aberta e o Elmo de Vigia não olham mais Brumas nem Invasão.
  function olharMel(P, inst, pas) {
    return;
    for (const lado of ['sup', 'inf']) {
      const m = inst.mel[lado]; if (m === 'a_porta_aberta' && P.brumas[0]) pas.push({ t: 'olhar', txt: `A Porta Aberta: o próximo Vulto das Brumas é ${CARTA[P.brumas[0].id].vulto.nome}.` });
      if (m === 'elmo_de_vigia' && P.invasao[0]) pas.push({ t: 'olhar', txt: `Elmo de Vigia: a próxima Invasão é ${P.invasao[0].nome}.` });
    }
  }

  function vencer(P, v, al, cam, ef, inst, pas) {
    if (al.esp === 'rei') {
      // A Audiência (PESQUISA_AUDIENCIA.md): pela Palavra, o chefe da Descida não se rende na hora; ele aceita ouvir
      if (cam === 'P' && P.encontro && P.encontro.audiencia && !P.audiencia) {
        P.audiencia = { chefe: P.rei.id, aberta: true };
        const t = `${P.rei.nome} aceita ouvir: começa a Audiência.`; pas.push({ t: 'vitoria', txt: t }); registrar(P, t, 'palavra'); return;
      }
      P.fim = 'vitoria'; P.motivo = cam === 'E' ? `${P.rei.nome} caiu pela Espada.` : `${P.rei.nome} se rendeu pela Palavra.`;
      if (cam === 'P') P.prestigio += 5;
      pas.push({ t: 'vitoria', txt: P.motivo }); registrar(P, P.motivo, 'fim'); return;
    }
    tirarDaMesa(P, v);
    if (v.carta) P.mao.push(v.carta); P.vultosVencidos++;
    if (P.leg && P.leg.mel && P.leg.mel.coroa && !P.rodadaF.coroaUsada) { P.rodadaF.coroaUsada = true; P.acoes += ganhaExtra(P, 1); pas.push({ t: 'energia', txt: 'Coroa de Brasa: o 1º Vulto vencido no turno dá +1 de energia.' }); }
    if (P.ritmo) {
      // Embalo: a cada N vitórias no mesmo turno, +1 de energia (a 2ª, a 4ª...)
      P.rodadaF.vitorias = (P.rodadaF.vitorias || 0) + 1;
      const embalo = REGRAS.ritmo.embaloCada && P.rodadaF.vitorias % REGRAS.ritmo.embaloCada === 0 && P.rodadaF.vitorias / REGRAS.ritmo.embaloCada <= (REGRAS.ritmo.embaloMax ?? 99) ? 1 : 0;
      const ganho = ganhaExtra(P, (REGRAS.ritmo.venceAcao || 0) + embalo + (v.brasa ? REGRAS.ritmo.brasaAcao || 0 : 0));
      if (v.brasa && v.carta) v.carta.pronta = P.rodada;
      if (ganho) { P.acoes = Math.min(REGRAS.ritmo.acoesMax || 99, P.acoes + ganho); pas.push({ t: 'energia', n: ganho, brasa: !!v.brasa, txt: v.brasa ? `Brasa! ${v.nome} vencido: +${ganho} de energia, e ${CARTA[v.carta.id].nome} volta pronta (custo 0 neste turno).` : `Embalo: ${P.rodadaF.vitorias} vitórias neste turno, +${ganho} de energia.` }); }
    }
    if (P.ritmo && REGRAS.ritmo.compraVence) { const n = tirarDasBrumas(P, pas); if (n) { P.mao.push(n); pas.push({ t: 'compra', txt: `Ritmo: vencer compra 1 carta (${CARTA[n.id].nome}).` }); } }
    P.prestigio += 1; const esp = cam === 'P' ? 2 : 1; ganharEsperanca(P, esp, pas);
    const txt = [v.carta ? `${v.nome} vencido pela ${cam === 'E' ? 'Espada' : 'Palavra'}: a carta ${CARTA[v.carta.id].nome} vai para a mão. +1 Prestígio, +${esp} Esperança.` : `${v.nome} vencido. +1 Prestígio, +${esp} Esperança.`];
    // Recompensa da Espada: Crédito do nível (e Espólio da criatura); da Palavra: o ganho social e 1 Aliado.
    const recE = v.esp || '';
    if (cam === 'E' || v.caido) {
      const n = +((recE.match(/\+(\d) Crédito/) || [0, 0])[1]); if (n) { P.credito += n; txt.push(`+${n} Crédito.`); }
      if (/Espólio/.test(recE)) {
        // Regras v0.3: o Espólio vira baú (modelo Vampire Crawlers); abre depois da luta. Vulto de nível 3 dá baú raro.
        const raro = v.carta ? /^3/.test(CARTA[v.carta.id].vulto.nv || '') : false; P.baus.push({ raro });
        txt.push(raro ? 'Ganha um baú raro de Espólio (abre depois da luta).' : 'Ganha um baú de Espólio (abre depois da luta).');
      }
      if (/\+1 Esperança/.test(recE)) ganharEsperanca(P, 1, pas);
      if (/\+1 Prestígio/.test(recE)) P.prestigio++;
      if (v.fam === 'pessoa' && !v.caido) { P.prestigio -= 1; txt.push('Lutar com uma Pessoa custa 1 Prestígio.'); }
      if (v.caido) { P.aliados++; txt.push('O Caído é libertado: +1 Aliado.'); }
      if (/Sentinela que o vencer ganha \+2 Prestígio/.test(v.habil) && P.vigilia === 0) { P.prestigio += 2; txt.push('O menor derruba o maior: +2 Prestígio.'); }
    } else {
      aplicarSocial(P, v, txt, pas); P.aliados++; txt.push('+1 Aliado.');
      if (P.poderes.includes('luto_lembrado')) { P.aliados++; txt.push('A Carpideira lembra o nome: +1 Aliado.'); }
      if (/\+1 Esperança/.test(recE)) ganharEsperanca(P, 1, pas);
      if (/\+1 Prestígio/.test(recE)) P.prestigio++;
    }
    if (ef.vitEsp) ganharEsperanca(P, ef.vitEsp, pas);
    if (ef.vitCred) { P.credito += ef.vitCred; txt.push(`+${ef.vitCred} Crédito (${CARTA[inst.id].nome}).`); }
    if (ef.vitInteg && al.dist != null) { const d = P.dist[al.dist]; if (!d.caido) { d.integ = Math.min(d.integMax, d.integ + 1); txt.push(`${d.nome} recupera 1 de Integridade.`); } }
    if (ef.vitTiraFort && al.dist != null) vultosNaMesa(P).filter(x => x.dist === al.dist && x.v.fort).forEach(x => { x.v.fort--; });
    // Vencer o Vulto devolve a carta do verso dele para a mão (a regra do jogo, acima).
    // Ritmo roguelite: limpar a mesa (nenhum Vulto na estrada nem Acampado) dá a recompensa: 1 de 3 cartas novas.
    // Etapas (modelo Slay the Spire: carta nova depois de cada luta; loja no caminho): a cada N Vultos vencidos,
    // ou quando a estrada fica limpa, a Etapa acaba: escolha 1 de 3 cartas novas e depois o Mascate abre a loja.
    if (P.ritmo && REGRAS.ritmo.recompensa && !P.encontro) {
      P.etapa.vencidos++;
      const limpa = !vultosNaMesa(P).length;
      if (P.etapa.vencidos >= REGRAS.ritmo.etapa || limpa) {
        P.etapa.vencidos = 0; P.etapa.n++;
        const of = embaralhar([...P.oficios[1], ...P.oficios[2]], P.r).slice(0, REGRAS.ritmo.recompensa);
        if (of.length) P.recompensa = of;
        P.loja = gerarLoja(P);
        txt.push(limpa ? 'Estrada limpa! Etapa concluída: escolha uma carta nova e visite o Mascate.' : 'Etapa concluída: escolha uma carta nova e visite o Mascate.');
      }
    }
    pas.push({ t: 'vence', txt: txt.join(' ') }); registrar(P, txt.join(' '), 'vence');
  }
  // ---------- Mascate: a loja do fim da Etapa (cartas, melhorias e tirar carta), pago com Crédito ----------
  function gerarLoja(P) {
    const cartas = embaralhar([...P.oficios[1], ...P.oficios[2]], P.r).slice(0, 2);
    const mel = embaralhar(D.melhorias.map(m => m.id), P.r).slice(0, 3);
    return { cartas, mel, removeu: false };
  }
  function comprarCartaLoja(P, id) {
    const L = P.loja; if (!L || !L.cartas.includes(id) || P.credito < REGRAS.ritmo.precoCarta) return false;
    P.credito -= REGRAS.ritmo.precoCarta; L.cartas = L.cartas.filter(x => x !== id);
    for (const k of [1, 2]) { const i = P.oficios[k].indexOf(id); if (i >= 0) P.oficios[k].splice(i, 1); }
    P.descarte.push(novaCarta(id)); registrar(P, `Mascate: comprou ${CARTA[id].nome} (${REGRAS.ritmo.precoCarta} Crédito).`, 'mercado'); return true;
  }
  function comprarMelLoja(P, id, uid) {
    const L = P.loja; if (!L || !L.mel.includes(id)) return false;
    const m = MEL[id], inst = todasCartas(P).find(c => c.uid === uid); if (!inst || inst.mel[m.enc] || P.credito < m.custo) return false;
    P.credito -= m.custo; inst.mel[m.enc] = id; L.mel = L.mel.filter(x => x !== id);
    registrar(P, `Mascate: ${m.nome} encaixada em ${CARTA[inst.id].nome} (${m.custo} Crédito).`, 'mercado'); return true;
  }
  function removerCartaLoja(P, uid) {
    const L = P.loja; if (!L || L.removeu || P.credito < REGRAS.ritmo.precoRemover) return false;
    for (const pilha of [P.mao, P.descarte, P.brumas]) { const i = pilha.findIndex(c => c.uid === uid); if (i >= 0) { const c = pilha.splice(i, 1)[0]; P.credito -= REGRAS.ritmo.precoRemover; L.removeu = true; registrar(P, `Mascate: ${CARTA[c.id].nome} saiu do baralho.`, 'mercado'); return true; } }
    return false;
  }
  function fecharLoja(P) { P.loja = null; return true; }
  // ---------- baús de Espólio (abrem depois da luta: com a estrada limpa ou no fim do Trecho) ----------
  function abrirBau(P) {
    if (P.bauAberto || !P.baus.length) return P.bauAberto;
    const b = P.baus[0], pool = D.melhorias.filter(m => m.tipo === 'Espólio' && (!b.raro || m.custo >= 3)).map(m => m.id);
    P.bauAberto = { raro: b.raro, ofertas: embaralhar(pool.slice(), P.r).slice(0, 3) }; return P.bauAberto;
  }
  function todasCartas(P) { return [...P.mao, ...P.brumas, ...P.descarte, ...P.jogadas, ...(P.esgotadas || []), ...vultosNaMesa(P).map(x => x.v.carta).filter(Boolean)]; }
  function encaixarBau(P, melId, uid) {
    const b = P.bauAberto; if (!b || !b.ofertas.includes(melId)) return false;
    const inst = todasCartas(P).find(c => c.uid === uid), m = MEL[melId]; if (!inst || inst.mel[m.enc]) return false;
    inst.mel[m.enc] = melId; registrar(P, `Baú: ${m.nome} encaixada em ${CARTA[inst.id].nome}.`, 'vence');
    P.baus.shift(); P.bauAberto = null; return true;
  }
  function trocarBau(P) {
    if (!P.bauAberto) return false; const n = REGRAS.ritmo.bauCredito; P.credito += n;
    registrar(P, `Baú trocado por ${n} Crédito.`, 'vence'); P.baus.shift(); P.bauAberto = null; return true;
  }
  // a carta escolhida entra no descarte (volta à mão na próxima compra); null = pular
  function escolherRecompensa(P, id) {
    if (!P.recompensa) return false;
    if (id && P.recompensa.includes(id)) {
      for (const k of [1, 2]) { const i = P.oficios[k].indexOf(id); if (i >= 0) P.oficios[k].splice(i, 1); }
      P.descarte.push(novaCarta(id)); registrar(P, `Recompensa: ${CARTA[id].nome} entra no baralho (descarte), com ${CARTA[id].vulto.nome} no verso.`, 'vence');
      if (P.loja) P.loja.cartas = P.loja.cartas.filter(x => x !== id);
    } else registrar(P, 'Recompensa: pulou a carta nova.', 'vence');
    P.recompensa = null; return true;
  }
  // INTERPRETAÇÃO: cada ganho social impresso vira o efeito mais direto possível no solo.
  function aplicarSocial(P, v, txt, pas) {
    const s = v.social || '';
    if (/\+1 Esperança/.test(s)) ganharEsperanca(P, 1, pas);
    const cr = s.match(/\+(\d) Crédito/); if (cr) { P.credito += +cr[1]; }
    if (/recuperam 2 de Vida/.test(s)) P.vida = Math.min(REGRAS.vida, P.vida + 2);
    if (/próxima melhoria custa 1 Crédito a menos/.test(s)) P.descontoMel++;
    if (/\+1 Defesa permanente/.test(s)) { const d = P.dist.filter(x => !x.caido).sort((a, b) => a.integ - b.integ)[0]; if (d) { if (P.ritmo) { d.integMax++; d.integ++; } else d.defPerm++; } }
    if (/\+1 Defesa em 2 Distritos/.test(s)) P.dist.filter(x => !x.caido).sort((a, b) => a.integ - b.integ).slice(0, 2).forEach(d => { d.defTemp += 1; });
    if (/Vira companheiro/.test(s)) P.temCompanheiro = true;
    if (/Olhe as 3 próximas cartas das suas Brumas/.test(s)) pas.push({ t: 'olhar', txt: `Próximas Brumas: ${P.brumas.slice(0, 3).map(c => CARTA[c.id].vulto.nome).join(', ') || 'nenhuma'}.` });
    if (/Olhe a próxima carta de Invasão/.test(s) && P.invasao[0]) pas.push({ t: 'olhar', txt: `Próxima Invasão: ${P.invasao[0].nome}.` });
    txt.push(`Ganho social: ${s.replace(/ e 1 Aliado$/, '')}.`);
  }

  // Misturar Espada e Palavra no mesmo Vulto. Vale para Vultos; o chefe segue a regra antiga (trocar de caminho zera).
  // MISTURAR Espada e Palavra no mesmo alvo (pedido do autor, 04/12/2026). A sequência no turno é que paga:
  //   CONFUNDIR (Palavra em quem já está ferido): Confuso += metade dos ícones, +1 por Confundir que ele já levou neste turno. Sem teto.
  //     A Espada seguinte gasta tudo como bônus. Gastou 3 ou mais: Atordoado (ver atordoar).
  //   AMEAÇAR (Espada em quem já está ouvindo): cada 2 de dano = +1 Urgência. Só a 1ª Ameaça do turno custa 1 de Confiança.
  //     Da 2ª em diante, a Urgência que sobra vira Valor. Na 3ª: Atordoado (ver atordoar).
  //   Vale para Vultos e chefes que têm Palavra. Koschei é a exceção: nele os dois caminhos andam juntos, sem zerar e sem misturar,
  //   porque a regra dele (achar o ovo pela Palavra para poder cair pela Espada) depende disso.
  // ATORDOADO (decisão do autor, 05/12/2026: Desnorteado, Atordoado e Apavorado viram um estado só). Ganha-se de dois jeitos:
  // Espada que gasta 3 ou mais de Confuso, ou a 3ª Ameaça seguida no mesmo alvo. O Vulto não revida, não ataca e não anda neste
  // turno; o chefe não revida esse golpe e você ganha 2 de Guarda. Saiu o "+1 de energia com 5 de Confuso".
  const MISTURA = { iconesPorConfuso: 2, danoPorUrgencia: 2, perdeConfianca: 1, atordoado: 3, sobraViraValor: 2, ameacasAtordoa: 3, guardaAtordoado: 2, trocaChefe: 4 };
  function atordoar(P, v, rei, pas) {
    v.desnorteado = P.rodada;
    if (rei) { P.rodadaF.guarda = (P.rodadaF.guarda || 0) + MISTURA.guardaAtordoado; pas.push({ t: 'efeito', atordoado: true, txt: `Atordoado: ${v.nome} não revida este golpe. +${MISTURA.guardaAtordoado} de Guarda para você.` }); }
    else { P.rodadaF.naoDevasta.add(v.uid); pas.push({ t: 'efeito', atordoado: true, txt: `Atordoado: ${v.nome} não revida, não ataca e não anda neste turno.` }); }
  }
  function misturaDe(v, cam, rei, P) {
    if (!v.caminho || v.caminho === cam) return null;
    if (globalThis.SEM_MISTURA && !rei) return null;   // gancho de medição: sem Confundir/Ameaçar (trocar de caminho volta a zerar nos Vultos)
    // CHEFE (pedido do autor, 05/12/2026): ele está em BATALHA (caminho E) ou em AUDIÊNCIA (caminho P), e a primeira carta nele escolhe.
    // A carta do outro tipo só Confunde (na batalha) ou Ameaça (na audiência). Para trocar de modo é preciso ter certeza:
    // MISTURA.trocaChefe cartas seguidas do outro tipo nele. Koschei fica de fora: nele os dois caminhos andam juntos.
    if (rei) { if (!P || !P.rei || !P.rei.pal) return null; if (P.rei.efeito === 'ovo') return 'junto'; return cam === 'P' ? 'confunde' : 'ameaca'; }
    if (cam === 'P' && v.caminho === 'E' && v.prog.E > 0) return 'confunde';
    if (cam === 'E' && v.caminho === 'P' && PAL.some(k => v.prog[k] > 0)) return 'ameaca';
    return null;
  }
  // CRUZAR OS ENCAIXES: Espólio de Espada numa carta de Palavra soma no Confuso; Preceito numa carta de Espada entra na conversa quando ela Ameaça.
  function confundir(P, v, icones, pas, chefe, inst) {
    const extra = inst ? melSoma(inst, 'E') + espDe(inst, 'confusoMais') + ((EF[inst.id] || {}).confusoMais || 0) : 0;
    const n = (chefe ? Math.floor(icones / MISTURA.iconesPorConfuso) : Math.max(1, Math.ceil(icones / MISTURA.iconesPorConfuso))) + extra, mt = mistTurno(P, v), seq = mt.conf;
    if (chefe && !n && !seq) return;
    if (extra) pas.push({ t: 'efeito', txt: `Esta carta soma +${extra} ao Confuso.` });
    mt.conf++; v.confuso = (v.confuso || 0) + n + seq;
    pas.push({ t: 'efeito', txt: `Confundir${seq ? ` (${seq + 1}ª seguida, +${seq})` : ''}: ${chefe ? `${v.nome} já estava ferido: a conversa também o confunde` : `${v.nome} já estava ferido e não escuta, mas hesita`}. A próxima Espada nele ganha +${v.confuso}.${v.confuso >= MISTURA.atordoado ? ' Com isso, a próxima Espada o deixa Atordoado.' : ''}` });
  }
  // RENDIÇÃO PELO MEDO (pedido do autor, 05/12/2026: "a ameaça precisa ter uma possibilidade de convencer o inimigo, uma vitória
  // pelas cartas de palavra usando as cartas vermelhas de ameaça"). Revisão do autor no mesmo dia: "a chance do inimigo render,
  // caso ele seja um vulto, pode ser de 20%. Os chefes, é melhor que não tenha rendição."
  // Toda Ameaça num Vulto que não fecha o acordo rola 20%. Rendeu: conta como convencido pela Palavra (vira Aliado e deixa a carta).
  const RENDICAO = { vulto: 20, chefe: 0 };
  function chanceRendicao(P, v, need, seq, rei) { return rei ? RENDICAO.chefe : RENDICAO.vulto; }
  function ameacar(P, v, dano, need, pas, chefe, inst) {
    const efi = (inst && EF[inst.id]) || {};
    const pc = inst ? { U: melSoma(inst, 'U'), C: melSoma(inst, 'C'), V: melSoma(inst, 'V'), T: melSoma(inst, 'T') } : { U: 0, C: 0, V: 0, T: 0 };
    const antes = { ...v.prog }, u = (chefe ? Math.floor(dano / MISTURA.danoPorUrgencia) : Math.max(1, Math.ceil(dano / MISTURA.danoPorUrgencia))) + pc.U + (efi.ameacaMais || 0), mt = mistTurno(P, v); mt.ame++;
    const sobra = Math.max(0, v.prog.U + u - need.U); v.prog.U = Math.min(need.U, v.prog.U + u);
    if (mt.ame === 1 && !(inst && espDe(inst, 'ameacaLimpa')) && !efi.ameacaLimpa) v.prog.C = Math.max(0, v.prog.C - MISTURA.perdeConfianca);
    v.prog.C = Math.min(need.C, v.prog.C + pc.C); let q = pc.T; while (q > 0 && v.prog.C < need.C) { v.prog.C++; q--; }
    if (v.prog.U >= need.U || (inst && espDe(inst, 'semCadeado'))) { v.prog.V = Math.min(need.V, v.prog.V + pc.V); while (q > 0 && v.prog.V < need.V) { v.prog.V++; q--; } }
    if ((mt.ame >= MISTURA.sobraViraValor || (inst && espDe(inst, 'sobraValor')) || efi.sobraValor) && sobra && v.prog.U >= need.U) v.prog.V = Math.min(need.V, v.prog.V + sobra);
    pas.push({ t: 'efeito', txt: `Ameaçar${mt.ame > 1 ? ` (${mt.ame}ª seguida)` : ''}: ${v.nome} estava ouvindo você. ${chefe ? 'O golpe fere e assusta' : 'O golpe não fere'}: +${v.prog.U - antes.U} Urgência${v.prog.V > antes.V ? `, +${v.prog.V - antes.V} Valor (a Urgência que sobrou)` : ''}${antes.C > v.prog.C ? `, −${antes.C - v.prog.C} Confiança` : v.prog.C > antes.C ? `, +${v.prog.C - antes.C} Confiança (Preceito)` : mt.ame > 1 || (inst && espDe(inst, 'ameacaLimpa')) || efi.ameacaLimpa ? ', sem perder Confiança' : ''}.` });
    if (mt.ame === MISTURA.ameacasAtordoa) atordoar(P, v, chefe || v === P.rei, pas);
  }
  // quantas vezes este alvo já foi confundido / ameaçado neste turno
  function mistTurno(P, v) { if (!v.mist || v.mist.rodada !== P.rodada) v.mist = { rodada: P.rodada, conf: 0, ame: 0 }; return v.mist; }
  function falhar(P, v, cam, rei, inst, defRef, semPena, pas) {
    if (semPena) { pas.push({ t: 'falha', txt: 'Não venceu, mas sem penalidade: você está atrás do escudo.' }); return; }
    // Ritmo (digital): só o golpe que erra feio (sem nenhum progresso) custa Vida; acertar sem vencer não pune.
    if (cam === 'E' && P.ritmo && P._ganho > REGRAS.ritmo.ganhoSemPena) { pas.push({ t: 'resiste', txt: `${rei ? P.rei.nome : v.nome} resiste, mas sentiu o golpe.` }); return; }
    if (cam === 'E') {
      // Pacote das 4, regra 4: 1 de dano, ou 2 se o Vulto tiver Ataque 4 ou mais, ou contra o Rei-Cinza.
      let dano = rei || atkV(v) >= 4 ? 2 : 1;
      const def = melDefesa(inst) + defRef; dano = Math.max(0, dano - def);
      P.vida -= dano; pas.push({ t: 'falha', txt: `Falhou na Espada: −${dano} Vida${def ? ` (Defesa ${def})` : ''}.`, dano });
      if (/descarta 1 carta da mão/.test(v.habil || '') && P.mao.length) { const x = P.mao.splice(Math.floor(P.r() * P.mao.length), 1)[0]; P.descarte.push(x); pas.push({ t: 'falha', txt: `A Serpente sussurra: ${CARTA[x.id].nome} vai para o descarte.` }); }
    } else { P.suspeita++; pas.push({ t: 'falha', txt: 'Falhou na Palavra: +1 Suspeita.' }); }
    registrar(P, pas.filter(p => p.t === 'falha').map(p => p.txt).join(' '), 'falha');
  }

  function tirarDaMesa(P, v) {
    for (const esp of ['campo', 'muralha', 'portao']) { const o = P.estrada[esp]; if (o) o.vultos = o.vultos.filter(x => x !== v); }
    P.dist.forEach(d => { d.acamp = d.acamp.filter(x => x !== v); });
  }

  // ---------- cartas de efeito (sem tentativa) ----------
  function efeito(P, arg) {
    const i = P.mao.findIndex(c => c.uid === arg.uid); if (i < 0) return null;
    const inst = P.mao[i], c = CARTA[inst.id], ef = EF[inst.id];
    if (!podeJogar(P, inst) || !ef.efeito) return null;
    const pas = [];
    if (P.ritmo) P.combo++;
    if (ef.efeito === 'trocaCaminho') {
      const al = alvosDe(P, inst).find(x => x.v.uid === arg.alvo); if (!al) return null;
      const v = al.v, novo = v.caminho === 'E' ? 'P' : 'E';
      // INTERPRETAÇÃO: o progresso é levado ponto a ponto (Espada vira ícones na ordem U, C, V; ícones viram Espada).
      if (novo === 'P') { const p = palV(v); let n = v.prog.E + ef.mais; v.prog = { E: 0, C: 0, V: 0, U: 0 }; for (const k of ['U', 'C', 'V']) { const q = Math.min(n, p[k]); v.prog[k] = q; n -= q; } }
      else { v.prog = { E: v.prog.C + v.prog.V + v.prog.U + ef.mais, C: 0, V: 0, U: 0 }; }
      v.caminho = novo; pas.push({ t: 'efeito', txt: `Trégua Armada: ${v.nome} passa para a ${novo === 'E' ? 'Espada' : 'Palavra'} sem perder o progresso, +1.` });
      if (novo === 'E' && v.prog.E >= vidaV(v) || novo === 'P' && PAL.every(k => v.prog[k] >= palV(v)[k])) vencer(P, v, al, novo, ef, inst, pas);
    } else if (ef.efeito === 'defesa') {
      const d = P.dist[P.merc]; d.defTemp += ef.def; if (ef.espSemDevastar) P.rodadaF.semDevastar.add(P.merc);
      if (ef.cura) P.vida = Math.min(REGRAS.vida, P.vida + ef.cura);
      pas.push({ t: 'efeito', txt: `${c.nome}: ${d.nome} +${ef.def} Defesa nesta rodada${ef.cura ? `, +${ef.cura} Vida` : ''}.` });
    } else if (ef.efeito === 'credito') {
      const extra = P.rodadaF.moeda > 0 ? ef.moeda : 0; P.credito += ef.cred + extra;
      pas.push({ t: 'efeito', txt: `Bolsa de Viagem: +${ef.cred + extra} Crédito.` });
    } else if (ef.efeito === 'vicio') pas.push({ t: 'efeito', txt: 'Medo de Insistir jogado: vai para o descarte (conta 1 Ampulheta).' });
    batida(P, pas); const elo = eloDe(P, inst), deg = degrauDe(P, inst); P.acoes -= custoDe(P, inst); if (forjaLeve(inst)) { inst.forjaUsada = true; pas.push({ t: 'efeito', txt: 'Forja: esta carta custou 1 a menos (1ª vez nesta luta).' }); } P.mao.splice(i, 1); P.descarte.push(inst); registrarElo(P, inst, elo, pas); registrarEscada(P, inst, deg); P.rodadaF.jogou[MOLDE(inst.id)]++; P.rodadaF.jogou.total++;
    if (MOEDA(c)) P.rodadaF.moeda++;
    if (inst.mel.sup === 'cinto_de_fivela_de_bronze') P.credito++;
    pas.forEach(p => registrar(P, p.txt));
    checar(P);
    return { passos: pas };
  }

  // ---------- Invasão (fase 3) ----------
  // ---------- chefes sorteados da Descida (kit/cartas.py, CHEFES; DESCIDA.md) ----------
  const CAO = () => ({ uid: UID++, carta: null, token: true, cao: true, arte: 'arawn', pos: '22% 40%', tam: '250%', nome: 'Cão Branco', fam: 'criatura', nv: '1f', vidaBase: 3, atkBase: 2, palBase: null, fort: 0, caido: false, caminho: null, prog: { E: 0, C: 0, V: 0, U: 0 }, avancos: 0, habil: 'Da matilha de orelhas vermelhas. Só Espada. Enquanto ele está na estrada, o chefe tem Guarda.', esp: '+1 Crédito', social: '', caidoNome: null });
  function soltarNaEstrada(P, vs) {
    vs.forEach(v => { if (P.leg && P.leg.atkExtra) v.atkBase += P.leg.atkExtra; });
    const lane = ['portao', 'muralha', 'campo'].find(k => P.estrada[k]);
    if (lane) P.estrada[lane].vultos.push(...vs);
    else { const ci = P.invasao.shift() || { id: 'escadas_na_muralha', nome: 'Pelas terras', distrito: P.dist[P.merc].nome }; const di = P.dist.findIndex(d => d.nome === ci.distrito); P.estrada.portao = { carta: ci, vultos: vs, dist: di >= 0 ? di : P.merc }; }
  }
  const JAVALI = () => ({ uid: UID++, carta: null, token: true, arte: 'twrch_trwyth', pos: '50% 22%', nome: 'Javali', fam: 'criatura', nv: '1f', vidaBase: 4, atkBase: 2, palBase: null, fort: 0, caido: false, caminho: null, prog: { E: 0, C: 0, V: 0, U: 0 }, avancos: 0, habil: 'Cria do Javali-Rei. Só Espada.', esp: '+1 Crédito', social: '', caidoNome: null });
  function chefeReage(P, pas) {
    const R0 = P.rei, metade = R0.prog.E >= R0.vida / 2;
    if (metade && !R0.fase2) {
      if (R0.efeito === 'lamento') { R0.fase2 = true; const c = Math.min(Math.ceil(R0.vida * 0.3), R0.prog.E); R0.prog.E -= c; const vs = []; for (let k = 0; k < 2; k++) { const cc = tirarDasBrumas(P, pas); if (cc) vs.push(marcarBrasa(P, vultoDaCarta(cc))); } if (vs.length) soltarNaEstrada(P, vs); pas.push({ t: 'rei', txt: `Pranto: ${R0.nome} recupera ${c} de Vida e chama ${vs.length} Vultos para a estrada.` }); }
      if (R0.efeito === 'seiva') { R0.fase2 = true; const c = Math.min(5, R0.prog.E); R0.prog.E -= c; R0.atk++; pas.push({ t: 'rei', txt: `Seiva: ${R0.nome} bebe das raízes, recupera ${c} de Vida e ganha +1 de Ataque.` }); }
      if (R0.efeito === 'tarefa') { R0.fase2 = true; const c = Math.min(Math.ceil(R0.vida * 0.3), R0.prog.E); R0.prog.E -= c; pas.push({ t: 'rei', txt: `O caldeirão: ${R0.nome} bebe e recupera ${c} de Vida. Agora, todo turno sem Palavra, ela recupera 2.` }); }
      if (R0.efeito === 'rei_fases' && R0.fase === 2) { R0.fase2 = true; R0.fase = 3; pas.push({ t: 'rei', txt: `${R0.nome} arde: cada carta que você jogar custa 1 de Vida, e ele não perde mais de 8 por turno.` }); }
    }
    if (R0.efeito === 'tres_cabecas') { const cab = Math.max(1, 3 - Math.floor(R0.prog.E / Math.ceil(R0.vida / 3))); if (cab < R0.cabecas) { R0.cabecas = cab; pas.push({ t: 'efeito', txt: `Uma cabeça do ${R0.nome} cai: agora ataca ${cab} ${cab === 1 ? 'vez' : 'vezes'} por turno.` }); } }
    if (R0.efeito === 'fuga' && !R0.fugiu && R0.prog.E >= R0.vida / 2) {
      R0.fugiu = true; R0.fora = P.rodada + 1;
      soltarNaEstrada(P, [JAVALI(), JAVALI()]);
      pas.push({ t: 'rei', txt: `${R0.nome} foge pelas terras: sai da mesa por 1 turno e deixa 2 Javalis na estrada.` });
    }
  }
  // teto de dano por turno (Koschei, o Imortal; o Rei-Cinza na 3ª fase)
  function tetoRei(P) { const r = P.rei; if (!r) return null; if (r.efeito === 'veu') return 6; if (r.efeito === 'ovo') return Math.ceil(r.vida * 0.3); if (r.efeito === 'rei_fases' && r.fase === 3) return Math.ceil(r.vida * 0.25); return null; }
  function batida(P, pas) { if (P.rei && P.rei.efeito === 'rei_fases' && P.rei.fase === 3 && !P.fim) { P.vida--; pas.push({ t: 'dano', txt: `${P.rei.nome} arde: −1 de Vida pela carta jogada.` }); } }
  function revideRei(P) { return 1 + ((P.leg && P.leg.revideExtra) || 0); }  // revide na hora: metade do Ataque, a cada carta que acerta
  function inicioDoTurnoChefe(P) {
    const r = P.rei; if (!r || P.fim) return;
    // Ira (todo chefe e Elite da Descida): a cada 2 turnos na mesa, +1 de Ataque. Quem demora apanha mais.
    if (P.encontro && P.encontro.chefe && r.efeito !== 'rei_fases') { r.turnos = (r.turnos || 0) + 1; if (r.turnos % (P.encontro.ira || 2) === 0) { r.atk++; registrar(P, `Ira: ${r.nome} está há ${r.turnos} turnos na mesa e ganha +1 de Ataque (agora ${r.atk}).`, 'invasao'); P.rodadaF.furia = r.atk; } }
    // Moeda na boca (Barqueiro): leva 1 carta da sua mão para o barco; devolve tudo quando cai
    if (r.efeito === 'pedagio' && P.mao.length > 2) { const k = Math.floor(P.r() * P.mao.length), c = P.mao.splice(k, 1)[0]; (r.barco = r.barco || []).push(c); registrar(P, `Moeda na boca: ${r.nome} leva ${CARTA[c.id].nome} para o barco.`, 'invasao'); P.rodadaF.barcoLevou = CARTA[c.id].nome; }
    // A caçada (Arawn): os Cães Brancos na estrada ficam mais fortes a cada turno
    if (r.efeito === 'matilha') vultosNaMesa(P).forEach(x => { if (x.v.cao) x.v.atkBase++; });
  }
  // quanto cada Vulto ferido vai revidar (para a tela mostrar antes)
  function revideDe(P, v) { return Math.max(0, Math.max(1, atkV(v) - (REGRAS.ritmo.revideMenos || 0)) + ((P.leg && P.leg.revideExtra) || 0) - ((P.leg && P.leg.peleGrossa) || 0)); }
  // o Cão Branco de Arawn (poder de Aliado): no início da luta, 2 de dano no Vulto mais à frente
  function caoDeArawn(P) {
    const x = ['portao', 'muralha', 'campo'].map(e => P.estrada[e]).find(o => o && o.vultos.length); if (!x) return;
    const v = x.vultos[0]; if (v.caminho === 'P') return;
    const resta = vidaV(v) - v.prog.E, g = Math.min(2, resta); v.caminho = 'E'; v.prog.E += g;
    if (v.prog.E >= vidaV(v)) { x.vultos.shift(); if (v.carta) P.mao.push(v.carta); P.vultosVencidos = (P.vultosVencidos || 0) + 1; registrar(P, `O Cão Branco de Arawn derruba ${v.nome}.`, 'invasao'); }
    else registrar(P, `O Cão Branco de Arawn morde ${v.nome}: ${g} de dano.`, 'invasao');
    P.avisoCao = `O Cão Branco de Arawn ${v.prog.E >= vidaV(v) ? `derrubou ${v.nome}` : `mordeu ${v.nome}: ${g} de dano`}.`;
  }
  // o golpe do chefe no mercador (04/12/2026, pedido do autor: o chefe SEMPRE machuca): a Guarda segura no máximo a metade
  function golpearChefe(P, dano, nome, pas, revide) {
    const ml = (P.leg && P.leg.mel) || {};
    if (!revide && ml.couro) dano -= ml.couro;
    dano = Math.max(1, dano);  // golpe de chefe nunca é 0
    if (!revide && ml.espelho && P.rei && P.rei.prog.E < P.rei.vida - 1) { const e = Math.min(2, P.rei.vida - 1 - P.rei.prog.E); P.rei.prog.E += e; pas.push({ t: 'efeito', txt: `Escudo Espelhado: ${nome} perde ${e} de Vida ao atacar.` }); }
    const g = Math.min(P.rodadaF.guarda || 0, P.rodadaF.guardaCheia ? dano - 1 : Math.floor(dano / 2)); P.rodadaF.guarda = (P.rodadaF.guarda || 0) - g; const resto = dano - g;
    P.vida -= resto; if (revide) P.rodadaF.chefeRevidou = true; else P.rodadaF.chefeBateu = true;
    if (P.rodadaF.espinhos && !revide && P.rei && P.rei.prog.E < P.rei.vida - 1) { const e = Math.min(P.rodadaF.espinhos, P.rei.vida - 1 - P.rei.prog.E); P.rei.prog.E += e; pas.push({ t: 'efeito', txt: `Espinhos: ${nome} perde ${e} de Vida.` }); }
    pas.push({ t: revide ? 'revide' : 'chefe', nome, dano: resto, guarda: g, deChefe: true, img: P.rei && P.rei.img || null, txt: `${nome} ${revide ? 'revida' : 'ataca você'}: −${resto} de Vida${g ? ` (a Guarda segurou ${g})` : ''}.` });
  }
  const acampAtaque = (P, d) => d.acamp.filter(v => !P.rodadaF.naoDevasta.has(v.uid)).reduce((s, v) => s + atkV(v), 0);
  function golpearMercador(P, dano, nome, pas, tipo = 'revide', v = null) {
    if (P.rodadaF.espinhos && v && v.prog) { const e = Math.max(0, Math.min(P.rodadaF.espinhos, vidaV(v) - 1 - v.prog.E)); if (e) { v.prog.E += e; pas.push({ t: 'efeito', txt: `Espinhos: ${nome} perde ${e} de Vida.` }); } }
    const g = Math.min(P.rodadaF.guarda || 0, dano); P.rodadaF.guarda = (P.rodadaF.guarda || 0) - g; const resto = dano - g;
    P.vida -= resto; pas.push({ t: tipo, nome, dano: resto, guarda: g, txt: `${nome} ${tipo === 'revide' ? 'revida' : 'ataca você'}: −${resto} de Vida${g ? ` (a Guarda segurou ${g})` : ''}.` });
  }
  function invasao(P) {
    const pas = [];
    // chefes: Pergunta do meio-dia (ação sobrando) e Bafo negro (sempre, sem Defesa)
    if (P.rei && P.rei.efeito === 'meio_dia' && P.acoes > 0) { P.vida -= 2; pas.push({ t: 'chefe', nome: P.rei.nome, dano: 2, guarda: 0, txt: `Pergunta do meio-dia: você hesitou com ${P.acoes} ${P.acoes === 1 ? 'ação sobrando' : 'ações sobrando'}: −2 de Vida.` }); }
    // subchefes (05/12/2026): Cova rasa, Anzol, Maré, Corte raso
    if (P.rei && P.rei.efeito === 'cova' && vultosNaMesa(P).length < 2) { const cc = tirarDasBrumas(P, pas); if (cc) { soltarNaEstrada(P, [marcarBrasa(P, vultoDaCarta(cc))]); pas.push({ t: 'explorar', txt: `Cova rasa: ${P.rei.nome} desenterra um Vulto.` }); } }
    if (P.rei && P.rei.efeito === 'anzol' && P.credito >= 3) { P.credito -= 2; pas.push({ t: 'efeito', txt: `Anzol: ${P.rei.nome} fisga 2 do seu Crédito.` }); }
    if (P.rei && P.rei.efeito === 'mare' && P.rodada % 2 === 0 && P.rei.prog.E > 0) { const c = Math.min(3, P.rei.prog.E); P.rei.prog.E -= c; pas.push({ t: 'efeito', txt: `Maré: a maré sobe e ${P.rei.nome} recupera ${c} de Vida.` }); }
    if (P.rei && P.rei.efeito === 'corte') P.dist.forEach((d, di) => { if (!d.caido) devastar(P, di, escudoBairro(d) + 1, pas, 0, `Corte raso: ${P.rei.nome} corta o ${d.nome}`); });
    if (P.rei && P.rei.efeito === 'bafo_negro') { P.vida -= 2; pas.push({ t: 'chefe', nome: P.rei.nome, dano: 2, guarda: 0, txt: 'Bafo negro: −2 de Vida (a Defesa não segura).' }); }
    // 0. o revide: cada Vulto que você atacou neste turno e ainda está de pé bate em você
    if (P.ritmo && REGRAS.ritmo.revide && P.rodadaF.feridos) vultosNaMesa(P).forEach(x => { if (P.rodadaF.feridos.has(x.v.uid)) golpearMercador(P, revideDe(P, x.v), x.v.nome, pas, 'revide', x.v); });
    if (P.rei && P.rodadaF.reiFeridoFim) golpearChefe(P, P.rei.atk, P.rei.nome, pas, true);  // fora da Descida (partida rápida), o Rei revida no fim do turno
    if (P.rei && P.rei.efeito === 'tarefa' && P.rei.fase2 && !P.rodadaF.jogou.palavra && P.rei.prog.E > 0) { const c = Math.min(2, P.rei.prog.E); P.rei.prog.E -= c; pas.push({ t: 'efeito', txt: `O caldeirão: sem Palavra neste turno, ${P.rei.nome} recupera ${c} de Vida.` }); }
    const ondas = ['campo', 'muralha', 'portao'].map(e => P.estrada[e]).filter(Boolean);
    // 1. as torres disparam
    P.dist.forEach((d, di) => {
      if (d.caido) return;
      const fornalha = d.id === 'forja' && ondas.some(o => o.carta.id === 'fornalha_apagada');
      for (const t of d.torres) {
        if (fornalha) continue;
        if (t === 'balestra') {
          const cand = ['campo', 'muralha'].flatMap(e => P.estrada[e] && P.estrada[e].dist === di ? P.estrada[e].vultos : []).filter(v => v.caminho !== 'P' && !/Voa/.test(v.habil) && vidaV(v) - v.prog.E > 1);
          if (cand[0]) { const v = cand[0]; v.caminho = 'E'; const g = Math.min(2, vidaV(v) - v.prog.E - 1); v.prog.E += g; pas.push({ t: 'torre', txt: `Balestra do ${d.nome}: ${g} de dano em ${v.nome}.` }); }
        }
        if (t === 'tenda') {
          const cand = (P.estrada.campo && P.estrada.campo.dist === di ? P.estrada.campo.vultos : []).filter(v => v.caminho !== 'E' && temPalavra(v));
          if (cand[0]) { const v = cand[0], p = palV(v); v.caminho = 'P'; const k = ['U', 'C', 'V'].find(k => v.prog[k] < p[k] && (k !== 'V' || v.prog.U >= p.U)); if (k && PAL.filter(x => v.prog[x] < p[x]).length + (p[k] - v.prog[k]) > 1) { v.prog[k]++; pas.push({ t: 'torre', txt: `Tenda de Parlamento do ${d.nome}: +1 ${NOME_IC[k]} em ${v.nome}.` }); } }
        }
      }
    });
    // 2. Devastar (onda no Portão + Acampados do Distrito)
    const op = P.estrada.portao;
    // ACAMPADOS ATACAM TODO TURNO (defeito achado pelo autor, 05/12/2026: "quando o inimigo acampa no Mercado e não vem outro
    // inimigo ao Portão, ele para de causar dano"). No jogo digital, os acampados de um bairro atacam o bairro no fim de todo
    // turno, mesmo sem onda no Portão; se o bairro já caiu, atacam você. (No Portão com onda, eles atacam junto, como antes.)
    if (P.ritmo) P.dist.forEach((d, di) => {
      if (!d.acamp.length || (op && op.vultos.length && op.dist === di)) return;
      const soma = acampAtaque(P, d); if (!soma) return;
      if (!d.caido) devastar(P, di, soma, pas, 0, `Os acampados atacam o ${d.nome}`);
      else golpearMercador(P, soma, `Os acampados do ${d.nome}`, pas, 'ataque');
    });
    if (op) {
      const di = op.dist, d = P.dist[di];
      // a Pessoa que chega ao Portão sem ser atendida cai (vira Caído)
      op.vultos.forEach(v => { if (v.fam === 'pessoa' && !v.caido) { v.caido = true; v.caminho = 'E'; v.prog = { E: 0, C: 0, V: 0, U: 0 }; pas.push({ t: 'caido', txt: `${v.nome} chegou ao Portão sem ser atendido e caiu: agora é ${v.caidoNome} (só Espada).` }); } });
      const atac = op.vultos.filter(v => !P.rodadaF.naoDevasta.has(v.uid)).concat(d.acamp);
      if (d.caido && P.ritmo && atac.length) golpearMercador(P, atac.reduce((s, v) => s + atkV(v), 0), `Os Vultos no ${d.nome} caído`, pas, 'ataque');
      if (!d.caido) {
        const ar = op.carta.id === 'ariete_na_muralha' ? op.vultos.length : 0;
        const soma = atac.reduce((s, v) => s + atkV(v), 0) + ar;
        devastar(P, di, soma, pas, op.carta.id === 'fome_no_celeiro' ? 1 : 0, `Devastar no ${d.nome}`);
        atac.forEach(v => {
          if (/Devastar:\*?\*?.*cada mercador perde 1 Crédito/.test(v.habil.replace(/<[^>]+>/g, ''))) { if (P.credito > 0) { P.credito--; pas.push({ t: 'efeito', txt: `${v.nome}: −1 Crédito.` }); } }
          if (/Devastar:.*Relógio avança 1/.test(v.habil.replace(/<[^>]+>/g, ''))) { P.relogio++; pas.push({ t: 'efeito', txt: `${v.nome}: o Relógio avança 1.` }); }
        });
      }
      // o Sino ao Longe (Esperança revelada durante o Devastar) pode devolver a onda para a Muralha: aí ela não acampa
      if (P.estrada.portao === op) d.acamp.push(...op.vultos);
      if (op.vultos.length && P.estrada.portao === op) pas.push({ t: 'acampa', distNome: d.nome, nomes: op.vultos.map(v => v.nome), txt: `${op.vultos.map(v => v.nome).join(', ')} acampa(m) no ${d.nome}.` });
    }
    // Acampados sem onda no Portão: no modo antigo (kit da mesa), só atacam no Devastar daquele Distrito; no digital, atacam todo turno (acima).
    // 3. Construir (onda na Muralha ganha Fortificação)
    if (P.estrada.muralha) P.estrada.muralha.vultos.forEach(v => { v.fort++; pas.push({ t: 'fort', nome: v.nome, ganha: true, txt: `${v.nome} ganha 1 Fortificação.` }); });
    // 4. Explorar (para quando o Rei-Cinza entra)
    let nova = null;
    if (!P.rei && !(P.encontro && P.ondasRest <= 0)) {
      if (P.encontro) P.ondasRest--;
      if (P.pularExplorar) { P.pularExplorar--; pas.push({ t: 'efeito', txt: 'Degelo: o Explorar foi pulado.' }); }
      else {
        if (!P.invasao.length) { P.invasao = embaralhar(P.invasaoDesc.splice(0), P.r); }
        const ci = P.invasao.shift(); P.invasaoDesc.push(ci);
        const di = P.dist.findIndex(d => d.nome === ci.distrito);
        // Nível solo (SISTEMA_DO_JOGO.md, Firme ou Ousado): Aprendiz traz 2 Vultos por rodada a partir da 3ª; Normal, a partir da 2ª; Pesadelo, desde a 1ª.
        const dois = P.nivel && NIVEIS[P.nivel] ? P.rodada >= NIVEIS[P.nivel].de : false;
        const n = 1 + (dois || (!P.encontro && P.relogio >= REGRAS.relogio - REGRAS.zonaVermelha) ? 1 : 0);
        const vs = [];
        for (let k = 0; k < n; k++) { const c = tirarDasBrumas(P, pas); if (!c) break; const v = marcarBrasa(P, vultoDaCarta(c)); if (ci.id === 'boatos_no_mercado') v.fort = 1; if (P.encontro && P.encontro.elite) v.fort++; vs.push(v); }
        nova = { carta: ci, dist: di, vultos: vs };
        pas.push({ t: 'explorar', rumo: ci.distrito, nomes: vs.map(v => v.nome), efeito: ci.efeito || '', txt: `Explorar: ${ci.nome} (rumo ao ${ci.distrito})${vs.length ? ' com ' + vs.map(v => v.nome).join(' e ') : ', sem Vultos'}.${ci.efeito ? ' ' + ci.efeito : ''}` });
      }
    }
    // 5. a estrada anda
    P.estrada = { campo: nova, muralha: P.estrada.campo, portao: P.estrada.muralha };
    // o Rei-Cinza age depois de cada Invasão
    if (P.rei && P.rei.efeito === 'lamento' && vultosNaMesa(P).length && P.rei.prog.E > 0) { const c = Math.min(2, P.rei.prog.E); P.rei.prog.E -= c; pas.push({ t: 'efeito', txt: `Lamento: ${P.rei.nome} se alimenta dos Vultos que restam e recupera ${c} de Vida.` }); }
    if (P.rei && P.rei.efeito === 'pedagio') { if (P.credito > 0) { P.credito--; pas.push({ t: 'efeito', txt: `Pedágio: ${P.rei.nome} cobra 1 Crédito.` }); } else { P.vida--; pas.push({ t: 'efeito', txt: `Pedágio: sem Crédito, ${P.rei.nome} cobra 1 de Vida.` }); } }
    if (P.rei && P.rei.fora === P.rodada + 1) pas.push({ t: 'efeito', txt: `${P.rei.nome} está longe, fugindo pelas terras: não ataca neste turno.` });
    else if (P.rei && atkReiMod(P).pula) pas.push({ t: 'efeito', txt: `${P.rei.nome} descansa depois do sol a pino: não ataca neste turno.` });
    else if (P.rei && !(P.ritmo && !(P.encontro && P.encontro.chefe) && P.rodada % REGRAS.ritmo.reiCada !== 0)) {
      const vivos = P.dist.map((d, i) => i).filter(i => !P.dist[i].caido);
      // com a guarda aberta, o chefe bate no mercador; com a guarda fechada, devasta o bairro mais forte
      const golpes = P.rei.cabecas || 1;  // o Zmei ataca uma vez por cabeça
      const mod = atkReiMod(P); if (mod.txt) pas.push({ t: 'efeito', txt: mod.txt });
      const atk = Math.max(0, P.rei.atk + mod.n); if (P.rei.efeito === 'golpe_por_golpe') P.rei.ira = false;
      if (P.encontro && P.encontro.chefe) {
        // Descida: todo turno o chefe ataca a CIDADE (o bairro mais forte) e ataca VOCÊ (uma vez por cabeça)
        if (vivos.length) { const di = vivos.sort((a, b) => P.dist[b].integ - P.dist[a].integ)[0]; devastarChefe(P, di, atk, pas, 0, `${P.rei.nome} ataca a cidade (${P.dist[di].nome})`); P.rodadaF.chefeCidade = true; }
        for (let g = 0; g < golpes; g++) golpearChefe(P, atk, P.rei.nome, pas);
      } else for (let g = 0; g < golpes; g++) {
        if (P.ritmo && REGRAS.ritmo.revide && guardaAberta(P)) golpearMercador(P, atk, P.rei.nome, pas, 'chefe');
        else if (vivos.length) { const di = vivos.sort((a, b) => P.dist[b].integ - P.dist[a].integ)[0]; devastarChefe(P, di, atk, pas, 0, `${P.rei.nome} devasta o ${P.dist[di].nome}`); }
      }
      // Afoga (Vodianói): se você não ganhou Defesa neste turno, −2 de Vida a mais
      if (P.rei.efeito === 'afoga' && !P.rodadaF.ganhouDefesa) { P.vida -= 2; pas.push({ t: 'chefe', nome: P.rei.nome, dano: 2, guarda: 0, txt: `Afoga: você não ganhou Defesa neste turno: −2 de Vida a mais.` }); }
    }
    // TRAVA do revide: se você acertou o chefe neste turno, ele ficou de pé e o revide não aconteceu, acontece agora.
    if (P.rei && !P.fim && (P.rodadaF.reiFerido || P.rodadaF.reiFeridoFim) && !P.rodadaF.chefeRevidou) golpearChefe(P, revideRei(P), P.rei.nome, pas, true);
    // TRAVA (prova de falha): na Descida, se o chefe está na mesa e não bateu em você neste turno, ele bate agora.
    // Só o Twrch fugindo (Elite, fora da mesa) escapa, e a tela avisa.
    if (P.rei && P.encontro && P.encontro.chefe && !P.fim && !(P.rei.fora === P.rodada + 1) && !P.rodadaF.chefeBateu) {
      golpearChefe(P, Math.max(1, P.rei.atk), P.rei.nome, pas);
      if (typeof console !== 'undefined') console.warn('Arcvalion: a trava do chefe precisou agir (o golpe normal não aconteceu).');
    }
    if (P.rei && P.rei.efeito === 'eco' && !P.fim && !(P.rei.fora === P.rodada + 1)) golpearChefe(P, Math.ceil(Math.max(1, P.rei.atk) / 2), `O eco da ${P.rei.nome}`, pas);
    if (P.rei && P.rei.efeito === 'decreto' && !P.fim) { P.rei.atk++; pas.push({ t: 'efeito', txt: `Decreto: ${P.rei.nome} lê mais uma lei do trono. Ataque ${P.rei.atk}.` }); }
    // Golpe por golpe (Cavaleiro Verde): 6 ou mais de dano nele neste turno = o próximo ataque dele tem +3
    if (P.rei && P.rei.efeito === 'golpe_por_golpe' && (P.rodadaF.danoRei || 0) >= Math.ceil(P.rei.vida * 0.25)) { P.rei.ira = true; pas.push({ t: 'efeito', txt: `Golpe por golpe: você tirou ${P.rodadaF.danoRei} de Vida do ${P.rei.nome}; o próximo ataque dele tem +3.` }); }
    pas.forEach(p => registrar(P, p.txt, 'invasao'));
    checar(P);
    return pas;
  }
  // ajuste do Ataque do chefe neste turno (Tarefa da Baba Yaga, Golpe por golpe do Cavaleiro Verde)
  function atkReiMod(P) {
    const r = P.rei; if (!r) return { n: 0 };
    if (r.efeito === 'tarefa') return P.rodadaF.jogou.palavra > 0 ? { n: -2, txt: `Tarefa cumprida: você jogou Palavra neste turno; ${r.nome} ataca com −2.` } : { n: 2, txt: `Tarefa esquecida: nenhuma Palavra neste turno; ${r.nome} ataca com +2.` };
    if (r.efeito === 'golpe_por_golpe' && r.ira) return { n: 3, txt: `Golpe por golpe: ${r.nome} devolve o golpe com +3.` };
    if (r.efeito === 'meio_dia' && P.rodada % 3 === 0) return { n: r.atk, txt: `Sol a pino: ${r.nome} ataca em dobro.` };
    return { n: 0 };
  }
  // ataque do chefe à cidade: o mesmo devastar, com o passo marcado (deChefe, img) para a cena do tabuleiro desenhar o chefe
  function devastarChefe(P, di, ataque, pas, extra, titulo) { const n = pas.length; devastar(P, di, ataque, pas, extra, titulo); for (let k = n; k < pas.length; k++) if (pas[k].t === 'devastar') { pas[k].deChefe = true; pas[k].img = (P.rei && P.rei.img) || null; pas[k].nome = P.rei && P.rei.nome; } }
  function devastar(P, di, ataque, pas, extra, titulo) {
    const d = P.dist[di];
    const def = escudoBairro(d);
    const dano = Math.max(0, ataque - def) + (ataque > def ? extra : 0);
    d.integ -= dano;
    pas.push({ t: 'devastar', di, ataque, def, dano, txt: P.ritmo ? `${titulo}: Ataque ${ataque}${def ? ` (${def} dourado${def > 1 ? 's' : ''} seguram)` : ''}: o ${d.nome} perde ${dano} de vida.` : `${titulo}: Ataque ${ataque} contra Defesa ${def}: −${dano} Integridade.` });
    if (dano > 0 && P.merc === di) { P.vida -= 1; pas.push({ t: 'dano', txt: 'O mercador estava lá: −1 Vida.' }); }
    if (dano === 0 && ataque > 0) { ganharEsperanca(P, 1, pas); pas.push({ t: 'efeito', txt: `${d.nome} aguentou sem perder Integridade: +1 Esperança.` }); }
    if (dano === 0 && P.rodadaF.semDevastar.has(di)) { ganharEsperanca(P, 1, pas); }
    if (d.integ <= 0 && !d.caido) { d.integ = 0; d.caido = true; d.torres = []; P.cinza++; pas.push({ t: 'cai', di, txt: `${d.nome} caiu: perde o bônus e as torres. +1 Cinza no Rei-Cinza (${P.cinza}).` });
      if (P.encontro) { P.vida -= REGRAS.ritmo.danoQueda; pas.push({ t: 'dano', txt: `A queda do ${d.nome} fere você: −${REGRAS.ritmo.danoQueda} de Vida.` }); } }
  }

  // Tira a carta do topo das Brumas; se esvaziarem, sobe a Vigília (pacote das 4, regra 1).
  function tirarDasBrumas(P, pas = []) {
    if (!P.brumas.length) {
      if (!P.descarte.length) return null;
      subirVigilia(P, pas);
      if (!P.brumas.length) return null;
    }
    return P.brumas.shift();
  }
  function subirVigilia(P, pas) {
    const antes = P.vigilia; P.vigilia = Math.min(2, P.vigilia + 1);
    const lim = limiteMao(P);
    embaralhar(P.descarte, P.r);
    while (P.mao.length < lim && P.descarte.length) P.mao.push(P.descarte.pop());
    P.brumas = P.descarte.splice(0);
    const t = antes !== P.vigilia ? `As Brumas acabaram: você sobe para ${REGRAS.vigilia[P.vigilia]} (${REGRAS.dados[P.vigilia]} dados, mão ${lim}). A mão foi completada e o resto do descarte virou as novas Brumas.`
      : 'As Brumas acabaram: o descarte vira as novas Brumas (Vigília já no máximo).';
    pas.push({ t: 'vigilia', txt: t }); registrar(P, t, 'vigilia');
  }

  // ---------- Esperança ----------
  function ganharEsperanca(P, n, pas) {
    P.esperanca += n; P.esperancaTotal += n;
    while (P.esperanca >= 4 && P.esperancaPilha.length) { P.esperanca -= 4; revelarEsperanca(P, pas); }
    if (P.esperancaTotal >= 12 && !P.rei && !P.corridaGanha) { P.corridaGanha = true; pas.push({ t: 'esperanca', txt: 'A Esperança chegou a 12 antes do Relógio: o Rei-Cinza entrará sem Fortificação e a rendição pede 1 ícone a menos de cada tipo.' }); }
  }
  // INTERPRETAÇÃO: as cartas de Esperança que pedem escolha escolhem sozinhas o alvo mais ameaçado (o jogo avisa qual foi).
  function revelarEsperanca(P, pas) {
    const id = P.esperancaPilha.pop(), e = D.esperanca.find(x => x.id === id); let txt = `Esperança: ${e.nome}. `;
    if (id === 'degelo') { P.pularExplorar++; txt += 'O próximo Explorar será pulado.'; }
    else if (id === 'agua_correndo') { const o = ['portao', 'muralha', 'campo'].map(k => P.estrada[k]).filter(Boolean).sort((a, b) => b.vultos.reduce((s, v) => s + v.fort, 0) - a.vultos.reduce((s, v) => s + v.fort, 0))[0]; if (o) { o.vultos.forEach(v => { v.fort = 0; }); txt += `A onda ${o.carta.nome} perde as Fortificações.`; } }
    else if (id === 'passaro_na_janela') { const d = P.dist.filter(x => !x.caido).sort((a, b) => a.integ - b.integ)[0]; if (d) { d.integ = Math.min(d.integMax, d.integ + 2); txt += `${d.nome} recupera 2 de Integridade.`; } }
    else if (id === 'broto_na_neve') { P.vida = Math.min(REGRAS.vida, P.vida + 3); if (P.descarte.length) P.mao.push(P.descarte.pop()); txt += '+3 Vida e 1 carta do descarte para a mão.'; }
    else if (id === 'pegadas_na_neve') { txt += `Próximas Invasões: ${P.invasao.slice(0, 3).map(i => i.nome).join(', ')}.`; }
    else if (id === 'sino_ao_longe') { if (P.estrada.portao && !P.estrada.muralha) { P.estrada.muralha = P.estrada.portao; P.estrada.portao = null; txt += 'A onda do Portão voltou para a Muralha.'; } else txt += 'Sem efeito agora (a Muralha está ocupada ou o Portão vazio).'; }
    pas.push({ t: 'esperanca', txt });
  }

  // ---------- Mercado (fase 5) ----------
  function precoMel(P, id) { const m = MEL[id]; let c = m.custo - P.descontoMel; if (P.dist[P.merc].id === 'mercado' && !P.dist[P.merc].caido && !P.rodadaF.mercadoDesc) c--; return Math.max(0, c); }
  // compra a melhoria do mercado (índice) e encaixa na carta (uid) — Espólio no encaixe superior, Preceito no inferior
  function comprarMelhoria(P, idx, uid, gratis = false) {
    if (P.fase !== 'mercado' || P.fim) return false;
    const id = P.mercado[idx]; if (!id) return false;
    const m = MEL[id], lado = m.enc;
    const inst = [...P.mao, ...P.descarte].find(c => c.uid === uid); if (!inst || inst.mel[lado]) return false;
    if (gratis) { if (m.tipo !== 'Espólio' || P.espoliosGratis < 1) return false; P.espoliosGratis--; }
    else { const p = precoMel(P, id); if (P.credito < p) return false; P.credito -= p; if (P.dist[P.merc].id === 'mercado') P.rodadaF.mercadoDesc = true; P.descontoMel = 0; }
    inst.mel[lado] = id; P.mercado.splice(idx, 1); if (P.mercadoPilha.length) P.mercado.push(P.mercadoPilha.pop());
    registrar(P, `${m.nome} encaixada em ${CARTA[inst.id].nome}${gratis ? ' (Espólio de graça)' : ''}.`, 'mercado'); return true;
  }
  function construirTorre(P, di, tipo) {
    if (P.fase !== 'mercado' || P.fim) return false;
    const d = P.dist[di], t = REGRAS.torres[tipo]; if (!d || d.caido || !t || d.torres.length >= REGRAS.bastioes || P.credito < t.custo) return false;
    P.credito -= t.custo; d.torres.push(tipo); registrar(P, `${t.nome} construída no ${d.nome}.`, 'mercado'); return true;
  }
  function podeRecrutar(P) { const c = REGRAS.recrutar[P.vigilia]; return P.fase === 'mercado' && c != null && P.acoes >= 1 && P.credito >= c && P.oficios[P.vigilia].length > 0; }
  function recrutar(P) {
    if (!podeRecrutar(P)) return false;
    P.credito -= REGRAS.recrutar[P.vigilia]; P.acoes--;
    const id = P.oficios[P.vigilia].pop(); P.brumas.push(novaCarta(id));
    registrar(P, `Recrutou o Ofício ${CARTA[id].nome}: entra no fundo das Brumas, com ${CARTA[id].vulto.nome} no verso.`, 'mercado'); return true;
  }

  // ---------- Tempo (fase 6) ----------
  function tempo(P) {
    const pas = [];
    P.descarte.push(...P.jogadas.splice(0));
    P.relogio++;
    pas.push({ t: 'relogio', txt: `O Relógio de Guerra avança para ${P.relogio}/${REGRAS.relogio}.` });
    if (P.encontro) { if (!P.rei && P.encontro.chefe && P.ondasRest <= 0) entraChefe(P, pas); }
    else if (!P.rei && (P.relogio >= REGRAS.relogio || P.cinza >= 3)) entraRei(P, pas);
    pas.forEach(p => registrar(P, p.txt, 'tempo'));
    checar(P);
    P.fase = 'reabastecer';
    return pas;
  }
  // A Descida: o chefe da Profundeza entra quando as ondas do encontro acabam. Usa as regras do Rei-Cinza (Guarda, devastar), com nome, números e um efeito próprio.
  function entraChefe(P, pas) {
    const c = P.encontro.chefe;
    P.rei = { nome: c.nome, id: c.id, img: c.img || null, vida: c.vida + 2 * P.cinza, atk: c.atk + P.cinza, pal: c.pal ? { ...c.pal } : null, cabecas: c.efeito === 'tres_cabecas' ? 3 : 0, prog: { E: 0, C: 0, V: 0, U: 0 }, caminho: null, avancos: 0, fort: 0, habil: c.habil || '', efeito: c.efeito || null };
    pas.push({ t: 'rei', txt: `${c.nome} surge da Névoa: Vida ${P.rei.vida}, Ataque ${P.rei.atk}. ${c.habil || ''} Guarda: só pode ser atacado sem Vultos na estrada.` });
  }
  function entraRei(P, pas) {
    // Vida: 12 por jogador, +2 por Cinza, +2 por degrau de Vigília acima de Sentinela. Ataque: 4, +1 por Cinza.
    // INTERPRETAÇÃO: o Rei entra sem Fortificação; ganhar a corrida da Esperança tira 1 ícone de cada tipo da rendição.
    const m = P.corridaGanha ? 1 : 0;
    P.rei = { nome: 'O Rei-Cinza', vida: 12 + 2 * P.cinza + 2 * P.vigilia, atk: (P.ritmo ? REGRAS.ritmo.reiAtk : 4) + P.cinza, pal: { C: 3 - m, V: 4 - m, U: 4 - m }, prog: { E: 0, C: 0, V: 0, U: 0 }, caminho: null, avancos: 0, fort: 0, habil: '' };
    pas.push({ t: 'rei', txt: `O Rei-Cinza entra: Vida ${P.rei.vida}, Ataque ${P.rei.atk}. Rendição: Confiança ${P.rei.pal.C}, Valor ${P.rei.pal.V}, Urgência ${P.rei.pal.U}. O Explorar para. Guarda: só pode ser atacado sem Vultos na estrada nem Acampados.` });
  }
  // Pacote das 4, regra 2: no fim da rodada, pegue do descarte até ter 4/5/6 cartas. O jogador escolhe quais.
  function limiteMao(P) { return P.ritmo ? REGRAS.ritmo.compra[P.vigilia] : REGRAS.limiteMao[P.vigilia]; }
  function reabastecer(P, uids) {
    if (P.fase !== 'reabastecer') return false;
    if (P.ritmo) {
      // Ritmo roguelite: a mão fica; compre das Brumas até 5/6/7 (pela Vigília). Brumas vazias: o descarte vira Brumas (e a Vigília sobe).
      const pas = []; let k = 0;
      // como no Slay the Spire: a mão inteira vai para o descarte e você compra 5 novas (nada de mão morta que se repete)
      if (REGRAS.ritmo.descartaMao) { const fica = P.mao.filter(x => (EF[x.id] || {}).fica); P.descarte.push(...P.mao.filter(x => !(EF[x.id] || {}).fica)); P.mao = fica; }
      if (REGRAS.ritmo.fonte === 'descarte') { embaralhar(P.descarte, P.r); while (P.mao.length < REGRAS.ritmo.compra[P.vigilia] && P.descarte.length) { P.mao.push(P.descarte.pop()); k++; } }
      while (P.mao.length < REGRAS.ritmo.compra[P.vigilia]) { const c = tirarDasBrumas(P, pas); if (!c) break; P.mao.push(c); k++; }
      pas.forEach(p => registrar(P, p.txt, 'tempo'));
      registrar(P, `Ritmo: a mão foi completada até ${P.mao.length} (${k} carta(s) do descarte${REGRAS.ritmo.fonte === 'descarte' ? '' : ' e das Brumas'}).`, 'tempo');
      if (!P.fim) novaRodada(P);
      return true;
    }
    const lim = limiteMao(P);
    for (const u of (uids || [])) { if (P.mao.length >= lim) break; const i = P.descarte.findIndex(c => c.uid === u); if (i >= 0) P.mao.push(P.descarte.splice(i, 1)[0]); }
    // se o jogador não escolheu o bastante, completa com as primeiras do descarte
    while (P.mao.length < lim && P.descarte.length) P.mao.push(P.descarte.shift());
    registrar(P, `Fim da rodada: mão completada até ${lim}.`, 'tempo');
    if (!P.fim) novaRodada(P);
    return true;
  }

  // ---------- a Audiência: votos = Aliados + notas das 3 respostas, contra a Resistência do chefe ----------
  function resolverAudiencia(P, notas, resistencia) {
    if (!P.audiencia || P.fim) return null;
    const aliV = Math.min(P.aliados, 3), total = aliV + notas.reduce((s, n) => s + n, 0), ok = total >= resistencia;
    const res = { total, aliados: aliV, notas, resistencia, convenceu: ok };
    if (ok) {
      P.fim = 'vitoria'; P.convertido = P.rei.id; P.aliados++; P.prestigio += 5;
      P.motivo = `${P.rei.nome} passou para o seu lado pela Palavra.`; registrar(P, P.motivo, 'fim');
    } else {
      // recusa: o chefe ataca o mercador e a trilha de Palavra volta à metade
      P.vida -= P.rei.atk; ['C', 'V', 'U'].forEach(k => { P.rei.prog[k] = Math.floor(P.rei.prog[k] / 2); });
      registrar(P, `${P.rei.nome} recusou (${total} de ${resistencia} votos): −${P.rei.atk} Vida.`, 'palavra');
      P.audiencia = null; checar(P);
    }
    return res;
  }

  // ---------- fim de jogo ----------
  function checar(P) {
    if (P.fim) return true;
    let m = null;
    // poderes de chefes convencidos: o ovo de Koschei (até o fim do 2º turno) e o cinto verde (1 vez por luta)
    if (P.vida <= 0 && P.ovoAte && P.rodada <= P.ovoAte) { P.vida = 1; registrar(P, 'O ovo de Koschei: a sua Vida não cai abaixo de 1.', 'fim'); }
    if (P.vida <= 0 && P.poderes.includes('cinto_verde') && !P.cintoUsado && !(P.cintoUnico && P.cintoGasto)) { P.cintoUsado = true; P.vida = 1; registrar(P, 'O cinto verde segura o golpe: você fica com 1 de Vida.', 'fim'); }
    // Legado: a Última Lanterna levanta o mercador uma vez por Descida
    if (P.vida <= 0 && P.leg && P.leg.lanterna && !P.lanternaUsada) { P.lanternaUsada = true; P.vida = Math.ceil(P.vidaMax / 2); registrar(P, `A Última Lanterna acende: você levanta com ${P.vida} de Vida.`, 'fim'); }
    if (P.vida <= 0) m = 'O mercador caiu (Vida 0).';
    else if (P.encontro) {
      if (P.dist.every(d => d.caido)) m = 'Todos os Distritos caíram.';
      else if (!P.encontro.chefe && !P.treino && P.ondasRest <= 0 && !vultosNaMesa(P).length) { P.fim = 'vitoria'; P.motivo = 'O caminho está livre: nenhum Vulto restou.'; registrar(P, P.motivo, 'fim'); return true; }
    }
    else if (P.dist.filter(d => d.caido).length >= 3) m = '3 Distritos caíram.';
    else if (!P.encontro && P.cinza >= REGRAS.reservaCinza) m = 'A reserva de Cinza acabou.';
    if (m) { P.fim = 'derrota'; P.motivo = m; registrar(P, `Derrota: ${m}`, 'fim'); }
    return !!P.fim;
  }
  // Todas as cartas do jogador, onde estiverem (mão, Brumas, descarte, jogadas e as que ainda são Vultos na mesa)
  // ---------- O TREINO (tutorial jogável, 04/12/2026): uma luta de verdade, com a mesa, a mão e os dados combinados ----------
  // Usa as regras normais do motor. Só três coisas mudam: os dados saem de uma fila (P.dadosFixos), a luta não acaba sozinha
  // antes do chefe de treino (P.treino) e cada lição monta a estrada e a mão (treinoFase).
  const TREINO = {
    1: { mao: ['golpe_de_guarda', 'carrocas_em_barricada', 'investida'], dados: [3, 5, 12, 15, 4, 16],
         estrada: { portao: ['golpe_de_guarda_2'], muralha: ['palavra_mansa'] } },
    2: { mao: ['o_espelho_do_amanha', 'proposta_selada', 'golpe_de_guarda', 'carrocas_em_barricada', 'palavra_mansa'], dados: [9, 3, 5, 2],
         estrada: { muralha: ['bolsa_de_viagem'] } },
    3: { mao: ['bolsa_de_viagem', 'golpe_de_guarda', 'carrocas_em_barricada', 'investida', 'golpe_de_guarda_2'], dados: [3, 6, 4, 18, 10, 11, 9, 12, 15, 16, 17, 18, 19, 20], chefe: true,
         estrada: { muralha: [['tregua_armada', 3]] } },
    4: { mao: ['bolsa_de_viagem', 'golpe_de_guarda', 'investida', 'carrocas_em_barricada', 'golpe_de_guarda_2'], dados: [] },
    // "Sozinho" (fim do treino básico): um Vulto e uma Pessoa, as cartas do baralho inicial e dados de verdade
    6: { mao: ['golpe_de_guarda', 'carrocas_em_barricada', 'o_espelho_do_amanha', 'proposta_selada', 'palavra_mansa'], dados: [], novoTurno: true,
         estrada: { portao: ['palavra_mansa'], muralha: ['bolsa_de_viagem'] } },
    // Lição "Misturar" (vem depois da 2): um Mercenário que já levou dano (Confundir) e um Arauto que já estava ouvindo (Ameaçar)
    5: { mao: ['palavra_mansa', 'golpe_de_guarda', 'carrocas_em_barricada'], dados: [9, 12, 3, 3, 5, 4, 6], novoTurno: true,
         estrada: { portao: [['investida', 9, { caminho: 'E', prog: { E: 4, C: 0, V: 0, U: 0 } }]], muralha: [['o_espelho_do_amanha', null, { caminho: 'P', prog: { E: 0, C: 2, V: 0, U: 0 } }]] } },
  };
  const CHEFE_TREINO = { id: 'treino', img: 'sombra_de_treino', nome: 'Sombra de Treino', vida: 30, atk: 3, pal: null, efeito: null, habil: 'Um eco da Névoa, só para treinar. Revida na hora e bate todo turno, como todo chefe.' };
  function treinoFase(P, n) {
    const T = TREINO[n]; if (!T) return;
    P.treino = { fase: n }; P.vigilia = 0; if (n === 4) P.vida = P.vidaMax;  // a prova final começa de Vida cheia
    P.esperancaPilha = []; P.baus = [];
    P.mao = T.mao.map(novaCarta); P.descarte = []; P.brumas = []; P.jogadas = []; P.dadosFixos = T.dados.slice();
    if (T.estrada) {
      const ci = D.invasao.find(c => c.distrito === P.dist[P.merc].nome) || D.invasao[0], di = Math.max(0, P.dist.findIndex(d => d.nome === ci.distrito));
      for (const esp of ['campo', 'muralha', 'portao']) {
        const ids = T.estrada[esp];
        P.estrada[esp] = ids ? { carta: ci, dist: di, vultos: ids.map(x => { const v = vultoDaCarta(novaCarta(Array.isArray(x) ? x[0] : x)); if (Array.isArray(x)) { if (x[1] != null) v.vidaBase = x[1]; if (x[2]) Object.assign(v, JSON.parse(JSON.stringify(x[2]))); } return v; }) } : null;
      }
    }
    if (T.novoTurno) { novaRodada(P); comecarTurnoDireto(P); P.mao = T.mao.map(novaCarta); P.dadosFixos = T.dados.slice(); }
    if (T.chefe) {
      P.encontro = { ondas: 0, treino: true, ira: 99, chefe: { ...CHEFE_TREINO } }; P.ondasRest = 0;
      novaRodada(P); comecarTurnoDireto(P); const pas = []; entraChefe(P, pas); pas.forEach(p => registrar(P, p.txt, 'tempo'));
    }
  }
  function treino() {
    const P = novaPartida({ ritmo: true, seed: 7, estilo: 'dados', vida: 20, vidaMax: 20, encontro: { ondas: 0, treino: true }, distrito: 1 });
    treinoFase(P, 1); comecarTurnoDireto(P); return P;
  }
  function baralhoDe(P) {
    const insts = [...P.mao, ...P.brumas, ...P.descarte, ...P.jogadas, ...(P.esgotadas || []), ...((P.rei && P.rei.barco) || []), ...vultosNaMesa(P).map(x => x.v.carta).filter(Boolean)];
    return insts.map(c => ({ id: c.id, mel: { ...c.mel }, ref: c.ref ?? null, cresce: c.cresce || 0 }));
  }
  // Placar final (solo): Prestígio + Crédito/2 − Suspeita acima de 2
  function placar(P) { return P.prestigio + Math.floor(P.credito / 2) - Math.max(0, P.suspeita - 2); }

  G.MESA = { EXTRA, ganhaExtra, BAIRRO_DEF_VIDA, escudoBairro, RENDICAO, chanceRendicao, RAMPA, energiaDoTurno, PRECEITO, MISTURA, misturaDe, ESP, espDe, treino, treinoFase, entrarChefeJa, eloMax, ESCADA_MAX, degrauDe, ELO_MAX, eloDe, ICONES, NOME_ELO, revideDe, atkReiMod, caoDeArawn, revideRei, tetoRei, chefeReage, resolverAudiencia, REGRAS, EF, CARTA, MEL, D, rng, face, novaPartida, crescer, avancar, fimDoTurno, comecarTurnoDireto, TEXTO_NOVO, MOLDE, custoDe, baralhoInicial, tentar, previa, intencao, efeito, escolherRecompensa, comprarCartaLoja, comprarMelLoja, removerCartaLoja, fecharLoja, abrirBau, encaixarBau, trocarBau, todasCartas, alvosDe, podeJogar, reforcoDe, vultosNaMesa, guardaAberta,
    NIVEIS, baralhoDe, vidaV, atkV, palV, temPalavra, falta, precoMel, comprarMelhoria, construirTorre, recrutar, podeRecrutar, reabastecer, limiteMao, placar, vultoDaCarta, NOME_IC, FASES };
  if (typeof module !== 'undefined') module.exports = G.MESA;
})(typeof globalThis !== 'undefined' ? globalThis : this);
