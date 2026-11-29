// POST /black/enviar: recebe os formulários do Ofertas Elite (promoção indicada por leitor e feed de loja) e guarda
// cada envio no bucket R2 (binding RADAR), em envios/fila/. Quem decide é o robô no servidor (envios.py no
// repositório dos robôs): ele confere o link, lê o preço na loja e só então publica. Nada do que chega aqui vai
// direto ao ar. IP nunca é guardado: só um resumo (hash) do dia, para limitar abuso.

const ORIGEM = "https://eliteboardgamers.com.br";
const POR_DIA = 10;     // envios por pessoa por dia
const FILA_MAX = 300;   // envios esperando o robô; acima disso o formulário pede para tentar depois

const CODIGO = /^[0-9a-f]{32}$/;

const json = (dados, status = 200) =>
  new Response(JSON.stringify(dados), { status, headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" } });

const texto = (v, n) => String(v ?? "").replace(/[<>\u0000-\u001f]/g, " ").replace(/\s+/g, " ").trim().slice(0, n);

function link(v) {
  const s = String(v ?? "").trim();
  if (s.length < 12 || s.length > 400) return null;
  try {
    const u = new URL(s);
    if (u.protocol !== "https:" || u.username || u.password || u.port) return null;
    if (!/^([a-z0-9]([a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z]{2,}$/.test(u.hostname)) return null;
    return u.href;
  } catch {
    return null;
  }
}

async function resumo(s) {
  const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(s));
  return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, "0")).join("").slice(0, 24);
}

export async function onRequestPost({ request, env }) {
  if (!env.RADAR) return json({ erro: "O envio está fora do ar agora. Tente de novo mais tarde." }, 503);
  if ((request.headers.get("origin") || "") !== ORIGEM) return json({ erro: "Envio aceito só pelo site." }, 403);
  const bruto = await request.text();
  if (bruto.length > 4000) return json({ erro: "Envio grande demais." }, 413);
  let b;
  try { b = JSON.parse(bruto); } catch { return json({ erro: "Não entendi o envio." }, 400); }
  if (!b || typeof b !== "object") return json({ erro: "Não entendi o envio." }, 400);
  if (b.isca) return json({ ok: true });  // robô preencheu o campo escondido: finge que deu certo

  const quando = new Date().toISOString();
  let dado, destino;
  if (b.tipo === "dica") {
    const url = link(b.url);
    if (!url) return json({ erro: "Cole o link completo da página do jogo na loja (começa com https://)." }, 400);
    dado = { tipo: "dica", url, quando };
  } else if (b.tipo === "loja") {
    const loja = texto(b.loja, 60), feed = link(b.feed);
    if (loja.length < 2) return json({ erro: "Escreva o nome da loja." }, 400);
    if (!feed) return json({ erro: "Cole o link completo do feed de produtos (começa com https://)." }, 400);
    dado = { tipo: "loja", loja, feed, contato: texto(b.contato, 120), quando };
  } else if (b.tipo === "decisao") {
    // o dono abriu o link de confirmação que o robô mandou no Telegram dele; o código sorteado é a prova
    if (!CODIGO.test(String(b.codigo || "")) || (b.decisao !== "aprovar" && b.decisao !== "recusar")) return json({ erro: "Pedido inválido." }, 400);
    dado = { decisao: b.decisao, quando };
    destino = `envios/decisoes/${b.codigo}.json`;
  } else {
    return json({ erro: "Não entendi o envio." }, 400);
  }

  const dia = quando.slice(0, 10);
  const quem = await resumo(`${request.headers.get("cf-connecting-ip") || "sem-ip"}|${dia}`);
  const [meus, fila] = await Promise.all([
    env.RADAR.list({ prefix: `envios/taxa/${dia}/${quem}/`, limit: POR_DIA + 1 }),
    env.RADAR.list({ prefix: "envios/fila/", limit: FILA_MAX }),
  ]);
  if (meus.objects.length >= POR_DIA) return json({ erro: "Você já mandou vários hoje. Obrigado! Amanhã tem mais." }, 429);
  if (fila.objects.length >= FILA_MAX) return json({ erro: "Muitos envios na fila agora. Tente de novo em uma hora." }, 503);

  const id = `${Date.now()}-${crypto.randomUUID().slice(0, 8)}`;
  await Promise.all([
    env.RADAR.put(destino || `envios/fila/${id}.json`, JSON.stringify(dado), { httpMetadata: { contentType: "application/json" } }),
    env.RADAR.put(`envios/taxa/${dia}/${quem}/${id}`, ""),
  ]);
  return json({ ok: true });
}

// GET /black/enviar?pedido=<código>: página do dono para liberar ou recusar uma loja. Abrir a página não decide nada
// (prévia de link do Telegram não libera loja): a decisão só vale com o toque no botão.
export async function onRequestGet({ request, next }) {
  const codigo = new URL(request.url).searchParams.get("pedido") || "";
  if (!CODIGO.test(codigo)) return next();
  const html = `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="robots" content="noindex,nofollow"><meta name="referrer" content="no-referrer"><title>Liberar loja · Ofertas Elite</title><style>
*{box-sizing:border-box}body{margin:0;background:#0b0d11;color:#eceff3;font:17px/1.5 system-ui,sans-serif}
main{max-width:520px;margin:0 auto;padding:28px 16px 60px}h1{font-size:1.5rem;line-height:1.2;margin:0 0 10px;border-top:3px solid #e3b23c;padding-top:14px}
p{margin:0 0 16px;color:#c9ced8}.b{display:block;width:100%;min-height:56px;margin:12px 0;border-radius:14px;border:0;font:inherit;font-weight:900;font-size:1.05rem;cursor:pointer}
.ok{background:#e3b23c;color:#111}.no{background:#1b1f27;color:#fff;border:1px solid #4a4f58}.b[disabled]{opacity:.5;cursor:wait}
.b:focus-visible{outline:3px solid #fff;outline-offset:2px}#m{font-weight:800;color:#3ddc84;min-height:1.5em}#m.erro{color:#ff8094}</style></head><body><main>
<h1>Liberar loja no Ofertas Elite</h1>
<p>Este é o pedido da loja descrita no aviso que o robô mandou no seu Telegram. Confira o nome e o contato na mensagem antes de decidir.</p>
<button class="b ok" data-d="aprovar">Liberar a loja</button>
<button class="b no" data-d="recusar">Recusar o pedido</button>
<p id="m" role="status" aria-live="polite"></p>
<script>
document.querySelectorAll('.b').forEach(function(bt){bt.addEventListener('click',function(){
  var m=document.getElementById('m'),bs=document.querySelectorAll('.b');bs.forEach(function(x){x.disabled=true;});m.className='';m.textContent='Enviando...';
  fetch('/black/enviar',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({tipo:'decisao',codigo:${JSON.stringify(codigo)},decisao:bt.dataset.d})})
  .then(function(r){if(!r.ok)throw 0;m.textContent=bt.dataset.d==='aprovar'?'Pronto. O robô libera a loja no próximo ciclo (até 30 minutos) e te avisa no Telegram.':'Pedido recusado. O robô apaga no próximo ciclo.';})
  .catch(function(){m.className='erro';m.textContent='Não deu certo agora. Tente de novo.';bs.forEach(function(x){x.disabled=false;});});
});});
</script></main></body></html>`;
  return new Response(html, { headers: { "content-type": "text/html; charset=utf-8", "cache-control": "no-store", "x-robots-tag": "noindex" } });
}
