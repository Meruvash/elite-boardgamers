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
    { id: 'inscricoes', titulo: 'Inscrições na Parede', texto: 'Arranhados na pedra: “A Névoa não nasce. Ela é chamada.” Abaixo, uma lista de nomes. O último é o seu.',
      opcoes: [{ txt: 'Copiar os nomes: escolha 1 de 3 cartas', ef: { carta: 1 } }, { txt: 'Raspar o seu nome: +4 Crédito', ef: { credito: 4 } }] },
    { id: 'mercador', titulo: 'O Mercador que Não Envelhece', texto: 'Um homem idêntico a você oferece um negócio. “Sangue por sabedoria. Sempre foi assim.”',
      opcoes: [{ txt: 'Aceitar: −3 Vida e uma carta rara', ef: { vida: -3, rara: 1 } }, { txt: 'Recusar e seguir', ef: {} }] },
    { id: 'altar', titulo: 'A Pedra Fria', texto: 'Uma pedra lisa, morna ao toque, cercada de oferendas de cinza. Quem deixou isso ainda volta aqui.',
      opcoes: [{ txt: 'Deixar 3 Crédito: +5 Vida', ef: { credito: -3, vida: 5 } }, { txt: 'Levar uma oferenda: +1 baú, −1 Vida', ef: { bau: 1, vida: -1 } }] },
    { id: 'poco', titulo: 'O Poço sem Fundo', texto: 'Você joga uma pedra e não ouve a queda. Lá embaixo, algo pisca de volta.',
      opcoes: [{ txt: 'Jogar uma carta no poço: tire 1 carta e ganhe 2 Crédito', ef: { remover: 1, credito: 2 } }, { txt: 'Afastar-se', ef: {} }] },
  ];

  const ANDARES = 7; // 0 = entrada, 1..5 salas, 6 = câmara do chefe
  const VIDA_MAX = 16;
  // raridade das cartas oferecidas: as 30 de OFERTA (kit/cartas.py, campo rar) mais os Ofícios do Guardião (incomuns) e do Vigia-Mor (raros)
  const CARTAS_POR_RAR = {
    comum: D.cartas.filter(c => !(globalThis.SEM_EXP && c.expansao) && !(globalThis.SEM_IDS && globalThis.SEM_IDS.includes(c.id)) && c.origem === 'oferta' && c.rar === 'comum').map(c => c.id),
    incomum: D.cartas.filter(c => !(globalThis.SEM_EXP && c.expansao) && !(globalThis.SEM_IDS && globalThis.SEM_IDS.includes(c.id)) && (c.origem === 'oferta' && c.rar === 'incomum') || c.origem === 'guardiao').map(c => c.id),
    rara: D.cartas.filter(c => !(globalThis.SEM_EXP && c.expansao) && !(globalThis.SEM_IDS && globalThis.SEM_IDS.includes(c.id)) && (c.origem === 'oferta' && c.rar === 'rara') || c.origem === 'vigiamor').map(c => c.id),
  };

  // legado: os níveis comprados no Acampamento (legado.js); densidade: 0 a 3 (Densidade da Névoa)
  function nova(seed = 1, estilo = 'dados', legado = null, densidade = 0) {
    const LG = G.LEGADO || (typeof require !== 'undefined' ? require('./legado.js') : null);
    const r = M.rng(seed), fx = LG ? LG.efeitos(legado || {}) : {};
    const vmax = VIDA_MAX + (fx.vida || 0) - (densidade >= 3 ? 2 : 0);
    const R = { mels: {}, seed, r, estilo, densidade, fx, aspecto: fx.aspecto ? fx.aspecto.id : null, convertidosIds: [], desvendouPremios: 0, ganhos: { chaves: 0, pedras: 0, cinza: 0 },
      leg: { guarda: fx.guarda || 0, faisca: fx.faisca || 0, brasa: fx.brasa || 0, lanterna: !!fx.lanterna, peleGrossa: fx.peleGrossa || 0, maoExtra: fx.maoExtra || 0, eloExtra: fx.eloExtra || 0, vozFirme: fx.vozFirme || 0 },
      vultosVencidos: 0, convertidos: 0, fendas: 0, desvendouPts: 0, lanternaUsada: false,
      prof: 0, vida: vmax, vidaMax: vmax, credito: fx.credito || 0, aliados: fx.aliados || 0, poderes: [], passosGratis: 0, oleo: Math.max(0, OLEO.inicial + (fx.oleo || 0) - (densidade >= 3 ? 3 : 0)), oleoMax: OLEO.max + (fx.oleo || 0), baralho: M.baralhoInicial(true), mapa: null, pos: null, no: null, fim: null, historico: [], lutas: 0 };
    R.chefes = sortearChefes(R); R.elites = sortearElites(R);
    for (let k = 0; k < (fx.heranca || 0); k++) { const id = CARTAS_POR_RAR.rara[Math.floor(r() * CARTAS_POR_RAR.rara.length)]; R.baralho.push({ id, mel: { sup: null, inf: null } }); R.herdada = id; }
    // Baralho Enxuto: tira as cartas iniciais mais fracas
    ['golpe_de_guarda_2', 'ouvir_nas_tavernas'].slice(0, fx.enxuto || 0).forEach(id => { const i = R.baralho.findIndex(c => c.id === id); if (i >= 0) R.baralho.splice(i, 1); });
    // a Lembrança equipada: o poder do chefe convencido desde o começo (Nv2: +1 Aliado; Nv3: +2 de Vida máxima)
    if (fx.lembranca) { const lm = fx.lembranca; if (lm.id === 'rei_cinza') { R.credito += 6; R.aliados += 1; } else aplicarPoder(R, lm.id, true); if (lm.nv >= 2) R.aliados += 1; if (lm.nv >= 3) { R.vidaMax += 2; R.vida += 2; } R.lembranca = lm; }
    novoMapa(R); return R;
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
      if (m.rara) { if (R.r() < 0.10 + 0.07 * q) out.push({ id: m.id, nv: 1 }); continue; }
      const tem = R.mels[m.id] || 0, x = R.r();
      const nv = tem ? tem + 1 : (x < 0.06 + 0.06 * q ? 3 : x < 0.30 + 0.12 * q ? 2 : 1);
      out.push({ id: m.id, nv: Math.min(3, nv) });
    }
    for (const m of pool) { if (out.length >= n) break; if (!m.rara && !out.some(o => o.id === m.id)) out.push({ id: m.id, nv: Math.min(3, (R.mels[m.id] || 0) + 1) }); }
    return out;
  }
  function pegarMel(R, o) {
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
        const tipo = a === 0 ? (c === ent ? 'entrada' : 'rocha') : a === ANDARES - 1 ? 'chefe' : pesoTipo(R, a, linha.slice(-2).map(x => x.tipo));
        linha.push({ a, c, tipo, revelada: false, visitada: false });
      }
      g.push(linha);
    }
    // garantias: um santuário no andar 4 ou 5, no máximo 2 mascates, 1 ou 2 Fendas escondidas em corredores
    const meio = g.slice(1, ANDARES - 1).flat();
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
  function desvendado(R) { const m = R.mapa.slice(1, ANDARES - 1).flat(); return m.filter(s => s.revelada || s.visto).length / m.length; }
  // entrar numa sala
  function entrar(R, a, i) {
    if (!opcoesDoMapa(R).some(o => o.a === a && o.i === i)) return null;
    const escuro = R.oleo <= 0 && !(R.passosGratis > 0);
    if (R.passosGratis > 0) R.passosGratis--; else R.oleo = Math.max(0, R.oleo - OLEO.passo);
    R.pos = { a, i }; const s = R.mapa[a][i]; const jaFeita = s.visitada;
    s.revelada = s.visitada = true;
    if (s.tipo === 'chefe') R.mapa[a].forEach(x => { x.revelada = true; });
    // sala já resolvida ou sem nada: volta direto ao mapa
    iluminar(R);
    if (s.tipo === 'corredor' && !jaFeita) { const ganho = Math.min(OLEO.corredor, R.oleoMax - R.oleo); R.oleo += ganho; iluminar(R); R.no = null; return { tipo: s.tipo, vazia: true, oleo: ganho }; }
    if (jaFeita || s.tipo === 'corredor' || s.tipo === 'entrada') { R.no = null; return { tipo: s.tipo, vazia: true }; }
    R.no = { tipo: s.tipo, feito: false, escuro };
    if (s.tipo === 'chefe') { R.no.desvendou = Math.round(desvendado(R) * 100); R.desvendouPts += Math.round(R.no.desvendou / 10); }
    if (s.tipo === 'fenda') { R.fendas++; R.no.moedas = ganhar(R, MOEDAS.fenda); }
    if (s.tipo === 'fenda') { R.no.premio = { mel: oferecerMel(R, 3, 2) }; R.no.fendaCarta = CARTAS_POR_RAR.rara[Math.floor(R.r() * CARTAS_POR_RAR.rara.length)]; pegarCarta(R, R.no.fendaCarta); R.credito += 3; }
    if (s.tipo === 'evento') R.no.evento = EVENTOS[Math.floor(R.r() * EVENTOS.length)];
    if (s.tipo === 'mascate') R.no.loja = { cartas: [...sortear(R, CARTAS_POR_RAR.rara, 1), ...sortear(R, [...CARTAS_POR_RAR.incomum, ...CARTAS_POR_RAR.rara, ...CARTAS_POR_RAR.comum], 6)].filter((x, i, a) => a.indexOf(x) === i).slice(0, 3 + ((R.fx && R.fx.mascateExtra) || 0)), mel: [], mels: oferecerMel(R, 3, 0), removeu: false };  // o Mascate sempre traz 1 carta rara e 3 melhorias
    if (s.tipo === 'bau') { R.no.premio = { mel: oferecerMel(R, 3, 0) }; R.oleo = Math.min(R.oleoMax, R.oleo + OLEO.bau); R.no.oleo = OLEO.bau; R.no.moedas = ganhar(R, MOEDAS.bau); }
    if (s.tipo === 'santuario') R.no.forja = oferecerMel(R, 3, 1);
    return R.no;
  }
  // a luta da sala atual
  // A Névoa engrossa: chefes e Elites ganham Vida a cada Profundeza abaixo da primeira (meta do autor: tudo no máximo, perto de 40%)
  const VIDA_PROF = 0;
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
  function encontroDe(R) {
    const s = R.mapa[R.pos.a][R.pos.i], P0 = PROF[R.prof];
    const esc = R.no && R.no.escuro ? 1 : 0;  // no escuro (sem Óleo), a Névoa aperta: 1 onda a mais
    if (s.tipo === 'chefe') { const ch = chefeDe(R); return { ira: 3, ondas: 1 + esc, chefe: (c => ({ ...c, vida: c.vida + VIDA_PROF * R.prof + ((R.densidade || 0) >= 2 ? 5 : 0) }))(ch.id === 'rei_cinza' ? { ...ch, habil: habilDigital(ch, ch.vida) } : forte(ch, VIDA_CHEFE))  /* o Rei-Cinza já tem 3 fases: a Vida dele não dobra */, nivel: P0.nivel, audiencia: !!ch.pal }; }
    if (s.tipo === 'elite') { const el = eliteDe(R); return el ? { ondas: 1 + esc, chefe: forte(el, VIDA_ELITE), eliteCriatura: true, nivel: P0.nivel, audiencia: false } : { ondas: 4 + esc, elite: true, nivel: P0.nivel }; }
    return { ondas: 3 + Math.min(1, Math.floor(R.pos.a / 3)) + esc, nivel: P0.nivel };
  }
  function iniciarLuta(R, extra = {}) {
    const e = encontroDe(R);
    const P = M.novaPartida({ seed: (R.seed * 131 + R.prof * 977 + R.pos.a * 31 + R.pos.i) >>> 0, estilo: R.estilo, ritmo: true, nivel: e.nivel, encontro: e, baralho: R.baralho, credito: R.credito, vida: R.vida, vidaMax: R.vidaMax, aliados: R.aliados, poderes: R.poderes,
      guardaTurno: ((R.leg && R.leg.guarda) || 0) + melValor(R, 'escudo'), faisca: (R.leg && R.leg.faisca) || 0, peleGrossa: ((R.leg && R.leg.peleGrossa) || 0) + melValor(R, 'sangue'), cintoUnico: !!R.cintoUnico, cintoGasto: !!R.cintoGasto, maoExtra: ((R.leg && R.leg.maoExtra) || 0) + melValor(R, 'mao'), eloExtra: ((R.leg && R.leg.eloExtra) || 0) + melValor(R, 'elo'), aspecto: (R.fx && R.fx.aspecto) || null, mel: melDaLuta(R), brasaBonus: (R.leg && R.leg.brasa) || 0, atkExtra: (R.densidade || 0) >= 1 ? 1 : 0, revideExtra: (R.densidade || 0) >= 2 ? 1 : 0, fortExtra: (R.densidade || 0) >= 3 ? 1 : 0, lanterna: !!(R.leg && R.leg.lanterna && !R.lanternaUsada), ...extra });
    if (R.ovoGuardado) { P.ovoAte = 2; R.ovoGuardado = false; }
    if (R.poderes.includes('cao_branco')) M.caoDeArawn(P);
    M.entrarChefeJa(P);
    M.comecarTurnoDireto(P); return P;
  }
  // depois da luta: guarda o baralho, a Vida e o Crédito; prepara o prêmio
  function concluirLuta(R, P) {
    const s = R.mapa[R.pos.a][R.pos.i];
    R.historico.push({ prof: R.prof, andar: R.pos.a, tipo: s.tipo, resultado: P.fim, motivo: P.motivo, turnos: P.rodada });
    R.vida = Math.max(0, P.vida); R.credito = P.credito; R.aliados = P.aliados;
    R.vultosVencidos += P.vultosVencidos || 0; if (P.convertido) R.convertidos++; if (P.lanternaUsada) R.lanternaUsada = true; if (P.cintoUsado && R.cintoUnico) R.cintoGasto = true; R.baralho = M.baralhoDe(P).map(c => ({ id: c.id, mel: c.mel }));
    if (P.fim !== 'vitoria') { R.fim = 'derrota'; return R; }
    R.lutas++;
    const fx = R.fx || {};
    const cred = (s.tipo === 'chefe' ? 10 : s.tipo === 'elite' ? 6 : 3) + (fx.aspecto && fx.aspecto.id === 'mascate' ? 2 * fx.aspecto.nv : 0) + melValor(R, 'bolsa');
    if (melValor(R, 'curandeiro')) R.vida = Math.min(R.vidaMax, R.vida + melValor(R, 'curandeiro'));
    R.credito += cred;
    if (fx.curaLuta) R.vida = Math.min(R.vidaMax, R.vida + fx.curaLuta);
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
  function comprarMel(R, melId, k) { const L = R.no.loja; if (!L || !L.mel.includes(melId)) return false; const m = M.MEL[melId]; if (R.credito < m.custo || !encaixar(R, melId, k)) return false; R.credito -= m.custo; L.mel = L.mel.filter(x => x !== melId); return true; }
  function removerNaLoja(R, k) { const L = R.no.loja; if (!L || L.removeu || R.credito < 4 || !tirarCarta(R, k)) return false; R.credito -= 4; L.removeu = true; return true; }
  function descansar(R) { R.vida = Math.min(R.vidaMax, R.vida + 4 + ((R.fx && R.fx.santuarioExtra) || 0)); R.no.feito = true; }
  function reabastecer(R) { R.oleo = Math.min(R.oleoMax, R.oleo + OLEO.santuario); R.no.feito = true; }
  function comprarOleo(R) { const L = R.no.loja; if (!L || L.oleo || R.credito < OLEO.mascatePreco) return false; R.credito -= OLEO.mascatePreco; R.oleo = Math.min(R.oleoMax, R.oleo + OLEO.mascateQtd); L.oleo = true; return true; }
  function aplicarEvento(R, oi) {
    const ef = R.no.evento.opcoes[oi].ef; const pend = {};
    if (ef.oleo) R.oleo = Math.min(R.oleoMax, R.oleo + ef.oleo);
    if (ef.vida) R.vida = Math.max(1, Math.min(R.vidaMax, R.vida + ef.vida));
    if (ef.credito) R.credito = Math.max(0, R.credito + ef.credito);
    if (ef.melhoria) pend.mel = oferecerMel(R, 3, 1);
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
      // depois do guardião da Profundeza 3, o Rei-Cinza (sempre o chefe final)
      if (R.prof === PROF.length - 1 && !R.reiFinal && R.chefes && R.chefes[R.prof]) { R.reiFinal = true; R.no = { tipo: 'chefe', feito: false, final: true }; return R; }
      if (R.prof === PROF.length - 1) { R.fim = 'vitoria'; return R; }
      R.prof++; novoMapa(R); R.novaProf = true; return R;
    }
    R.no = null; return R;
  }

  G.DESCIDA = { MELS, MEL, NIVEL_NOME, melTexto, melRotulo, melPreco, oferecerMel, pegarMel, comprarMelNova, curarNaLoja, melValor, VIDA_CHEFE, VIDA_ELITE, forte, MOEDAS, chefeDe, eliteDe, CHEFES, ELITES, PROF, NO, RASTRO, OLEO, COLS, EVENTOS, ANDARES, nova, opcoesDoMapa, vista, clarear, desvendado, reabastecer, comprarOleo, entrar, encontroDe, iniciarLuta, concluirLuta, raridade, pegarCarta, trocarCarta, tirarCarta, encaixar, comprarCarta, precoCarta, comprarMel, removerNaLoja, descansar, aplicarEvento, seguir };
  if (typeof module !== 'undefined') module.exports = G.DESCIDA;
})(typeof globalThis !== 'undefined' ? globalThis : this);
