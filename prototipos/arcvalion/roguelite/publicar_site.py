# Copia o jogo do navegador (mesa/) para uma pasta do site, como página escondida:
# fora do Google (noindex) e sem link em nenhuma página; só joga quem tem o endereço.
# Uso: python3 -I publicar_site.py <pasta de destino dentro do checkout da main> <endereço público da pasta>
#
# Cache: o site manda o navegador guardar cada arquivo por 4 horas (cache-control max-age=14400). Para o
# celular nunca ficar com uma versão velha, cada publicação vai para uma pasta nova, r/<versão>/. O endereço
# curto (o que se compartilha) é uma página leve com a prévia do link: ela pergunta a versão atual ao site
# (versao.txt, sem usar o cache) e abre r/<versão>/. Ficam no site só a versão nova e a anterior, para quem
# estiver no meio de uma partida; o jogo de uma versão velha também pula sozinho para a nova.
import os, shutil, sys, time

ORIG = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'mesa')
# Trava (pedido do autor, 04/12/2026): só publica se TODO chefe e Elite bater na cidade e no mercador em todo turno.
import subprocess
_aqui = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'mesa')
for _nome in ('teste_chefes.js', 'teste_chefes_jogando.js', 'teste_treino.js', 'teste_cartas_novas.js', 'teste_lore_espolios.js', 'teste_etapa3.js', 'teste_custo_alto.js', 'teste_favor.js', 'teste_rendicao.js', 'teste_estrada.js', 'teste_acampados.js', 'teste_subchefes.js', 'teste_eventos_lugar.js', 'teste_bola_de_neve.js', 'teste_premio.mjs'):
    _t = subprocess.run(['node', _nome], cwd=_aqui, capture_output=True, text=True)
    if _t.returncode != 0:
        sys.exit('PUBLICAÇÃO CANCELADA: ' + _nome + ' falhou.\n' + _t.stdout[-3000:] + _t.stderr[-1000:])
DEST = sys.argv[1]
URL = sys.argv[2].rstrip('/') + '/'
FORA = ('.md', '.py')
VER = time.strftime('%Y%m%d-%H%M%S', time.gmtime())

# limpa a pasta, guardando só a última versão publicada (r/<versão>) para quem estiver jogando nela
os.makedirs(DEST, exist_ok=True)
antigas = sorted(d for d in os.listdir(os.path.join(DEST, 'r'))) if os.path.isdir(os.path.join(DEST, 'r')) else []
for nome in os.listdir(DEST):
    if nome != 'r':
        p = os.path.join(DEST, nome)
        shutil.rmtree(p) if os.path.isdir(p) else os.remove(p)
for velha in antigas[:-1]:
    shutil.rmtree(os.path.join(DEST, 'r', velha))

JOGO = os.path.join(DEST, 'r', VER)
for raiz, pastas, arquivos in os.walk(ORIG):
    rel = os.path.relpath(raiz, ORIG)
    for a in arquivos:
        if a.endswith(FORA) or a.startswith('simular_') or a == 'index.html':
            continue
        os.makedirs(os.path.join(JOGO, rel), exist_ok=True)
        shutil.copy2(os.path.join(raiz, a), os.path.join(JOGO, rel, a))

ROBOTS = '<meta name="robots" content="noindex, nofollow, noarchive">\n'
PREVIA = ('<meta name="theme-color" content="#120d16">\n'
          # prévia do link (WhatsApp, Instagram, Telegram, X): arte da vitória com o nome do jogo, 1200x630
          '<meta name="description" content="Desça na Névoa e vença os Vultos com a Espada ou com a Palavra. Jogo de cartas para jogar no celular.">\n'
          '<meta property="og:type" content="website">\n'
          '<meta property="og:site_name" content="Elite Boardgamers">\n'
          '<meta property="og:title" content="Arcvalion: desça na Névoa">\n'
          '<meta property="og:description" content="Vença os Vultos com a Espada ou com a Palavra. Jogo de cartas para jogar no celular.">\n'
          f'<meta property="og:url" content="{URL}">\n'
          f'<meta property="og:image" content="{URL}capa_link.jpg">\n'
          '<meta property="og:image:type" content="image/jpeg">\n'
          '<meta property="og:image:width" content="1200">\n<meta property="og:image:height" content="630">\n'
          '<meta property="og:image:alt" content="Um mercador olha a cidade de Arcvalion acima da névoa, com o nome do jogo.">\n'
          '<meta property="og:locale" content="pt_BR">\n'
          '<meta name="twitter:card" content="summary_large_image">\n'
          f'<meta name="twitter:image" content="{URL}capa_link.jpg">\n')
VIEW = '<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">\n'

# 1) o jogo, na pasta da versão: o index.html do protótipo é só o miolo (o Artifact põe o esqueleto)
miolo = open(os.path.join(ORIG, 'index.html'), encoding='utf-8').read()
corpo = miolo.replace('<meta charset="utf-8">\n', '', 1).replace('<meta name="claude:viewport-fit-sides" content="cover">\n', '').replace('<title>Arcvalion Teste 1</title>', '<title>Arcvalion: desça na Névoa</title>')
# se uma versão mais nova foi publicada, o jogo velho pula para ela (antes de começar a partida)
# Confere a versão ao carregar, toda vez que a aba volta a aparecer (o Safari do iPhone mantém a aba viva por dias) e a cada 3 minutos.
# Fora de uma Descida, pula sozinho para a versão nova. No meio de uma Descida, mostra uma faixa para o jogador atualizar quando quiser.
pula = ('<script>(function(){var v="' + VER + '",avisou=false;'
        'function emJogo(){try{return !!(window.DESCIDA_DEBUG&&window.DESCIDA_DEBUG())||!!(window.MESA_DEBUG&&window.MESA_DEBUG()&&window.MESA_DEBUG().rodada)}catch(e){return false}}'
        'function faixa(t){if(avisou)return;avisou=true;var d=document.createElement("button");d.id="versao-nova";'
        'd.textContent="Saiu uma versão nova do jogo. Toque aqui para atualizar (a Descida atual recomeça).";'
        'd.style.cssText="position:fixed;left:8px;right:8px;top:max(8px,env(safe-area-inset-top));z-index:9999;padding:10px 12px;border:0;border-radius:10px;background:#1f6b45;color:#eafff4;font:700 14px system-ui,sans-serif;box-shadow:0 4px 16px rgba(0,0,0,.6)";'
        'd.onclick=function(){location.replace("../"+t+"/")};document.body.appendChild(d)}'
        'function confere(){try{fetch("../../versao.txt?t="+Date.now(),{cache:"no-store"}).then(function(r){return r.ok?r.text():""})'
        '.then(function(t){t=(t||"").trim();if(!t||t===v)return;if(emJogo())faixa(t);else location.replace("../"+t+"/")}).catch(function(){})}catch(e){}}'
        'confere();document.addEventListener("visibilitychange",function(){if(!document.hidden)confere()});'
        'window.addEventListener("pageshow",confere);window.addEventListener("focus",confere);setInterval(confere,180000)})();</script>\n')
i = corpo.index('<link rel="stylesheet"')
fim_style = corpo.index('</style>') + 8
pagina = ('<!doctype html>\n<html lang="pt-BR">\n<head>\n<meta charset="utf-8">\n' + VIEW + ROBOTS + PREVIA + pula
          + corpo[:i] + corpo[i:fim_style] + '\n</head>\n<body>\n' + corpo[fim_style:] + '\n</body>\n</html>\n')
open(os.path.join(JOGO, 'index.html'), 'w', encoding='utf-8').write(pagina)

# 2) a versão atual e a imagem da prévia, no endereço curto
open(os.path.join(DEST, 'versao.txt'), 'w').write(VER + '\n')
shutil.copy2(os.path.join(ORIG, 'img', 'capa_link.jpg'), os.path.join(DEST, 'capa_link.jpg'))

# 3) o endereço curto: página leve com a prévia do link, que abre a versão atual sem passar pelo cache
entrada = ('<!doctype html>\n<html lang="pt-BR">\n<head>\n<meta charset="utf-8">\n' + VIEW + ROBOTS + PREVIA
           + '<title>Arcvalion: desça na Névoa</title>\n'
           '<style>html,body{margin:0;height:100%;background:#120d16;color:#f3e6c8;font:600 16px system-ui,sans-serif}'
           'body{display:grid;place-items:center;text-align:center}a{color:#ffcf5a}</style>\n</head>\n<body>\n'
           '<p id="m">Abrindo o Arcvalion…</p>\n'
           '<script>(function(){var ultima="' + VER + '";function vai(v){location.replace("r/"+(v||ultima)+"/"+location.hash)}'
           'try{fetch("versao.txt?t="+Date.now(),{cache:"no-store"}).then(function(r){return r.ok?r.text():""})'
           '.then(function(t){vai((t||"").trim())}).catch(function(){vai()})}catch(e){vai()}'
           'setTimeout(function(){document.getElementById("m").innerHTML=\'<a href="r/\'+ultima+\'/">Toque aqui para jogar</a>\'},4000)})();</script>\n'
           '</body>\n</html>\n')
open(os.path.join(DEST, 'index.html'), 'w', encoding='utf-8').write(entrada)
print('ok', VER, JOGO, sum(len(f) for _, _, f in os.walk(JOGO)), 'arquivos; versões guardadas:', sorted(os.listdir(os.path.join(DEST, 'r'))))
