# Amostras do molde "vulto2" (placa da frase menor), sem tocar nas cartas oficiais.
# Uso: python3 ferramentas/amostra_vulto2.py [id_vulto ...]
# Saída: roguelite/kit_web/amostra_vulto2/{jogo,mao}/<id>.webp e roguelite/kit_web/manifesto_amostra_vulto2.json
import json, os, subprocess, sys, tempfile
from PIL import Image
import render_kit as R

IDS = sys.argv[1:] or ['golpe_do_cacador_vulto', 'juramento_publico_vulto', 'hora_da_coragem_vulto']
SAI = os.path.join(R.SAIDA, 'amostra_vulto2')


def main():
    cartas = [c for c in R.dados() if c['id'] in IDS]
    tmp = tempfile.mkdtemp()
    for c in cartas:
        c['mold'] = 'vulto2'
        fundo = os.path.join(tmp, f"f_{c['id']}.png")
        c['B'] = R.comp(os.path.join(R.MOLDE, 'vulto2_c.png'), os.path.join(R.MOLDE, 'caixas_vulto2_b.json'), c['arte'], fundo, c.get('desloc', .5))
        c['fundo'] = 'file://' + fundo; c['png'] = os.path.join(tmp, f"r_{c['id']}.png")
    lista = os.path.join(tmp, 'cartas.json'); json.dump(cartas, open(lista, 'w'), ensure_ascii=False)
    out = os.path.join(tmp, 'pal.json'); js = os.path.join(tmp, 'shot.js')
    open(js, 'w').write("""const {chromium}=require('playwright');const fs=require('fs');const L=require(process.argv[2]);(async()=>{
const b=await chromium.launch();const p=await b.newPage({viewport:{width:1360,height:2048}});
await p.goto('file://'+process.argv[3]);await p.waitForFunction(()=>window.PRONTO);const P={};
for(const c of L){P[c.id]=await p.evaluate(D=>window.montar(D),c);await p.waitForTimeout(80);await p.screenshot({path:c.png,omitBackground:true});}
fs.writeFileSync(process.argv[4],JSON.stringify(P));await b.close();})();""")
    subprocess.run(['node', js, lista, os.path.join(R.MOLDE, 'kit_carta.html'), out], check=True, cwd=R.RAIZ)
    P = json.load(open(out)); man = {'cartas': {}}
    W = R.FUNDO_ENTALHE
    for c in cartas:
        img = R.recortar(Image.open(c['png']), 'esq')
        for t, w in (('jogo', 680), ('mao', 340)):
            os.makedirs(os.path.join(SAI, t), exist_ok=True)
            img.resize((w, round(2048 * w / 1360)), Image.LANCZOS).save(os.path.join(SAI, t, c['id'] + '.webp'), quality=84, method=6)
        B = c['B']
        man['cartas'][c['id']] = dict(nome=c['nome'], lado='vulto', molde='vulto2', frente=c['id'][:-6],
            encaixe_sup=R.fr([0, R.SLOTS['sup'][0], W, R.SLOTS['sup'][1]]), encaixe_inf=R.fr([0, R.SLOTS['inf'][0], W, R.SLOTS['inf'][1]]),
            vida_base=c.get('vida'), ataque_base=c.get('ataque'), familia=c.get('familia'),
            arte=R.fr(B['arte']), vida=R.fr(B['vida']), ataque=R.fr(B['ataque']), marcas=R.fr(B['marcas']), texto=R.fr(B['texto']),
            palavra={k: R.fr(b) for k, b in (P.get(c['id']) or {}).items()})
    man['nota'] = ('Amostra do molde vulto2 (05/12/2026): a caixa da frase passou de 401 para 250 px (de 1360x2048) e a janela da arte, '
                   'com o escudo da Vida, o círculo do Ataque, a faixa de marcas e a faixa do tipo, desceu 151 px. '
                   'Mesmo formato do manifesto.json (frações [x0, y0, x1, y1]); as caixas de Espada, Palavra e rodapé não mudaram.')
    json.dump(man, open(os.path.join(R.SAIDA, 'manifesto_amostra_vulto2.json'), 'w'), ensure_ascii=False, indent=1)
    print('ok', len(cartas))


if __name__ == '__main__':
    main()
