// A Descida: o roguelite do Arcvalion. O mercador desce às masmorras sob Valderren para desvendar a Névoa e os Vultos.
// O mapa é a Descida pela Névoa (DESCIDA_NEVOA.md, 04/12/2026): uma grade de lajes cobertas de Névoa que a lanterna revela.
// Andar gasta Óleo; a lanterna mostra rastros nas lajes vizinhas; Clarear revela salas mais longe e Fendas secretas.
// Cada luta é um encontro do motor_mesa.js.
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
    { nome: 'Os Salões Afundados', nivel: 'normal',
      intro: 'Abaixo do rio, salões de pedra que a cidade esqueceu. As colunas suam cinza, e os ecos respondem antes de você falar.',
      chefe: null },
    { nome: 'A Floresta sem Sol', nivel: 'normal',
      intro: 'Raízes descem do teto como uma floresta de cabeça para baixo. Aqui embaixo vivem as lendas que fugiram do mundo de cima.',
      chefe: null },
    { nome: 'O Coração da Névoa', nivel: 'normal',
      intro: 'Aqui a Névoa nasce. Cada passo pesa. No fundo, um trono de cinza espera quem o mereça.',
      chefe: { id: 'rei_cinza', nome: 'O Rei-Cinza', vida: 20, atk: 4, pal: { C: 3, V: 4, U: 4 }, efeito: 'rei_fases', img: 'rei_cinza_descida',
        habil: 'Três fases. Ao cair pela primeira vez, renasce com 4 de Vida a menos e +1 de Ataque. Na metade da segunda vida, arde: cada carta que você joga custa 1 de Vida, e ele não perde mais de 8 por turno.',
        fala: '“Valderren já é minha. Você só chegou tarde.”',
        vitoria: 'O Rei-Cinza se desfaz em cinza fria. A Névoa recua, e pela primeira vez em anos amanhece sobre Valderren.' } },
  ];

  // Chefes sorteados por dificuldade (kit/cartas.py, CHEFES; pedido de 04/12/2026): a Profundeza 1 tira um chefe de
  // dificuldade 1, a 2 um de dificuldade 2, a 3 um de dificuldade 3. O Rei-Cinza fica fora do sorteio: é sempre a luta final,
  // depois do guardião da Profundeza 3. O sorteio usa a semente da partida (a mesma semente dá os mesmos chefes).
  const EFEITO = { carpideira: 'lamento', barqueiro: 'pedagio', senhora_meio_dia: 'meio_dia', vodianoi: 'afoga', twrch_trwyth: 'fuga', zmei: 'tres_cabecas', nuckelavee: 'bafo_negro', baba_yaga: 'tarefa', cavaleiro_verde: 'golpe_por_golpe', koschei: 'ovo', arawn: 'matilha' };
  // as regras que deixaram os chefes mais fortes (04/12/2026; DESCIDA.md). Todo chefe também ataca todo turno e revida.
  const FORTE = {};  // as mecânicas novas já estão no texto das cartas (kit/cartas.py, commit f8a3f46)
  const VITORIA_ANTIGA = { carpideira: 'Os choros cessam. Atrás do véu de lágrimas, uma escada desce para o Rio de Cinza.', barqueiro: 'O barco encalha. Na outra margem, a Névoa pulsa como um coração.' };
  const semTag = t => String(t || '').replace(/<[^>]+>/g, '');
  // só entram no sorteio chefes com Palavra (humanoides de lenda): o autor recusou os chefes-criatura (04/12/2026)
  const CHEFES = (D.chefes || []).filter(c => c.pal).map(c => ({ id: c.id, img: c.id, nome: c.nome, dificuldade: c.dificuldade, vida: c.vida, atk: c.atk, pal: c.pal || null, efeito: EFEITO[c.id] || null,
    habil: (semTag((c.regras || []).join(' ')) + ' ' + (FORTE[c.id] || '')).trim(), fala: `“${c.fala}”`.replace(/^“\(/, '(').replace(/\)”$/, ')'), vitoria: c.vitoria || VITORIA_ANTIGA[c.id] || 'O guardião cai. A escada para baixo se abre.', sala: c.sala || 'sala_chefe_criptas' }));
  // Elites: as criaturas de lenda (sem Palavra, só Espada) guardam as salas de elite das Profundezas 2 e 3
  const SALA_ELITE = { twrch_trwyth: 'sala_chefe_twrch' };
  const ELITES = (D.elites || []).map(c => ({ id: c.id, img: c.id, nome: c.nome, dificuldade: c.dificuldade, vida: c.vida, atk: c.atk, pal: null, efeito: EFEITO[c.id] || null, elite: true,
    habil: semTag((c.regras || []).join(' ')), fala: `“${c.fala}”`, vitoria: c.vitoria || 'A criatura cai. O caminho se abre.', sala: c.sala || SALA_ELITE[c.id] || 'sala_chefe_criptas' }));
  // dificuldade de cada Profundeza (5 Profundezas; a última é sempre o Rei-Cinza)
  const DIF_PROF = [1, 2, 2, 3, null], DIF_ELITE = [null, 2, 3, 3, null];
  function sortearSemRepetir(R, pool, difs) { const usados = new Set(); return difs.map(dif => { if (!dif) return null; let p = pool.filter(c => c.dificuldade === dif && !usados.has(c.id)); if (!p.length) p = pool.filter(c => c.dificuldade === dif); if (!p.length) return null; const c = p[Math.floor(R.r() * p.length)]; usados.add(c.id); return c; }); }
  function sortearElites(R) { return sortearSemRepetir(R, ELITES, DIF_ELITE); }
  function eliteDe(R, prof = R.prof) { return (R.elites && R.elites[prof]) || null; }
  // SUBCHEFES (pedido do autor, 05/12/2026): um por Profundeza, sorteado entre os 2 dela (kit/cartas.py, SUBCHEFES). Ficam na
  // fileira inteira do último andar de salas, logo antes do chefe (autor, 05/12/2026: "tem que aparecer na última tile antes do chefe,
  // não no meio da descida"). Todo caminho passa por um. Só entram os que já têm a carta desenhada (campo 'arte').
  const SUB_ANDAR = 5, VIDA_SUB_PROF = 0;
  const SUBCHEFES = (D.subchefes || []).map(c => ({ id: c.id, img: c.id, nome: c.nome, prof: c.prof, vida: c.vida, atk: c.atk, pal: c.pal || null, efeito: c.efeito, arte: c.arte,
    habil: semTag((c.regras || []).join(' ')), fala: `“${c.fala}”`, vitoria: c.vitoria, sub: true }));
  function sortearSubs(R) { return PROF.map((_, k) => { const ls = SUBCHEFES.filter(c => c.prof === k && (c.arte || globalThis.SUB_SEM_ARTE)); return ls.length ? ls[Math.floor(R.r() * ls.length)] : null; }); }
  function subDe(R, prof = R.prof) { return (R.subs && R.subs[prof]) || null; }
  function sortearChefes(R) { return sortearSemRepetir(R, CHEFES, DIF_PROF); }
  // o chefe que espera no fundo da Profundeza atual (ou o Rei-Cinza, na luta final)
  // sem guardião sorteado para a Profundeza 3 (ainda não há chefe de dificuldade 3 com Palavra), o Rei-Cinza é o chefe dela
  function chefeDe(R, prof = R.prof) { if (R.chefes && R.chefes[prof]) return R.chefes[prof]; const c = PROF[prof].chefe || PROF[PROF.length - 1].chefe; return { ...c, sala: c.sala || 'sala_chefe_coracao' }; }
  const NO = {
    luta: { nome: 'Luta', texto: 'Vultos no caminho.', icone: 'ataque' },
    elite: { nome: 'Elite', texto: 'Vultos fortificados. Melhor prêmio.', icone: 'fortificacao' },
    mascate: { nome: 'Mascate', texto: 'Compre cartas e melhorias, ou tire uma carta.', icone: 'credito' },
    santuario: { nome: 'Santuário', texto: 'Descanse (+4 Vida) ou forje uma melhoria.', icone: 'esperanca' },
    bau: { nome: 'Baú', texto: 'Um Espólio para encaixar numa carta.', icone: 'facanha' },
    evento: { nome: 'Mistério', texto: 'Algo aconteceu aqui.', icone: 'olhar' },
    chefe: { nome: 'Chefe', texto: 'O guardião desta Profundeza.', icone: 'reves' },
    corredor: { nome: 'Passagem', texto: 'Sem luta: você descansa a lanterna e recupera 2 de Óleo.', icone: 'alcance' },
    fenda: { nome: 'Fenda', texto: 'Uma rachadura com brilho dourado: um esconderijo antigo.', icone: 'estrela_da_manha' },
    entrada: { nome: 'Entrada', texto: 'A escada por onde você desceu.', icone: 'vigilia' },
  };
  // o que a lanterna mostra numa laje vizinha ainda não revelada (a Fenda parece um corredor até alguém clarear)
  const RASTRO = {
    luta: { nome: 'Garras na pedra', icone: 'ataque' }, elite: { nome: 'Marcas fundas', icone: 'fortificacao' },
    bau: { nome: 'Brilho de metal', icone: 'facanha' }, mascate: { nome: 'Tilintar de moedas', icone: 'credito' },
    santuario: { nome: 'Calor de brasa', icone: 'esperanca' }, evento: { nome: 'Um eco', icone: 'olhar' },
    corredor: { nome: 'Silêncio', icone: null }, fenda: { nome: 'Silêncio', icone: null },  // a Fenda se esconde numa Passagem
  };
  const OLEO = { corredor: 2, inicial: 10, max: 15, passo: 1, clarear: 2, luta: 1, elite: 2, bau: 2, santuario: 5, mascatePreco: 2, mascateQtd: 3, desvendar: 0.7 };
  const COLS = 4;

  // Eventos com história e uma escolha. Cada escolha tem efeito claro.
  const EVENTOS = [
    { id: 'lanterna', titulo: 'A Lanterna Esquecida', texto: 'Numa reentrância, uma lanterna ainda acesa. Ninguém a deixou ali há pouco tempo; a cera é de outro século.',
      opcoes: [{ txt: 'Tirar o óleo dela: +4 Óleo', ef: { oleo: 4 } }, { txt: 'Levar a lanterna: +1 melhoria à escolha', ef: { melhoria: 1 } }, { txt: 'Aquecer as mãos e seguir: +3 Vida', ef: { vida: 3 } }] },
    { id: 'eco', titulo: 'O Eco de um Vulto', texto: 'Uma voz repete a última frase de alguém que você perdeu. Se ouvir até o fim, ela leva algo de você.',
      opcoes: [{ txt: 'Ouvir até o fim: tire 1 carta do baralho', ef: { remover: 1 } }, { txt: 'Tapar os ouvidos e correr: −2 Vida, +3 Crédito', ef: { vida: -2, credito: 3 } }] },
    { id: 'inscricoes', titulo: 'Inscrições na Parede', texto: 'Arranhados na pedra: “A Névoa não nasce da terra. Ela desce do trono.” Abaixo, os nomes de quem ela já levou. O último espaço está em branco.',
      opcoes: [{ txt: 'Copiar os nomes: escolha 1 de 3 cartas', ef: { carta: 1 } }, { txt: 'Raspar a prata das letras: +4 Crédito', ef: { credito: 4 } }] },
    { id: 'mercador', titulo: 'O Mercador que Não Envelhece', texto: 'Um homem idêntico a você oferece um negócio. “Sangue por sabedoria. Sempre foi assim.”',
      opcoes: [{ txt: 'Aceitar: −3 Vida e uma carta rara', ef: { vida: -3, rara: 1 } }, { txt: 'Recusar e seguir', ef: {} }] },
    { id: 'altar', titulo: 'A Pedra Fria', texto: 'Uma pedra lisa, morna ao toque, cercada de oferendas de cinza. Quem deixou isso ainda volta aqui.',
      opcoes: [{ txt: 'Deixar 3 Crédito: +5 Vida', ef: { credito: -3, vida: 5 } }, { txt: 'Levar uma oferenda: +1 baú, −1 Vida', ef: { bau: 1, vida: -1 } }] },
    { id: 'poco', titulo: 'O Poço sem Fundo', texto: 'Você joga uma pedra e não ouve a queda. Lá embaixo, algo pisca de volta.',
      opcoes: [{ txt: 'Jogar uma carta no poço: tire 1 carta e ganhe 2 Crédito', ef: { remover: 1, credito: 2 } }, { txt: 'Afastar-se', ef: {} }] },
  ];

  const ANDARES = 7; // 0 = entrada, 1..5 salas, 6 = câmara do chefe
  const VIDA_MAX = 16;
  // REGRA DO AUTOR (04/12/2026): carta ou Espólio sem arte não entra no jogo. Quando a arte chega e o gerar_dados.py roda, entra sozinho.
  // raridade das cartas oferecidas: as 30 de OFERTA (kit/cartas.py, campo rar) mais os Ofícios do Guardião (incomuns) e do Vigia-Mor (raros)
  const CARTAS_POR_RAR = {
    comum: D.cartas.filter(c => (c.arte || (globalThis.COM_ETAPA3 && c.etapa3)) && !(globalThis.SEM_EXP && c.expansao) && !(globalThis.SEM_IDS && globalThis.SEM_IDS.includes(c.id)) && c.origem === 'oferta' && c.rar === 'comum').map(c => c.id),
    incomum: D.cartas.filter(c => (c.arte || (globalThis.COM_ETAPA3 && c.etapa3)) && !(globalThis.SEM_EXP && c.expansao) && !(globalThis.SEM_IDS && globalThis.SEM_IDS.includes(c.id)) && (c.origem === 'oferta' && c.rar === 'incomum') || c.origem === 'guardiao').map(c => c.id),
    rara: D.cartas.filter(c => (c.arte || (globalThis.COM_ETAPA3 && c.etapa3)) && !(globalThis.SEM_EXP && c.expansao) && !(globalThis.SEM_IDS && globalThis.SEM_IDS.includes(c.id)) && (c.origem === 'oferta' && c.rar === 'rara') || c.origem === 'vigiamor').map(c => c.id),
  };

  // legado: os níveis comprados no Acampamento (legado.js); densidade: 0 a 3 (Densidade da Névoa)
  function nova(seed = 1, estilo = 'dados', legado = null, densidade = 0) {
    const LG = G.LEGADO || (typeof require !== 'undefined' ? require('./legado.js') : null);
    const r = M.rng(seed), fx = LG ? LG.efeitos(legado || {}) : {};
    const vmax = VIDA_MAX + (fx.vida || 0) - (densidade >= 3 ? 2 : 0);
    const R = { mels: {}, seed, r, estilo, densidade, fx, aspecto: fx.aspecto ? fx.aspecto.id : null, convertidosIds: [], desvendouPremios: 0, ganhos: { chaves: 0, pedras: 0, cinza: 0 },
      leg: { guarda: fx.guarda || 0, faisca: fx.faisca || 0, brasa: fx.brasa || 0, lanterna: !!fx.lanterna, peleGrossa: fx.peleGrossa || 0, maoExtra: fx.maoExtra || 0, eloExtra: fx.eloExtra || 0, vozFirme: fx.vozFirme || 0 },
      mp: { grao: 0, sal: 0, ferro: 0, pergaminho: 0, madeira: 0, cera: 0 }, ofi: { escora: 0, vigilia: 0, banquete: 0 }, vultosVencidos: 0, convertidos: 0, fendas: 0, desvendouPts: 0, lanternaUsada: false,
      prof: 0, vida: vmax, vidaMax: vmax, credito: fx.credito || 0, aliados: fx.aliados || 0, poderes: [], passosGratis: 0, oleo: Math.max(0, OLEO.inicial + (fx.oleo || 0) - (densidade >= 3 ? 3 : 0)), oleoMax: OLEO.max + (fx.oleo || 0), baralho: M.baralhoInicial(true), mapa: null, pos: null, no: null, fim: null, historico: [], lutas: 0 };
    R.chefes = sortearChefes(R); R.elites = sortearElites(R); R.subs = sortearSubs(R);
    // cartas exclusivas (dadas por conquista, como O Monge Estudioso): quem tem começa toda Descida com elas; só com a arte pronta
    ((legado && legado.exclusivas) || []).forEach(id => { const c = D.cartas.find(x => x.id === id && x.origem === 'exclusiva'); if (c && c.arte && !R.baralho.some(b => b.id === id)) { R.baralho.push({ id, mel: { sup: null, inf: null } }); R.exclusivas = (R.exclusivas || []).concat(id); } });
    for (let k = 0; k < (fx.heranca || 0); k++) { const id = CARTAS_POR_RAR.rara[Math.floor(r() * CARTAS_POR_RAR.rara.length)]; R.baralho.push({ id, mel: { sup: null, inf: null } }); R.herdada = id; }
    // Baralho Enxuto: tira as cartas iniciais mais fracas
    // o Favor das Casas: degrau 1 dá 1 da matéria-prima; o Selo de Therion e o de Lenmark já trazem uma carta inicial forjada
    R.favor = { ...(fx.favor || {}) };
    [['ferro', 'golpe_de_guarda', 'afiada'], ['pergaminho', 'palavra_mansa', 'clara']].forEach(([k, id, fj]) => { if (fav(R, k) < 4) return; const c = R.baralho.find(b => b.id === id && !b.mel.forja); if (c) { c.mel = { ...c.mel, forja: fj }; if (fav(R, k) >= 3) c.mel.forjaMais = 1; } });
    ['golpe_de_guarda_2', 'ouvir_nas_tavernas'].slice(0, fx.enxuto || 0).forEach(id => { const i = R.baralho.findIndex(c => c.id === id); if (i >= 0) R.baralho.splice(i, 1); });
    // a Lembrança equipada: o poder do chefe convencido desde o começo (Nv2: +1 Aliado; Nv3: +2 de Vida máxima)
    if (fx.lembranca) { const lm = fx.lembranca; if (lm.id === 'rei_cinza') { R.credito += 6; R.aliados += 1; } else aplicarPoder(R, lm.id, true); if (lm.nv >= 2) R.aliados += 1; if (lm.nv >= 3) { R.vidaMax += 2; R.vida += 2; } R.lembranca = lm; }
    novoMapa(R); abrirDilema(R, { inicioProf: true }); return R;
  }
  // Moedas do Acampamento ganhas durante a Descida (LEGADO.md), do mais comum ao mais raro. Ficam com você mesmo se cair.
  //   Pedras da Névoa: +1 por luta vencida, +2 por baú, +3 por Elite, +3 por Fenda, +2 pelo prêmio de Névoa desvendada
  //   Chaves de Ferro: +1 por Elite, +2 por chefe vencido, +1 a mais se ele foi convencido
  //   Cinza Fria:      +1 por chefe convencido, +1 por chefe vencido da Profundeza 3 em diante, +3 pelo Rei-Cinza (+3 se convencido)
  const MOEDAS = { luta: { pedras: 1 }, bau: { pedras: 2 }, elite: { pedras: 3, chaves: 1 }, fenda: { pedras: 3 }, desvendar: { pedras: 2 } };
  function ganhar(R, g) { const out = {}; for (const k in g) if (g[k]) { R.ganhos[k] = (R.ganhos[k] || 0) + g[k]; out[k] = g[k]; } return out; }
  function ganhoDoChefe(R, convertido) {
    const rei = R.prof === PROF.length - 1, g = { chaves: 2 + (convertido ? 1 : 0), cinza: (convertido ? 1 : 0) + (R.prof >= 2 ? 1 : 0) };
    if (rei) g.cinza += 3 + (convertido ? 3 : 0);
    return g;
  }
  // ---------- MELHORIAS DA DESCIDA (04/12/2026; MELHORIAS.md) ----------
  // Modelo novo, com ideias de gênero das bênçãos do Hades (a mesma bênção em raridades que crescem) e das relíquias do
  // Slay the Spire (efeito passivo, vale para a Descida inteira). Cada melhoria vale para TODAS as lutas, sem encaixar em carta.
  // Bronze, Prata e Ouro são a mesma melhoria com números maiores; pegar de novo sobe um nível. As Raras são únicas.
  const NIVEL_NOME = ['', 'Bronze', 'Prata', 'Ouro'];
  const MELS = [
    { id: 'coracao', nome: 'Coração de Carvalho', ic: 'vida', v: [4, 7, 10], txt: n => `+${n} de Vida máxima (e cura ${n} agora).` },
    { id: 'escudo', nome: 'Escudo de Ferro', ic: 'defesa', v: [1, 2, 3], txt: n => `+${n} de Guarda no começo de todo turno.` },
    { id: 'lamina', nome: 'Lâmina Afiada', ic: 'espada', v: [2, 3, 4], txt: n => `A 1ª carta de Espada de cada turno causa +${n} de dano.` },
    { id: 'lingua', nome: 'Língua de Prata', ic: 'confianca', v: [1, 2, 3], txt: n => `A 1ª carta de Palavra de cada turno ganha +${n} ${n === 1 ? 'ícone' : 'ícones'} do que falta.` },
    { id: 'folego', nome: 'Fôlego de Guerra', ic: 'acao', v: [1, 2, 3], txt: n => `+1 de energia ${n === 1 ? 'no 1º turno' : `nos ${n} primeiros turnos`} de cada luta.` },
    { id: 'mao', nome: 'Mão Rápida', ic: 'carta', v: [1, 2, 3], txt: n => `Começa cada luta com +${n} ${n === 1 ? 'carta' : 'cartas'} na mão.` },
    { id: 'sangue', nome: 'Sangue Frio', ic: 'ataque', v: [1, 2, 3], txt: n => `O revide dos Vultos bate ${n} a menos.` },
    { id: 'couro', nome: 'Couro Grosso', ic: 'fortificacao', v: [1, 2, 3], txt: n => `O ataque do chefe no fim do turno bate ${n} a menos (mínimo 1).` },
    { id: 'bolsa', nome: 'Bolsa Funda', ic: 'credito', v: [2, 3, 4], txt: n => `+${n} de Crédito a cada luta vencida.` },
    { id: 'curandeiro', nome: 'Mãos de Curandeiro', ic: 'esperanca', v: [2, 3, 4], txt: n => `Cura ${n} de Vida ao vencer cada luta.` },
    { id: 'elo', nome: 'Elo de Aço', ic: 'reforco', v: [1, 2, 3], txt: n => `+${n} ${n === 1 ? 'Elo' : 'Elos'} por turno (mais cartas com desconto).` },
    { id: 'latao', nome: 'Lanterna de Latão', ic: 'oleo', v: [3, 5, 7], txt: n => `+${n} de Óleo máximo, e enche a lanterna agora.` },
    { id: 'coroa', rara: true, nome: 'Coroa de Brasa', ic: 'acao', txt: () => 'O 1º Vulto que você vence em cada turno dá +1 de energia.' },
    { id: 'eco', rara: true, nome: 'Eco da Névoa', ic: 'carta', txt: () => 'A 1ª carta de ataque que você joga em cada turno volta para a sua mão.' },
    { id: 'degrau', rara: true, nome: 'Degrau de Ouro', ic: 'estrela_da_manha', txt: () => 'A Escada vale em dobro: +2 por degrau, em vez de +1.' },
    { id: 'corrente', rara: true, nome: 'Corrente Dourada', ic: 'reforco', txt: () => 'Fechar a Corrente do Elo dá +1 de energia, além da carta.' },
    { id: 'espelho', rara: true, nome: 'Escudo Espelhado', ic: 'defesa', txt: () => 'Toda vez que o chefe ataca você, ele perde 2 de Vida.' },
    { id: 'sorte', rara: true, nome: 'Sorte do Mercador', ic: 'estrela_da_manha', txt: () => '+1 dado em toda tentativa, de Espada e de Palavra.' },
  ];
  const MEL = Object.fromEntries(MELS.map(m => [m.id, m]));
  const PRECO_MEL = { 1: 6, 2: 10, 3: 15, rara: 16 };
  const melTexto = (id, nv) => (MEL[id].rara ? MEL[id].txt() : MEL[id].txt(MEL[id].v[nv - 1]));
  const melRotulo = (id, nv) => (MEL[id].rara ? 'Rara' : NIVEL_NOME[nv]);
  const melPreco = (id, nv) => (MEL[id].rara ? PRECO_MEL.rara : PRECO_MEL[nv]);
  // 3 opções diferentes. Quem você já tem aparece um nível acima (para subir); o resto vem em Bronze, Prata ou Ouro pela sorte,
  // e a sorte melhora com a Profundeza e com a fonte (qualidade: 0 baú e loja, 1 Elite e Santuário, 2 Fenda e chefe).
  function oferecerMel(R, n = 3, qualidade = 0) {
    const out = [], q = qualidade + R.prof * 0.5;
    const pool = sortear(R, MELS.filter(m => (R.mels[m.id] || 0) < (m.rara ? 1 : 3)), MELS.length);
    for (const m of pool) {
      if (out.length >= n) break;
      // Raras e Ouro são raríssimas (pedido do autor, 04/12/2026: "está sendo dado de graça"): 1,5% por rara num baú da 1ª Profundeza
      if (m.rara) { if (R.r() < 0.015 + 0.01 * q) out.push({ id: m.id, nv: 1 }); continue; }
      const tem = R.mels[m.id] || 0, x = R.r();
      const nv = tem ? tem + 1 : (x < 0.005 + 0.01 * q ? 3 : x < 0.12 + 0.06 * q ? 2 : 1);
      out.push({ id: m.id, nv: Math.min(3, nv) });
    }
    for (const m of pool) { if (out.length >= n) break; if (!m.rara && !out.some(o => o.id === m.id)) out.push({ id: m.id, nv: Math.min(3, (R.mels[m.id] || 0) + 1) }); }
    return out;
  }
  function pegarMel(R, o) { if (arguments[1] && arguments[1].esp) return false;
    const m = MEL[o.id]; if (!m) return false; const antes = R.mels[o.id] || 0; if (o.nv <= antes) return false;
    R.mels[o.id] = o.nv;
    if (o.id === 'coracao') { const d = m.v[o.nv - 1] - (antes ? m.v[antes - 1] : 0); R.vidaMax += d; R.vida = Math.min(R.vidaMax, R.vida + m.v[o.nv - 1]); }
    if (o.id === 'latao') { const d = m.v[o.nv - 1] - (antes ? m.v[antes - 1] : 0); R.oleoMax += d; R.oleo = R.oleoMax; }
    return true;
  }
  const melValor = (R, id) => { const nv = R.mels[id] || 0; return nv ? (MEL[id].rara ? 1 : MEL[id].v[nv - 1]) : 0; };
  // o que o motor da luta precisa saber
  function melDaLuta(R) { const o = {}; ['lamina', 'lingua', 'folego', 'couro', 'coroa', 'eco', 'degrau', 'corrente', 'espelho', 'sorte'].forEach(k => { const v = melValor(R, k); if (v) o[k] = v; }); return o; }
  function comprarMelNova(R, i) { const L = R.no.loja, o = L && L.mels && L.mels[i]; if (!o || o.vendida) return false; const p = melPreco(o.id, o.nv); if (R.credito < p || !pegarMel(R, o)) return false; R.credito -= p; o.vendida = true; return true; }
  function curarNaLoja(R) { const L = R.no.loja; if (!L || L.curou || R.credito < 4 || R.vida >= R.vidaMax) return false; R.credito -= 4; R.vida = Math.min(R.vidaMax, R.vida + 5); L.curou = true; return true; }
  // o poder de um chefe convencido (na Audiência ou pela Lembrança equipada)
  function aplicarPoder(R, chefeId, inicio) {
    const A = G.AUDIENCIA || (typeof require !== 'undefined' ? require('./audiencia.js') : null); const pd = A && A.ROTEIRO[chefeId] && A.ROTEIRO[chefeId].poder; if (!pd) return null;
    R.poderes.push(pd.id);
    if (pd.id === 'travessia_paga') R.passosGratis = 3;
    if (pd.id === 'sombra_do_meio_dia') { R.vidaMax += 2; R.vida += 2; }
    if (pd.id === 'novelo_da_velha') R.novelo = inicio ? 0 : R.prof + 1;
    if (pd.id === 'ovo_guardado') R.ovoGuardado = true;
    if (pd.id === 'cinto_verde') R.cintoUnico = !!inicio;  // como Lembrança, o cinto segura 1 vez por Descida
    return pd;
  }
  function sortear(R, arr, n) { const a = arr.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(R.r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a.slice(0, n); }
  // pesos das salas (o caminho imita o Slay the Spire: de cada sala saem 2 ou 3 caminhos para baixo, todos diferentes)
  const PESOS = { luta: 36, evento: 18, corredor: 10, bau: 9, santuario: 8, mascate: 8, elite: 11 };
  function pesoTipo(R, andar, fora = []) {
    const ok = Object.keys(PESOS).filter(t => !fora.includes(t) && !(t === 'elite' && andar < 2) && !(t === 'mascate' && andar < 2));
    const tot = ok.reduce((a, t) => a + PESOS[t], 0); let x = R.r() * tot;
    for (const t of ok) { x -= PESOS[t]; if (x < 0) return t; }
    return ok[ok.length - 1];
  }
  // Mapa: grade de ANDARES × COLS lajes. Andar 0: a entrada (uma coluna) e rocha; 1..5: salas; 6: a câmara do chefe (todas as colunas levam a ela).
  function gerarMapa(R) {
    const g = [];
    const ent = Math.floor(R.r() * COLS);
    for (let a = 0; a < ANDARES; a++) {
      const linha = [];
      for (let c = 0; c < COLS; c++) {
        // 3 lajes vizinhas na mesma linha nunca repetem o tipo: assim os 2 ou 3 caminhos de cada passo são escolhas diferentes
        const sub = a === SUB_ANDAR && subDe(R);
        const tipo = a === 0 ? (c === ent ? 'entrada' : 'rocha') : a === ANDARES - 1 ? 'chefe' : sub ? 'elite' : pesoTipo(R, a, linha.slice(-2).map(x => x.tipo));
        linha.push({ a, c, tipo, revelada: false, visitada: false, ...(sub ? { sub: true } : {}) });
      }
      g.push(linha);
    }
    // garantias: um santuário no andar 4 ou 5, no máximo 2 mascates, 1 ou 2 Fendas escondidas em corredores
    const meio = g.slice(1, ANDARES - 1).flat().filter(x => !x.sub);   // as garantias não mexem na fileira do subchefe
    const perto = (x, t) => g[x.a].some(y => y !== x && Math.abs(y.c - x.c) <= 2 && y.tipo === t);
    if (!meio.some(x => x.tipo === 'santuario' && x.a >= 4)) { const k = sortear(R, meio.filter(x => x.a >= 4 && !perto(x, 'santuario')), 1)[0]; if (k) k.tipo = 'santuario'; }
    meio.filter(x => x.tipo === 'mascate').slice(2).forEach(x => { x.tipo = ['luta', 'evento', 'bau'].find(t => !perto(x, t)) || 'luta'; });
    const corr = sortear(R, meio.filter(x => x.tipo === 'corredor' && x.a >= 2), 1 + (R.r() < 0.5 ? 1 : 0) + ((R.fx && R.fx.fendaExtra) || 0));
    corr.forEach(x => { x.tipo = 'fenda'; });
    g[0][ent].revelada = g[0][ent].visitada = true;
    return g;
  }
  function novoMapa(R) { R.mapa = gerarMapa(R); const e = R.mapa[0].find(x => x.tipo === 'entrada'); R.pos = { a: 0, i: e.c }; R.no = null; const fx = R.fx || {}; R.passosGratis = (R.passosGratis || 0) + (fx.passosProf || 0); R.tochaLivre = !!fx.tocha; iluminar(R); }
  // para onde se pode andar: as 3 lajes de baixo (diagonal esquerda, reto, diagonal direita); nas bordas, 2. Não se volta nem se anda de lado.
  function vizinhas(R) {
    const { a, i } = R.pos, out = [];
    [[a + 1, i - 1], [a + 1, i], [a + 1, i + 1]].forEach(([y, x]) => { if (y < ANDARES && x >= 0 && x < COLS && R.mapa[y][x].tipo !== 'rocha') out.push({ a: y, i: x }); });
    return out;
  }
  function opcoesDoMapa(R) { return vizinhas(R); }
  // o que o jogador vê de cada laje: 'revelada' (a sala), 'rastro' (vizinha iluminada), 'nevoa' ou 'chefe' (o brilho no fundo)
  function vista(R, a, i) {
    const s = R.mapa[a][i];
    if (s.tipo === 'rocha') return 'rocha';
    if (s.revelada) return 'revelada';
    if (s.tipo === 'chefe') return 'chefe';
    if (s.sub) { s.visto = true; return 'visto'; }   // o subchefe se anuncia: a fileira dele aparece mesmo na Névoa
    if (R.oleo > 0 && vizinhas(R).some(v => v.a === a && v.i === i)) { s.visto = true; return 'rastro'; }
    if (s.visto) return 'visto';  // a lanterna já mostrou: fica lembrado, apagado
    return 'nevoa';
  }
  // Clarear: a luz cresce e revela as salas dos 2 andares de baixo que você pode alcançar (é o único jeito de ver uma Fenda)
  function clarear(R) {
    if (!R.tochaLivre && R.oleo < OLEO.clarear) return false;
    if (R.tochaLivre) R.tochaLivre = false; else R.oleo -= OLEO.clarear; const n = [];
    R.mapa.forEach(l => l.forEach(s => { if (!s.revelada && s.tipo !== 'rocha' && s.tipo !== 'chefe' && s.a > R.pos.a && s.a - R.pos.a <= 2 && Math.abs(s.c - R.pos.i) <= s.a - R.pos.a) { s.revelada = true; n.push(s); } }));
    return n;
  }
  // desvendado: salas reveladas ou que a lanterna já iluminou (o rastro)
  function iluminar(R) {
    if (R.oleo > 0) vizinhas(R).forEach(o => { R.mapa[o.a][o.i].visto = true; });
    // o novelo da Baba Yaga rola na frente: as salas alcançáveis dos 2 andares de baixo ficam sem névoa
    if (R.novelo === R.prof) R.mapa.forEach(l => l.forEach(s => { if (s.tipo !== 'rocha' && s.tipo !== 'chefe' && s.a > R.pos.a && s.a - R.pos.a <= 2 && Math.abs(s.c - R.pos.i) <= s.a - R.pos.a) s.revelada = true; }));
  }
  // ---------- A FORRAÇÃO E OS DILEMAS (lore da Descida, 04/12/2026; LORE.md) ----------
  // Cada Profundeza conta a história do guardião sorteado para ela, em dois dilemas. O primeiro abre a Profundeza;
  // o segundo está na primeira sala de Mistério (ou na porta do guardião, se você não passar por nenhuma).
  // A Névoa é sobrenatural e vem do Rei-Cinza (correção do autor, 04/12/2026: nada de contrato; ideia de gênero da Wyrdness do Tainted Grail).
  // Cada maldade que Valderren deixou sem reparo apagou um braseiro e abriu uma porta para ela: é disso que os dilemas tratam.
  // Regras de escrita (pesquisa em LORE.md): nenhuma opção é limpa; não escolher também é escolher e também custa;
  // quem conta a história tem interesse nela; a consequência volta depois, salas adiante, e pesa na luta com o guardião.
  // Cada opção: ef (efeito na hora, mostrado no botão), res (o que acontece), depois { em: salas, txt, ef } (volta mais tarde),
  // chefe { vida, atk, resist } (muda a luta com o guardião) e eco (a frase que chega à porta dele).
  const LORE_ABERTURA = 'Valderren foi erguida com a pedra tirada de debaixo dela mesma. Cada rua tem, lá embaixo, uma galeria com o mesmo nome: a Forração, o avesso da cidade. No fundo dela o Rei-Cinza pôs o trono. A Névoa é a maldade dele subindo: onde ela chega, a pedra muda de lugar, a memória falha e quem perde a esperança vira Vulto. Só a luz a segura: os braseiros antigos nos pilares de cada bairro e a lanterna de quem desce. Os braseiros estão se apagando, um por um. Você é Arauto e desce para chegar ao trono antes que a Névoa chegue às ruas.';
  const DILEMAS = {
    carpideira: [
      { id: 'livro_dos_soterrados', titulo: 'O Livro dos Soterrados', local: 'Sob o Celeiro',
        texto: 'Um coveiro velho esconde nas criptas um livro: os nomes dos pedreiros que ficaram debaixo da primeira galeria que cedeu. A Guilda mandou aterrar tudo, com eles dentro, e proibiu o luto. "Ela chora porque ninguém diz esses nomes", diz o velho. A Guilda paga bem por esse livro. E é a Guilda que paga você.',
        opcoes: [
          { txt: 'Levar o livro à Guilda', ef: { credito: 6 }, res: 'O cobrador conta as moedas sem olhar para você. O livro some dentro de um saco.',
            depois: { em: 3, txt: 'Acharam o coveiro pendurado na corda do próprio sino. Ninguém pergunta quem contou onde o livro estava.', ef: { vidaMax: -2 } }, chefe: { resist: 1, vida: 2 }, eco: 'Ela sabe quem vendeu os nomes.' },
          { txt: 'Ler os nomes em voz alta, um por um', ef: { vida: -3 }, res: 'Sua voz desce pelas galerias. Coisas se mexem no escuro para ouvir. Quando você termina, está rouco e sangrando do nariz.',
            chefe: { vida: -4, resist: -1 }, eco: 'Alguém disse os nomes. Ela ouviu.' },
          { txt: 'Deixar o livro com o velho e seguir', ef: {}, res: 'Não é assunto seu. Você repete isso até a escada.',
            depois: { em: 2, txt: 'A Guilda achou o livro sem a sua ajuda e queimou na praça. O velho não foi mais visto.', ef: { vida: -2 } }, chefe: { vida: 3 }, eco: 'Mais dois nomes sem ninguém para dizer.' },
        ] },
      { id: 'menina_do_sino', titulo: 'A Menina do Sino', local: 'A capela afundada',
        texto: 'Uma menina toca o sino dos mortos sem parar. É filha de um soterrado: acha que, se parar, esquece o rosto do pai. Só que o sino chama os Vultos, e eles sobem por aqui para o bairro de cima. Ela tem os dedos em carne viva e não larga a corda.',
        opcoes: [
          { txt: 'Tirar a corda da mão dela à força', ef: { oleo: 3 }, res: 'O sino para. O silêncio deixa você andar depressa. Ela não chora: só olha.',
            depois: { em: 2, txt: 'A menina seguiu você pelas galerias, sem sino e sem pai. A Carpideira ouviu o choro dela e veio buscar.', ef: {} }, chefe: { atk: 1 }, eco: 'Ela chora agora por uma criança viva.' },
          { txt: 'Tocar o sino no lugar dela até ela dormir', ef: { vida: -3, esp: 1 }, res: 'Você toca a noite inteira e os Vultos vêm ver quem toca. De manhã ela dorme no seu casaco. No pescoço dela, a medalha do pai: ela põe na sua mão.',
            chefe: { resist: -1 }, eco: 'Um Arauto tocou o sino dos soterrados.' },
          { txt: 'Passar sem olhar', ef: {}, res: 'O sino continua atrás de você por muito tempo.',
            depois: { em: 1, txt: 'Os Vultos que o sino chamou acharam você primeiro.', ef: { vida: -3 } }, chefe: { vida: 2 }, eco: 'O sino ainda toca.' },
        ] },
    ],
    senhora_meio_dia: [
      { id: 'foice_parada', titulo: 'A Foice Parada', local: 'Sob os campos',
        texto: 'O trigo de Valderren paga as escoras da Forração. Por isso a Guilda manda ceifar até ao meio-dia, a hora em que ninguém devia estar no campo. Um ceifeiro caiu de sol no sulco. O capataz quer a ceifa pronta: "Se o trigo atrasa, a galeria do Mercado fica sem escora. Escolhe quem cai."',
        opcoes: [
          { txt: 'Pegar a foice e terminar a ceifa', ef: { credito: 5 }, res: 'O capataz paga na hora. O ceifeiro fica onde caiu, com o seu chapéu no rosto.',
            depois: { em: 3, txt: 'O ceifeiro morreu no sulco antes da sombra chegar. Ao meio-dia, uma mulher de branco perguntou por você.', ef: {} }, chefe: { vida: 3, resist: 1 }, eco: 'Ela tem mais uma pergunta, e é para você.' },
          { txt: 'Carregar o ceifeiro até a sombra', ef: { oleo: -2, vida: -1 }, res: 'Ele pesa. O capataz grita atrás de você que o Mercado vai rachar por sua causa.',
            depois: { em: 3, txt: 'Sem o trigo, a escora atrasou. Uma galeria sob o Mercado cedeu um palmo, e você estava debaixo.', ef: { vida: -2 } }, chefe: { resist: -1, vida: -2 }, eco: 'Um homem foi tirado do sol.' },
          { txt: 'Não se meter', ef: {}, res: 'Você segue. Atrás, o capataz ergue o chicote e alguém ergue uma foice.',
            depois: { em: 2, txt: 'Capataz e ceifeiros se mataram no trigo. Você acha a bolsa dele no caminho.', ef: { credito: 3 } }, chefe: { atk: 1 }, eco: 'Há sangue no trigo, e ninguém impediu.' },
        ] },
      { id: 'a_pergunta', titulo: 'A Pergunta', local: 'A beira do campo',
        texto: 'Uma mulher de branco espera na beira do campo, e não faz sombra. "Quem mandou ceifar ao meio-dia?" Você sabe a resposta. Foi a Guilda. A sua.',
        opcoes: [
          { txt: 'Dizer a verdade: "A Guilda. Eu também."', ef: { vida: -3 }, res: 'O sol cai em você como uma mão. Ela espera você se levantar e inclina a cabeça.',
            chefe: { resist: -1, atk: -1 }, eco: 'Você respondeu direito, uma vez.' },
          { txt: 'Mentir: "Foi o capataz."', ef: {}, res: 'Ela acredita, ou finge. Vira o rosto para o campo.',
            depois: { em: 2, txt: 'O capataz foi achado no trigo, seco de sol, de olhos abertos. Tinha quatro filhos.', ef: { vidaMax: -2 } }, chefe: { resist: 1 }, eco: 'Ela sabe que você mentiu.' },
          { txt: 'Ficar calado', ef: { vida: -2 }, res: 'Quem não responde paga. O calor aperta até você andar.',
            chefe: { vida: 2 }, eco: 'Você não respondeu.' },
        ] },
    ],
    barqueiro: [
      { id: 'moeda_na_boca', titulo: 'A Moeda na Boca', local: 'A margem do Rio de Cinza',
        texto: 'Na margem, um morto com a moeda do pedágio ainda na boca. Ao lado, uma viúva sem moeda nenhuma: quer atravessar para ver o filho que a Névoa levou. "Ele já não precisa", ela diz, olhando a boca do morto. Sem a moeda, o morto fica na margem para sempre.',
        opcoes: [
          { txt: 'Ficar com a moeda do morto', ef: { credito: 4 }, res: 'É prata velha, das boas. A viúva cospe no chão e o morto não diz nada.',
            depois: { em: 3, txt: 'O morto sem moeda aprendeu o seu nome. Chama da margem, toda vez que você passa por água.', ef: { vida: -2 } }, chefe: { vida: 3, resist: 1 }, eco: 'Há um passageiro sem moeda, e a moeda está com você.' },
          { txt: 'Pagar a travessia da viúva do seu bolso', ef: { credito: -3 }, res: 'Ela beija a sua mão e entra no barco sem olhar para trás.',
            chefe: { resist: -1 }, eco: 'Alguém pagou por outro. Ele reparou.' },
          { txt: 'Dar a moeda do morto à viúva', ef: {}, res: 'Você mesmo abre a boca dele. A viúva atravessa. O morto fica.',
            depois: { em: 2, txt: 'O morto anda atrás de você pela margem, de boca aberta.', ef: { vida: -3 } }, chefe: { vida: -2 }, eco: 'Uma mãe atravessou. Um morto ficou.' },
        ] },
      { id: 'lista_do_barco', titulo: 'A Lista do Barco', local: 'O cais de cinza',
        texto: 'Pregada no cais, a lista de quem a Névoa vem buscar nesta estação: os que já quase não têm esperança. A tinta ainda está fresca: dá para riscar um nome, e só um. O seu está nela. O de uma criança do Celeiro, também. O barco não parte com lugar vazio.',
        opcoes: [
          { txt: 'Riscar o seu nome', ef: { vidaMax: 3 }, res: 'A tinta sai fácil. Você respira como não respirava desde que desceu.',
            depois: { em: 3, txt: 'O barco não parte com lugar vazio. No seu lugar, sentaram a criança.', ef: { vida: -3 } }, chefe: { atk: 1, resist: 1 }, eco: 'Ele sabe quem viaja no seu lugar.' },
          { txt: 'Riscar o nome da criança', ef: { vidaMax: -3 }, res: 'O seu nome parece ficar mais escuro na madeira. Pesa andar.',
            chefe: { resist: -2 }, eco: 'Você deixou o seu nome na lista.' },
          { txt: 'Não riscar nenhum', ef: {}, res: 'A lista fica como a Névoa escreveu.',
            chefe: { vida: 4 }, eco: 'A lista está inteira.' },
        ] },
    ],
    baba_yaga: [
      { id: 'tres_tarefas', titulo: 'As Tarefas da Guilda', local: 'A cabana na raiz',
        texto: 'A Guilda prometeu três tarefas à velha em troca do fogo que acende a Forja, e nunca cumpriu. No lugar da Guilda, um rapaz da Forja separa grão de cinza há sete anos, sem dormir. A velha olha você de cima a baixo: "Arauto da Guilda. Veio pagar, afinal?"',
        opcoes: [
          { txt: 'Fazer a tarefa no lugar do rapaz', ef: { vida: -3, oleo: -2, aliados: 1 }, res: 'Você separa grão de cinza até os dedos abrirem. O rapaz sai da cabana sem saber andar direito e fica do seu lado.',
            chefe: { atk: -1 }, eco: 'Uma das três tarefas foi paga.' },
          { txt: 'Roubar o fogo da caveira e fugir com o rapaz', ef: { oleo: 4, aliados: 1 }, res: 'A caveira arde na sua mão e ilumina tudo. Atrás de vocês, a cabana se levanta.',
            depois: { em: 2, txt: 'A cabana anda mais depressa que um homem. Alcançou você numa galeria sem saída.', ef: { vida: -4 } }, chefe: { atk: 1, resist: 1 }, eco: 'Você roubou o fogo dela, como a Guilda.' },
          { txt: 'Deixar o rapaz e levar o recado dele para a mãe', ef: { credito: 3 }, res: 'Ele junta as moedas de sete anos e põe na sua mão: "Diz que estou bem."',
            depois: { em: 3, txt: 'Você passa sob a Forja. A mãe dele reconhece as moedas antes de reconhecer você.', ef: { vidaMax: -2 } }, chefe: { vida: 3 }, eco: 'O rapaz ainda separa grão.' },
        ] },
      { id: 'o_pilao', titulo: 'O Pilão Rachado', local: 'O terreiro da cabana',
        texto: 'O pilão da velha está rachado. Um ferreiro da Forja de baixo conserta, se ela esquecer a dívida do filho dele. Só que pilão consertado volta a moer, e o que ela mói é gente. O ferreiro sabe disso e pede que você leve o pilão assim mesmo.',
        opcoes: [
          { txt: 'Levar o pilão ao ferreiro', ef: { melhoria: 1 }, res: 'O ferreiro trabalha chorando. Paga você com o melhor que tem na bancada.',
            chefe: { vida: 4 }, eco: 'O pilão dela está inteiro de novo.' },
          { txt: 'Quebrar o pilão de vez', ef: { vida: -2 }, res: 'A pedra racha com um grito que não é de pedra. Lascas ficam no seu braço.',
            depois: { em: 2, txt: 'Sem acordo, a dívida do filho do ferreiro foi cobrada. O ferreiro fechou a oficina.', ef: {} }, chefe: { vida: -4, resist: 1 }, eco: 'Você quebrou o que era dela. Ela não conversa com quem quebra.' },
          { txt: 'Deixar onde está', ef: {}, res: 'Não é o seu pilão nem a sua dívida.',
            depois: { em: 3, txt: 'Outro levou o pilão ao ferreiro. O filho voltou. Naquela noite a cabana moeu até de manhã.', ef: { vida: -2 } }, chefe: { vida: 3 }, eco: 'O pilão foi consertado por outra mão.' },
        ] },
    ],
    cavaleiro_verde: [
      { id: 'ultimo_carvalho', titulo: 'O Último Carvalho', local: 'Sob a Muralha',
        texto: 'As escoras da galeria sob a Muralha apodreceram. Os lenhadores da Guilda vão derrubar o último carvalho velho de cima: é a única madeira que aguenta. Foi por essas árvores que o Cavaleiro Verde fez o trato de um golpe por outro, e a cidade já deve muitos.',
        opcoes: [
          { txt: 'Deixar derrubar e receber da Guilda', ef: { credito: 6 }, res: 'O carvalho cai devagar. A Muralha fica firme. Lá embaixo, alguma coisa conta mais um golpe.',
            chefe: { atk: 1, vida: 3 }, eco: 'Mais um golpe que a cidade deve. Ele cobra de quem estiver à frente.' },
          { txt: 'Impedir os lenhadores', ef: { credito: -4 }, res: 'A Guilda desconta a multa do seu soldo. O carvalho fica de pé.',
            depois: { em: 3, txt: 'Sem a madeira, a galeria sob a Muralha cedeu um trecho. Você estava passando.', ef: { vida: -4 } }, chefe: { resist: -2 }, eco: 'Um Arauto ficou entre o machado e a árvore.' },
          { txt: 'Não se meter', ef: {}, res: 'Você ouve o carvalho cair quando já está longe.',
            chefe: { vida: 3 }, eco: 'O carvalho caiu e ninguém disse nada.' },
        ] },
      { id: 'golpe_por_outro', titulo: 'Um Golpe por Outro', local: 'A clareira de raízes',
        texto: 'Um lenhador decepou sem querer a mão de um aprendiz. Pelo trato da floresta, deve um golpe igual. O aprendiz não quer mão de ninguém. O lenhador insiste, tremendo: "Se eu não pago, ele cobra da aldeia inteira." Os dois olham para você, que tem uma lâmina.',
        opcoes: [
          { txt: 'Dar o golpe no lenhador', ef: { vidaMax: -2 }, res: 'É rápido. Ele agradece, branco como cal. A sua mão é que não para de tremer.',
            chefe: { atk: -1, vida: -2 }, eco: 'Um golpe foi pago.' },
          { txt: 'Oferecer o seu braço ao golpe', ef: { vida: -5 }, res: 'O aprendiz bate de raspão, chorando. Vale. O trato só pede sangue, não diz de quem.',
            chefe: { resist: -2, vida: -3 }, eco: 'Você pagou um golpe que não era seu.' },
          { txt: 'Calar os dois com moedas', ef: { credito: -3 }, res: 'Eles aceitam. Ninguém viu nada.',
            depois: { em: 2, txt: 'A floresta viu. O aprendiz foi achado sem a outra mão.', ef: { vida: -2 } }, chefe: { vida: 4, atk: 1 }, eco: 'Tentaram esconder dele um golpe devido.' },
        ] },
    ],
    koschei: [
      { id: 'livro_razao', titulo: 'O Livro-Razão', local: 'A tesouraria afundada',
        texto: 'Atrás de uma parede falsa, o livro-razão da Guilda. Ela sabia. Há anos anota quais braseiros se apagaram e quais ruas seriam deixadas à Névoa primeiro: as que não pagam. Publicar isso derruba a Guilda. E é a Guilda que paga o pão, as escoras e os Arautos. Koschei guarda a própria morte como a Guilda guarda este livro.',
        opcoes: [
          { txt: 'Levar o livro para publicar', ef: { rara: 1 }, res: 'Você lê andando. Aprende mais em uma hora do que em dez anos de Guilda.',
            depois: { em: 3, txt: 'Um cobrador da Guilda seguia você desde a tesouraria. Não veio conversar.', ef: { vida: -4 } }, chefe: { resist: -2 }, eco: 'Alguém não quis esconder.' },
          { txt: 'Queimar o livro e receber pelo silêncio', ef: { credito: 8 }, res: 'O cobrador que seguia você sai da sombra e paga adiantado. O papel velho queima depressa.',
            chefe: { vida: 4, resist: 1 }, eco: 'Você também sabe esconder. Ele gosta e despreza.' },
          { txt: 'Fechar a parede e deixar onde está', ef: {}, res: 'Você põe a pedra no lugar com cuidado.',
            depois: { em: 2, txt: 'O cobrador achou o esconderijo aberto por você e vendeu o livro a quem pagou mais. Ninguém sabe a quem.', ef: { credito: -3 } }, chefe: { atk: 1 }, eco: 'O livro mudou de dono.' },
        ] },
      { id: 'a_agulha', titulo: 'A Agulha do Soldado', local: 'O salão dos baús',
        texto: 'Um soldado velho, velho demais, pede ajuda. Koschei guardou a morte dele numa agulha, por uma dívida de jogo, e ele não consegue morrer: há cem anos sente cada ferida. A agulha está num baú aqui. Quebrar a agulha mata o velho. E solta o que estava preso junto.',
        opcoes: [
          { txt: 'Quebrar a agulha', ef: { vida: -3 }, res: 'O velho sorri e vira pó. O que estava preso com ele passa por você como vento com dentes.',
            chefe: { vida: -4 }, eco: 'Uma das mortes que ele guardava foi devolvida.' },
          { txt: 'Guardar a agulha: o velho passa a servir você', ef: { aliados: 1 }, res: 'Quem tem a agulha manda no soldado. Ele se põe atrás de você sem dizer palavra.',
            depois: { em: 3, txt: 'De noite, o soldado sussurra o que deseja a quem guarda a agulha. Você não dorme mais direito.', ef: { vidaMax: -3 } }, chefe: { resist: 1 }, eco: 'Você guarda a morte de um homem, igual a ele.' },
          { txt: 'Deixar o baú fechado', ef: {}, res: 'O velho não insiste. Já pediu a muitos.',
            chefe: { vida: 3 }, eco: 'O velho continua pedindo.' },
        ] },
    ],
    arawn: [
      { id: 'lugar_trocado', titulo: 'O Lugar Trocado', local: 'O salão de caça',
        texto: 'Um senhor de Valderren devia um ano de serviço a Arawn. Mandou um criado no lugar, com o rosto dele. Faz dez anos. O criado quer subir. Só que lá em cima o senhor é quem paga as escoras sob o Mercado, e sem ele o bairro cede. Arawn nunca foi enganado antes e ainda não percebeu.',
        opcoes: [
          { txt: 'Levar o criado de volta e ficar devendo o ano', ef: { vidaMax: -3, aliados: 1 }, res: 'Você põe o seu nome na dívida. O criado sobe as escadas de joelhos, de tanto que esqueceu como é.',
            chefe: { resist: -2 }, eco: 'Alguém assumiu a dívida de outro, como fez um amigo dele há muito tempo.' },
          { txt: 'Deixar como está e cobrar o silêncio do senhor', ef: { credito: 7 }, res: 'O senhor paga sem discutir. Paga depressa demais.',
            depois: { em: 3, txt: 'O criado soube que você desceu, subiu e não o levou. Entregou-se à matilha.', ef: { vida: -2 } }, chefe: { atk: 1, vida: 2 }, eco: 'A matilha provou sangue de Valderren.' },
          { txt: 'Contar a troca a Arawn', ef: {}, res: 'Você deixa o recado com um cão branco. Ele entende.',
            depois: { em: 2, txt: 'Arawn foi buscar o senhor em pessoa. Sem quem pague as escoras, o Mercado afundou um palmo com você embaixo.', ef: { vida: -4 } }, chefe: { resist: -1, vida: 3 }, eco: 'Você disse a verdade a ele. Custou a outros.' },
        ] },
      { id: 'presa_da_matilha', titulo: 'A Presa da Matilha', local: 'A trilha dos cães',
        texto: 'Os cães brancos de orelhas vermelhas encurralaram um homem do Celeiro. Ele caçou na terra de Arawn para dar de comer aos filhos, porque a Guilda cortou a ração de quem não paga escora. Pela lei daqui, é presa legítima. Os cães esperam: reconhecem em você um Arauto.',
        opcoes: [
          { txt: 'Ficar entre os cães e o homem', ef: { vida: -4, aliados: 1 }, res: 'Eles mordem até entender que você não sai. O homem carrega você nas costas depois.',
            chefe: { atk: 1, resist: -1 }, eco: 'Você tomou uma presa dele, de frente.' },
          { txt: 'Entregar o homem', ef: { oleo: 3, vida: 2 }, res: 'Os cães abrem passagem e um deles lambe a sua mão. Você não olha para trás.',
            depois: { em: 2, txt: 'Três crianças do Celeiro descem a escada procurando o pai. Uma leva o seu rosto na memória.', ef: { vidaMax: -2 } }, chefe: { resist: 1 }, eco: 'Você respeitou a caça dele. Ele despreza quem entrega.' },
          { txt: 'Dar a sua comida aos cães e sair', ef: { credito: -3, vida: -1 }, res: 'Os cães comem. O homem corre. Ninguém ganhou nada, e talvez seja o melhor que havia.',
            chefe: { vida: 2 }, eco: 'A matilha foi distraída, não vencida.' },
        ] },
    ],
    rei_cinza: [
      { id: 'ultima_brasa', titulo: 'A Última Brasa', local: 'Sob a Praça',
        texto: 'Sob a Praça arde o último braseiro grande da Forração. Enquanto ele arder, o Rei-Cinza não sobe em pessoa. Está quase apagado. Dá para alimentar o fogo com o óleo da sua lanterna, e chegar ao trono no escuro. Ou levar a brasa com você: nada fere tanto a Névoa. Só que aí a Praça passa esta noite sem luz, e há gente dormindo em cima.',
        opcoes: [
          { txt: 'Dar o seu óleo ao braseiro', ef: { oleo: -4, vida: -2 }, res: 'O fogo sobe e a Névoa recua da abóbada com um som de pano rasgando. Sua lanterna fica quase vazia e as suas mãos, queimadas.',
            chefe: { vida: -3, resist: -1 }, eco: 'A Praça tem luz esta noite. Ele sentiu.' },
          { txt: 'Levar a brasa como arma', ef: { vida: 4 }, res: 'A brasa aquece você por dentro. Atrás, o braseiro fica frio, e a Névoa começa a subir pela Praça.',
            depois: { em: 2, txt: 'Sem a brasa, a Névoa passou a noite na Praça. Gente que você conhecia acordou sem lembrar o próprio nome. Alguns não acordaram gente.', ef: { vidaMax: -3 } }, chefe: { vida: -4, atk: 1 }, eco: 'Você apagou a Praça para ferir o Rei. Ele acha graça.' },
          { txt: 'Não tocar no fogo', ef: {}, res: 'Você passa pelo braseiro sem pôr nem tirar. Ele dura o que durar.',
            depois: { em: 3, txt: 'O último braseiro grande se apagou sozinho.', ef: { vida: -2 } }, chefe: { vida: 4 }, eco: 'O último fogo morreu sem ninguém por perto.' },
        ] },
      { id: 'porta_vendida', titulo: 'A Porta Vendida', local: 'A porta do trono',
        texto: 'Ajoelhado na porta do trono, um vizinho seu de Valderren. Foi ele quem apagou o braseiro do bairro de vocês, em troca de a Névoa poupar a família dele. Poupou. Agora ele quer subir os três filhos antes que o Rei mude de ideia, e não tem força para a escada. "Ele faz o mesmo trato com você", diz. "É só apagar mais um."',
        opcoes: [
          { txt: 'Fazer o mesmo trato: apagar mais um braseiro', ef: { vida: 5, credito: 5 }, res: 'A Névoa abre caminho para você como água. O vizinho não consegue olhar para você, nem você para ele.',
            depois: { em: 1, txt: 'O bairro que você apagou era o da Forja. A Névoa entrou pelas oficinas antes do amanhecer.', ef: { vidaMax: -3 } }, chefe: { atk: 1, resist: 1 }, eco: 'Mais uma porta que Valderren lhe vendeu. Foi você.' },
          { txt: 'Subir as crianças primeiro', ef: { vidaMax: -2, oleo: -2 }, res: 'Três viagens de escada com uma criança no colo. Você volta à porta do trono sem fôlego e com menos luz.',
            chefe: { resist: -2 }, eco: 'Você chegou atrasado ao trono, por causa de três crianças.' },
          { txt: 'Deixá-lo ajoelhado', ef: {}, res: 'Ele vendeu a rua de vocês. Você passa por cima das mãos dele.',
            chefe: { vida: 4 }, eco: 'Há um homem de joelhos na porta, e três crianças no escuro.' },
        ] },
    ],
  };
  // MAIS HISTÓRIAS (pedido do autor, 04/12/2026: "pelo menos 6 opções de lore sorteadas para cada situação"): cada guardião tem 7 dilemas.
  // A cada partida, 2 são sorteados para a Profundeza dele, sem repetir: o primeiro sai de 7 e o segundo, dos 6 que sobram.
  const MAIS_DILEMAS = {
    carpideira: [
      { id: 'velorio_escondido', titulo: 'O Velório Escondido', local: 'Um porão sob o Celeiro',
        texto: 'Num porão, vinte pessoas velam um soterrado às escondidas: a Guilda proibiu o luto "para não espalhar medo". O choro delas, junto, puxa os Vultos para cá. O fiscal que seguia você já anota os nomes na soleira e estende a pena: quer a sua assinatura de testemunha.',
        opcoes: [
          { txt: 'Assinar como testemunha', ef: { credito: 5 }, res: 'O fiscal paga pela assinatura. Lá dentro, alguém reconhece a sua voz e para de chorar.',
            depois: { em: 2, txt: 'As vinte pessoas do porão foram multadas no que não tinham. Duas famílias perderam a casa.', ef: { vidaMax: -2 } }, chefe: { vida: 3, resist: 1 }, eco: 'Você ajudou a calar um velório.' },
          { txt: 'Entrar e ficar de guarda na porta até o fim', ef: { vida: -3 }, res: 'Os Vultos vêm pelo choro e acham você no caminho. O velório termina com o dia.',
            chefe: { vida: -3, resist: -1 }, eco: 'Um velório chegou ao fim sem ser interrompido.' },
          { txt: 'Seguir sem assinar nem entrar', ef: {}, res: 'O fiscal assina sozinho. Dá no mesmo, ele diz.',
            depois: { em: 2, txt: 'O porão foi lacrado com o caixão dentro.', ef: { vida: -2 } }, chefe: { vida: 3 }, eco: 'Há um morto lacrado num porão.' },
        ] },
      { id: 'lapide_trocada', titulo: 'A Lápide Trocada', local: 'A oficina do canteiro',
        texto: 'Um canteiro raspa nomes de soterrados das lápides e vende a pedra boa para famílias ricas. "Os de baixo não reclamam." Uma viúva reconhece na bancada a pedra do marido, já com outro nome meio gravado. O canteiro tem seis bocas em casa e oferece a você metade da venda.',
        opcoes: [
          { txt: 'Aceitar a metade e sair', ef: { credito: 6 }, res: 'A viúva vê as moedas mudarem de mão. Não diz nada: só guarda o seu rosto.',
            chefe: { vida: 3, atk: 1 }, eco: 'Mais um nome raspado da pedra, e você recebeu por ele.' },
          { txt: 'Pagar a pedra e devolver à viúva', ef: { credito: -4 }, res: 'O canteiro regrava o nome certo de má vontade. A viúva carrega a lápide nas costas.',
            chefe: { resist: -1, vida: -2 }, eco: 'Um nome voltou para a pedra dele.' },
          { txt: 'Quebrar a bancada do canteiro', ef: { vida: -1 }, res: 'As pedras racham, as boas e as roubadas. Ninguém mais vende nada aqui.',
            depois: { em: 3, txt: 'Sem ofício, o canteiro mandou os dois filhos mais velhos para as escoras da Guilda. Um não voltou.', ef: { vida: -3 } }, chefe: { vida: -2, atk: 1 }, eco: 'Você quebrou pedra de morto.' },
        ] },
      { id: 'ultima_vela', titulo: 'A Última Vela', local: 'O braseiro das criptas',
        texto: 'O braseiro pequeno das criptas arde com velas que três velhas tiram da enfermaria de cima. Sem o braseiro, a Névoa sobe pelas criptas. Sem as velas, a enfermaria passa a noite no escuro, e há uma parteira trabalhando lá agora. As velhas mostram a caixa: sobrou uma.',
        opcoes: [
          { txt: 'Pôr a vela no braseiro', ef: { oleo: 2 }, res: 'O fogo firma e a Névoa recua das criptas. Você aproveita a luz para encher a lanterna.',
            depois: { em: 2, txt: 'Na enfermaria, o parto foi feito no escuro. A criança vive. A mãe, não.', ef: { vidaMax: -2 } }, chefe: { vida: -3 }, eco: 'As criptas têm luz. A enfermaria, não.' },
          { txt: 'Levar a vela para a enfermaria', ef: { vida: -2 }, res: 'Você sobe correndo. Atrás, o braseiro vira brasa e a Névoa entra nas criptas.',
            chefe: { atk: 1, resist: -1 }, eco: 'Uma criança nasceu com luz. As criptas ficaram para ela.' },
          { txt: 'Dar o óleo da sua lanterna ao braseiro', ef: { oleo: -4 }, res: 'A vela sobe para a enfermaria e o braseiro bebe o seu óleo. Você segue quase no escuro.',
            chefe: { vida: -2, resist: -1 }, eco: 'Alguém pagou as duas luzes do próprio bolso.' },
        ] },
      { id: 'o_sobrevivente', titulo: 'O Sobrevivente', local: 'A galeria aterrada',
        texto: 'Um pedreiro saiu vivo da galeria que cedeu. Saiu porque fechou a porta atrás de si, com onze lá dentro. Vive ali perto desde então, e conta tudo a você sem que ninguém pergunte. A filha de um dos onze traz comida para ele todo dia: acha que ele tentou salvar o pai.',
        opcoes: [
          { txt: 'Contar a verdade à moça', ef: {}, res: 'Ela escuta até o fim. Depois deixa a comida no chão, como todo dia, e vai embora devagar.',
            depois: { em: 2, txt: 'O pedreiro foi achado na galeria, do lado de dentro da porta. Fechou por dentro, desta vez.', ef: { vida: -2 } }, chefe: { resist: -2 }, eco: 'Alguém disse como os onze morreram.' },
          { txt: 'Guardar o segredo: ele paga pelo silêncio', ef: { credito: 4 }, res: 'Ele dá a você o que juntou em anos. A moça agradece por você ter feito companhia ao velho.',
            chefe: { vida: 3, resist: 1 }, eco: 'Onze nomes continuam com a história errada.' },
          { txt: 'Fazer o pedreiro contar ele mesmo', ef: { vida: -2 }, res: 'Ele resiste, e você não é delicado. No fim ele conta, de joelhos, com a sua mão no ombro.',
            chefe: { vida: -3 }, eco: 'Um vivo pediu perdão aos onze em voz alta.' },
        ] },
      { id: 'pedra_do_aterro', titulo: 'A Pedra do Aterro', local: 'Sob o Celeiro',
        texto: 'O Celeiro está cedendo. A única pedra perto o bastante para escorar é a do aterro, a que cobre os pedreiros soterrados. O mestre de obras da Guilda já trouxe as alavancas. "São ossos. Em cima tem trigo para o inverno inteiro." Falta um Arauto para autorizar.',
        opcoes: [
          { txt: 'Autorizar a retirada', ef: { credito: 5 }, res: 'As alavancas entram. O que sai junto com a pedra, os homens fingem não ver.',
            chefe: { vida: 4, atk: 1 }, eco: 'Tiraram a pedra de cima deles, com a sua palavra.' },
          { txt: 'Negar e mandar buscar pedra longe', ef: { credito: -3 }, res: 'A Guilda desconta a demora do seu soldo. O mestre de obras cospe e manda chamar as carroças.',
            depois: { em: 3, txt: 'A pedra de longe atrasou. Um canto do Celeiro cedeu e parte do trigo foi para a Névoa.', ef: { vida: -3 } }, chefe: { resist: -2 }, eco: 'Alguém deixou os soterrados em paz.' },
          { txt: 'Não autorizar nem negar', ef: {}, res: 'Você diz que não é da sua alçada. O mestre de obras decide sozinho, depressa.',
            depois: { em: 1, txt: 'Tiraram a pedra à noite, sem cuidado. Os Vultos saíram pelo buraco.', ef: { vida: -3 } }, chefe: { vida: 3 }, eco: 'O aterro foi aberto e ninguém respondeu por isso.' },
        ] },
    ],
    senhora_meio_dia: [
      { id: 'agua_do_meio_dia', titulo: 'A Água do Meio-Dia', local: 'O poço da sombra',
        texto: 'Só há um poço à sombra, e o capataz o guarda: água é para quem ceifa. Uma velha que ceifou quarenta anos e já não aguenta a foice pede um gole. O capataz conta os baldes: "Se eu der a ela, falta para dois que trabalham." Os dois que trabalham estão olhando.',
        opcoes: [
          { txt: 'Dar a ela a sua água', ef: { vida: -2 }, res: 'Você entrega o cantil e atravessa o campo de boca seca.',
            chefe: { resist: -1, vida: -2 }, eco: 'Uma velha bebeu ao meio-dia.' },
          { txt: 'Tirar o balde do capataz à força', ef: { vida: -1, aliados: 1 }, res: 'A velha bebe. Um dos ceifeiros larga a foice e vem atrás de você.',
            depois: { em: 2, txt: 'O capataz descontou o balde dos dois que trabalhavam. Um caiu de sol antes da sombra.', ef: { vida: -2 } }, chefe: { atk: 1 }, eco: 'Houve briga por água, e alguém pagou depois.' },
          { txt: 'Deixar a regra como está', ef: { credito: 3 }, res: 'O capataz agradece o bom senso e paga a sua passagem pelo campo.',
            depois: { em: 2, txt: 'A velha foi achada sentada na beira do trigo, virada para o sol.', ef: { vidaMax: -2 } }, chefe: { vida: 3, resist: 1 }, eco: 'Ela vai perguntar por que a velha não bebeu.' },
        ] },
      { id: 'crianca_no_trigo', titulo: 'A Criança no Trigo', local: 'O meio do campo',
        texto: 'Uma criança dorme no trigo e o meio-dia está chegando. Dizem que a Senhora leva as que dormem no campo a essa hora. A mãe ceifa três fileiras adiante e não pode parar: quem para perde a paga do dia, e é a paga que compra o pão da criança. Ela olha para você.',
        opcoes: [
          { txt: 'Carregar a criança até a sombra', ef: { oleo: -2, vida: -1 }, res: 'É longe e o sol pesa. A criança nem acorda. A mãe não para de ceifar, mas chora.',
            chefe: { resist: -1, atk: -1 }, eco: 'Uma criança não estava no campo quando ela passou.' },
          { txt: 'Pagar o dia da mãe para ela mesma levar', ef: { credito: -4 }, res: 'Ela larga a foice e corre. O capataz risca o nome dela e escreve o seu no lugar.',
            chefe: { resist: -2 }, eco: 'Alguém comprou uma hora de uma mãe.' },
          { txt: 'Seguir: não é sua filha', ef: {}, res: 'Você atravessa o campo sem olhar para os lados.',
            depois: { em: 2, txt: 'Ao meio-dia a mulher de branco parou diante da criança. A mãe viu de longe, com a foice na mão.', ef: { vidaMax: -3 } }, chefe: { vida: 4 }, eco: 'Ela achou uma criança dormindo.' },
        ] },
      { id: 'o_espantalho', titulo: 'O Espantalho', local: 'A cerca do campo',
        texto: 'O espantalho novo veste a roupa de um capataz. Os ceifeiros dizem que ele caiu de sol. A roupa tem um corte de foice nas costas. O homem batia nas crianças que paravam, e todos aqui têm filhos. Pedem só que você, Arauto, confirme por escrito que foi o sol.',
        opcoes: [
          { txt: 'Escrever que foi o sol', ef: { aliados: 1 }, res: 'Você assina. Um dos ceifeiros passa a seguir você sem que ninguém mande.',
            depois: { em: 3, txt: 'A Guilda mandou um capataz novo. Trouxe o chicote do antigo e sabe quem assinou.', ef: { credito: -4 } }, chefe: { resist: 1 }, eco: 'Você mentiu por escrito. Ela pergunta por isso.' },
          { txt: 'Escrever o que viu', ef: {}, res: 'Você escreve "corte de foice" e ninguém se mexe para impedir.',
            depois: { em: 2, txt: 'Enforcaram três ceifeiros, escolhidos pela Guilda sem perguntar quem foi.', ef: { vidaMax: -2 } }, chefe: { resist: -1, vida: 2 }, eco: 'Você disse a verdade e três pagaram.' },
          { txt: 'Não escrever nada', ef: { vida: -2 }, res: 'Você devolve a pena. Eles deixam você passar, mas ninguém abre caminho.',
            chefe: { vida: 3 }, eco: 'O espantalho continua sem explicação.' },
        ] },
      { id: 'sino_do_meio_dia', titulo: 'O Sino Travado', local: 'A torre do campo',
        texto: 'O sino que mandava parar a ceifa ao meio-dia está travado com uma cunha da Guilda. Um menino subiu na torre para tirá-la. Se o sino tocar, o campo inteiro para e descansa. E o trigo de hoje, que paga a escora do Mercado, fica no pé. O menino espera você dizer.',
        opcoes: [
          { txt: 'Tirar a cunha', ef: { vida: 2 }, res: 'O sino toca pela primeira vez em anos. O campo inteiro senta, e você com ele.',
            depois: { em: 3, txt: 'Sem o trigo do dia, a escora do Mercado atrasou e uma galeria cedeu.', ef: { vida: -4 } }, chefe: { resist: -2 }, eco: 'O sino tocou ao meio-dia.' },
          { txt: 'Mandar o menino descer', ef: { credito: 4 }, res: 'A Guilda paga quem protege a cunha. O menino desce sem olhar para você.',
            chefe: { vida: 3, resist: 1 }, eco: 'O sino continua calado, e você ajudou.' },
          { txt: 'Deixar o menino decidir', ef: {}, res: 'Você segue. Lá em cima, o menino fica muito tempo com a mão na cunha.',
            depois: { em: 2, txt: 'O menino tirou a cunha. O capataz subiu a torre atrás dele.', ef: { vida: -2 } }, chefe: { atk: 1 }, eco: 'Você deixou uma criança escolher sozinha.' },
        ] },
      { id: 'a_charada', titulo: 'A Charada', local: 'A beira do sulco',
        texto: 'A mulher de branco fez a pergunta dela a um ceifeiro gago. Ele sabe a resposta: dá para ver nos olhos. Só não consegue dizer a tempo, e o sol sobe. Ela não olha para você. Mas você também sabe a resposta, e está perto o bastante para soprar.',
        opcoes: [
          { txt: 'Soprar a resposta', ef: { aliados: 1 }, res: 'Ele repete, engasgando. Ela aceita. Só então vira o rosto na sua direção, devagar.',
            chefe: { atk: 1, resist: 1 }, eco: 'Você respondeu no lugar de outro. Ela não gosta de trapaça.' },
          { txt: 'Pedir que a pergunta seja feita a você', ef: { vida: -4 }, res: 'Ela concorda. A pergunta que faz a você é outra, e pior. Você responde com o sol nas costas.',
            chefe: { resist: -2, vida: -2 }, eco: 'Você tomou para si a pergunta de outro.' },
          { txt: 'Não interferir', ef: {}, res: 'O ceifeiro ainda está tentando dizer a primeira palavra quando você sai de vista.',
            depois: { em: 1, txt: 'O gago foi achado no sulco. Tinha a resposta escrita no pó, com o dedo.', ef: { vidaMax: -2 } }, chefe: { vida: 3 }, eco: 'Um homem que sabia a resposta não foi ouvido.' },
        ] },
    ],
    barqueiro: [
      { id: 'passageiro_vivo', titulo: 'O Passageiro Vivo', local: 'O cais de cinza',
        texto: 'Um homem vivo quer atravessar para buscar a mulher, que a Névoa levou há três dias. Tem ouro de sobra e nenhum juízo. Vivo pesa: para ele caber, um morto fica na margem. O homem estende a bolsa a você, não ao Barqueiro: "Você sabe falar com essa gente."',
        opcoes: [
          { txt: 'Arranjar o lugar para ele', ef: { credito: 7 }, res: 'Você escolhe um morto que ninguém veio ver e o tira da fila. O homem embarca sem olhar para quem ficou.',
            depois: { em: 3, txt: 'O homem voltou sozinho, sem falar. O morto que perdeu o lugar ainda está na margem.', ef: { vida: -3 } }, chefe: { vida: 3, atk: 1 }, eco: 'Você vendeu o lugar de um morto.' },
          { txt: 'Convencê-lo a voltar para casa', ef: { vida: -2 }, res: 'Ele bate em você antes de chorar. Depois sobe a escada, devagar, com a bolsa ainda cheia.',
            chefe: { resist: -1, vida: -2 }, eco: 'Um vivo voltou da margem.' },
          { txt: 'Deixar que ele se entenda com o barco', ef: {}, res: 'Você passa. Atrás, ouve o ouro cair na madeira.',
            depois: { em: 2, txt: 'O barco levou o vivo e o ouro. Não trouxe nenhum dos dois.', ef: { vida: -2 } }, chefe: { vida: 3 }, eco: 'Um vivo atravessou e ninguém avisou.' },
        ] },
      { id: 'moeda_falsa', titulo: 'A Moeda Pintada', local: 'A fila do barco',
        texto: 'Um menino pôs na boca do avô morto uma moeda de chumbo pintada de prata. É o que tinha. O Barqueiro ainda não reparou. Se reparar na outra margem, larga o velho no meio do rio, e o que fica no meio do rio não é mais ninguém. O menino percebe que você viu.',
        opcoes: [
          { txt: 'Trocar pela sua moeda', ef: { credito: -3 }, res: 'Você troca num gesto, de costas para o barco. O menino guarda a de chumbo como se fosse a boa.',
            chefe: { resist: -1, vida: -2 }, eco: 'Uma passagem foi paga direito, por um estranho.' },
          { txt: 'Avisar o Barqueiro', ef: { oleo: 3 }, res: 'O Barqueiro tira a moeda com dois dedos e aponta a margem. Deixa você encher a lanterna no fogo do barco.',
            depois: { em: 2, txt: 'O menino ficou na margem ao lado do avô. Não quis subir.', ef: { vidaMax: -2 } }, chefe: { resist: -1, atk: 1 }, eco: 'Você foi honesto com ele, à custa de um menino.' },
          { txt: 'Fingir que não viu', ef: {}, res: 'O barco sai com o velho. O menino acena.',
            depois: { em: 3, txt: 'No meio do rio, o Barqueiro mordeu a moeda.', ef: { vida: -3 } }, chefe: { vida: 4 }, eco: 'Há um velho no meio do rio, e você sabia da moeda.' },
        ] },
      { id: 'corda_do_cais', titulo: 'A Corda do Cais', local: 'O cais velho',
        texto: 'Amarrados ao cais velho, nove mortos esperam há anos: as famílias não pagaram a travessia. Não sofrem, mas também não vão. Quem cortar a corda solta os nove na Névoa, e lá viram Vultos. Quem pagar os nove fica sem nada. Um deles ainda sabe dizer o próprio nome.',
        opcoes: [
          { txt: 'Pagar a travessia dos nove', ef: { credito: -9 }, res: 'Você conta nove moedas na madeira. Os nove embarcam em fila, sem pressa, e um acena.',
            chefe: { resist: -2, vida: -3 }, eco: 'Nove dívidas antigas foram pagas de uma vez.' },
          { txt: 'Pagar só o que ainda sabe o nome', ef: { credito: -2 }, res: 'Ele embarca. Os outros oito viram o rosto para você, todos ao mesmo tempo.',
            depois: { em: 2, txt: 'Os oito que ficaram arrebentaram a corda sozinhos.', ef: { vida: -3 } }, chefe: { resist: -1 }, eco: 'Você escolheu um entre nove.' },
          { txt: 'Deixar a corda como está', ef: {}, res: 'Eles já esperaram anos. Você diz isso a si mesmo.',
            chefe: { vida: 4 }, eco: 'Os nove continuam no cais.' },
        ] },
      { id: 'os_dois_irmaos', titulo: 'Os Dois Irmãos', local: 'A margem',
        texto: 'Dois irmãos mortos na mesma noite, uma moeda só. A mãe, viva, trouxe o que tinha. O mais velho roubou a vida inteira. O mais novo nunca fez mal a ninguém e nunca fez bem. Ela não consegue escolher e põe a moeda na sua mão: "Você decide. Eu não vou olhar."',
        opcoes: [
          { txt: 'Dar a moeda ao mais novo', ef: {}, res: 'Ele embarca sem se despedir do irmão. O mais velho ri, baixinho, e senta na margem.',
            depois: { em: 2, txt: 'O irmão que ficou sabia roubar. Roubou o óleo da sua lanterna enquanto você dormia.', ef: { oleo: -3 } }, chefe: { vida: 2 }, eco: 'Você julgou quem merecia atravessar.' },
          { txt: 'Dar a moeda ao mais velho', ef: {}, res: 'O ladrão embarca de cabeça baixa. O mais novo fica olhando o rio, sem entender.',
            depois: { em: 2, txt: 'O irmão que ficou não sabia fazer nada. Virou Vulto em dois dias.', ef: { vida: -3 } }, chefe: { resist: -1 }, eco: 'Você mandou o ladrão e deixou o inocente.' },
          { txt: 'Pagar a segunda moeda', ef: { credito: -3 }, res: 'Os dois embarcam. A mãe abre os olhos e conta duas vezes.',
            chefe: { resist: -1, vida: -2 }, eco: 'Uma mãe não precisou escolher.' },
        ] },
      { id: 'recado_da_outra_margem', titulo: 'O Recado da Outra Margem', local: 'O barco, de volta',
        texto: 'No barco que volta vazio, uma voz de mulher: um recado para os vivos. Ela conta onde escondeu o testamento, e o testamento deserda o filho que cuidou dela e entrega tudo ao que foi embora. É verdade, e era a vontade dela. O filho que cuidou tem quatro crianças na casa.',
        opcoes: [
          { txt: 'Levar o recado como foi dito', ef: {}, res: 'Você decora palavra por palavra. A voz agradece e some.',
            depois: { em: 3, txt: 'O filho que cuidou da mãe saiu da casa com as quatro crianças. O outro vendeu tudo em uma semana.', ef: { vidaMax: -2 } }, chefe: { resist: -2 }, eco: 'Você levou a palavra de uma morta, inteira.' },
          { txt: 'Vender o segredo ao filho que cuidou dela', ef: { credito: 6 }, res: 'Ele paga, acha o papel e queima. Pede que você nunca mais passe pela rua dele.',
            chefe: { vida: 3, atk: 1 }, eco: 'Você vendeu o recado de uma passageira dele.' },
          { txt: 'Não levar recado nenhum', ef: {}, res: 'Você diz que não é mensageiro de mortos. A voz repete o recado mais uma vez, para ninguém.',
            chefe: { vida: 3 }, eco: 'Um recado ficou no barco.' },
        ] },
    ],
    baba_yaga: [
      { id: 'cerca_de_ossos', titulo: 'A Cerca', local: 'O portão da cabana',
        texto: 'Na cerca da velha há uma estaca vazia. Enquanto estiver vazia, ela procura quem a preencha, e procura em Valderren. Um coveiro oferece vender a caveira de um soterrado: "Ele não usa." Com a estaca cheia, ela para de subir à cidade por um tempo.',
        opcoes: [
          { txt: 'Comprar a caveira e pôr na estaca', ef: { credito: -3 }, res: 'A caveira acende sozinha quando toca a madeira. A velha olha da janela e fecha a cortina.',
            chefe: { atk: -1, vida: 3 }, eco: 'A cerca está completa, com um morto que não era dela.' },
          { txt: 'Deixar a estaca vazia', ef: {}, res: 'Você passa pelo portão. A estaca vazia vira devagar para acompanhar você.',
            depois: { em: 3, txt: 'A velha subiu a Valderren de noite. De manhã, a estaca não estava mais vazia.', ef: { vidaMax: -2 } }, chefe: { atk: 1 }, eco: 'Ela mesma foi buscar o que faltava.' },
          { txt: 'Arrancar a estaca', ef: { vida: -3 }, res: 'A madeira morde. Você arranca assim mesmo e joga no mato. A cerca inteira range.',
            chefe: { vida: -3, resist: 1 }, eco: 'Você mexeu na cerca dela.' },
        ] },
      { id: 'o_forno', titulo: 'A Menina e o Forno', local: 'A cozinha da cabana',
        texto: 'Uma menina de Valderren limpa o forno da velha. A madrasta a mandou buscar fogo aqui, sabendo que ninguém volta. A madrasta é mulher de um mestre da Guilda. A velha gosta da menina, que trabalha bem, e diz a você: "Leve o fogo. A menina fica. É o preço."',
        opcoes: [
          { txt: 'Levar o fogo e deixar a menina', ef: { oleo: 5 }, res: 'A lanterna fica cheia de um fogo que não treme. A menina não levanta os olhos do forno.',
            depois: { em: 3, txt: 'A madrasta soube que a menina não volta e deu uma festa.', ef: { vidaMax: -2 } }, chefe: { vida: 3 }, eco: 'A menina ainda limpa o forno.' },
          { txt: 'Ficar no lugar dela até a tarefa acabar', ef: { vida: -4, aliados: 1 }, res: 'Você limpa o forno por dentro. A menina espera você na porta, com o fogo numa caveira.',
            chefe: { atk: -1, resist: -1 }, eco: 'Alguém trabalhou para ela por vontade própria.' },
          { txt: 'Fugir com a menina, sem fogo', ef: { vida: -2 }, res: 'Vocês correm. A cabana vira nas pernas, mas não segue: a velha ri da janela.',
            depois: { em: 2, txt: 'Sem fogo, a casa do mestre da Guilda passou a noite no escuro. A madrasta pôs a menina na rua.', ef: { credito: -2 } }, chefe: { atk: 1 }, eco: 'Levaram dela uma criada sem pagar.' },
        ] },
      { id: 'o_portao_que_range', titulo: 'O Portão que Range', local: 'O quintal da cabana',
        texto: 'A criada da velha quer fugir e não consegue: o portão range e avisa, o cão late, a bétula açoita. Ela pede a você três coisas simples: óleo para o portão, pão para o cão, uma fita para a bétula. Você tem as três. A velha, quando acorda sem criada, desconta em quem estiver perto.',
        opcoes: [
          { txt: 'Dar o óleo, o pão e a fita', ef: { oleo: -2, vida: -1 }, res: 'O portão abre calado. O cão come. A bétula se enfeita. A criada beija a sua mão e some.',
            depois: { em: 2, txt: 'A velha acordou sem criada e achou o seu cheiro no portão.', ef: { vida: -3 } }, chefe: { atk: 1, resist: -1 }, eco: 'O portão, o cão e a bétula trocaram de lado por tão pouco.' },
          { txt: 'Avisar a velha', ef: { melhoria: 1 }, res: 'A velha paga bem por lealdade, coisa rara. A criada volta para dentro sem olhar para você.',
            chefe: { vida: 3, resist: -1 }, eco: 'Você entregou uma fugitiva. Ela aprova, e não esquece.' },
          { txt: 'Não se meter', ef: {}, res: 'A criada tenta sozinha, sem óleo. O portão range.',
            depois: { em: 1, txt: 'A bétula açoitou a criada até a velha mandar parar.', ef: { vida: -2 } }, chefe: { vida: 2 }, eco: 'O portão rangeu e ninguém ajudou.' },
        ] },
      { id: 'grao_por_grao', titulo: 'Grão por Grão', local: 'O celeiro da cabana',
        texto: 'A velha mandou um aprendiz da Forja separar a papoula da terra, grão por grão, até de manhã. É impossível, e ela sabe. Os ratos do celeiro fazem o serviço em uma hora se alguém lhes der de comer. O aprendiz não tem nada. Você tem a ração da descida inteira.',
        opcoes: [
          { txt: 'Dar a sua ração aos ratos', ef: { vida: -3, aliados: 1 }, res: 'Os ratos trabalham como gente. De manhã a papoula está limpa e o aprendiz segue você, de barriga vazia como a sua.',
            chefe: { atk: -1 }, eco: 'A tarefa foi cumprida. Ela desconfia de como.' },
          { txt: 'Separar os grãos com ele', ef: { vida: -2, oleo: -3 }, res: 'Vocês dois, a noite inteira, com a sua lanterna. Não acabam. Chegam perto.',
            chefe: { resist: -2 }, eco: 'Dois tolos tentaram de verdade. Ela respeita isso.' },
          { txt: 'Dizer ao aprendiz que desista', ef: {}, res: 'Ele senta no chão do celeiro e para de contar.',
            depois: { em: 2, txt: 'De manhã a velha achou a tarefa por fazer. A Forja perdeu um aprendiz.', ef: { vida: -2 } }, chefe: { vida: 3 }, eco: 'Mais uma tarefa sem cumprir.' },
        ] },
      { id: 'fogo_emprestado', titulo: 'O Fogo Emprestado', local: 'Sob a Forja',
        texto: 'O braseiro sob a Forja apagou, e a Névoa já sobe pelas oficinas. Só a velha tem fogo que acende braseiro apagado. Ela empresta, pelo preço de sempre: um ano de serviço de alguém. Os ferreiros tiraram a sorte. Saiu o mais novo, que tem quinze anos.',
        opcoes: [
          { txt: 'Deixar o sorteio valer', ef: { melhoria: 1 }, res: 'O rapaz entra na cabana sem olhar para trás. O braseiro acende. Os ferreiros dão a você o melhor da bancada.',
            chefe: { vida: 3, atk: -1 }, eco: 'A Forja tem fogo, e ela tem um criado novo.' },
          { txt: 'Oferecer o seu ano no lugar', ef: { vidaMax: -4 }, res: 'A velha mede você com os olhos e aceita. "Cobro depois. Eu sempre cobro." O braseiro acende.',
            chefe: { resist: -2, atk: -1 }, eco: 'Você se endividou com ela de propósito.' },
          { txt: 'Recusar o empréstimo', ef: {}, res: 'Ninguém serve a ninguém. O braseiro fica frio.',
            depois: { em: 2, txt: 'A Névoa tomou três oficinas da Forja antes do amanhecer.', ef: { vida: -4 } }, chefe: { vida: 2 }, eco: 'A Forja ficou sem fogo por orgulho de um Arauto.' },
        ] },
    ],
    cavaleiro_verde: [
      { id: 'o_cinto_escondido', titulo: 'O Cinto Escondido', local: 'O posto da Guarda',
        texto: 'Um guarda achou na floresta um cinto verde que apara golpes. É do Cavaleiro, e pelo trato tudo o que se acha na floresta se devolve. O guarda esconde o cinto debaixo da túnica: tem três filhos e vai para as galerias amanhã. Ele pede que você não tenha visto.',
        opcoes: [
          { txt: 'Não ter visto', ef: { aliados: 1 }, res: 'O guarda aperta a sua mão com força demais. Amanhã ele desce com você.',
            chefe: { atk: 1, vida: 2 }, eco: 'Esconderam dele uma coisa achada. Outra vez.' },
          { txt: 'Fazer o guarda devolver', ef: {}, res: 'Ele deixa o cinto num toco, na beira da floresta, e desce às galerias sem nada.',
            depois: { em: 3, txt: 'O guarda morreu nas galerias, de um golpe que o cinto aparava.', ef: { vidaMax: -2 } }, chefe: { resist: -2 }, eco: 'Devolveram o que era dele, e custou um homem.' },
          { txt: 'Ficar você com o cinto', ef: { vidaMax: 3 }, res: 'O guarda não discute com um Arauto. O cinto serve em você como se fosse seu.',
            chefe: { atk: 1, resist: 1 }, eco: 'Você usa na cintura uma coisa que é dele.' },
        ] },
      { id: 'machado_na_parede', titulo: 'O Machado na Parede', local: 'O salão dos lenhadores',
        texto: 'No salão dos lenhadores está pendurado o machado do trato: o que deu o primeiro golpe. Corta sozinho quase, e não cega. Com ele, as escoras da Muralha ficam prontas em um dia, não em dez. O mestre lenhador estende o cabo a você: "Um Arauto pode autorizar."',
        opcoes: [
          { txt: 'Autorizar o uso', ef: { credito: 6 }, res: 'O machado canta na madeira. Em um dia a Muralha está escorada, e meia floresta no chão.',
            chefe: { vida: 4, atk: 1 }, eco: 'Usaram o machado dele para cortar o que é dele.' },
          { txt: 'Deixar na parede: dez dias de serrote', ef: {}, res: 'Os lenhadores resmungam e pegam os serrotes.',
            depois: { em: 3, txt: 'Em dez dias a Muralha cedeu duas vezes. Você estava debaixo de uma.', ef: { vida: -4 } }, chefe: { resist: -2 }, eco: 'O machado dele ficou na parede.' },
          { txt: 'Levar o machado de volta à floresta', ef: { vida: -2 }, res: 'Pesa mais do que parece e corta a sua mão no caminho. Você o crava num toco e deixa.',
            chefe: { vida: -4 }, eco: 'Alguém devolveu o machado.' },
        ] },
      { id: 'a_muda', titulo: 'A Muda de Carvalho', local: 'A clareira',
        texto: 'Uma velha planta mudas de carvalho às escondidas, no lugar exato em que a Guilda vai abrir o poço da nova escora. Sabe que não vai ver nenhuma crescer. O mestre de obras quer as mudas arrancadas hoje. A velha se deita em cima delas.',
        opcoes: [
          { txt: 'Tirar a velha dali', ef: { credito: 4 }, res: 'Ela não pesa nada. Não grita: só olha os homens arrancarem as mudas, uma por uma.',
            chefe: { vida: 3, atk: 1 }, eco: 'Arrancaram o que mal tinha nascido.' },
          { txt: 'Mandar abrir o poço em outro lugar', ef: { credito: -4 }, res: 'A Guilda cobra de você o atraso. A velha volta a cavar com as mãos.',
            depois: { em: 3, txt: 'O poço novo saiu torto. A escora ficou fraca e a galeria estalou em cima de você.', ef: { vida: -3 } }, chefe: { resist: -2, vida: -2 }, eco: 'Há carvalhos novos na clareira.' },
          { txt: 'Passar ao largo', ef: {}, res: 'Você ouve a discussão ficar para trás.',
            depois: { em: 1, txt: 'Abriram o poço com a velha ainda perto. Ela não saiu a tempo.', ef: { vidaMax: -2 } }, chefe: { vida: 3 }, eco: 'A velha das mudas não planta mais.' },
        ] },
      { id: 'o_ganho_do_dia', titulo: 'O Ganho do Dia', local: 'A casa do couteiro',
        texto: 'Na floresta vale um trato antigo: o hóspede entrega ao dono da casa tudo o que ganhou no dia. Um caçador faminto, hóspede do couteiro, entregou dois coelhos e escondeu o terceiro para a filha doente. O couteiro desconfia e pergunta a você, que viu a caçada, quantos foram.',
        opcoes: [
          { txt: 'Dizer que foram dois', ef: { aliados: 1 }, res: 'O couteiro aceita a palavra de um Arauto. O caçador vai atrás de você daqui em diante.',
            chefe: { atk: 1, resist: 1 }, eco: 'Você mentiu num trato de troca. Ele já viu isso antes.' },
          { txt: 'Dizer que foram três', ef: {}, res: 'O caçador põe o terceiro coelho na mesa. Sai de cabeça erguida e mãos vazias.',
            depois: { em: 2, txt: 'A filha do caçador passou a noite sem comer. Não passou a seguinte.', ef: { vidaMax: -2 } }, chefe: { resist: -2 }, eco: 'A verdade foi dita num trato de troca.' },
          { txt: 'Dar a sua comida no lugar do coelho', ef: { vida: -3 }, res: 'Você põe a sua ração na mesa e diz que o terceiro ganho do dia foi seu. O couteiro entende e não pergunta mais.',
            chefe: { vida: -3 }, eco: 'Um trato foi cumprido por quem não devia nada.' },
        ] },
      { id: 'a_cabeca', titulo: 'A Cabeça no Chão', local: 'A capela verde',
        texto: 'Os lenhadores acharam a cabeça dele, caída na relva, de olhos abertos. Dizem que ele a perde e volta para buscar. Querem queimá-la antes: sem cabeça, não há quem cobre os golpes devidos. A cabeça escuta tudo. Olha para você e não diz nada.',
        opcoes: [
          { txt: 'Ajudar a queimar', ef: { credito: 5 }, res: 'A cabeça arde verde e não fecha os olhos. Os lenhadores pagam e voltam a cortar, aliviados.',
            depois: { em: 2, txt: 'Ele voltou para buscar a cabeça. Trouxe a de um lenhador no lugar, enquanto a dele cresce.', ef: { vida: -3 } }, chefe: { atk: 2, vida: -3 }, eco: 'Você queimou a cabeça dele. Ela voltou.' },
          { txt: 'Deixar a cabeça onde ele possa achar', ef: { vida: -2 }, res: 'Os lenhadores não deixam barato. Você apanha, mas a cabeça fica no toco, virada para a trilha.',
            chefe: { resist: -2 }, eco: 'Alguém guardou a cabeça dele.' },
          { txt: 'Ir embora', ef: {}, res: 'Atrás de você, o fogo demora a pegar.',
            chefe: { vida: 3 }, eco: 'Tentaram queimar a cabeça dele e você viu.' },
        ] },
    ],
    koschei: [
      { id: 'a_lebre', titulo: 'A Lebre do Carvalho', local: 'O carvalho seco',
        texto: 'Debaixo do carvalho seco há um baú, e dele saiu uma lebre que ninguém consegue pegar: é uma das guardas da morte dele. Um caçador de Valderren, com os filhos passando fome, armou o laço. Se pegar a lebre, a família come. E Koschei saberá que alguém chegou perto, e de onde veio.',
        opcoes: [
          { txt: 'Ajudar a pegar a lebre', ef: { vida: 3 }, res: 'A lebre cai no laço. O caçador divide a carne com você. Do fundo dos salões vem um som de gaveta fechando.',
            depois: { em: 3, txt: 'Koschei mandou buscar a aldeia do caçador. Para compensar a lebre, disse.', ef: { vidaMax: -3 } }, chefe: { vida: -4, atk: 1 }, eco: 'Uma das guardas dele foi comida.' },
          { txt: 'Desarmar o laço e dar a sua comida', ef: { vida: -3 }, res: 'O caçador leva a sua ração para casa e xinga você de tolo: a lebre valia mais.',
            chefe: { resist: -1 }, eco: 'Alguém chegou perto e não tocou.' },
          { txt: 'Não se meter com a lebre nem com a fome', ef: {}, res: 'O caçador espera a noite toda. A lebre não volta.',
            depois: { em: 2, txt: 'O caçador tentou o baú, sem lebre. Não saiu de debaixo do carvalho.', ef: { vida: -2 } }, chefe: { vida: 3 }, eco: 'O baú continua fechado.' },
        ] },
      { id: 'o_cofre', titulo: 'O Cofre das Escoras', local: 'A sala do tesouro',
        texto: 'Entre os baús de Koschei, um com o selo da Guilda: o dinheiro das escoras do bairro pobre, que nunca chegou às escoras. Alguém da Guilda guardou aqui, onde ninguém procura. Dá para levar. Só que o que sai da sala dele, ele conta, e cobra de quem mora mais perto da porta.',
        opcoes: [
          { txt: 'Levar para você', ef: { credito: 9 }, res: 'Pesa bem. Atrás de você, uma voz seca diz um número, como quem anota.',
            depois: { em: 3, txt: 'Koschei cobrou a diferença do bairro pobre, que mora mais perto da porta.', ef: { vidaMax: -3 } }, chefe: { atk: 1, resist: 1 }, eco: 'Você roubou dele o que já era roubado.' },
          { txt: 'Levar e entregar ao bairro', ef: { vida: -2 }, res: 'Você sobe carregando e desce de mãos vazias. O bairro escora as casas com as próprias mãos.',
            depois: { em: 2, txt: 'Koschei cobrou a diferença de você.', ef: { vida: -3 } }, chefe: { resist: -2 }, eco: 'O dinheiro das escoras virou escora.' },
          { txt: 'Deixar no baú', ef: {}, res: 'Você fecha a tampa. O selo da Guilda brilha no escuro.',
            chefe: { vida: 3 }, eco: 'O tesouro dele está inteiro.' },
        ] },
      { id: 'a_prisioneira', titulo: 'A Prisioneira', local: 'A torre afundada',
        texto: 'Koschei mantém uma mulher presa há anos. Ela descobriu onde está o ovo, e conta a você se você pedir. Só que ele jurou: no dia em que o segredo sair da torre, a aldeia dela arde. Ela está cansada. "Pergunte. Eu respondo. Não me deixe escolher."',
        opcoes: [
          { txt: 'Perguntar onde está o ovo', ef: {}, res: 'Ela diz, baixinho, e chora de alívio por ter dito.',
            depois: { em: 2, txt: 'Você sente cheiro de fumaça subindo de longe. Era uma aldeia.', ef: { vidaMax: -3 } }, chefe: { vida: -6 }, eco: 'O segredo dele saiu da torre.' },
          { txt: 'Não perguntar e arrombar a porta', ef: { vida: -4, aliados: 1 }, res: 'A porta resiste e fere. Ela sai sem ter dito nada, e fica do seu lado.',
            chefe: { atk: 1, resist: -1 }, eco: 'Tiraram dele uma prisioneira sem tocar no segredo.' },
          { txt: 'Deixá-la onde está', ef: {}, res: 'Ela encosta a testa na grade. "Você é o terceiro que passa."',
            chefe: { vida: 3, resist: 1 }, eco: 'A prisioneira ainda guarda o segredo dele.' },
        ] },
      { id: 'o_acorrentado', titulo: 'O Acorrentado', local: 'O porão das correntes',
        texto: 'Num porão, um homem seco como couro, preso por doze correntes. Pede água: só três baldes. Diz que foi criado de Koschei e que sabe como ele morre. Dizem que, bebendo três baldes, ele quebra as doze correntes. Ninguém diz o que ele faz depois.',
        opcoes: [
          { txt: 'Dar os três baldes', ef: { vida: -2 }, res: 'No terceiro balde as correntes estouram. Ele agradece, diz uma frase sobre uma agulha e sai correndo para cima, não para baixo.',
            depois: { em: 2, txt: 'O acorrentado não era criado. Era sócio. Subiu a Valderren com sede de outras coisas.', ef: { vidaMax: -2 } }, chefe: { vida: -5, atk: 1 }, eco: 'Soltaram alguém que ele prendeu, e que sabe demais.' },
          { txt: 'Dar um balde só', ef: {}, res: 'Ele bebe devagar. Não quebra corrente nenhuma, mas para de tremer. Conta metade do que sabe.',
            chefe: { vida: -2 }, eco: 'Alguém deu de beber ao porão.' },
          { txt: 'Não dar água', ef: {}, res: 'Ele repete o pedido, igualzinho, até você sair do alcance da voz.',
            depois: { em: 3, txt: 'O pedido de água segue você pelos salões, de sala em sala.', ef: { vida: -2 } }, chefe: { vida: 3 }, eco: 'O acorrentado ainda tem sede.' },
        ] },
      { id: 'moedas_contadas', titulo: 'As Moedas Contadas', local: 'Uma casa de Valderren, afundada',
        texto: 'Um avarento de Valderren conta moedas numa casa que afundou até aqui. Não come, não dorme, não morre: conta. A filha desceu atrás dele e pede a você que tome as moedas, à força se preciso. "Sem elas ele morre de vez. É o que eu quero para ele."',
        opcoes: [
          { txt: 'Tomar as moedas', ef: { credito: 7 }, res: 'Ele não resiste: só conta mais devagar, até a mão ficar vazia. A filha fecha os olhos dele.',
            chefe: { vida: -3, atk: 1 }, eco: 'Tiraram de um homem aquilo que o prendia. Ele toma como ameaça.' },
          { txt: 'Tomar e entregar à filha', ef: { vida: -1 }, res: 'A filha recebe o saco sem contar. Diz que vai enterrar junto.',
            chefe: { resist: -1, vida: -2 }, eco: 'Um avarento descansou.' },
          { txt: 'Deixar o velho contar', ef: {}, res: 'A filha senta ao lado dele e começa a contar junto, em voz baixa.',
            depois: { em: 3, txt: 'A filha do avarento não subiu mais.', ef: { vida: -2 } }, chefe: { vida: 3 }, eco: 'Agora são dois contando.' },
        ] },
    ],
    arawn: [
      { id: 'o_caldeirao', titulo: 'O Caldeirão', local: 'A cozinha do salão',
        texto: 'O caldeirão de Arawn não cozinha a comida de um covarde. Um desertor da Guarda de Valderren, três dias sem comer, tenta e a carne fica crua. Ele fugiu da Muralha na noite em que ela cedeu, e deixou a patrulha. Pede que você ponha a carne por ele: para você, cozinha.',
        opcoes: [
          { txt: 'Pôr a carne por ele', ef: { aliados: 1 }, res: 'A carne cozinha na sua mão. Ele come chorando e depois segue você, sem que você peça.',
            chefe: { atk: 1 }, eco: 'Você enganou o caldeirão dele por um covarde.' },
          { txt: 'Mandá-lo voltar à Muralha', ef: {}, res: 'Ele vai, de barriga vazia. Olha para trás duas vezes.',
            depois: { em: 3, txt: 'O desertor voltou à Muralha e segurou a escora sozinho uma noite inteira. De manhã estava debaixo dela.', ef: { vida: -2 } }, chefe: { resist: -2 }, eco: 'Um covarde deixou de ser, por sua causa.' },
          { txt: 'Dividir a sua comida, crua mesmo', ef: { vida: -2 }, res: 'Vocês comem frio, sentados no chão do salão de um rei. O caldeirão fica vazio.',
            chefe: { vida: 2 }, eco: 'Comeram no salão dele sem usar o que é dele.' },
        ] },
      { id: 'o_cervo', titulo: 'O Cervo Abatido', local: 'A clareira da caça',
        texto: 'Os cães brancos derrubaram um cervo. Caçadores de Valderren chegaram antes do dono, espantaram a matilha e já esquartejam: é carne para o Celeiro, que está vazio. Pela lei daqui, tomar a presa de outro é ofensa grave. Os caçadores oferecem a você um quarto do cervo.',
        opcoes: [
          { txt: 'Aceitar o quarto', ef: { vida: 4 }, res: 'É a melhor carne que você já comeu. Os cães observam de longe, sentados, sem latir.',
            chefe: { atk: 1, resist: 1 }, eco: 'Você comeu da presa dele.' },
          { txt: 'Fazer devolver a carcaça', ef: { vida: -2 }, res: 'Os caçadores não devolvem de graça: há empurrão e faca. No fim largam o cervo e a matilha volta.',
            depois: { em: 2, txt: 'O Celeiro passou a semana vazio.', ef: { vida: -2 } }, chefe: { resist: -2 }, eco: 'Devolveram a presa dele.' },
          { txt: 'Não tocar em nada', ef: {}, res: 'Você contorna a clareira. Os caçadores carregam tudo, depressa.',
            depois: { em: 3, txt: 'A matilha seguiu o cheiro do cervo até o Celeiro.', ef: { vida: -3 } }, chefe: { vida: 3 }, eco: 'Tomaram a presa dele e você deixou.' },
        ] },
      { id: 'cao_na_armadilha', titulo: 'O Cão na Armadilha', local: 'A trilha de cima',
        texto: 'Um cão branco de orelhas vermelhas preso numa armadilha de ferro de Valderren, posta para Vultos. Tem a perna quebrada e não gane. O armadilheiro quer matá-lo: "Um a menos na matilha." Solto, o cão volta ao dono, e o dono vai saber de quem é o ferro.',
        opcoes: [
          { txt: 'Deixar o armadilheiro matar', ef: { credito: 3 }, res: 'É rápido. O armadilheiro divide com você o preço da pele.',
            depois: { em: 2, txt: 'A matilha achou o cão. Uivou a noite inteira embaixo do bairro de vocês.', ef: { vida: -3 } }, chefe: { atk: 2 }, eco: 'Mataram um dos cães dele.' },
          { txt: 'Abrir a armadilha', ef: { vida: -2 }, res: 'O cão morde enquanto você abre o ferro. Depois lambe o mesmo lugar e vai embora mancando.',
            chefe: { resist: -2, vida: -2 }, eco: 'Um cão dele voltou para casa ferido, e solto.' },
          { txt: 'Seguir', ef: {}, res: 'O cão acompanha você com os olhos até a curva.',
            chefe: { vida: 3 }, eco: 'Um cão dele ficou no ferro.' },
        ] },
      { id: 'o_segundo_golpe', titulo: 'O Segundo Golpe', local: 'O vau',
        texto: 'No vau, um senhor de armadura rachada, ferido de morte. É inimigo antigo de Arawn. Pede a você o golpe de misericórdia. Um criado dele, escondido, avisa baixinho: é truque. O primeiro golpe o derrubou; o segundo o levanta, inteiro. Ele paga em ouro, vivo ou morto.',
        opcoes: [
          { txt: 'Dar o segundo golpe', ef: { credito: 8 }, res: 'A armadura se fecha sozinha. Ele levanta, agradece com um saco de ouro e monta. O criado some.',
            chefe: { vida: 5, atk: 1 }, eco: 'Você levantou o inimigo dele.' },
          { txt: 'Recusar e esperar com ele', ef: { vida: -2 }, res: 'Ele xinga, promete, ameaça e por fim cala. Demora a noite toda. Você fica até o fim.',
            chefe: { resist: -3 }, eco: 'Você não deu o segundo golpe. Um amigo dele fez o mesmo, há muito tempo.' },
          { txt: 'Deixá-lo no vau', ef: {}, res: 'Ele chama você de covarde até a voz acabar.',
            depois: { em: 2, txt: 'Outro passou pelo vau e teve pena.', ef: { vida: -2 } }, chefe: { vida: 3 }, eco: 'O inimigo dele ficou no vau, à espera de um tolo.' },
        ] },
      { id: 'o_banquete', titulo: 'O Banquete', local: 'O salão de festa',
        texto: 'A mesa de Arawn está posta e não acaba. Quem come dela fica um ano. Um menino de Valderren, que desceu atrás do cachorro, já comeu um pedaço de pão e não lembra mais o nome da mãe. O mordomo é cortês: o menino pode sair, se alguém comer no lugar dele.',
        opcoes: [
          { txt: 'Comer no lugar do menino', ef: { vidaMax: -4, vida: 4 }, res: 'É a melhor comida do mundo. O menino sobe a escada correndo. Você sai, mas uma parte sua fica sentada à mesa.',
            chefe: { resist: -3 }, eco: 'Você comeu à mesa dele por outro.' },
          { txt: 'Tirar o menino à força', ef: { vida: -3 }, res: 'O mordomo não impede. Os cães, sim. O menino sai, mas não lembra de você nem da mãe.',
            depois: { em: 2, txt: 'A mãe recebeu o menino de volta. Ele a chama de senhora.', ef: { vida: -2 } }, chefe: { atk: 1 }, eco: 'Levaram um hóspede dele sem pagar a conta.' },
          { txt: 'Deixar o menino à mesa', ef: { oleo: 3 }, res: 'O mordomo enche a sua lanterna por cortesia. O menino pede mais pão.',
            depois: { em: 3, txt: 'O cachorro do menino ainda espera na boca da escada.', ef: { vidaMax: -2 } }, chefe: { vida: 3 }, eco: 'Há um menino de Valderren à mesa dele.' },
        ] },
    ],
    rei_cinza: [
      { id: 'vulto_conhecido', titulo: 'O Vulto que Você Conhece', local: 'A escada do trono',
        texto: 'Um Vulto guarda a escada. Tem o rosto de alguém seu, alguém que sumiu no inverno passado. Ainda vira a cabeça quando você diz o nome. Não ataca. Também não sai da frente. A Névoa em volta dele espera, com paciência, para ver o que você faz.',
        opcoes: [
          { txt: 'Abrir caminho pela lâmina', ef: { vidaMax: -3 }, res: 'É rápido. Ele não levanta as mãos. No último instante, diz o seu nome.',
            chefe: { vida: -4 }, eco: 'Você matou um dos seus para chegar até ele.' },
          { txt: 'Ficar e falar até ele lembrar', ef: { vida: -4, aliados: 1 }, res: 'Leva horas, e a Névoa cobra cada uma. No fim ele lembra, sai da frente e desce com você.',
            chefe: { resist: -2, atk: 1 }, eco: 'Você tirou um Vulto dele, com conversa.' },
          { txt: 'Dar a volta pelo escuro', ef: { oleo: -3 }, res: 'Você contorna, gastando luz. Ele acompanha você com o rosto até onde o pescoço deixa.',
            depois: { em: 2, txt: 'O Vulto de rosto conhecido desceu a escada atrás de você, devagar, sem esconder os passos.', ef: { vida: -3 } }, chefe: { vida: 3 }, eco: 'Você deixou um dos seus de guarda para ele.' },
        ] },
      { id: 'coroa_no_chao', titulo: 'A Coroa no Chão', local: 'A antecâmara',
        texto: 'No chão da antecâmara, uma coroa de cinza, igual à dele, menor. Os Vultos em volta estão de joelhos, virados para ela. Quem a põe manda neles enquanto a usar. E a Névoa aprende o nome de quem a pôs, para sempre. Ninguém a deixou ali por descuido.',
        opcoes: [
          { txt: 'Pôr a coroa', ef: { aliados: 2 }, res: 'Os Vultos levantam e esperam ordens. Você sente a Névoa repetir o seu nome, devagar, acertando a pronúncia.',
            depois: { em: 1, txt: 'A Névoa agora sabe o seu nome. Chama você por ele quando você fecha os olhos.', ef: { vidaMax: -4 } }, chefe: { resist: 2 }, eco: 'Você usou a coroa dele. Ele ri: é assim que começa.' },
          { txt: 'Pisar na coroa', ef: { vida: -3 }, res: 'A cinza estoura quente. Os Vultos de joelhos caem para a frente, e alguns não levantam mais.',
            chefe: { vida: -4, atk: 1 }, eco: 'Você quebrou uma coroa dele.' },
          { txt: 'Deixar onde está', ef: {}, res: 'Você passa entre os Vultos ajoelhados. Nenhum olha para você.',
            depois: { em: 2, txt: 'Outro Arauto desceu depois de você. Esse pôs a coroa.', ef: { vida: -3 } }, chefe: { vida: 3 }, eco: 'A coroa ainda espera uma cabeça.' },
        ] },
      { id: 'guarda_que_ficou', titulo: 'O Guarda que Ficou', local: 'O braseiro pequeno',
        texto: 'Um Sentinela da Guarda mantém aceso, sozinho, um braseiro pequeno ao pé do trono. Está aqui há meses. Não dorme: se dormir, apaga. Pede rendição: que alguém fique no lugar uma noite, só uma. Se você ficar, perde a hora de enfrentar o Rei descansado. Se ninguém ficar, hoje ele dorme.',
        opcoes: [
          { txt: 'Ficar a noite no lugar dele', ef: { vida: -4, oleo: 3 }, res: 'Você alimenta o fogo até de manhã. O Sentinela dorme no chão, de boca aberta, como criança.',
            chefe: { resist: -2, vida: -3 }, eco: 'O braseiro ao pé do trono passou mais uma noite aceso.' },
          { txt: 'Levar o Sentinela com você', ef: { aliados: 1 }, res: 'Ele larga o fole e pega a lança. Atrás de vocês, o braseiro encolhe.',
            depois: { em: 2, txt: 'O braseiro pequeno apagou. Era o último antes do trono.', ef: { vida: -3 } }, chefe: { atk: 1 }, eco: 'Você apagou um fogo para ganhar uma lança.' },
          { txt: 'Seguir: você tem um rei para enfrentar', ef: {}, res: 'O Sentinela assente. Não pede duas vezes.',
            depois: { em: 2, txt: 'O Sentinela dormiu.', ef: { vidaMax: -2 } }, chefe: { vida: 4 }, eco: 'Um guarda pediu uma noite e não teve.' },
        ] },
      { id: 'voz_na_nevoa', titulo: 'A Voz na Névoa', local: 'O corredor sem paredes',
        texto: 'A Névoa fala, com a voz de quem você mais quer ouvir. Oferece mostrar onde está cada pessoa que você perdeu, viva ou não. Em troca, uma lembrança: uma só, à sua escolha, que você nunca mais vai ter. Ela não mente. É o que a torna pior.',
        opcoes: [
          { txt: 'Dar uma lembrança e ver', ef: { remover: 1, vida: 3 }, res: 'Você vê todos, cada um onde está. Depois tenta lembrar o que deu em troca, e não há mais o que lembrar.',
            chefe: { resist: 1, vida: -2 }, eco: 'Você fez negócio com a Névoa dele.' },
          { txt: 'Recusar e tapar os ouvidos', ef: { vida: -3 }, res: 'A voz continua, por dentro. Você atravessa o corredor contando os passos em voz alta.',
            chefe: { resist: -2 }, eco: 'Você não quis ouvir. Poucos conseguem.' },
          { txt: 'Ouvir sem responder', ef: {}, res: 'Você escuta a voz querida dizer coisas que ela nunca disse. Não aceita nem recusa.',
            depois: { em: 1, txt: 'A voz ficou com você. Fala nas horas em que a lanterna treme.', ef: { vidaMax: -2 } }, chefe: { vida: 3 }, eco: 'Você ouviu demais.' },
        ] },
      { id: 'escada_de_volta', titulo: 'A Escada de Volta', local: 'O poço de fuga',
        texto: 'Trinta moradores de Valderren acharam uma saída pela Forração: um poço que dá fora das muralhas. Falta luz para a travessia, e a única é a sua lanterna. Sem ela, você enfrenta o Rei quase no escuro. Com ela, trinta pessoas saem da cidade. E a cidade fica com trinta a menos para segurar os braseiros.',
        opcoes: [
          { txt: 'Dar a lanterna', ef: { oleo: -6 }, res: 'Eles passam por você em fila, de mãos dadas. Uma velha devolve a lanterna no fim, com um dedo de óleo.',
            chefe: { resist: -2, atk: 1 }, eco: 'Trinta saíram do alcance dele.' },
          { txt: 'Guiar você mesmo e voltar', ef: { vida: -3, oleo: -3 }, res: 'Você vai e volta, com a luz na mão. Custa horas e fôlego. Os trinta saem.',
            chefe: { resist: -2, vida: 2 }, eco: 'Você se atrasou por trinta estranhos. Ele usou o tempo.' },
          { txt: 'Negar: a cidade precisa deles', ef: { aliados: 1 }, res: 'Eles voltam, de cabeça baixa. Um rapaz, envergonhado de ter fugido, pede para descer com você.',
            depois: { em: 2, txt: 'Dos trinta que voltaram, a Névoa já levou seis.', ef: { vidaMax: -3 } }, chefe: { vida: 3 }, eco: 'Você fechou uma saída.' },
        ] },
    ],
  };
  for (const k in MAIS_DILEMAS) DILEMAS[k].push(...MAIS_DILEMAS[k]);
  const efTxt = ef => { if (ef.sorte) return `Sorte: ${efTxt(ef.sorte.ok) || 'nada'} · Azar: ${efTxt(ef.sorte.mal) || 'nada'}`; const t = [], s = n => (n > 0 ? '+' : '−') + Math.abs(n);
    if (ef.vida) t.push(`${s(ef.vida)} Vida`); if (ef.vidaMax) t.push(`${s(ef.vidaMax)} Vida máxima`); if (ef.credito) t.push(`${s(ef.credito)} Crédito`); if (ef.oleo) t.push(`${s(ef.oleo)} Óleo`);
    if (ef.aliados) t.push(`${s(ef.aliados)} Aliado`); if (ef.melhoria) t.push('+1 melhoria'); if (ef.esp || ef.bau) t.push('+1 Espólio'); if (ef.rara) t.push('+1 carta rara'); if (ef.carta) t.push('+1 carta'); if (ef.remover) t.push('tira 1 carta');
    return t.join(', '); };
  const chefeTxt = m => { const t = [], s = n => (n > 0 ? '+' : '−') + Math.abs(n); if (m.vida) t.push(`Vida ${s(m.vida)}`); if (m.atk) t.push(`Ataque ${s(m.atk)}`); if (m.resist) t.push(`Resistência na Audiência ${s(m.resist)}`); return t.join(', '); };
  const dilEstado = R => (R.dil = R.dil || { n: {}, passos: 0, pend: [], chefe: {}, ecos: {}, feitos: [] });
  // o próximo dilema do guardião desta Profundeza (cada Profundeza conta 2)
  // 2 dilemas por Profundeza, SORTEADOS a cada partida entre os do guardião dela (sem repetir na mesma Profundeza)
  // ---------- A HISTÓRIA DE CADA ANDAR (LORE.md, "A história de cada andar") ----------
  // Pedido do autor (04/12/2026): variação na abertura da Descida e nos eventos comuns, tudo combinando com o guardião
  // da área, e contando o que está acontecendo em cada andar. Cada partida sorteia 1 abertura da Descida (de 4),
  // 1 abertura do andar (de 3 por guardião) e os eventos comuns do andar (5 por guardião, sem repetir).
  // Os efeitos dos eventos comuns repetem os dos 6 eventos antigos (EVENTOS), para a dificuldade não mudar.
  const ABERTURAS = [
    LORE_ABERTURA,
    'Os velhos de Valderren dizem que a cidade tem duas metades: a que se vê e a que a sustenta. A de baixo é a Forração: uma galeria para cada rua, com o mesmo nome. Foi lá no fundo que o Rei-Cinza pôs o trono. A Névoa é a maldade dele subindo pelos poços. Só a luz a segura: os braseiros dos pilares e a lanterna de quem desce. Esta noite mais um braseiro apagou. Você é Arauto, e a lanterna é sua.',
    'Ontem a Névoa chegou a uma rua que nunca tinha visto Névoa. De manhã faltava gente e sobravam Vultos. Ela sobe da Forração, o avesso de pedra que sustenta Valderren, e vem do trono que o Rei-Cinza pôs lá no fundo. Os braseiros antigos a seguravam. Estão se apagando um por um, e cada um apagou por um motivo que a cidade prefere não lembrar. Você é Arauto. Desce para chegar ao trono antes que ela chegue à Praça.',
    'A Guilda entrega a cada Arauto uma lanterna, um frasco de óleo e nenhuma explicação. O resto se aprende descendo: que debaixo de cada rua de Valderren há uma galeria com o mesmo nome, que juntas elas se chamam Forração, e que no fundo o Rei-Cinza espera sentado. A Névoa é a maldade dele subindo. Onde ela passa, a pedra muda de lugar e quem perde a esperança vira Vulto. A luz a segura. A sua é pequena.',
  ];
  const T1 = (a, b, c) => [{ ...a, ef: { oleo: 4 } }, { ...b, ef: { melhoria: 1 } }, { ...c, ef: { vida: 3 } }];
  const T2 = (a, b) => [{ ...a, ef: { remover: 1 } }, { ...b, ef: { vida: -2, credito: 3 } }];
  const T3 = (a, b) => [{ ...a, ef: { carta: 1 } }, { ...b, ef: { credito: 4 } }];
  const T4 = (a, b) => [{ ...a, ef: { vida: -3, rara: 1 } }, { ...b, ef: {} }];
  const T5 = (a, b) => [{ ...a, ef: { credito: -3, vida: 5 } }, { ...b, ef: { bau: 1, vida: -1 } }];
  const T6 = (a, b) => [{ ...a, ef: { remover: 1, credito: 2 } }, { ...b, ef: {} }];
  const ANDAR = {
    carpideira: {
      aberturas: [
        'Sob o Celeiro, uma escada esquecida desce para as criptas. Há três noites o choro lá de baixo não para, e o trigo de cima amanhece coberto de cinza. Foi aqui que cedeu a primeira galeria, com os pedreiros dentro. A Guilda mandou aterrar e proibiu o luto. Alguém, lá embaixo, está de luto por todos.',
        'As criptas ficam debaixo do Celeiro, e o braseiro delas apagou no dia em que a Guilda proibiu velar os soterrados. Desde então os Vultos sobem por aqui toda noite, e sobem chorando. Os guardas do Celeiro tapam os ouvidos com cera. Você acende a lanterna e desce sem cera nenhuma.',
        'Ninguém em Valderren diz o nome dos pedreiros que ficaram debaixo da galeria aterrada. Dá azar, dizem. Lá embaixo alguém diz todos, toda noite, e a cada nome um Vulto se levanta. A escada começa atrás dos sacos de trigo. O choro mostra o caminho.',
      ],
      fecho: 'O braseiro sob o Celeiro volta a arder, sozinho. Esta noite ninguém sobe chorando por aqui.',
      comuns: [
        { id: 'as_marmitas', titulo: 'As Marmitas', local: 'A boca da galeria aterrada', texto: 'Na boca da galeria aterrada, onze marmitas em fila, ainda fechadas. As famílias trouxeram no dia do desabamento e ninguém teve coragem de levar de volta. Ao lado, a lamparina de azeite do turno, cheia, e a caixa de ferramentas do mestre.',
          opcoes: T1({ txt: 'Esvaziar a lamparina na sua lanterna', res: 'O azeite é velho e queima com cheiro de casa. Onze famílias o encheram para outra pessoa.' }, { txt: 'Levar a ferramenta do mestre', res: 'O cabo está gasto no lugar exato de uma mão. Serve na sua.' }, { txt: 'Sentar e descansar ao lado delas', res: 'Você não abre nenhuma. Descansa como quem faz companhia.' }) },
        { id: 'o_edital', titulo: 'O Edital', local: 'A parede do corredor', texto: 'Pregado na pedra, o edital da Guilda: "Fica proibido o luto público pelos acidentes da Forração, para que o medo não se espalhe." Embaixo, a mesma mão que chora nas criptas riscou com a unha um traço por noite. São muitos traços. Ler até o fim dá vontade de largar alguma coisa no chão.',
          opcoes: T2({ txt: 'Deixar aqui algo que você carrega', res: 'Você pousa no chão o que pesava. Um traço a mais aparece na pedra, e não foi você quem riscou.' }, { txt: 'Arrancar o edital: o selo é de prata', res: 'O papel corta como lâmina. O selo vale três moedas. O choro, lá embaixo, para um instante para ouvir.' }) },
        { id: 'carpideiras_dispensadas', titulo: 'As Carpideiras Dispensadas', local: 'A sala das mortalhas', texto: 'Um livro de pagamentos da Guilda, aberto numa página antiga: "Carpideiras, para onze enterros: dispensadas. Não haverá enterros." Diz a lenda que, quando ninguém chora um morto, a Carpideira das criptas chora por ele. Eram onze sem ninguém. Ela não parou mais. Na gaveta ficaram os cantos de velório copiados à mão e a paga que as mulheres nunca vieram buscar.',
          opcoes: T3({ txt: 'Ler os cantos de velório', res: 'A letra é firme no começo e treme no fim. Você aprende uma coisa que elas sabiam.' }, { txt: 'Levar a paga', res: 'Quatro moedas, contadas para onze enterros. Pesam mais do que deviam.' }) },
        { id: 'onze_pedras', titulo: 'As Onze Pedras', local: 'O aterro', texto: 'Alguém empilhou onze pedras pequenas sobre o aterro, uma para cada pedreiro, já que lápide a Guilda não deixou. Debaixo de cada uma há uma oferenda: uma moeda, um botão, um dente de leite. As pedras estão mornas. Aqui o choro quase não chega.',
          opcoes: T5({ txt: 'Deixar 3 moedas e montar mais uma pilha', res: 'Você monta a décima segunda, para quem ninguém contou. Pela primeira vez desde a escada, o peito afrouxa.' }, { txt: 'Levar as oferendas', res: 'As pedras esfriam uma por uma enquanto você enche a bolsa. A última queima a sua mão.' }) },
        { id: 'porta_por_dentro', titulo: 'A Porta por Dentro', local: 'A galeria que cedeu', texto: 'A porta da galeria que cedeu tem marcas de unha do lado de dentro, e uma frase riscada a prego: "Não foi o teto. Foi a porta." Quem escreveu sabia de alguma coisa que a Guilda não pôs no relatório. Pela fresta sai um frio que tem voz. Ele oferece contar o resto.',
          opcoes: T4({ txt: 'Encostar o ouvido na fresta', res: 'O frio entra pelo ouvido e sai pelo nariz, em sangue. Você fica sabendo como onze homens gastaram a última hora, e o que um deles inventou nela.' }, { txt: 'Seguir sem ouvir', res: 'Há coisas que um Arauto não precisa saber para fazer o serviço. Você repete isso até a curva.' }) },
      ] },
    senhora_meio_dia: {
      aberturas: [
        'Debaixo dos campos de trigo a pedra é quente, como se o sol atravessasse a terra. A Guilda manda ceifar ao meio-dia, a hora em que ninguém devia estar no campo, porque o trigo paga as escoras. Os ceifeiros têm caído no sulco. Os que se levantam contam de uma mulher de branco que faz uma pergunta.',
        'O braseiro dos campos apagou num meio-dia de colheita, e ninguém reparou: estava claro demais. Desde então a Névoa sobe por ali na hora mais quente, branca feito poeira de trigo. Dentro dela anda uma mulher que não faz sombra. Você desce pela cisterna seca, com a lanterna acesa em pleno dia.',
        'Havia um sino que mandava parar a ceifa ao meio-dia. A Guilda travou o sino. Agora quem manda parar é outra, e quem ela para não volta a andar. As galerias sob os campos estão cheias de foices largadas e de chapéus sem dono. Lá de cima vem a voz do capataz, contando fileiras.',
      ],
      fecho: 'Lá em cima, o sino do meio-dia toca pela primeira vez em anos. O campo inteiro larga a foice e procura sombra.',
      comuns: [
        { id: 'merenda_no_sulco', titulo: 'A Merenda no Sulco', local: 'A galeria dos ceifeiros', texto: 'Num nicho fresco, a merenda de uma turma inteira: pão, uma bilha de água, a almotolia de azeite e uma pedra de amolar das boas. Ninguém veio buscar. Pelas sombras riscadas no chão, largaram tudo ao meio-dia em ponto.',
          opcoes: T1({ txt: 'Levar o azeite', res: 'Serve na lanterna. Quem o trouxe não vai temperar mais nada.' }, { txt: 'Levar a pedra de amolar', res: 'Com ela, uma coisa sua passa a cortar como foice nova.' }, { txt: 'Comer o pão e beber a água', res: 'O pão ainda está macio. Faz pouco tempo, então.' }) },
        { id: 'cunha_da_guilda', titulo: 'A Cunha da Guilda', local: 'O pé da torre', texto: 'No pé da torre do sino, um caixote de cunhas de ferro com o selo da Guilda e a ordem escrita: "Travar o sino do meio-dia até o fim da colheita. Quem parar não recebe." Sobrou uma cunha. Serve para travar muita coisa: um sino, uma porta, uma lembrança.',
          opcoes: T6({ txt: 'Travar aqui algo seu e deixar', res: 'Você calça a cunha e larga o que não queria mais carregar. Debaixo do caixote, duas moedas de quem fez o mesmo.' }, { txt: 'Não tocar no ferro da Guilda', res: 'É o selo que você traz no peito. Você fecha a capa por cima dele e segue.' }) },
        { id: 'contas_do_capataz', titulo: 'As Contas do Capataz', local: 'O barracão', texto: 'O caderno do capataz, esquecido no barracão. Fileiras ceifadas, ceifeiros caídos, e uma coluna que ele chama de "perguntados". Em cada linha, a pergunta que a mulher de branco fez e o que o ceifeiro respondeu. Os que disseram a verdade têm um risco ao lado. Os outros têm um borrão. Entre as folhas, o dinheiro das pagas que ele não entregou.',
          opcoes: T3({ txt: 'Estudar as perguntas', res: 'Ela pergunta sempre a mesma coisa com palavras diferentes. Você aprende a ouvir a pergunta que está por trás.' }, { txt: 'Levar as pagas retidas', res: 'Quatro moedas de quem caiu antes de receber. O caderno você deixa.' }) },
        { id: 'sombra_do_carvalho', titulo: 'A Sombra do Carvalho', local: 'O único carvalho', texto: 'No meio do campo sobrou um carvalho, e debaixo dele a única sombra do meio-dia. Os ceifeiros deixam moedas nas raízes para que ela não acabe. Dizem que a mulher de branco não entra ali: foi ela quem ensinou os antigos a parar à sombra nessa hora, quando o sino ainda tocava por respeito a ela.',
          opcoes: T5({ txt: 'Deixar 3 moedas e descansar à sombra', res: 'O calor fica do lado de fora da copa. Você dorme sem sonho, o que aqui embaixo é raro.' }, { txt: 'Levar o que há nas raízes', res: 'Quando você se levanta, a sombra encolheu um palmo. O sol acha a sua nuca.' }) },
        { id: 'chapeu_de_palha', titulo: 'O Chapéu de Palha', local: 'O sulco do meio', texto: 'Um chapéu de palha no sulco, e debaixo dele ninguém. Na fita, bordado, o nome de uma ceifeira e o ano em que o sino foi travado. Foi a primeira a cair. Quem põe o chapéu ouve a pergunta que ela ouviu, e precisa pagar a resposta com alguma coisa.',
          opcoes: T2({ txt: 'Pôr o chapéu e responder', res: '"Quem mandou ceifar ao meio-dia?" Você responde, e a resposta custa: uma coisa que você sabia deixa de ser sua.' }, { txt: 'Correr para a sombra com o chapéu na mão', res: 'O sol pega você no caminho. Na fita estavam costuradas três moedas, a paga de um dia.' }) },
      ] },
    barqueiro: {
      aberturas: [
        'O rio subterrâneo não corre com água, e sim com cinza morna. O Barqueiro sempre levou os mortos de Valderren, um por moeda, e nunca passou disso. Desde que a Névoa o tomou, ele vem buscar também os vivos que já quase não têm esperança. O barco tem saído cheio.',
        'No cais de cinza há uma fila, e nem todos nela estão mortos. Há gente de Valderren que desceu por conta própria, cansada de esperar a Névoa chegar à sua rua. O Barqueiro não tem rosto e não recusa quem paga. Lá em cima, as casas dessa gente ficaram de porta aberta.',
        'Dizem que o rio era de água quando os braseiros ardiam todos. Agora corre cinza morna, e os barcos que passam levam rostos que você conheceu. Em Valderren voltou o costume antigo de enterrar os mortos com uma moeda na boca. A Guilda cobra imposto sobre a moeda.',
      ],
      fecho: 'O farol do cais volta a arder. Na margem, os vivos que esperavam o barco se olham, e começam a subir.',
      comuns: [
        { id: 'rol_do_cais', titulo: 'O Rol do Cais', local: 'A casa do cais', texto: 'O rol de passageiros do Barqueiro, pendurado num prego. Antes só tinha mortos. As páginas novas têm outra tinta e outra coluna: "vivos, sem esperança". Ao lado de cada nome, a rua. São as ruas em que o braseiro apagou. Na gaveta, as moedas de quem pagou e ainda não embarcou.',
          opcoes: T3({ txt: 'Ler os nomes e de onde vieram', res: 'Cada nome é a história de como alguém desistiu. De uma delas você tira o contrário.' }, { txt: 'Levar as moedas da gaveta', res: 'Quatro pessoas ficam sem travessia. Talvez seja um favor.' }) },
        { id: 'fogueira_da_margem', titulo: 'A Fogueira da Margem', local: 'A margem dos vivos', texto: 'Os que esperam o barco acenderam uma fogueira pequena e dividem o que trouxeram. Ninguém pergunta por que o outro desceu. Passam um chapéu: é para pagar a travessia de quem veio sem moeda. Ou a subida de volta de alguém que mude de ideia.',
          opcoes: T5({ txt: 'Pôr 3 moedas no chapéu e sentar ao fogo', res: 'Uma mulher divide o pão com você e conta da filha. Quando você se levanta, ela está amarrando as sandálias para subir.' }, { txt: 'Levar o chapéu no escuro', res: 'Ninguém corre atrás. Só olham, e é pior.' }) },
        { id: 'remo_partido', titulo: 'O Remo Partido', local: 'O barco encalhado', texto: 'Um barco velho do Barqueiro, encalhado na cinza, com o remo partido. No banco, as coisas que os passageiros largaram para caber: retratos, chaves de casa, um sapato de criança. O rio aceita mais uma. Quem larga sai mais leve. Quem mexe na pilha afunda até o joelho na cinza quente.',
          opcoes: T2({ txt: 'Largar algo seu no banco', res: 'Você pousa o que não quer levar para a outra margem. O barco range, como quem agradece o peso.' }, { txt: 'Revirar a pilha', res: 'A cinza queima até o joelho. Entre as chaves havia três moedas de travessia que ninguém usou.' }) },
        { id: 'farol_do_cais', titulo: 'O Farol do Cais', local: 'A ponta do cais', texto: 'Na ponta do cais, o farol que mostrava ao Barqueiro onde parar. Era um dos braseiros de Valderren. Apagou quando a cidade deixou de descer para se despedir dos seus mortos. Ainda tem azeite no fundo, uma lente inteira e um banco de pedra que guarda o calor.',
          opcoes: T1({ txt: 'Levar o azeite do fundo', res: 'É pouco para um farol e muito para uma lanterna.' }, { txt: 'Desmontar a lente', res: 'Presa numa coisa sua, ela junta a luz num ponto só.' }, { txt: 'Sentar no banco morno', res: 'Daqui as famílias acenavam. O calor da pedra ainda é o delas.' }) },
        { id: 'pedagio_adiantado', titulo: 'O Pedágio Adiantado', local: 'O barco, de passagem', texto: 'O barco passa rente à margem e para diante de você, sem que ninguém reme. A figura na popa estende a mão. Não cobra moeda: cobra adiantado, em sangue, e em troca entrega uma coisa que só tem quem já atravessou todos. É a oferta que ele faz a quem ainda tem esperança de sobra.',
          opcoes: T4({ txt: 'Pagar adiantado', res: 'A mão dele é fria e seca como cinza. Você sangra o combinado. Ele deixa no cais o que prometeu e segue, sem pressa.' }, { txt: 'Recusar a mão', res: 'Ele espera o tempo de três respirações e rema. Não insiste. Tem certeza de que vocês se veem de novo.' }) },
      ] },
    baba_yaga: {
      aberturas: [
        'Debaixo da Forja as raízes descem do teto, e entre elas anda uma cabana sobre pés de galinha. A velha que mora nela deu a Valderren o fogo que nunca apaga, o da Forja, em troca de três tarefas. A Guilda ficou com o fogo e esqueceu as tarefas. A velha não esquece nada.',
        'Os ferreiros de Valderren sabem de onde veio o fogo da Forja e não gostam de falar nisso. Há sete anos um aprendiz desce todo outono e não volta: é o juro da dívida, dizem os mestres, baixinho. A cerca da velha é feita de osso, e tem crescido. Você passa por baixo da Forja, onde o chão ainda é quente, e desce.',
        'A cabana gira para olhar quem chega. Antes da Névoa, a velha era dura e justa: dava a tarefa, e a quem cumpria dava o que tinha vindo buscar. A Névoa tirou dela a segunda parte. Agora ela só dá a tarefa. Lá em cima, o braseiro da Forja apagou no dia em que a Guilda riscou a dívida do livro.',
      ],
      fecho: 'O braseiro sob a Forja acende de novo, com o fogo antigo. Na cerca da velha, as caveiras fecham os olhos.',
      comuns: [
        { id: 'fogao_da_cabana', titulo: 'O Fogão da Cabana', local: 'A cozinha', texto: 'A velha saiu no pilão, e a cabana deixou você entrar: gosta de visita educada. No fogão arde o mesmo fogo da Forja, só que mais antigo. Há um pote de banha para lamparina, uma agulha de osso que costura qualquer coisa e um prato de sopa posto para alguém.',
          opcoes: T1({ txt: 'Encher a lanterna com a banha', res: 'Arde sem fumaça. A cabana estala, satisfeita: você pediu licença ao entrar.' }, { txt: 'Levar a agulha de osso', res: 'A velha vai dar pela falta. Por enquanto, ela remenda melhor que qualquer ferreiro.' }, { txt: 'Tomar a sopa', res: 'Era para o aprendiz, que não vem mais comer. Está quente e é boa.' }) },
        { id: 'trato_do_fogo', titulo: 'O Trato do Fogo', local: 'O baú da velha', texto: 'O trato original, em casca de bétula: o fogo que não apaga em troca de três tarefas. "Varrer o meu quintal, separar o meu grão, e me dizer a verdade uma vez." Assinam a velha, com a unha, e o primeiro mestre da Guilda, com o selo. As duas primeiras a Guilda não fez por preguiça. A terceira, por princípio.',
          opcoes: T3({ txt: 'Ler as letras miúdas', res: 'A velha escreve trato como quem tece: sem ponta solta. Você aprende um nó.' }, { txt: 'Arrancar o selo de prata', res: 'O selo sai. A assinatura da velha, feita a unha, fica.' }) },
        { id: 'lanternas_da_cerca', titulo: 'As Lanternas da Cerca', local: 'A cerca de ossos', texto: 'As caveiras da cerca têm fogo nos olhos e viram para acompanhar você. Cada uma foi de alguém que veio pedir e não cumpriu. Uma estaca tem só um gancho: ali a velha aceita outras coisas, em penhor. A quem deixa algo de bom grado, ela paga. É o que sobrou do tempo em que era justa.',
          opcoes: T6({ txt: 'Pendurar algo seu no gancho', res: 'As caveiras piscam. A velha paga adiantado: as duas moedas já estão no seu bolso, e você não viu de onde vieram.' }, { txt: 'Passar sem dever nada', res: 'As caveiras acompanham você até a curva. Sem dever nada, você é o primeiro em muito tempo.' }) },
        { id: 'gato_da_velha', titulo: 'O Gato da Velha', local: 'A soleira', texto: 'Um gato preto do tamanho de um cão barra a soleira. Os contos dizem que quem o trata bem sai vivo da cabana. Ele olha para a sua bolsa e depois para a despensa atrás de si, onde a velha guarda o que tomou dos que não cumpriram.',
          opcoes: T5({ txt: 'Dar a ele comida boa, que custa 3 moedas', res: 'Ele come, ronrona e lambe os seus arranhões com uma língua de lixa. Saram.' }, { txt: 'Passar por cima dele até a despensa', res: 'Você pega o que quis. Ele deixa quatro riscos na sua perna, para a velha saber quem foi.' }) },
        { id: 'volta_no_pilao', titulo: 'A Volta no Pilão', local: 'O terreiro', texto: 'O pilão da velha está parado no terreiro, com a vassoura que apaga o rastro. Sobe sozinho se alguém entra. Os ferreiros contam que lá do alto se vê a Forração inteira, e que a subida cobra em sangue pelo nariz. A velha via tudo assim, antes de a Névoa lhe fechar um olho.',
          opcoes: T4({ txt: 'Entrar no pilão', res: 'O chão some. Você vê as galerias como veias, o trono no fundo e a Forja apagada em cima. Desce tonto, sangrando, e com uma coisa na mão que não estava lá.' }, { txt: 'Deixar o pilão quieto', res: 'A vassoura se mexe sozinha e apaga as suas pegadas até o portão.' }) },
      ] },
    cavaleiro_verde: {
      aberturas: [
        'Raízes descem do teto como uma floresta de cabeça para baixo. São as da mata de cima, a que Valderren corta para escorar as galerias. Houve um trato com o senhor dela: um golpe por outro, e para cada árvore derrubada uma plantada. A cidade deu os golpes. Agora ele veio buscar os dele, e traz o machado.',
        'As escoras sob a Muralha são de carvalho, e à noite brotam. Folha verde em madeira morta, no escuro, e os guardas não acham graça. É aviso do Cavaleiro Verde: a floresta quer de volta o que é dela. O braseiro da Muralha apagou quando caiu a centésima árvore sem muda no lugar.',
        'Todo inverno ele entrava no salão de Valderren, oferecia o pescoço e pedia um golpe, a pagar dali a um ano. Era um jogo, e ensinava a cumprir a palavra. A Névoa tirou o jogo e deixou a cobrança. Sob a Muralha, as raízes abriram a pedra, e é por ali que os Vultos passam.',
      ],
      fecho: 'O braseiro da Muralha acende. Nas escoras de carvalho, as folhas que brotavam à noite caem de uma vez, e a madeira sossega.',
      comuns: [
        { id: 'acampamento_dos_lenhadores', titulo: 'O Acampamento dos Lenhadores', local: 'A clareira de tocos', texto: 'Um acampamento largado às pressas: a lamparina ainda com azeite, uma machadinha bem amolada cravada num toco, o braseiro de campanha com brasa viva. Nos tocos em volta alguém contou os anéis e escreveu a carvão a idade de cada árvore. A mais nova tinha duzentos anos.',
          opcoes: T1({ txt: 'Levar o azeite', res: 'Eles saíram correndo e deixaram a luz. Alguma coisa aqui mete mais medo que o escuro.' }, { txt: 'Levar a machadinha', res: 'O fio é de quem sabia amolar. Fica bem numa coisa sua.' }, { txt: 'Aquecer-se na brasa', res: 'O calor sobe pelos braços. Nos tocos, os números a carvão parecem olhar.' }) },
        { id: 'toco_que_sangra', titulo: 'O Toco que Sangra', local: 'A beira da mata', texto: 'Um toco de carvalho recém-cortado verte seiva vermelha. Os lenhadores dizem que é ferrugem da água. Pelo trato, cada golpe se paga com outro igual, e o toco parece esperar. Quem deixa nele alguma coisa sua sai quite. Quem só mexe leva um galho no rosto.',
          opcoes: T2({ txt: 'Deixar algo seu sobre o toco', res: 'A seiva para. Um broto verde sai do corte, do tamanho de um dedo.' }, { txt: 'Arrancar as cunhas de bronze cravadas nele', res: 'Um galho baixo acha o seu rosto. As cunhas valem três moedas em qualquer ferreiro.' }) },
        { id: 'livro_das_mudas', titulo: 'O Livro das Mudas', local: 'A casa do guarda-mata', texto: 'O livro em que o guarda-mata anotava: árvore derrubada, muda plantada. Uma coluna para cada. A da esquerda enche páginas. A da direita para no ano em que a Guilda cortou o ordenado dele, "por economia". Na última folha ele desenhou o Cavaleiro, de memória, e escreveu embaixo como se ganha o jogo dele: "não fugir do segundo golpe."',
          opcoes: T3({ txt: 'Ler o que ele sabia do Cavaleiro', res: 'O guarda-mata jogou o jogo uma vez, quando moço, e voltou. Você aprende como.' }, { txt: 'Levar o ordenado que ele nunca gastou', res: 'Quatro moedas num lenço. Davam para muitas mudas.' }) },
        { id: 'fonte_verde', titulo: 'A Fonte Verde', local: 'A capela verde', texto: 'Uma nascente entre raízes, com musgo até o teto. Os que vão enfrentar o Cavaleiro deixam aqui uma oferta e bebem: é costume mais velho que a Muralha. A água fecha ferida. Entre as ofertas há machados de lenhador entregues por arrependimento, e alguns são bons.',
          opcoes: T5({ txt: 'Deixar 3 moedas e beber', res: 'A água é fria e tem gosto de folha. Os cortes fecham enquanto você olha.' }, { txt: 'Levar uma das ofertas', res: 'O musgo debaixo dos seus pés vira espinho por três passos.' }) },
        { id: 'jogo_do_golpe', titulo: 'O Jogo do Golpe', local: 'O salão de raízes', texto: 'Um escudeiro de folhas, sem rosto por baixo do elmo, guarda um machado pequeno e oferece o jogo do senhor dele, em tamanho menor: você recebe um golpe agora, de boa vontade, e leva em troca o que ele guarda. É assim que o Cavaleiro ensinava, quando ensinava.',
          opcoes: T4({ txt: 'Oferecer o ombro', res: 'O golpe é limpo e dói inteiro. O escudeiro se curva e entrega o que guardava. Trato cumprido dos dois lados: aqui embaixo, isso anda raro.' }, { txt: 'Recusar o jogo', res: 'O escudeiro baixa o machado. Não parece surpreso. De Valderren ele já não espera outra coisa.' }) },
      ] },
    koschei: {
      aberturas: [
        'Abaixo do rio, salões de pedra que a cidade esqueceu. Eram a tesouraria velha da Guilda, e afundaram com tudo dentro. Um hóspede se instalou entre os cofres: Koschei, que não morre porque guardou a morte longe do corpo. A Guilda nunca o expulsou. Os dois se entendem: cada um tem uma coisa escondida que não pode vir à luz.',
        'As colunas suam cinza, e os ecos respondem antes de você falar. Aqui se guarda. Koschei guarda a morte dele: numa agulha, num ovo, num bicho, num baú, debaixo de um carvalho. A Guilda guarda as contas. Diz a lenda que ele era só um avarento que não quis morrer. A Névoa fez dele o cofre de tudo o que Valderren esconde.',
        'Faz anos que o dinheiro das escoras some antes de chegar às escoras, e as ruas pobres afundam um dedo por inverno. O dinheiro desce para cá. O braseiro da Tesouraria apagou no dia em que a Guilda abriu um segundo livro de contas e trancou o primeiro. Quem guarda a chave não dorme, não come e não morre.',
      ],
      fecho: 'O braseiro da Tesouraria acende, e a luz entra pelas frestas dos cofres. O que estava guardado aqui começa a ser visto.',
      comuns: [
        { id: 'livro_oficial', titulo: 'O Livro Oficial', local: 'O cartório', texto: 'O livro de contas que a Guilda mostra: tudo certo, tudo somado, escoras pagas em todas as ruas. Ao lado, recibos de escoras que nunca foram postas, assinados por mestres que você conhece. E um saco das moedas que "sobraram". O livro verdadeiro não está aqui: este foi feito para ser encontrado.',
          opcoes: T3({ txt: 'Estudar como se mente com números', res: 'Você aprende a ler a conta de trás para a frente. Serve para desmontar a de qualquer um.' }, { txt: 'Levar as sobras', res: 'Quatro moedas de escora. Em alguma rua de cima, uma viga a menos.' }) },
        { id: 'ninho_vazio', titulo: 'O Ninho Vazio', local: 'O salão dos baús', texto: 'Um baú aberto, forrado de penas, com a forma de um ovo marcada no fundo. É um dos esconderijos falsos: Koschei espalha dezenas, para que ninguém ache o certo. Quem deixa algo num deles o ajuda a confundir a busca, e ele paga pelo serviço, sem agradecer.',
          opcoes: T6({ txt: 'Deixar algo seu no ninho', res: 'A tampa fecha sozinha. No chão, duas moedas que não estavam ali. Ele paga tudo o que deve, para não dever nada a ninguém.' }, { txt: 'Não ajudar a esconder', res: 'Você deixa o baú aberto, com a marca à vista. É pouco, e é alguma coisa.' }) },
        { id: 'vigia_dos_cofres', titulo: 'O Vigia dos Cofres', local: 'A sala da guarda', texto: 'Um vigia da Guilda, morto de velho na cadeira, com a lamparina cheia ao lado. Passou a vida guardando uma porta sem saber o que havia atrás. Deixou as ferramentas de serralheiro, um cantil de aguardente e um bilhete: "Nunca perguntei. Era bem pago."',
          opcoes: T1({ txt: 'Levar o azeite da lamparina', res: 'Ele já não precisa de luz para guardar nada.' }, { txt: 'Levar as ferramentas de serralheiro', res: 'Limas finas, de quem abria e fechava sem deixar marca. Melhoram uma coisa sua.' }, { txt: 'Beber a aguardente à saúde dele', res: 'Desce queimando e esquenta até os pés. O bilhete você põe de volta na mão dele.' }) },
        { id: 'a_balanca', titulo: 'A Balança', local: 'A sala da pesagem', texto: 'A balança da tesouraria ainda funciona. Num prato, um peso de ferro com a inscrição "o que se deve". O outro prato está vazio e pede. Koschei pesa tudo o que entra e nunca deixa sair: o que alguém põe ali, ele guarda para sempre. Quem tenta levar o ouro dos pratos descobre por que ele não dorme.',
          opcoes: T2({ txt: 'Pôr algo seu no prato', res: 'Os pratos se igualam. O que você pôs já não está lá, nem em lugar nenhum.' }, { txt: 'Raspar o ouro dos pratos', res: 'A balança fecha como armadilha sobre os seus dedos. Você sai com três lascas de ouro e sangue na manga.' }) },
        { id: 'pato_de_ferro', titulo: 'O Pato de Ferro', local: 'O corredor dos pedestais', texto: 'Num pedestal, um pato de ferro com dobradiça no peito. É uma das guardas da morte dele, das de mentira: dentro há outra coisa. A dobradiça só abre molhada de sangue. É assim que ele sabe que alguém mexeu, e que esse alguém já pagou.',
          opcoes: T4({ txt: 'Abrir a dobradiça com o seu sangue', res: 'O ferro bebe devagar. O peito do pato abre, e dentro não há ovo nenhum: há uma coisa que ele tomou de alguém melhor que ele.' }, { txt: 'Deixar o pato fechado', res: 'Você passa. O olho de ferro do pato vira para acompanhar, e isso você prefere não ter visto.' }) },
      ] },
    arawn: {
      aberturas: [
        'Aqui embaixo vivem as lendas que fugiram do mundo de cima. Arawn é a mais cortês: rei do Outro Mundo, senhor de uma caça que nunca acaba. Tinha um trato antigo com os senhores de Valderren, um ano de serviço em troca de boas colheitas. Um deles pagou com a pessoa errada. A matilha anda solta desde então.',
        'Ouve-se latido debaixo do Mercado. Cães brancos, de orelhas vermelhas, que os vigias veem de relance nas esquinas ao anoitecer. Por onde eles passam some gente: gente que devia alguma coisa a alguém. Arawn cobra o que lhe enganaram, e a Névoa o ensinou a cobrar com juros.',
        'O salão de Arawn tem mesa posta, fogo aceso e lei própria: hóspede é sagrado, palavra dada se cumpre, presa é de quem a levantou. Valderren quebrou as três. O braseiro do bairro apagou na noite em que um senhor mandou o criado no lugar dele, com o rosto dele. Você desce para um reino que tem modos.',
      ],
      fecho: 'O braseiro sob o Mercado acende. Longe, uma trompa chama, e os cães brancos deixam as esquinas de Valderren.',
      comuns: [
        { id: 'mesa_menor', titulo: 'A Mesa Menor', local: 'A antessala', texto: 'Antes do salão há uma mesa menor, para quem está só de passagem. Dela se pode comer sem ficar um ano: basta deixar o preço no prato, como manda a cortesia. Na parede, os presentes que os hóspedes deixaram em séculos de boa educação. Ninguém os vigia. Aqui nunca foi preciso.',
          opcoes: T5({ txt: 'Deixar 3 moedas no prato e comer', res: 'É a melhor comida que você provou na vida. O mordomo enche o seu copo e não pergunta nada.' }, { txt: 'Levar um presente da parede', res: 'Nada acontece no salão. Na saída, um cão branco morde a sua mão uma vez, com cuidado, como quem carimba.' }) },
        { id: 'rosto_emprestado', titulo: 'O Rosto Emprestado', local: 'O quarto do criado', texto: 'O quarto do criado que serve aqui há dez anos no lugar do senhor. Num espelho de estanho ele ensaia o rosto do outro toda manhã, para não esquecer. Escreveu um diário com a letra do senhor, e nele conta tudo o que aprendeu servindo um rei que cumpre a palavra. Debaixo do colchão, dez anos de ordenado: Arawn paga em dia.',
          opcoes: T3({ txt: 'Ler o diário', res: 'Dez anos de um homem aprendendo a ser melhor do que o dono do rosto. Você fica com uma lição dele.' }, { txt: 'Levar parte do ordenado', res: 'Quatro moedas do Outro Mundo. Valem em cima, e ele vai dar pela falta.' }) },
        { id: 'o_canil', titulo: 'O Canil', local: 'O pátio da matilha', texto: 'O canil está vazio: a matilha caça. Sobraram as lamparinas de sebo, uma coleira de prata trabalhada e a palha quente onde dorme uma ninhada. Os filhotes já têm as orelhas vermelhas. Farejam a sua capa de Arauto e, por ora, abanam o rabo.',
          opcoes: T1({ txt: 'Levar o sebo das lamparinas', res: 'Queima amarelo e cheira a caça. Serve.' }, { txt: 'Levar a coleira de prata', res: 'Trabalho fino, de um reino que tem ourives. Fica bem numa coisa sua.' }, { txt: 'Deitar um pouco na palha', res: 'Os filhotes se amontoam em você. Dormir sem medo, aqui embaixo, cura.' }) },
        { id: 'trompa_de_caca', titulo: 'A Trompa de Caça', local: 'A trilha', texto: 'Uma trompa de caça pendurada num galho. Tocada, chama a matilha, e a matilha leva o que você apontar: é assim que Arawn livra os hóspedes de um peso. Sem tocar, dá para arrancar os aros de ouro dela, se você não se importa de ser ouvido.',
          opcoes: T2({ txt: 'Tocar e apontar algo seu', res: 'Os cães vêm sem ruído, pegam com delicadeza o que você apontou e somem. Não olham para trás.' }, { txt: 'Arrancar os aros de ouro', res: 'A trompa geme sozinha. Um cão chega antes dos outros. Você sai com três aros e uma mordida.' }) },
        { id: 'um_dia_de_servico', titulo: 'Um Dia de Serviço', local: 'A sala do mordomo', texto: 'O mordomo de Arawn oferece o trato antigo, em miniatura: um dia de serviço, pago em sangue e cansaço, e em troca um dom da casa. "O meu senhor sempre pagou. Foram os de cima que deixaram de cumprir." Ele diz isso sem rancor, o que é pior.',
          opcoes: T4({ txt: 'Servir o dia', res: 'Você carrega, esfola e corre atrás de cães até as mãos abrirem. No fim, o mordomo entrega o dom com as duas mãos, e agradece.' }, { txt: 'Recusar com cortesia', res: 'O mordomo se curva. "Como quiser. A porta do meu senhor não se fecha a quem recusa de frente."' }) },
      ] },
    rei_cinza: {
      aberturas: [
        'Aqui a Névoa nasce. Cada passo pesa. Não há mais guardião entre você e o trono: só o que Valderren deixou sem reparo, empilhado ao longo do caminho, e cada pilha tem o tamanho de uma rua. No fundo, o Rei-Cinza espera sentado. Nunca precisou se levantar: a cidade veio descendo até ele.',
        'No Coração da Névoa a lanterna alumia um passo e meio. As paredes são das casas que afundaram: portas, janelas, um berço. O Rei-Cinza não tomou Valderren à força. Esperou, e a cada maldade sem reparo um braseiro apagou e uma porta se abriu. Faltam poucas. A da sua rua é uma delas.',
        'Uns dizem que ele foi o primeiro senhor de Valderren, o que mandou tirar a pedra de baixo para erguer a de cima, e que desceu para ver quanto ainda dava para tirar. Outros dizem que ele sempre esteve aqui, e que a cidade foi erguida em cima da fome dele. A Névoa não esclarece. Ela sobe do trono como respiração.',
      ],
      fecho: '',
      comuns: [
        { id: 'a_sua_rua', titulo: 'A Sua Rua', local: 'Uma casa afundada', texto: 'Uma casa inteira da sua rua, afundada até aqui: você reconhece a aldrava. Dentro, a mesa posta de uma família que saiu às pressas, a almotolia de azeite, uma ferramenta de ofício e a cama ainda feita.',
          opcoes: T1({ txt: 'Levar o azeite', res: 'É azeite de vizinho. Você promete devolver, e sabe a quem.' }, { txt: 'Levar a ferramenta', res: 'Você já a pediu emprestada uma vez, lá em cima. Desta vez não há a quem pedir.' }, { txt: 'Deitar um instante na cama feita', res: 'O travesseiro ainda cheira a casa. Você se levanta antes de querer ficar.' }) },
        { id: 'espelho_de_cinza', titulo: 'O Espelho de Cinza', local: 'O corredor dos retratos', texto: 'Um espelho de cinza prensada mostra você como Vulto: o que sobra quando a esperança acaba. A imagem estende a mão e pede uma coisa sua, só uma, "para ir adiantando". Quebrar o espelho corta. Atrás dele há moedas: as dos que quebraram antes e não tiveram tempo de catar.',
          opcoes: T2({ txt: 'Entregar à imagem o que ela pede', res: 'O Vulto do espelho guarda o que recebeu e baixa a mão. Por ora, é só isso que ele leva.' }, { txt: 'Quebrar o espelho', res: 'A cinza prensada estilhaça como vidro e abre a sua mão. Três moedas rolam de trás dela.' }) },
        { id: 'conta_dos_braseiros', titulo: 'A Conta dos Braseiros', local: 'A sala do mapa', texto: 'No chão, um mapa de Valderren em pedra, com um braseiro em miniatura em cada bairro. Quase todos apagados, e sob cada um alguém gravou o motivo: "os aterrados", "a ceifa", "a promessa", "a floresta", "o livro", "o criado". É o Rei quem mantém a conta. Dois ainda ardem. Junto ao mapa, as moedas que alguém de cima mandou para que a conta ficasse em segredo.',
          opcoes: T3({ txt: 'Ler a conta inteira', res: 'Você desceu por todos esses motivos, um andar de cada vez. Lidos em fila, eles ensinam por onde ele entra.' }, { txt: 'Levar o dinheiro do silêncio', res: 'Quatro moedas com o selo que você traz no peito.' }) },
        { id: 'braseiro_de_bolso', titulo: 'O Braseiro de Bolso', local: 'Um desvão', texto: 'Alguém deixou num desvão um braseiro do tamanho de uma tigela, aceso, com um bilhete: "Quem passar, ponha lenha. Quem puser, descanse." Há um cofrinho para a lenha do próximo e um embrulho de coisas deixadas por quem desceu antes e não voltou a subir.',
          opcoes: T5({ txt: 'Pagar 3 moedas de lenha e descansar', res: 'A tigela aquece o desvão inteiro. Pelo tempo de um sono, a Névoa fica do lado de fora.' }, { txt: 'Levar o embrulho', res: 'A tigela apaga quando você sai. Não foi você quem soprou. Foi a conta.' }) },
        { id: 'a_oferta', titulo: 'A Oferta', local: 'A Névoa, em toda parte', texto: 'A Névoa adensa e toma a forma de uma mão aberta. A voz vem de longe, do trono, e é quase gentil: "Todo Arauto chega aqui cansado. Dê-me um pouco de você, e eu lhe dou uma arma contra mim. Gosto que cheguem armados. Assim, quando perdem, sabem que não foi por falta de nada."',
          opcoes: T4({ txt: 'Aceitar a oferta', res: 'A mão fecha sobre a sua e leva o que pediu. A arma é boa. Ele não mentiu, e é isso que incomoda.' }, { txt: 'Seguir calado', res: 'A mão se desfaz. A voz ri baixo, sem maldade nenhuma, como quem tem tempo.' }) },
      ] },
  };
  // sorteio estável por partida, que não gasta o dado do mapa (a tela pode perguntar quantas vezes quiser)
  function sorte(R, chave, n) { let h = 2166136261; const s = String(R.seed) + '|' + chave; for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619); h ^= h >>> 15; h = Math.imul(h, 2246822507); h ^= h >>> 13; return (h >>> 0) % n; }
  // aberturas e entradas novas (eventos_lugar.js, 05/12/2026) somadas às de antes
  const aberturaDescida = R => { const ls = [...ABERTURAS, ...(EL.ABERTURAS_NOVAS || [])]; return ls[sorte(R, 'descida', ls.length)]; };
  function aberturaAndar(R) { const a = ANDAR[chefeDe(R).id], ls = [...(a ? a.aberturas : [PROF[R.prof].intro]), ...((EL.INTROS_LUGAR || {})[R.prof] || [])]; return ls[sorte(R, 'andar' + R.prof, ls.length)]; }
  const fechoAndar = R => (ANDAR[chefeDe(R).id] || {}).fecho || '';
  // o evento comum da sala de Mistério: um dos 5 do guardião deste andar, sem repetir; se acabarem, um dos antigos
  // EVENTOS DE LUGAR (pedido do autor, 05/12/2026: "já estou enjoando das histórias iniciais"): 4 por Profundeza, ligados ao lugar
  // e não ao guardião (eventos_lugar.js). Entram no sorteio junto com os do guardião, só quando a ilustração chegou (img/eventos/<id>.webp).
  const EL = G.EVENTOS_LUGAR || (typeof require !== 'undefined' ? require('./eventos_lugar.js') : { LUGAR: {}, ABERTURAS_NOVAS: [], INTROS_LUGAR: {} });
  const EV_ARTE = new Set(D.eventos_arte || []);
  const lugarDe = R => ((EL.LUGAR || {})[R.prof] || []).filter(e => EV_ARTE.has(e.id) || globalThis.EV_SEM_ARTE).map(e => ({ ...e, lugar: true }));
  function eventoComum(R) {
    const id = chefeDe(R).id, lista = [...((ANDAR[id] || {}).comuns || []), ...lugarDe(R)], st = R.andar = R.andar || {}, us = st[R.prof] = st[R.prof] || [];
    const livres = lista.filter(e => !us.includes(e.id)); if (!livres.length) return EVENTOS[Math.floor(R.r() * EVENTOS.length)];
    const e = livres[Math.floor(R.r() * livres.length)]; us.push(e.id); return { ...e, andar: true, chefeId: id };
  }
  // o que você decidiu nos dilemas deste andar e que já corre pelas galerias (a tela do evento comum mostra o último)
  function rumorDe(R) {
    const id = chefeDe(R).id, f = ((R.dil || {}).feitos || []).filter(x => x.chefe === id).pop(); if (!f) return null;
    const dl = (DILEMAS[id] || []).find(x => x.id === f.id), o = dl && dl.opcoes[f.op]; return o && o.eco ? { titulo: dl.titulo, eco: o.eco } : null;
  }
  // ---------- AS MATÉRIAS-PRIMAS DAS CASAS E A OFICINA DO ARAUTO (PROFUNDIDADE.md, Etapa 2; 04/12/2026) ----------
  // Pedido do autor: os recursos das seis Casas da lore original (SISTEMA_DO_JOGO.md, linhas 735-779) são ganhos durante a partida e
  // gastos para deixar o personagem mais forte. Cada um tem a sua fonte e o seu uso; o Crédito continua, como coringa (3 Crédito = 1 no Mascate).
  const MP = {
    ferro: { nome: 'Ferro', casa: 'Therion', fonte: 'Vencer 2 ou mais Vultos pela Espada numa luta; Elites.' },
    pergaminho: { nome: 'Pergaminho', casa: 'Lenmark', fonte: 'Cada Pessoa convencida numa luta (até 2).' },
    madeira: { nome: 'Madeira', casa: 'Druvar', fonte: 'Vencer uma luta sem perder nenhum bairro.' },
    grao: { nome: 'Grão', casa: 'Vhalden', fonte: 'Santuários.' },
    sal: { nome: 'Sal', casa: 'Corwen', fonte: 'Baús e Fendas.' },
    cera: { nome: 'Cera', casa: 'Sevrin', fonte: 'Cada dilema resolvido.' },
  };
  const MP_ORDEM = ['ferro', 'pergaminho', 'madeira', 'grao', 'sal', 'cera'];
  // o guardião vencido entrega 2 da matéria-prima da Casa que manda no bairro de cima dele (fonte fixa: dá para escolher a rota)
  const MP_GUARDIAO = { carpideira: 'grao', senhora_meio_dia: 'grao', barqueiro: 'sal', baba_yaga: 'ferro', cavaleiro_verde: 'madeira', koschei: 'cera', arawn: 'pergaminho', rei_cinza: null };
  const MP_GANHO = { ferroVultos: 2, pergaminhoMax: 2, elite: 1, santuario: 2, bau: 1, fenda: 2, dilema: 1, guardiao: 2, cambio: 3 };
  const mpDe = R => (R.mp = R.mp || { grao: 0, sal: 0, ferro: 0, pergaminho: 0, madeira: 0, cera: 0 });
  function ganharMP(R, ganho) { const m = mpDe(R), out = {}, t = (R.mpGanho = R.mpGanho || {}); for (const k in ganho) if (ganho[k] > 0 && MP[k]) { m[k] += ganho[k]; out[k] = ganho[k]; t[k] = (t[k] || 0) + ganho[k]; } return out; }
  // o Favor das Casas (legado.js): nível de 0 a 4 de cada Casa nesta Descida, lido no começo dela
  const fav = (R, k) => (R.favor && R.favor[k]) || 0;
  const mpTxt = g => MP_ORDEM.filter(k => g && g[k]).map(k => `+${g[k]} ${MP[k].nome}`).join(', ');
  // A OFICINA: o que cada matéria-prima compra. Vale até o fim da Descida.
  const ofiDe = R => (R.ofi = R.ofi || { escora: 0, vigilia: 0, banquete: 0 });
  const ehEspada = c => M.EF[c.id] && M.EF[c.id].cam !== 'P', ehPalavra = c => M.EF[c.id] && M.EF[c.id].cam !== 'E';
  const OFICINA = [
    { id: 'afiada', mp: 'ferro', custo: 3, carta: ehEspada, nome: 'Forjar: Afiada', txt: 'Uma carta de Espada ganha +1 de Espada.' },
    { id: 'leve', mp: 'ferro', custo: 3, carta: ehEspada, nome: 'Forjar: Leve', txt: 'Uma carta de Espada custa 1 a menos na primeira vez em cada luta.' },
    { id: 'clara', mp: 'pergaminho', custo: 3, carta: ehPalavra, nome: 'Redigir: Clara', txt: 'Uma carta de Palavra ganha +1 ícone à escolha.' },
    { id: 'breve', mp: 'pergaminho', custo: 3, carta: ehPalavra, nome: 'Redigir: Breve', txt: 'Uma carta de Palavra custa 1 a menos na primeira vez em cada luta.' },
    { id: 'escora', mp: 'madeira', custo: R => 4 + 2 * ofiDe(R).escora, max: 2, nome: 'Escorar', txt: '+1 de Guarda no começo de todo turno.' },
    { id: 'banquete', mp: 'grao', custo: 5, nome: 'Banquete', txt: 'Recupere 6 de Vida e ganhe +2 de Vida máxima.' },
    { id: 'provisao', mp: 'sal', custo: 2, nome: 'Provisão', txt: '+3 de Óleo.', pode: R => R.oleo < R.oleoMax },
    { id: 'rastro', mp: 'sal', custo: 3, nome: 'Rastro de sal', txt: 'Na próxima luta, +1 dado em toda tentativa.', pode: R => !R.rastroSal },
    { id: 'salga', mp: 'sal', custo: 2, nome: 'Salga', txt: '2 de Sal viram 1 de Grão (Favor de Corwen).', pode: R => fav(R, 'sal') >= 3 },
    { id: 'vigilia', mp: 'cera', custo: R => 4 + 2 * ofiDe(R).vigilia, max: 2, nome: 'Vigília', txt: '+1 carta na mão inicial de cada luta.' },
  ];
  const ofiCusto = (R, o) => Math.max(1, (typeof o.custo === 'function' ? o.custo(R) : o.custo) - (fav(R, o.mp) >= 2 ? 1 : 0));
  const ofiMax = (R, o) => o.max && o.max + ((o.id === 'escora' && fav(R, 'madeira') >= 3) || (o.id === 'vigilia' && fav(R, 'cera') >= 3) ? 1 : 0);
  const ofiCartas = (R, o) => o.carta ? R.baralho.map((c, k) => ({ c, k })).filter(x => o.carta(x.c) && !x.c.mel.forja) : null;
  function ofiPode(R, o) { if (mpDe(R)[o.mp] < ofiCusto(R, o)) return false; if (o.max && ofiDe(R)[o.id] >= ofiMax(R, o)) return false; if (o.pode && !o.pode(R)) return false; if (o.carta && !ofiCartas(R, o).length) return false; return true; }
  // faz uma obra da Oficina; para as de carta, k é a posição da carta no baralho
  function oficina(R, id, k) {
    const o = OFICINA.find(x => x.id === id); if (!o || !ofiPode(R, o)) return false;
    if (o.carta) { const c = R.baralho[k]; if (!c || !o.carta(c) || c.mel.forja) return false; c.mel.forja = id; if ((id === 'afiada' && fav(R, 'ferro') >= 3) || (id === 'clara' && fav(R, 'pergaminho') >= 3)) c.mel.forjaMais = 1; }
    const custo = ofiCusto(R, o); mpDe(R)[o.mp] -= custo;
    if (id === 'escora' || id === 'vigilia') ofiDe(R)[id]++;
    if (id === 'banquete') { const farta = fav(R, 'grao') >= 3; ofiDe(R).banquete++; R.vidaMax += farta ? 3 : 2; R.vida = Math.min(R.vidaMax, R.vida + (farta ? 9 : 6)); }
    if (id === 'salga') mpDe(R).grao++;
    if (id === 'provisao') R.oleo = Math.min(R.oleoMax, R.oleo + 3);
    if (id === 'rastro') R.rastroSal = fav(R, 'sal') >= 4 ? 2 : 1;
    return true;
  }
  // câmbio do Mascate: 3 de Crédito por 1 matéria-prima à escolha ("caro de propósito", como no documento original)
  // Favor da Casa, degrau 1 (Conhecido): a matéria-prima dela sai por 2 de Crédito
  const cambioPreco = (R, k) => MP_GANHO.cambio - (fav(R, k) >= 1 ? 1 : 0);
  function cambio(R, k) { const pr = cambioPreco(R, k); if (!MP[k] || !R.no || !R.no.loja || R.credito < pr) return false; R.credito -= pr; mpDe(R)[k]++; return true; }
  const FORJA_NOME = { afiada: 'Afiada', leve: 'Leve', clara: 'Clara', breve: 'Breve' };

  const DILEMAS_POR_PROF = 2;
  function proximoDilema(R) {
    const d = dilEstado(R), id = chefeDe(R).id, lista = DILEMAS[id] || []; d.ordem = d.ordem || {};
    if (!d.ordem[R.prof]) { const ix = lista.map((_, k) => k); for (let k = ix.length - 1; k > 0; k--) { const j = Math.floor(R.r() * (k + 1)); [ix[k], ix[j]] = [ix[j], ix[k]]; } d.ordem[R.prof] = ix.slice(0, DILEMAS_POR_PROF); }
    const k = d.ordem[R.prof][d.n[R.prof] || 0]; return k == null ? null : lista[k];
  }
  function abrirDilema(R, extra = {}) { const dl = proximoDilema(R); if (!dl) return null; R.no = { tipo: 'evento', feito: false, evento: { ...dl, dilema: true, chefeId: chefeDe(R).id }, ...extra }; return R.no; }
  // as consequências que já venceram viram avisos (a tela mostra um por vez); na porta do guardião, todas vencem
  function cobrarDilemas(R, todas) {
    const d = dilEstado(R), agora = d.pend.filter(p => todas || p.em <= d.passos); d.pend = d.pend.filter(p => !agora.includes(p));
    agora.forEach(p => { aplicarEf(R, p.ef || {}, {}); (R.avisos = R.avisos || []).push({ titulo: p.titulo, txt: p.txt, ef: efTxt(p.ef || {}) }); });
  }
  function modsDoChefe(R, id = chefeDe(R).id) { const d = dilEstado(R); return d.chefe[id] || { vida: 0, atk: 0, resist: 0 }; }
  function desvendado(R) { const m = R.mapa.slice(1, ANDARES - 1).flat(); return m.filter(s => s.revelada || s.visto).length / m.length; }
  function noChefe(R, escuro) { R.no = { tipo: 'chefe', feito: false, escuro }; R.no.desvendou = Math.round(desvendado(R) * 100); R.desvendouPts += Math.round(R.no.desvendou / 10); return R.no; }
  // entrar numa sala
  function entrar(R, a, i) {
    if (!opcoesDoMapa(R).some(o => o.a === a && o.i === i)) return null;
    const escuro = R.oleo <= 0 && !(R.passosGratis > 0);
    if (R.passosGratis > 0) R.passosGratis--; else R.oleo = Math.max(0, R.oleo - OLEO.passo);
    R.pos = { a, i }; const s = R.mapa[a][i]; const jaFeita = s.visitada;
    dilEstado(R).passos++; cobrarDilemas(R, s.tipo === 'chefe');  // as consequências voltam salas adiante; na porta do guardião, todas
    s.revelada = s.visitada = true;
    if (s.tipo === 'chefe') R.mapa[a].forEach(x => { x.revelada = true; });
    // sala já resolvida ou sem nada: volta direto ao mapa
    iluminar(R);
    if (s.tipo === 'corredor' && !jaFeita) { const ganho = Math.min(OLEO.corredor, R.oleoMax - R.oleo); R.oleo += ganho; iluminar(R); R.no = null; return { tipo: s.tipo, vazia: true, oleo: ganho }; }
    if (jaFeita || s.tipo === 'corredor' || s.tipo === 'entrada') { R.no = null; return { tipo: s.tipo, vazia: true }; }
    // o guardião: se falta um dilema da história dele, ele acontece na porta, antes da luta
    if (s.tipo === 'chefe') { if (proximoDilema(R)) return abrirDilema(R, { portaChefe: true, escuro }); return noChefe(R, escuro); }
    R.no = { tipo: s.tipo, feito: false, escuro, ...(s.sub ? { sub: true } : {}) };
    if (s.tipo === 'fenda') { R.fendas++; R.no.moedas = ganhar(R, MOEDAS.fenda); R.no.mp = ganharMP(R, { sal: MP_GANHO.fenda }); }
    if (s.tipo === 'fenda') { R.no.premio = { mel: oferecerBau(R, 3, 2), esp: oferecerEsp(R, 3) }; R.no.fendaCarta = CARTAS_POR_RAR.rara[Math.floor(R.r() * CARTAS_POR_RAR.rara.length)]; pegarCarta(R, R.no.fendaCarta); R.credito += 3; }
    if (s.tipo === 'evento') { const dl = proximoDilema(R); R.no.evento = dl ? { ...dl, dilema: true, chefeId: chefeDe(R).id } : eventoComum(R); }
    if (s.tipo === 'mascate') R.no.loja = { cartas: [...sortear(R, CARTAS_POR_RAR.rara, 1), ...sortear(R, [...CARTAS_POR_RAR.incomum, ...CARTAS_POR_RAR.rara, ...CARTAS_POR_RAR.comum], 6)].filter((x, i, a) => a.indexOf(x) === i).slice(0, 3 + ((R.fx && R.fx.mascateExtra) || 0)), mel: sortearEsp(R, 2), mels: oferecerMel(R, 3, 0), removeu: false };  // o Mascate sempre traz 1 carta rara e 3 melhorias
    if (s.tipo === 'bau') { R.no.premio = { mel: oferecerBau(R, 3, 0), esp: oferecerEsp(R, 3) }; R.oleo = Math.min(R.oleoMax, R.oleo + OLEO.bau); R.no.oleo = OLEO.bau; R.no.moedas = ganhar(R, MOEDAS.bau); R.no.mp = ganharMP(R, { sal: MP_GANHO.bau }); }
    if (s.tipo === 'santuario') { R.no.forja = oferecerMel(R, 3, 1); R.no.mp = ganharMP(R, { grao: MP_GANHO.santuario }); }
    return R.no;
  }
  // a luta da sala atual
  // A Névoa engrossa: chefes e Elites ganham Vida a cada Profundeza abaixo da primeira (meta do autor: tudo no máximo, perto de 40%)
  // +5 de Vida por Profundeza nos chefes (05/12/2026): compensa a energia que cresce somada às cartas de custo 4 a 7 (robô: 45% → 36% com tudo no máximo)
  const VIDA_PROF = globalThis.VIDA_PROF_SIM != null ? +globalThis.VIDA_PROF_SIM : 3;   // era 5; com as lutas mais longas (05/12), 3 devolve o "tudo no máximo" a 35%
  // LUTAS MAIS LONGAS (decisão do autor, 05/12/2026: "lutas um pouco mais longas; a invasão um pouquinho mais desafiadora"):
  // ondas a mais em toda luta comum e de Elite/chefe. VIDA_CHEFE1: Vida a mais no chefe da 1ª Profundeza (meta do autor:
  // jogador novo vence o 1º chefe no máximo em 45%).
  const ONDAS_EXTRA = globalThis.ONDAS_EXTRA_SIM != null ? +globalThis.ONDAS_EXTRA_SIM : 2;   // robô: luta média de 2,6 para 3,7 turnos
  const ONDAS_EXTRA_CHEFE = globalThis.ONDAS_CHEFE_SIM != null ? +globalThis.ONDAS_CHEFE_SIM : 0;
  const VIDA_CHEFE1 = globalThis.VIDA_CHEFE1_SIM != null ? +globalThis.VIDA_CHEFE1_SIM : 12;   // robô sem Legado: +8 → 48%, +10 → 45%, +14 → 33%; com +12, perto de 40% (gente joga melhor que o robô)
  // Vida dos chefes em dobro e das Elites +50% (pedido do autor, 04/12/2026: "ele morre como um monstro normal"); a Palavra sobe 50%
  const VIDA_CHEFE = 1, VIDA_ELITE = 1, PAL_CHEFE = 1;  // as cartas (kit/cartas.py, ebb20ce) já trazem a Vida ×1,5, as Elites ×1,25 e a Palavra ×1,5: o digital usa os números impressos
  const forte = (c, m) => ({ ...c, vida: Math.round(c.vida * m), pal: c.pal ? { C: Math.ceil(c.pal.C * PAL_CHEFE), V: Math.ceil(c.pal.V * PAL_CHEFE), U: Math.ceil(c.pal.U * PAL_CHEFE) } : null, habil: habilDigital(c, Math.round(c.vida * m)) });
  // o texto da regra com os números do jogo digital (a carta impressa traz os números da mesa física)
  function habilDigital(c, vida) {
    const t = {
      carpideira: `Lamento: com Vulto na estrada, recupera 2 de Vida por turno. Pranto: na metade da Vida, recupera ${Math.ceil(vida * 0.3)} e chama 2 Vultos.`,
      baba_yaga: `Tarefa impossível: turno com carta de Palavra, ela ataca −2; sem, ataca +2. O caldeirão: na metade da Vida, recupera ${Math.ceil(vida * 0.3)}; depois, +2 a cada turno sem Palavra.`,
      cavaleiro_verde: `Golpe por golpe: depois de um turno em que você tirou ${Math.ceil(vida * 0.25)} ou mais de Vida dele, o próximo ataque vem com +3. A cabeça volta: na primeira vez que cai, se levanta com metade da Vida.`,
      koschei: `A morte no ovo: pela Espada, não cai abaixo de 1 de Vida até você completar uma trilha de Palavra. Imortal: não perde mais de ${Math.ceil(vida * 0.3)} de Vida por turno.`,
      zmei: `Três cabeças: ataca 3 vezes por turno. A cada ${Math.ceil(vida / 3)} de dano que sofre, perde uma cabeça (um ataque).`,
      rei_cinza: `Três fases. Ao cair pela primeira vez, renasce com ${vida - Math.floor(vida * 0.2)} de Vida e +1 de Ataque. Na metade dessa Vida, arde: cada carta que você joga custa 1 de Vida, e ele não perde mais de ${Math.ceil(vida * 0.25)} por turno.`,
    }[c.id];
    return c.id === 'rei_cinza' ? t : c.habil;  // o texto impresso já traz os números e o Revide na hora
  }
  // Vida a mais por Profundeza só nos chefes (feedback de jogador, 05/12/2026): os chefes das Profundezas 2 e 3 caíam fácil demais
  const CHEFE_PROF_VIDA = globalThis.CHEFE_PROF_SIM ? String(globalThis.CHEFE_PROF_SIM).split(',').map(Number) : [0, 22, 28, 6, 0];
  // FORÇA DA PROFUNDEZA (feedback de jogador, 05/12/2026: a luta comum não ficava mais difícil ao descer): Vida, Ataque e Palavra
  // a mais nos Vultos de cada luta comum, de Elite e de subchefe (os Vultos que vêm com o chefe também).
  const FORCA = { vida: globalThis.FORCA_VIDA_SIM != null ? +globalThis.FORCA_VIDA_SIM : 2, atk: globalThis.FORCA_ATK_SIM != null ? +globalThis.FORCA_ATK_SIM : 0.5, pal: globalThis.FORCA_PAL_SIM != null ? +globalThis.FORCA_PAL_SIM : 0.5 };
  const forcaDaProf = R => ({ vida: Math.round(FORCA.vida * R.prof), atk: Math.floor(FORCA.atk * R.prof), pal: Math.floor(FORCA.pal * R.prof) });
  function encontroDe(R) {
    const s = R.mapa[R.pos.a][R.pos.i], P0 = PROF[R.prof];
    const esc = (R.no && R.no.escuro ? 1 : 0) + ONDAS_EXTRA;  // no escuro (sem Óleo), a Névoa aperta: 1 onda a mais
    const escC = (R.no && R.no.escuro ? 1 : 0) + ONDAS_EXTRA_CHEFE;
    if (s.tipo === 'chefe') { const ch = chefeDe(R), md = modsDoChefe(R, ch.id); return { forca: forcaDaProf(R), ira: 3, ondas: 1 + escC, chefe: (c => ({ ...c, vida: Math.max(6, c.vida + md.vida + VIDA_PROF * R.prof + (R.prof === 0 ? VIDA_CHEFE1 : 0) + (CHEFE_PROF_VIDA[R.prof] || 0) + ((R.densidade || 0) >= 2 ? 5 : 0)), atk: Math.max(1, c.atk + md.atk) }))(ch.id === 'rei_cinza' ? { ...ch, habil: habilDigital(ch, ch.vida) } : forte(ch, VIDA_CHEFE))  /* o Rei-Cinza já tem 3 fases: a Vida dele não dobra */, nivel: P0.nivel, audiencia: !!ch.pal }; }
    if (s.sub && subDe(R)) { const sb = subDe(R); return { forca: forcaDaProf(R), ondas: 1 + esc, chefe: { ...sb, vida: sb.vida + VIDA_SUB_PROF * R.prof }, subchefe: true, nivel: P0.nivel, audiencia: false }; }
    if (s.tipo === 'elite') { const el = eliteDe(R); return el ? { forca: forcaDaProf(R), ondas: 1 + escC, chefe: forte(el, VIDA_ELITE), eliteCriatura: true, nivel: P0.nivel, audiencia: false } : { ondas: 4 + esc, elite: true, nivel: P0.nivel }; }
    return { ondas: 3 + Math.min(1, Math.floor(R.pos.a / 3)) + esc, nivel: P0.nivel, forca: forcaDaProf(R) };
  }
  function iniciarLuta(R, extra = {}) {
    const e = encontroDe(R);
    const P = M.novaPartida({ seed: (R.seed * 131 + R.prof * 977 + R.pos.a * 31 + R.pos.i) >>> 0, estilo: R.estilo, ritmo: true, nivel: e.nivel, encontro: e, baralho: R.baralho, credito: R.credito, vida: R.vida, vidaMax: R.vidaMax, aliados: R.aliados, poderes: R.poderes,
      guardaTurno: ((R.leg && R.leg.guarda) || 0) + melValor(R, 'escudo') + ((R.ofi && R.ofi.escora) || 0), faisca: (R.leg && R.leg.faisca) || 0, peleGrossa: ((R.leg && R.leg.peleGrossa) || 0) + melValor(R, 'sangue'), cintoUnico: !!R.cintoUnico, cintoGasto: !!R.cintoGasto, maoExtra: ((R.leg && R.leg.maoExtra) || 0) + melValor(R, 'mao') + ((R.ofi && R.ofi.vigilia) || 0), eloExtra: ((R.leg && R.leg.eloExtra) || 0) + melValor(R, 'elo'), aspecto: (R.fx && R.fx.aspecto) || null, mel: melDaLuta(R), brasaBonus: ((R.leg && R.leg.brasa) || 0) + (fav(R, 'cera') >= 4 ? 0.04 : 0), integExtra: fav(R, 'madeira') >= 4 ? 1 : 0, atkExtra: (R.densidade || 0) >= 1 ? 1 : 0, revideExtra: (R.densidade || 0) >= 2 ? 1 : 0, fortExtra: (R.densidade || 0) >= 3 ? 1 : 0, lanterna: !!(R.leg && R.leg.lanterna && !R.lanternaUsada), ...extra });
    if (R.rastroSal) { P.leg = P.leg || {}; P.leg.mel = { ...(P.leg.mel || {}) }; P.leg.mel.sorte = (P.leg.mel.sorte || 0) + 1; P.rastroSal = true; R.rastroSal = Math.max(0, (+R.rastroSal || 1) - 1); }
    if (R.ovoGuardado) { P.ovoAte = 2; R.ovoGuardado = false; }
    if (R.poderes.includes('cao_branco')) M.caoDeArawn(P);
    M.entrarChefeJa(P);
    M.comecarTurnoDireto(P); return P;
  }
  // depois da luta: guarda o baralho, a Vida e o Crédito; prepara o prêmio
  function concluirLuta(R, P) {
    const s = R.mapa[R.pos.a][R.pos.i];
    R.historico.push({ prof: R.prof, andar: R.pos.a, tipo: s.tipo, resultado: P.fim, motivo: P.motivo, turnos: P.rodada });
    const aliados0 = R.aliados || 0;
    R.vida = Math.max(0, P.vida); R.credito = P.credito; R.aliados = P.aliados;
    R.vultosVencidos += P.vultosVencidos || 0; if (P.convertido) R.convertidos++; if (P.lanternaUsada) R.lanternaUsada = true; if (P.cintoUsado && R.cintoUnico) R.cintoGasto = true; R.baralho = M.baralhoDe(P).map(c => ({ id: c.id, mel: c.mel }));
    if (P.fim !== 'vitoria') { R.fim = 'derrota'; return R; }
    R.lutas++;
    const fx = R.fx || {};
    const cred = (s.tipo === 'chefe' ? 10 : s.tipo === 'elite' ? 6 : 3) + (fx.aspecto && fx.aspecto.id === 'mascate' ? 2 * fx.aspecto.nv : 0) + melValor(R, 'bolsa');
    if (melValor(R, 'curandeiro')) R.vida = Math.min(R.vidaMax, R.vida + melValor(R, 'curandeiro'));
    R.credito += cred;
    if (fx.curaLuta) R.vida = Math.min(R.vidaMax, R.vida + fx.curaLuta);
    if (fav(R, 'grao') >= 4) R.vida = Math.min(R.vidaMax, R.vida + 1);   // Selo de Vhalden
    if (fx.oleoLuta) R.oleo = Math.min(R.oleoMax, R.oleo + fx.oleoLuta);
    if (P.convertido) R.convertidosIds.push(P.convertido);
    const oleo = s.tipo === 'elite' ? OLEO.elite : s.tipo === 'chefe' ? 0 : OLEO.luta;
    R.oleo = Math.min(R.oleoMax, R.oleo + oleo);
    const desv = s.tipo === 'chefe' && R.no && R.no.desvendou >= OLEO.desvendar * 100 ? R.no.desvendou : 0;
    const pr = { credito: cred + (desv ? 6 : 0), oleo, cartas: desv ? sortear(R, CARTAS_POR_RAR.rara, 3) : ofertaCartas(R, s.tipo), baus: P.baus.length + (s.tipo === 'elite' ? 1 : 0), raro: s.tipo === 'elite' || s.tipo === 'chefe', escolheu: false, desvendou: desv };
    if (desv) { R.credito += 6; R.desvendouPremios++; }
    pr.moedas = ganhar(R, s.tipo === 'chefe' ? ganhoDoChefe(R, !!P.convertido) : s.tipo === 'elite' ? MOEDAS.elite : MOEDAS.luta);
    if (desv) { const d = ganhar(R, MOEDAS.desvendar); pr.moedas.pedras = (pr.moedas.pedras || 0) + d.pedras; }
    if (s.tipo === 'chefe') { R.vida = R.vidaMax; pr.cura = true; }
    // chefe convencido na Audiência: vira Aliado e dá o seu poder para o resto da Descida
    if (P.convertido) { pr.convertido = P.convertido; const pd = aplicarPoder(R, P.convertido, false); if (pd) pr.poder = pd.texto; }
    // matérias-primas das Casas: o jeito de vencer é que decide o que vem
    { const conv = Math.max(0, (P.aliados || 0) - aliados0), esp = Math.max(0, (P.vultosVencidos || 0) - conv), g = {};
      if (esp >= MP_GANHO.ferroVultos) g.ferro = 1; if (s.tipo === 'elite') g.ferro = (g.ferro || 0) + MP_GANHO.elite;
      if (conv) g.pergaminho = Math.min(MP_GANHO.pergaminhoMax, conv);
      if (!(P.dist || []).some(d => d.caido)) g.madeira = 1;
      if (s.tipo === 'chefe') { const k = MP_GUARDIAO[chefeDe(R).id]; if (k) g[k] = (g[k] || 0) + MP_GANHO.guardiao; }
      pr.mp = ganharMP(R, g); }
    R.no = { tipo: s.tipo, premio: pr, feito: false };
    return R;
  }
  // a raridade das cartas oferecidas sobe com a profundidade (o baralho fica melhor à medida que se desce)
  function ofertaCartas(R, tipo) {
    const out = [];
    for (let k = 0; k < 3 + ((R.fx && R.fx.escolhaExtra) || 0); k++) {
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
  function comprarCarta(R, id) { const L = R.no.loja; if (!L || !L.cartas.includes(id)) return false; const p = precoCarta(id, R); if (R.credito < p) return false; R.credito -= p; L.cartas = L.cartas.filter(x => x !== id); pegarCarta(R, id); return true; }
  function precoCarta(id, R) { return Math.max(1, { comum: 3, incomum: 5, rara: 8 }[raridade(id)] - ((R && R.fx && R.fx.descontoMascate) || 0)); }
  function comprarMel(R, melId, k) { const L = R.no.loja; if (!L || !L.mel.includes(melId)) return false; const m = M.MEL[melId]; if (R.credito < precoEsp(melId) || !encaixar(R, melId, k)) return false; R.credito -= precoEsp(melId); L.mel = L.mel.filter(x => x !== melId); return true; }
  // ESPÓLIOS E PRECEITOS (encaixam numa carta; 04/12/2026, ESPOLIOS.md): o Baú do mapa, a Fenda e a Elite
  // dão 1 Espólio à escolha além do prêmio de antes; o Mascate vende 2.
  const espRaro = id => /Raro/.test(M.MEL[id].texto) || M.MEL[id].custo >= 4;
  const precoEsp = id => M.MEL[id].custo * 2;
  function sortearEsp(R, n) {
    const livres = enc => R.baralho.some(c => !c.mel[enc]);
    let pool = D.melhorias.filter(m => m.arte && livres(m.enc)).map(m => m.id); const out = [];
    while (out.length < n && pool.length) { const pesos = pool.map(id => espRaro(id) ? 0.5 : 1), tot = pesos.reduce((a, b) => a + b, 0); let x = R.r() * tot, k = 0; while (k < pool.length - 1 && (x -= pesos[k]) > 0) k++; out.push(pool[k]); pool = pool.filter(id => id !== out[out.length - 1]); }
    // Etapa 1: com 2 ou mais na oferta, sempre vem pelo menos 1 Espólio e 1 Preceito (quando há carta com o encaixe livre)
    const tipo = id => (D.melhorias.find(m => m.id === id) || {}).tipo === 'Preceito' ? 'P' : 'E';
    if (out.length >= 2) for (const falta of ['E', 'P']) { if (out.some(id => tipo(id) === falta)) continue; const cand = D.melhorias.filter(m => m.arte && livres(m.enc) && tipo(m.id) === falta && !out.includes(m.id)).map(m => m.id); if (cand.length) out[out.length - 1] = cand[Math.floor(R.r() * cand.length)]; }
    return out;
  }
  // o baú de luta continua com 3 melhorias (dificuldade igual); o Espólio vem à parte: Baú do mapa, Fenda, Elite e Mascate
  function oferecerBau(R, n, q) { return oferecerMel(R, n, q); }
  const oferecerEsp = (R, n = 3) => sortearEsp(R, n).map(id => ({ esp: id }));
  function removerNaLoja(R, k) { const L = R.no.loja; if (!L || L.removeu || R.credito < 4 || !tirarCarta(R, k)) return false; R.credito -= 4; L.removeu = true; return true; }
  function descansar(R) { R.vida = Math.min(R.vidaMax, R.vida + 4 + ((R.fx && R.fx.santuarioExtra) || 0)); R.no.feito = true; }
  function reabastecer(R) { R.oleo = Math.min(R.oleoMax, R.oleo + OLEO.santuario); R.no.feito = true; }
  function comprarOleo(R) { const L = R.no.loja; if (!L || L.oleo || R.credito < OLEO.mascatePreco) return false; R.credito -= OLEO.mascatePreco; R.oleo = Math.min(R.oleoMax, R.oleo + OLEO.mascateQtd); L.oleo = true; return true; }
  function aplicarEf(R, ef, pend) {
    // aposta (eventos de lugar, 05/12/2026): metade das vezes dá certo
    if (ef.sorte) { const deu = R.r() * 100 < (ef.sorte.chance || 50); pend.sorte = { deu, txt: deu ? ef.sorte.okTxt : ef.sorte.malTxt }; return aplicarEf(R, (deu ? ef.sorte.ok : ef.sorte.mal) || {}, pend); }
    if (ef.oleo) R.oleo = Math.max(0, Math.min(R.oleoMax, R.oleo + ef.oleo));
    if (ef.vidaMax) { R.vidaMax = Math.max(5, R.vidaMax + ef.vidaMax); if (ef.vidaMax > 0) R.vida += ef.vidaMax; R.vida = Math.min(R.vida, R.vidaMax); }
    if (ef.vida) R.vida = Math.max(1, Math.min(R.vidaMax, R.vida + ef.vida));
    if (ef.credito) R.credito = Math.max(0, R.credito + ef.credito);
    if (ef.aliados) R.aliados = Math.max(0, (R.aliados || 0) + ef.aliados);
    if (ef.melhoria) pend.mel = oferecerMel(R, 3, 1);
    if (ef.bau || ef.esp) pend.mel = oferecerEsp(R, 3);
    if (ef.carta) pend.cartas = ofertaCartas(R, 'luta');
    if (ef.rara) { const id = CARTAS_POR_RAR.rara[Math.floor(R.r() * CARTAS_POR_RAR.rara.length)]; pegarCarta(R, id); pend.ganhou = id; }
    if (ef.remover) pend.remover = true;
  }
  function aplicarEvento(R, oi) {
    const ev = R.no.evento, o = ev.opcoes[oi], pend = {}; aplicarEf(R, o.ef || {}, pend);
    if (ev.dilema) {
      const d = dilEstado(R); d.n[R.prof] = (d.n[R.prof] || 0) + 1; d.feitos.push({ id: ev.id, op: oi, chefe: ev.chefeId });
      if (o.depois) d.pend.push({ em: d.passos + o.depois.em, txt: o.depois.txt, ef: o.depois.ef || {}, titulo: ev.titulo });
      if (o.chefe) { const m = d.chefe[ev.chefeId] = d.chefe[ev.chefeId] || { vida: 0, atk: 0, resist: 0 }; for (const k of ['vida', 'atk', 'resist']) m[k] += o.chefe[k] || 0; }
      if (o.eco) (d.ecos[ev.chefeId] = d.ecos[ev.chefeId] || []).push(o.eco);
      R.no.res = o.res || ''; R.no.volta = !!o.depois; R.no.mp = ganharMP(R, { cera: MP_GANHO.dilema });
    } else if (o.res || pend.sorte) R.no.res = [o.res, pend.sorte && pend.sorte.txt].filter(Boolean).join(' ');
    R.no.feito = true; R.no.pend = pend; return pend;
  }
  // segue: depois do chefe, desce para a próxima Profundeza
  function seguir(R) {
    const s = R.mapa[R.pos.a][R.pos.i];
    // dilema na porta do guardião: depois dele, a sala do guardião (ou o outro dilema, se ainda falta)
    if (R.no && R.no.portaChefe) { const e = R.no.escuro; if (proximoDilema(R)) return abrirDilema(R, { portaChefe: true, escuro: e }), R; noChefe(R, e); return R; }
    if (R.no && R.no.inicioProf) { R.no = null; return R; }
    if (s.tipo === 'chefe') {
      // depois do guardião da Profundeza 3, o Rei-Cinza (sempre o chefe final)
      if (R.prof === PROF.length - 1 && !R.reiFinal && R.chefes && R.chefes[R.prof]) { R.reiFinal = true; R.no = { tipo: 'chefe', feito: false, final: true }; return R; }
      if (R.prof === PROF.length - 1) { R.fim = 'vitoria'; return R; }
      R.prof++; novoMapa(R); R.novaProf = true; abrirDilema(R, { inicioProf: true }); return R;
    }
    R.no = null; return R;
  }

  G.DESCIDA = { SUBCHEFES, subDe, SUB_ANDAR, ONDAS_EXTRA, VIDA_CHEFE1, VIDA_PROF, cambioPreco, MP, MP_ORDEM, MP_GUARDIAO, MP_GANHO, mpDe, mpTxt, ganharMP, OFICINA, ofiCusto, ofiCartas, ofiPode, oficina, cambio, FORJA_NOME, ANDAR, ABERTURAS, aberturaDescida, aberturaAndar, fechoAndar, eventoComum, rumorDe, DILEMAS, LORE_ABERTURA, efTxt, chefeTxt, modsDoChefe, proximoDilema, abrirDilema, oferecerBau, oferecerEsp, sortearEsp, precoEsp, MELS, MEL, NIVEL_NOME, melTexto, melRotulo, melPreco, oferecerMel, pegarMel, comprarMelNova, curarNaLoja, melValor, VIDA_CHEFE, VIDA_ELITE, forte, MOEDAS, chefeDe, eliteDe, CHEFES, ELITES, PROF, NO, RASTRO, OLEO, COLS, EVENTOS, ANDARES, nova, opcoesDoMapa, vista, clarear, desvendado, reabastecer, comprarOleo, entrar, encontroDe, iniciarLuta, concluirLuta, raridade, pegarCarta, trocarCarta, tirarCarta, encaixar, comprarCarta, precoCarta, comprarMel, removerNaLoja, descansar, aplicarEvento, seguir };
  if (typeof module !== 'undefined') module.exports = G.DESCIDA;
})(typeof globalThis !== 'undefined' ? globalThis : this);
