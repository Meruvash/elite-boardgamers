// POST /black/enviar: recebe os formulários do Ofertas Elite (promoção indicada por leitor e feed de loja) e guarda
// cada envio no bucket R2 (binding RADAR), em envios/fila/. Quem decide é o robô no servidor (envios.py no
// repositório dos robôs): ele confere o link, lê o preço na loja e só então publica. Nada do que chega aqui vai
// direto ao ar. IP nunca é guardado: só um resumo (hash) do dia, para limitar abuso.

const ORIGEM = "https://eliteboardgamers.com.br";
const POR_DIA = 6;      // envios por pessoa por dia
const FILA_MAX = 300;   // envios esperando o robô; acima disso o formulário pede para tentar depois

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
  let dado;
  if (b.tipo === "dica") {
    const url = link(b.url);
    if (!url) return json({ erro: "Cole o link completo da página do jogo na loja (começa com https://)." }, 400);
    dado = { tipo: "dica", url, quando };
  } else if (b.tipo === "loja") {
    const loja = texto(b.loja, 60), feed = link(b.feed);
    if (loja.length < 2) return json({ erro: "Escreva o nome da loja." }, 400);
    if (!feed) return json({ erro: "Cole o link completo do feed de produtos (começa com https://)." }, 400);
    dado = { tipo: "loja", loja, feed, contato: texto(b.contato, 120), quando };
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
    env.RADAR.put(`envios/fila/${id}.json`, JSON.stringify(dado), { httpMetadata: { contentType: "application/json" } }),
    env.RADAR.put(`envios/taxa/${dia}/${quem}/${id}`, ""),
  ]);
  return json({ ok: true });
}
