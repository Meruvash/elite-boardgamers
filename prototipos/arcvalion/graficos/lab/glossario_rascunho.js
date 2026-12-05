/* CÓPIA SÓ PARA A PRÉVIA do glossário da sessão do jogo (ramo claude/arcvalion-roguelite-web, prototipos/arcvalion/roguelite/mesa/glossario.js, 05/12/2026). O jogo carrega o dele; esta cópia não vai para o jogo. */
// GLOSSÁRIO DAS PALAVRAS-CHAVE DAS CARTAS (feedback de jogador, 05/12/2026; PLANO_FEEDBACK.md, item 2c).
// Uma frase curta por palavra, para a área de explicação da carta ampliada (feita pela sessão de gráficos, no mesmo arquivo
// da animação da folha de inspecionar). As chaves são as palavras como aparecem no texto da carta.
// Uso: ARC_GLOSSARIO.chaves(textoDaCarta) devolve [{ chave, frase }] na ordem em que aparecem no texto, sem repetir.
//      O texto da carta é o C[id].ef (HTML; as tags são ignoradas). ARC_GLOSSARIO.frases é o objeto { chave: frase }.
(function (G) {
  const frases = {
    'Espada': 'Ataque. Tira Vida do monstro: o número da carta mais os dados de 1 a 7.',
    'Palavra': 'Conversa. Enche as barras da pessoa; com as três cheias, ela vira sua Aliada.',
    'Urgência': 'Barra da ampulheta. Enche primeiro: abre o cadeado do Valor.',
    'Confiança': 'Barra das mãos dadas. Uma das três para convencer.',
    'Valor': 'Barra da balança. Só enche depois que a Urgência estiver cheia.',
    'ícone': 'Um ponto numa das barras da conversa (Urgência, Confiança ou Valor).',
    'Guarda': 'Proteção deste turno. Segura o golpe antes de tirar sua Vida.',
    'Defesa': 'Proteção do bairro neste turno: losangos dourados que o ataque tira primeiro.',
    'Crédito': 'Seu dinheiro. Gaste no Mascate em cartas e melhorias.',
    'Energia': 'O que cada carta custa. Cresce a cada turno da luta, até 7.',
    'Vida': 'A sua, ou a do monstro. Se a sua chegar a zero, você perde.',
    'Ataque': 'Quanto o monstro bate no bairro ou em você.',
    'Confuso': 'O monstro está confuso: a próxima Espada nele tira mais.',
    'Fortificação': 'O monstro ficou mais forte: mais Vida e mais Ataque.',
    'Elo': 'Jogar em seguida uma carta com o mesmo ícone da anterior custa 1 a menos.',
    'Escada': 'Jogar cartas de custo cada vez maior dá +1 por degrau, até 3.',
    'Embalo': 'A cada 2 monstros vencidos no mesmo turno, +1 de energia (até 2 por turno).',
    'Brasa': 'Monstro com brasa: ao vencê-lo, +1 de energia e a carta dele volta pronta.',
    'Revida': 'Toda carta que acerta e não derruba faz você perder Vida na hora.',
    'Aliado': 'Gente que você convenceu. Ajuda a convencer o chefe.',
    'Compre': 'Pegue cartas para a mão agora.',
    'Pessoa': 'Monstro que se convence com Palavra, ou se vence com Espada.',
    'Criatura': 'Monstro que só cai pela Espada: não ouve conversa.',
    'Ameaça': 'Espada numa pessoa que já está ouvindo: sobe a Urgência e baixa a Confiança. Pode fazê-la desistir.',
    'Atordoado': 'O monstro não revida, não ataca e não anda neste turno.',
    'Combo': 'Cada carta jogada no turno deixa a próxima mais forte, até +2.',
    'Portão': 'A última casa da estrada. Dali o monstro ataca a cidade.',
  };
  const semTag = t => String(t || '').replace(/<[^>]+>/g, ' ');
  function chaves(texto) {
    const t = semTag(texto), achadas = [];
    Object.keys(frases).forEach(k => { const re = new RegExp('(^|[^A-Za-zÀ-ÿ])' + k.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '(s|es)?(?![A-Za-zÀ-ÿ])', 'i'); const m = re.exec(t); if (m) achadas.push({ chave: k, frase: frases[k], em: m.index }); });
    return achadas.sort((a, b) => a.em - b.em).map(({ chave, frase }) => ({ chave, frase }));
  }
  const API = { frases, chaves };
  G.ARC_GLOSSARIO = API; if (typeof module !== 'undefined') module.exports = API;
})(typeof window !== 'undefined' ? window : globalThis);
