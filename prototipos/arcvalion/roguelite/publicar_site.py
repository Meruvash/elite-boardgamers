# Copia o jogo do navegador (mesa/) para uma pasta do site, como página escondida:
# fora do Google (noindex) e sem link em nenhuma página; só joga quem tem o endereço.
# Uso: python3 -I publicar_site.py <pasta de destino dentro do checkout da main>
import os, shutil, sys

ORIG = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'mesa')
DEST = sys.argv[1]
FORA = ('.md', '.py')

if os.path.isdir(DEST):
    shutil.rmtree(DEST)
for raiz, pastas, arquivos in os.walk(ORIG):
    rel = os.path.relpath(raiz, ORIG)
    for a in arquivos:
        if a.endswith(FORA) or a.startswith('simular_') or a == 'index.html':
            continue
        os.makedirs(os.path.join(DEST, rel), exist_ok=True)
        shutil.copy2(os.path.join(raiz, a), os.path.join(DEST, rel, a))

# o index.html do protótipo é só o miolo (o Artifact põe o esqueleto); no site ele precisa da página inteira
miolo = open(os.path.join(ORIG, 'index.html'), encoding='utf-8').read()
cabeca = ('<!doctype html>\n<html lang="pt-BR">\n<head>\n'
          '<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">\n'
          '<meta name="robots" content="noindex, nofollow, noarchive">\n'
          '<meta name="theme-color" content="#120d16">\n')
corpo = miolo.replace('<meta name="claude:viewport-fit-sides" content="cover">\n', '')
# o <style> e o resto ficam no body: o navegador aceita, e o título e as metas ficam no head
i = corpo.index('<link rel="stylesheet"')
pagina = cabeca + corpo[:i] + corpo[i:corpo.index('</style>') + 8] + '\n</head>\n<body>\n' + corpo[corpo.index('</style>') + 8:] + '\n</body>\n</html>\n'
open(os.path.join(DEST, 'index.html'), 'w', encoding='utf-8').write(pagina)
print('ok', DEST, sum(len(f) for _, _, f in os.walk(DEST)), 'arquivos')
