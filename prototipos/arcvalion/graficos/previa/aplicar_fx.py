#!/usr/bin/env python3
"""Aplica os efeitos do fx.js (Etapas 1 e 2, mais a luz, a névoa e os dados da pesquisa de beleza e clareza) numa cópia de uma versão do Arcvalion.

Uso: python3 aplicar_fx.py <pasta-da-versão> <pasta-de-saída> [--unico]
Com --unico, gera um index.html só, com o fx.js embutido e <base> apontando para a versão do jogo
no site (/jogar/arcvalion-553aded5/r/<versão>/): a prévia usa as imagens e sons do jogo publicado.
A pasta de saída recebe o index.html com as trocas e o fx.js; os outros arquivos são copiados
(ou ligados) pela ferramenta que publica a prévia. Cada troca confere que o trecho original existe uma
única vez; se o jogo mudou, o script avisa qual troca falhou em vez de gerar uma prévia quebrada.
É também o "diff" que a sessão do jogo pode aplicar no jogo de verdade.
"""
import pathlib
import shutil
import sys

AQUI = pathlib.Path(__file__).resolve().parent
FX = AQUI.parent / 'lab' / 'fx.js'

# (nome, trecho original, trecho novo)
TROCAS = [
    ('carrega fx.js',
     '<script src="vendor/zzfx.micro.min.js">',
     '<script src="fx.js"></script>\n<script src="vendor/zzfx.micro.min.js">'),

    ('render embrulhado (FLIP + números que mudam + depois)',
     'function render() {',
     """function render() {
    if (!window.FX || !P) return renderBase();
    const f1 = FX.flipAntes($, '.mao .cm[data-uid]'), f2 = FX.flipAntes($, '.mesa .vc[data-v]', 'v'), f3 = FX.numerosAntes($, ['.orbe b', '.pilhas b']);
    const r = renderBase();
    try { f1({ entrada: true }); f2({ entrada: false }); f3(); fxDepois(); } catch (e) { console.warn('fx', e); }
    return r;
  }
  // FX (Etapa 2): o que acontece logo depois de cada redesenho
  function fxDepois() {
    $.querySelectorAll('.mao .cm[data-uid]').forEach(b => { const inst = P.mao.find(c => c.uid === +b.dataset.uid), rar = inst && C[inst.id] && C[inst.id].rar;
      if (rar === 'rara') FX.brilho(b, 'rara'); else if (rar === 'exclusiva') FX.brilho(b, 'exclusiva', { medalhao: [.84, .42, .105] }); });
    if (U.folha === 'inspecionar' && U.fxDe) { const img = $.querySelector('.zoom img'); if (img) FX.ampliar(U.fxDe, img); U.fxDe = null; }
    if (U.fxTurnoNovo && !U.invasao && !U.folha) { U.fxTurnoNovo = false;
      $.querySelectorAll('.mesa .int').forEach((el, i) => FX.intencao(el, i * 120));
      const o = $.querySelector('.orbe'); if (o) FX.ganharEnergia(o, [...o.querySelectorAll('.pips i.on')]); }
  }
  function renderBase() {"""),

    ('energia voa até a carta + marca golpe de clímax',
     "U.ocupado = true; Som.toca('jogar');\n    voar(cardEl, alvoEl)",
     "U.ocupado = true; Som.toca('jogar');\n    try { const cn = M.custoDe(P, inst); U.fxClimax = !!alvoEl && cn >= 4; if (window.FX && cn > 0) FX.gastarEnergia($.querySelector('.orbe'), cardEl, cn); } catch (e) {}\n    voar(cardEl, alvoEl)"),

    ('voo da carta em arco',
     'function voar(cardEl, alvoEl) {',
     "function voar(cardEl, alvoEl) { if (window.FX) return FX.voar(cardEl, alvoEl, { ms: U.fxClimax ? 520 : 380, escalaFim: .45 }); return voarVelho(cardEl, alvoEl); }\n  function voarVelho(cardEl, alvoEl) {"),

    ('tremor por trauma',
     'function tremer(forte) {',
     'function tremer(forte) { if (window.FX) return FX.trauma(forte ? .9 : .4);'),

    ('Vulto vencido se desfaz em névoa (cópia fixa, porque o render tira o Vulto da mesa)',
     'function posTentativa(r) {',
     """function posTentativa(r) {
    if (window.FX) { const ve = $.querySelector(`.mesa .vc[data-v="${r.rei ? 'rei' : r.alvo.uid}"]`) || (r.rei && $.querySelector('#rei'));
      U.fxRect = ve ? ve.getBoundingClientRect() : null;
      if (ve && r.venceu && !r.rei) { const rr = U.fxRect, cl = ve.cloneNode(true); cl.removeAttribute('data-v');
        cl.style.cssText = `position:fixed;left:${rr.left}px;top:${rr.top}px;width:${rr.width}px;height:${rr.height}px;margin:0;z-index:70;pointer-events:none`;
        document.body.appendChild(cl); FX.dissolver(cl).then(() => cl.remove()); } }"""),

    ('impacto: hit-stop, faíscas, tremor, número proporcional (e clímax no custo 4 a 7)',
     "if (el && f.txt) { const n = document.createElement('span'); n.className = 'flut ' + f.cls; n.textContent = f.txt; el.appendChild(n); setTimeout(() => n.remove(), 1400); } }",
     "if (el && f.txt) { if (window.FX) fxImpacto(f, el); else { const n = document.createElement('span'); n.className = 'flut ' + f.cls; n.textContent = f.txt; el.appendChild(n); setTimeout(() => n.remove(), 1400); } } }"),

    ('função do impacto',
     '  const SEM_MOV = matchMedia(',
     """  function fxImpacto(f, el) {
    const vivo = el.classList.contains('vc'), val = Math.abs(parseInt(f.txt, 10)) || 0, pal = f.cls === 'p', venceu = f.cls === 'v';
    const climax = U.fxClimax; U.fxClimax = false;
    const R = U.fxRect, pos = R ? { x: R.left + R.width / 2, y: R.top + R.height / 2 } : null;
    if (vivo && !venceu) {
      const forca = Math.min(1, val / 10);
      if (climax) { FX.vinheta(800); FX.onda(el, pal ? '#5b93ff' : '#ff7a4a'); }
      FX.impacto(el, { forca: climax ? 1 : forca }).then(() => FX.juice(el, .25 + .4 * forca));
      FX.particulas(el, pal ? 'palavra' : 'faisca', { qtd: 14 + Math.round(forca * 26) * (climax ? 2 : 1), dy: -1, espalha: Math.PI * 1.2 });
      FX.trauma(pal ? .12 : climax ? .8 : .18 + .5 * forca);
      FX.numero(el, f.txt, { tipo: pal ? 'palavra' : 'dano', valor: val });
    } else {
      if (climax && pos) FX.onda(el, pal ? '#5b93ff' : '#ff7a4a');
      FX.numero(null, f.txt, { tipo: 'ouro', valor: 25, x: pos ? pos.x : undefined, y: pos ? pos.y : undefined });
      if (pos) FX.particulas(pos, 'ouro', { qtd: 26 });
      FX.trauma(climax ? .7 : .3);
    }
  }
  const SEM_MOV = matchMedia("""),

    ('seta curva no arrasto (no lugar do clone da carta)',
     "voa = el.cloneNode(true); voa.className = 'cm cm-voa'; voa.removeAttribute('data-uid'); voa.style.cssText = `width:${r.width}px`; document.body.appendChild(voa);",
     "if (window.FX) { const st = FX.seta(el); voa = st.el; voa._seta = st; } else { voa = el.cloneNode(true); voa.className = 'cm cm-voa'; voa.removeAttribute('data-uid'); voa.style.cssText = `width:${r.width}px`; document.body.appendChild(voa); }"),

    ('seta segue o dedo',
     "voa.style.left = e.clientX + 'px'; voa.style.top = e.clientY + 'px';\n      const s = sob(e);",
     "const s = sob(e); if (voa._seta) voa._seta.mover(e.clientX, e.clientY, !!s); else { voa.style.left = e.clientX + 'px'; voa.style.top = e.clientY + 'px'; }"),

    ('limpa a seta',
     "document.querySelectorAll('.cm-voa').forEach(x => x.remove());",
     "document.querySelectorAll('.cm-voa, .fx-seta').forEach(x => x.remove());"),

    ('guarda a posição da carta para ampliar até a leitura',
     "U.segurou = true; el.classList.remove('inclina'); U.insp = +el.dataset.uid;",
     "U.segurou = true; U.fxDe = el.getBoundingClientRect(); el.classList.remove('inclina'); U.insp = +el.dataset.uid;"),

    ('turno novo: intenções e energia animadas',
     "U.invasao = null; if (P.fim) U.folha = 'fim'; render();",
     "U.invasao = null; U.fxTurnoNovo = true; if (P.fim) U.folha = 'fim'; render();"),
]

# Camada de beleza e clareza (05/12/2026), por cima das Etapas 1 e 2 já integradas no jogo.
TROCAS_BELEZA = [
    ('Vulto novo sobe da Névoa (só depois que o resumo do turno fecha)',
     "const r = renderBase();\n    try { f1({ entrada: true }); f2({ entrada: false }); f3(); fxDepois(); } catch (e) { console.warn('fx', e); }",
     """const vA = U.fxVBase || new Set([...$.querySelectorAll('.mesa .vc[data-v]')].map(e => e.dataset.v));
    const r = renderBase();
    try { f1({ entrada: true }); f2({ entrada: false }); f3();
      if (U.invasao) U.fxVBase = vA; else { U.fxVBase = null; let k = 0; if (vA.size) $.querySelectorAll('.mesa .vc[data-v]').forEach(e => { if (!vA.has(e.dataset.v)) FX.surgir(e, 150 * k++); }); }
      fxDepois(); } catch (e) { console.warn('fx', e); }"""),

    ('ambiente: névoa, luz do braseiro, vinheta, Vultos vivos, cartas jogáveis',
     "  function fxDepois() {\n",
     """  function fxDepois() {
    const mesa = $.querySelector('.mesa.playmat');
    if (mesa) FX.ambiente(mesa, { luzes: [mesa.querySelector('#braseiro')], fracas: [...mesa.querySelectorAll('.cidade3 .dt')].filter((_, i, a) => i === 0 || i === a.length - 1) });
"""),

    ('dados que ensinam: +1 sobre o que conta, cinza no que não conta',
     "if (conta(x)) e.classList.add('conta');",
     "if (conta(x)) { e.classList.add('conta'); if (window.FX) FX.dadoConta(e, d.cam !== 'E' && x.f === 'X' ? '+1 ★' : '+1', d.cam === 'E' || !FX.PAL[x.f] ? null : FX.PAL[x.f].ic); } else if (window.FX) FX.dadoFora(e);"),
    ('placa do alvo sobre o texto do Vulto (a arte, a Vida e o Ataque continuam à vista); intenções em pergaminho envelhecido',
     '</head>',
     """<style id="fx-clareza">
.vc .prev { top: auto; bottom: 4%; font-size: 16px; padding: 5px 9px 5px; animation-duration: .22s; }
.vc .prev small { font-size: 13px; }
.int { background: linear-gradient(170deg, #dccaa0, #b99f6e); }
.explica-bolha.fx-cauda::before { content: ""; position: absolute; left: var(--tx, 50%); width: 18px; height: 18px; margin-left: -9px; rotate: 45deg;
  background: inherit; box-shadow: inherit; clip-path: polygon(0 0, 100% 0, 0 100%); }
.explica-bolha.fx-cauda.de-cima::before { top: -9px; }
.explica-bolha.fx-cauda.de-baixo::before { bottom: -9px; rotate: 225deg; }
</style>
</head>"""),

    ('"O que é?": guarda a peça achada',
     "for (let n = top; n && n !== document.body && !achou; n = n.parentElement) achou = EXPLICA.find(g => n.matches(g[0]));",
     "for (let n = top; n && n !== document.body && !achou; n = n.parentElement) { achou = EXPLICA.find(g => n.matches(g[0])); if (achou) EXP.fxAlvo = n; }"),

    ('"O que é?": foco de luz na peça e bolha ao lado dela, com a ponta apontando',
     "const H = innerHeight, emCima = ev.clientY > H * 0.55;",
     """const H = innerHeight; let emCima = ev.clientY > H * 0.55;
      if (achou && EXP.fxAlvo && window.FX) { const al = EXP.fxAlvo, r = al.getBoundingClientRect(); FX.foco(al);
        emCima = r.top + r.height / 2 > H * 0.5; b.classList.add('fx-cauda', emCima ? 'de-baixo' : 'de-cima'); b.style.setProperty('--tx', Math.max(26, Math.min(innerWidth - 50, r.left + r.width / 2 - 12)) + 'px');
        b.style[emCima ? 'bottom' : 'top'] = `${emCima ? Math.max(faixa.offsetHeight + 16, H - r.top + 16) : Math.min(H - 200, r.bottom + 16)}px`; document.body.appendChild(b); EXP.bolha = b; EXP.fxAlvo = null; Som.toca && Som.toca('clique'); return; }
      if (window.FX) FX.foco(null);"""),

    ('"O que é?": apaga o foco ao sair',
     "function explicaDesligar() { if (!EXP) return;",
     "function explicaDesligar() { if (!EXP) return; if (window.FX) FX.foco(null);"),
    ('mão em leque: as cartas abrem em arco e sobem ao tocar (Etapa 1 do laboratório que faltou mandar)',
     '</head>',
     """<style id="fx-cartas">
.mao .cm { rotate: var(--leque-r, 0deg); translate: 0 var(--leque-y, 0px); transition: transform .18s ease-out, filter .18s, margin .18s, rotate .22s cubic-bezier(.2,.9,.3,1.2), translate .22s cubic-bezier(.2,.9,.3,1.2); }
.mao .cm.inclina { rotate: 0deg; translate: 0 -18px; }
.mao .cm.mirando { rotate: 0deg; translate: 0 0; }
.hp { position: relative; } .hp .fx-fantasma { position: absolute; left: 0; top: 0; bottom: 0; background: #fff2d6; border-radius: inherit; }
.hp i:not(.fx-fantasma) { position: relative; z-index: 1; }
</style>
</head>"""),

    ('leque recalculado a cada desenho da mão; recompensa revelada por raridade; compra saindo das Brumas',
     "    const mesa = $.querySelector('.mesa.playmat');\n",
     """    const maoEl = $.querySelector('#mao'); if (maoEl) FX.leque(maoEl, { maxGraus: 6, queda: 10 });
    if (U.folha === 'recompensa' && P.recompensa) { const ch = P.recompensa.join(); if (U.fxRevelou !== ch) { U.fxRevelou = ch;
      $.querySelectorAll('[data-rec]').forEach((b, i) => { const r = C[b.dataset.rec] && C[b.dataset.rec].rar; FX.revelar(b, r === 'exclusiva' || r === 'rara' ? 'rara' : r === 'incomum' ? 'incomum' : 'comum', 250 + i * 260); }); } }
    if (U.fxTurnoNovo && !U.invasao && !U.folha && maoEl) { const pb = $.querySelector('.pilhas span'); if (pb) FX.comprar(pb, [...maoEl.querySelectorAll('.cm[data-uid]')]); }
    const mesa = $.querySelector('.mesa.playmat');
"""),

    ('barra de vida com fantasma: o pedaço perdido fica claro e escorre depois do golpe',
     "    const vA = U.fxVBase || ",
     """    const hpA = new Map([...$.querySelectorAll('.mesa .vc[data-v] .hp > i:not(.fx-fantasma)')].map(i => [i.closest('.vc').dataset.v, parseFloat(i.style.width) || 0]));
    setTimeout(() => $.querySelectorAll('.mesa .vc[data-v] .hp > i:not(.fx-fantasma)').forEach(i => { const a = hpA.get(i.closest('.vc').dataset.v), b = parseFloat(i.style.width) || 0;
      if (a > b + .5) { const g = document.createElement('i'); g.className = 'fx-fantasma'; g.style.width = a + '%'; i.parentNode.insertBefore(g, i);
        let t = 0; const escorre = () => { if (document.querySelector('.rolagem') && t++ < 60) return setTimeout(escorre, 100);
          g.animate([{ width: a + '%' }, { width: a + '%', offset: .4 }, { width: b + '%' }], { duration: 1000 / (FX.velocidade || 1), easing: 'cubic-bezier(.4,0,.2,1)', fill: 'forwards' }); }; escorre(); } }), 0);
    const vA = U.fxVBase || """),

    ('encerrar turno: a mão voa para o Descarte antes do resumo (só no modo em que a mão é descartada)',
     "  function encerrarTurno() {\n    if (!P || P.fim) return;",
     """  function encerrarTurno() {
    if (!P || P.fim) return;
    if (window.FX && P.ritmo && !U.fxDescartando && !U.ocupado) { const cs = [...$.querySelectorAll('.mao .cm[data-uid]')], pd = $.querySelectorAll('.pilhas span')[1];
      if (cs.length && pd) { U.fxDescartando = true; U.ocupado = true; FX.descartar(cs, pd).then(() => { U.ocupado = false; encerrarTurno(); U.fxDescartando = false; }); return; } }"""),
    ('Palavra: guarda o que cada trilha ganhou e se o Vulto foi convencido',
     "    const pr = r.passos.find(p => p.t === 'progresso');",
     "    const pr = r.passos.find(p => p.t === 'progresso');\n    U.fxPal = pr && pr.cam === 'P' ? { C: pr.prog.C - pr.antes.C, V: pr.prog.V - pr.antes.V, U: pr.prog.U - pr.antes.U } : null; U.fxConv = !!(r.venceu && !r.rei && r.caminho === 'P');"),

    ('Palavra: Vulto convencido vira aliado e a carta voa para a mão (a Espada continua se desfazendo em névoa)',
     "document.body.appendChild(cl); FX.dissolver(cl).then(() => cl.remove()); } }",
     "document.body.appendChild(cl); (r.caminho === 'P' && FX.convencer ? FX.convencer(cl, $.querySelector('#mao')) : FX.dissolver(cl)).then(() => cl.remove()); } }"),

    ('Palavra: ícones voam até as trilhas de Confiança, Valor e Urgência, no lugar do número de dano',
     "    if (vivo && !venceu) {",
     "    if (vivo && !venceu && pal && U.fxPal && FX.palavraSobe) { const g = U.fxPal; U.fxPal = null; if (climax) { FX.vinheta(800); FX.onda(el, '#5b93ff'); } FX.palavraSobe(el, g); return; }\n    if (vivo && !venceu) {"),

    ('Palavra: sem o número "VENCEU" quando o Vulto foi convencido (o letreiro do convencimento já diz)',
     "    } else {\n      if (climax && pos) FX.onda(el, pal ? '#5b93ff' : '#ff7a4a');",
     "    } else {\n      if (U.fxConv) { U.fxConv = false; return; }\n      if (climax && pos) FX.onda(el, pal ? '#5b93ff' : '#ff7a4a');"),
    ('resultado da jogada em pergaminho, embaixo, sem cobrir o Vulto e as trilhas que estão subindo',
     '</head>',
     """<style id="fx-resultado">
.toast.v, .toast.f { top: auto; bottom: 10px; background: linear-gradient(170deg, var(--perg1, #f7eed6), var(--perg2, #e4cf9f)); color: var(--tinta, #3b2a17);
  box-shadow: 0 0 0 1.5px var(--moldura, #8a6a32), 0 0 0 3px rgba(247,238,214,.55), 0 8px 22px rgba(0,0,0,.65); border-top: 4px solid var(--safira, #1f56b3); }
.toast.v { border-top-color: #2f8a5a; }
.toast.v .tt b, .toast.f .tt b { color: #5a3a12; } .toast.v .tt b { color: #1f6b45; }
.toast.v .tt span, .toast.f .tt span, .toast.v li, .toast.f li, .toast.v, .toast.f { color: var(--tinta, #3b2a17); }
</style>
</head>"""),
]


def aplicar(txt):
    """Aplica cada troca uma vez. Se o jogo já tem a troca (a versão já integrou aquela etapa), pula."""
    falhas, ja = [], 0
    base = TROCAS
    if 'function fxDepois()' in txt:   # a versão já integrou as Etapas 1 e 2 (e pode ter ajustado o código depois)
        ja, base = len(TROCAS), []
    belezas = TROCAS_BELEZA
    if 'FX.foco(' in txt:   # a versão já integrou a revisão de clareza (placa, intenções, "O que é?") com ajustes próprios
        pulam = [t for t in TROCAS_BELEZA if t[0].startswith(('placa do alvo', '"O que é?"'))]
        ja += len(pulam); belezas = [t for t in TROCAS_BELEZA if t not in pulam]
    for nome, velho, novo in base + belezas:
        if novo in txt:
            ja += 1
            continue
        n = txt.count(velho)
        if n != 1:
            falhas.append(f'{nome}: trecho encontrado {n} vezes')
            continue
        txt = txt.replace(velho, novo)
    if ja:
        print(f'{ja} trocas já estavam no jogo')
    return txt, falhas


def main():
    if len(sys.argv) not in (3, 4):
        sys.exit(__doc__)
    ori, dst = pathlib.Path(sys.argv[1]), pathlib.Path(sys.argv[2])
    unico = len(sys.argv) == 4 and sys.argv[3] == '--unico'
    dst.mkdir(parents=True, exist_ok=True)
    txt, falhas = aplicar((ori / 'index.html').read_text(encoding='utf-8'))
    # a prévia não procura versão nova no site (senão pularia para o jogo sem efeitos)
    txt = txt.replace('fetch("../../versao.txt?t="', 'false&&fetch("../../versao.txt?t="')
    if unico:
        versao = ori.resolve().name
        fx = FX.read_text(encoding='utf-8')
        assert '</script' not in fx
        txt = txt.replace('<script src="fx.js"></script>', '<script>\n' + fx + '\n</script>', 1)
        txt = txt.replace('<head>', f'<head>\n<base href="/jogar/arcvalion-553aded5/r/{versao}/">\n<!-- PRÉVIA COM EFEITOS (fx.js): usa as imagens e sons da versão {versao} do jogo publicado -->', 1)
        txt = txt.replace('<meta name="viewport"', '<meta name="robots" content="noindex, nofollow">\n<meta name="viewport"', 1)
    else:
        shutil.copy(FX, dst / 'fx.js')
    (dst / 'index.html').write_text(txt, encoding='utf-8')
    for f in falhas:
        print('FALHOU:', f)
    print(f'{len(TROCAS) + len(TROCAS_BELEZA) - len(falhas)}/{len(TROCAS) + len(TROCAS_BELEZA)} trocas no resultado')
    sys.exit(1 if falhas else 0)


if __name__ == '__main__':
    main()
