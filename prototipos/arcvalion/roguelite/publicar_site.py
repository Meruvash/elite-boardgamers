# Copia o jogo do navegador (mesa/) para uma pasta do site, como página escondida:
# fora do Google (noindex) e sem link em nenhuma página; só joga quem tem o endereço.
# Uso: python3 -I publicar_site.py <pasta de destino dentro do checkout da main> <endereço público da pasta>
import os, shutil, sys

ORIG = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'mesa')
DEST = sys.argv[1]
URL = sys.argv[2].rstrip('/') + '/'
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
cabeca = ('<!doctype html>\n<html lang="pt-BR">\n<head>\n<meta charset="utf-8">\n'
          '<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">\n'
          '<meta name="robots" content="noindex, nofollow, noarchive">\n'
          '<meta name="theme-color" content="#120d16">\n'
          # prévia do link (WhatsApp, Instagram, Telegram, X): arte da vitória com o nome do jogo, 1200x630
          '<meta name="description" content="Desça na Névoa e vença os Vultos com a Espada ou com a Palavra. Jogo de cartas para jogar no celular.">\n'
          '<meta property="og:type" content="website">\n'
          '<meta property="og:site_name" content="Elite Boardgamers">\n'
          '<meta property="og:title" content="Arcvalion: desça na Névoa">\n'
          '<meta property="og:description" content="Vença os Vultos com a Espada ou com a Palavra. Jogo de cartas para jogar no celular.">\n'
          f'<meta property="og:url" content="{URL}">\n'
          f'<meta property="og:image" content="{URL}img/capa_link.jpg">\n'
          '<meta property="og:image:type" content="image/jpeg">\n'
          '<meta property="og:image:width" content="1200">\n<meta property="og:image:height" content="630">\n'
          '<meta property="og:image:alt" content="Um mercador olha a cidade de Arcvalion acima da névoa, com o nome do jogo.">\n'
          '<meta property="og:locale" content="pt_BR">\n'
          '<meta name="twitter:card" content="summary_large_image">\n'
          f'<meta name="twitter:image" content="{URL}img/capa_link.jpg">\n'
          )
corpo = miolo.replace('<meta charset="utf-8">\n', '', 1).replace('<meta name="claude:viewport-fit-sides" content="cover">\n', '').replace('<title>Arcvalion Teste 1</title>', '<title>Arcvalion: desça na Névoa</title>')
# o <style> e o resto ficam no body: o navegador aceita, e o título e as metas ficam no head
i = corpo.index('<link rel="stylesheet"')
pagina = cabeca + corpo[:i] + corpo[i:corpo.index('</style>') + 8] + '\n</head>\n<body>\n' + corpo[corpo.index('</style>') + 8:] + '\n</body>\n</html>\n'
open(os.path.join(DEST, 'index.html'), 'w', encoding='utf-8').write(pagina)
print('ok', DEST, sum(len(f) for _, _, f in os.walk(DEST)), 'arquivos')
