/* demo.js: prévia DIRETA (pedido do autor, 05/12/2026: "em vez de me direcionar direto para onde eu vou ver as mudanças,
 * você faz eu abrir o jogo inteiro e ficar procurando"). Com ?demo=<cena> na prévia, o jogo abre já na cena da mudança,
 * toca sozinho e mostra no alto uma faixa com o que olhar e os botões "Ver de novo" e "Vitrine".
 * Cada cena nova da sessão de gráficos ganha uma entrada em CENAS, abaixo, e um cartão na vitrine (previa/index.html).
 * Só da prévia: não vai para o jogo. Licença MIT. */
(function (global) {
  'use strict';
  const q = new URLSearchParams(location.search), ID = q.get('demo');
  if (!ID) return;
  const dorme = ms => new Promise(r => setTimeout(r, ms));
  const ate = async (f, ms = 8000) => { const t = Date.now(); while (Date.now() - t < ms) { const x = f(); if (x) return x; await dorme(100); } return null; };
  const clica = el => el && el.dispatchEvent(new MouseEvent('click', { bubbles: true }));
  const botao = txt => [...document.querySelectorAll('button')].find(b => b.offsetParent && b.textContent.trim().startsWith(txt));
  const ctx = () => ({ P: global.MESA_DEBUG && global.MESA_DEBUG(), M: global.MESA });
  // começa uma luta avulsa, sem o treino
  async function luta() {
    try { localStorage.setItem('arc_treino_visto', '1'); } catch (e) {}
    clica(await ate(() => document.getElementById('jogar')));
    await ate(() => document.querySelector('.mao .cm'), 10000);
    for (const t of ['Entendi', 'Pular', 'Pular mesmo']) { const b = botao(t); if (b) { clica(b); await dorme(400); } }
    await dorme(600);
  }
  const bairros = () => [['celeiro', 'Celeiro'], ['mercado', 'Mercado'], ['forja', 'Forja'], ['muralha', 'Muralha']].map(([id, nome]) => ({ id, nome, integ: 4, max: 5, caido: false, prot: 0 }));
  const foto = o => ({ ondas: { campo: null, muralha: null, portao: null }, acamp: [[], [], [], []], bairros: bairros(), alvo: -1, vida: 20, merc: 1, rei: null, ...o });
  const REI = { nome: 'A Carpideira da Névoa', arte: 'cartas/mao/carpideira.webp', vida: 13, max: 13, atk: 3, fora: false, alvo: 3, vencido: false, palavra: false };

  // as cenas. olhar: o que o autor deve observar (curto). roda: toca a cena; pode repetir.
  const CENAS = {
    chefe: { titulo: 'Chefe no tabuleiro', olhar: 'A peça grande do chefe: entra pela Névoa, ataca a Muralha e você, e cai quando a Vida zera.',
      async roda() {
        await TAB.invasao(foto({}), foto({ rei: REI }), { passos: [{ t: 'rei', txt: 'x' }] });
        const d = foto({ rei: { ...REI, atk: 4 } }); d.bairros[3].integ = 2; d.vida = 16;
        await TAB.invasao(foto({ rei: REI }), d, { passos: [{ t: 'devastar', di: 3, ataque: 3, def: 0, dano: 2, txt: REI.nome + ' ataca a cidade (Muralha)' }, { t: 'chefe', nome: REI.nome, dano: 4, guarda: 0 }] });
        await TAB.mudou(foto({ rei: REI }), foto({ rei: { ...REI, vida: 6 } }), {});
        await TAB.mudou(foto({ rei: { ...REI, vida: 6 } }), foto({ rei: { ...REI, vida: 0, vencido: true }, acabou: true }), {});
      } },
    marcos: { titulo: 'Marcos da Névoa', olhar: 'No alto do tabuleiro, o marco de cada profundeza: Criptas, Rio, Salões, Floresta e o Coração pulsando.',
      async roda() { for (const m of ['criptas', 'rio', 'saloes', 'floresta', 'coracao']) await TAB.invasao(foto({ marco: m }), foto({ marco: m, alvo: 3 }), { passos: [] }); } },
    explica: { titulo: 'A carta explica o que faz', olhar: 'A carta abre ampliada e, embaixo dela, uma cena curta em laço mostra o efeito. Depois de alguns ciclos, abre outra carta (Espada, depois Palavra).',
      async roda({ M }) {
        const P = global.MESA_DEBUG(); const tipos = ['E', 'P', 'EP'];
        const cartas = tipos.map(t => P.mao.find(i => M.EF[i.id].cam === t)).filter(Boolean);
        for (const c of (cartas.length ? cartas : P.mao.slice(0, 2))) {
          const U = (0, eval)('U'); U.insp = c.uid; U.folha = 'inspecionar'; global.render();
          await dorme(9000);
          const v = document.getElementById('fechar'); if (v) clica(v); await dorme(700);
        }
      } },
    dados: { titulo: 'Dados que ensinam a regra', olhar: 'Na rolagem: a régua de 1 a 20 mostra a faixa que conta e onde cada dado caiu. Os +1 se somam e o total voa até o Vulto.',
      async roda({ M }) {
        // joga uma carta de Espada e depois uma de Palavra, cada uma no primeiro Vulto que ela alcança (e mais uma, se houver)
        for (const cam of ['E', 'P', 'E', 'P']) {
          const P = global.MESA_DEBUG(); const c = P.mao.find(i => M.podeJogar(P, i) && M.EF[i.id].cam === cam && M.alvosDe(P, i).length);
          if (!c) continue;
          if (document.querySelector('.rolagem')) await ate(() => !document.querySelector('.rolagem'), 8000);
          clica(document.querySelector(`.mao .cm[data-uid="${c.uid}"]`)); await dorme(800);
          clica(await ate(() => document.querySelector('.vc.alvo'), 3000));
          await ate(() => document.querySelector('.rolagem'), 4000); await ate(() => !document.querySelector('.rolagem'), 12000);
          await dorme(2200);
        }
      } },
    vercarta: { titulo: 'Selo "Ver carta"', olhar: 'Segure o dedo parado numa carta da mão: o selo aparece e, quando o anel fecha, a carta abre. Solte antes e ela não abre.',
      async roda() { const c = document.querySelectorAll('.mao .cm')[2]; if (c) c.animate([{ translate: '0 0' }, { translate: '0 -14px' }, { translate: '0 0' }], { duration: 700, iterations: 3 }); } }
  };

  function faixa(c) {
    const st = document.createElement('style');
    st.textContent = `#demo-faixa { position: fixed; left: 8px; right: 8px; top: max(8px, env(safe-area-inset-top)); z-index: 2147483000; display: grid; grid-template-columns: 1fr auto; gap: 6px 10px; align-items: center;
      padding: 9px 12px; border-radius: 12px; background: rgba(14,20,40,.94); box-shadow: 0 0 0 1.5px #8fb8ff, 0 8px 22px rgba(0,0,0,.6); color: #eef4ff; font: 500 15px/1.3 var(--f-ui, sans-serif); }
      #demo-faixa b { font: 800 16px var(--f-ui, sans-serif); color: #bfe3ff; } #demo-faixa .bts { display: flex; gap: 6px; }
      #demo-faixa button, #demo-faixa a { font: 700 14px var(--f-ui, sans-serif); color: #10131f; background: #bfe3ff; border: 0; border-radius: 99px; padding: 7px 12px; text-decoration: none; white-space: nowrap; }
      #demo-faixa a { background: transparent; color: #bfe3ff; box-shadow: inset 0 0 0 1.5px #bfe3ff; }
      #demo-faixa.min { left: auto; grid-template-columns: auto; } #demo-faixa.min .txt { display: none; }`;
    document.head.appendChild(st);
    const f = document.createElement('div'); f.id = 'demo-faixa';
    f.innerHTML = `<div class="txt"><b>${c.titulo}</b><br>${c.olhar}</div><div class="bts"><button type="button" id="demo-de-novo">Ver de novo</button><a href="/prototipos/arcvalion/graficos/previa/">Vitrine</a></div>`;
    document.body.appendChild(f);
    // tocar no texto encolhe a faixa (para ela não atrapalhar quem quer jogar a cena)
    f.querySelector('.txt').addEventListener('click', () => f.classList.toggle('min'));
    f.querySelector('#demo-de-novo').addEventListener('click', () => location.reload());
    setTimeout(() => f.classList.add('min'), 5000);   // depois de lido, encolhe para o canto e libera o título das cenas
    f.addEventListener('pointerdown', e => e.stopPropagation());
  }

  addEventListener('load', async () => {
    const c = CENAS[ID]; if (!c) return;
    faixa(c);
    try { await luta(); await c.roda(ctx()); } catch (e) { console.warn('demo', e); }
  });
  global.DEMO = { CENAS };
})(window);
