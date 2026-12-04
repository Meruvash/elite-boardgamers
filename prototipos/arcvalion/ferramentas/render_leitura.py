# VERSÃO DE LEITURA das frentes do mercador (pedido do autor, 04/12/2026: "o tamanho das letras está muito pequeno
# para pessoas de mais idade"; "não pode ficar feio nem descaracterizar as cartas"). Mesma moldura, fontes e cores do
# render_kit; o painel de texto ocupa o lugar de Apoio e Ardil (o digital não usa) e a letra do efeito vai a 84 px
# (42 px na imagem de 680, uns 16 px na tela do celular), descendo no máximo a 68 px. Moldura: molde_leitura.py.
# Uso: python3 ferramentas/render_leitura.py [id ...]   Saída: roguelite/kit_web/leitura/<id>.webp (680 de largura)
import json, os, re, subprocess, sys, tempfile
from PIL import Image
import render_kit as RK
import molde_leitura

# Texto digital (motor_mesa.js, TEXTO_NOVO, branch do jogo web, 04/12/2026): estas quatro mudaram no digital v0.3.
TEXTO_NOVO = {
    'carrocas_em_barricada': '<b>Espada +2</b> contra 1 Vulto. O Distrito onde você está ganha <b>+2 Defesa</b> neste turno.',
    'escudo_da_muralha': '<b>Espada +2</b> contra 1 Vulto. O Distrito onde você está ganha <b>+3 Defesa</b> neste turno e você recupera <b>2 de Vida</b>.',
    'bolsa_de_viagem': '<b>Espada +1</b> contra 1 Vulto. Ganhe <b>2 Crédito</b>.',
    'tregua_armada': '<b>Palavra: +1 ícone à escolha</b> em 1 Pessoa. Se ela estava na Espada, passa para a Palavra sem perder o progresso.',
}
SAIDA = os.path.join(RK.SAIDA, 'leitura')


def main():
    so = [x for x in sys.argv[1:] if not x.startswith('--')]
    cartas = [c for c in RK.dados() if c['kind'] == 'frente' and (not so or c['id'] in so)]
    vistos = set(); cartas = [c for c in cartas if not (c['id'] in vistos or vistos.add(c['id']))]
    tmp = tempfile.mkdtemp(); molduras = {}
    for m in {c['mold'] for c in cartas}:
        im, B = molde_leitura.gerar(m); p = os.path.join(tmp, f'{m}.png'); j = os.path.join(tmp, f'{m}.json')
        im.save(p); json.dump(B, open(j, 'w')); molduras[m] = (p, j)
    for c in cartas:
        if c['id'] in TEXTO_NOVO: c['x'] = TEXTO_NOVO[c['id']]
        fundo = os.path.join(tmp, f"f_{c['id']}.png")
        c['B'] = RK.comp(molduras[c['mold']][0], molduras[c['mold']][1], c['arte'], fundo, c.get('desloc', .5))
        c['fundo'] = 'file://' + fundo; c['png'] = os.path.join(tmp, f"r_{c['id']}.png")
    lista = os.path.join(tmp, 'cartas.json'); json.dump(cartas, open(lista, 'w'), ensure_ascii=False)
    out = os.path.join(tmp, 'info.json'); js = os.path.join(tmp, 'shot.js')
    open(js, 'w').write("""const {chromium}=require('playwright');const fs=require('fs');const L=require(process.argv[2]);(async()=>{
const b=await chromium.launch();const p=await b.newPage({viewport:{width:1360,height:2048}});
await p.goto('file://'+process.argv[3]);await p.waitForFunction(()=>window.PRONTO);const P={};
for(const c of L){P[c.id]=await p.evaluate(D=>window.montar(D),c);await p.waitForTimeout(80);await p.screenshot({path:c.png,omitBackground:true});}
fs.writeFileSync(process.argv[4],JSON.stringify(P));await b.close();})();""")
    subprocess.run(['node', js, lista, os.path.join(RK.MOLDE, 'leitura_carta.html'), out], check=True, cwd=RK.RAIZ)
    P = json.load(open(out)); os.makedirs(SAIDA, exist_ok=True)
    for c in cartas:
        img = RK.cantos(Image.open(c['png'])).resize((680, 1024), Image.LANCZOS)
        img.save(os.path.join(SAIDA, c['id'] + '.webp'), quality=86, method=6)
        f = P[c['id']]['_fonte']; ok = P[c['id']]['_cabe']
        print(f"{c['id']:34s} letra {f / 2:.0f} px na de 680{'' if ok else '  NÃO COUBE'}")


if __name__ == '__main__':
    main()
