// /jogar/arcvalion-premio: a carta exclusiva "O Monge Estudioso" do jogo Arcvalion, dada aos 7 primeiros que
// completam o treino inteiro (pedido do autor em 05/12/2026).
//   GET  -> { total: 7, restam: n }
//   POST { d: <32 hex, identificador aleatório do aparelho> } -> { ganhou: true, numero: 1..7 } ou { ganhou: false, restam: 0 }
// Guarda um arquivo pequeno por ganhador no bucket R2 (binding RADAR), em arcvalion/monge/<d>.json.
// Não guarda nome, e-mail nem IP: só o identificador aleatório do aparelho, a data e um resumo do IP que muda todo dia
// (serve para o mesmo aparelho não pegar duas vagas no mesmo dia). O servidor não tem como conferir se o treino foi
// mesmo completado: quem confere é o jogo, no aparelho.

const ORIGEM = "https://eliteboardgamers.com.br";
const TOTAL = 7;
const PASTA = "arcvalion/monge/";
const CODIGO = /^[0-9a-f]{32}$/;

const json = (dados, status = 200) =>
  new Response(JSON.stringify(dados), { status, headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" } });

async function resumo(s) {
  const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(s));
  return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, "0")).join("").slice(0, 24);
}

// os ganhadores, do mais antigo para o mais novo (empate: ordem do nome do arquivo)
async function ganhadores(env) {
  const l = await env.RADAR.list({ prefix: PASTA, limit: 100 });
  return l.objects.map((o) => ({ chave: o.key, quando: +new Date(o.uploaded) })).sort((a, b) => a.quando - b.quando || (a.chave < b.chave ? -1 : 1));
}

export async function onRequestGet({ env }) {
  if (!env.RADAR) return json({ erro: "Fora do ar agora." }, 503);
  const g = await ganhadores(env);
  return json({ total: TOTAL, restam: Math.max(0, TOTAL - g.length) });
}

export async function onRequestPost({ request, env }) {
  if (!env.RADAR) return json({ erro: "Fora do ar agora. Tente de novo mais tarde." }, 503);
  if ((request.headers.get("origin") || "") !== ORIGEM) return json({ erro: "Pedido aceito só pelo site." }, 403);
  const bruto = await request.text();
  if (bruto.length > 200) return json({ erro: "Pedido grande demais." }, 413);
  let b;
  try { b = JSON.parse(bruto); } catch { return json({ erro: "Pedido inválido." }, 400); }
  const d = String((b && b.d) || "");
  if (!CODIGO.test(d)) return json({ erro: "Pedido inválido." }, 400);
  const chave = PASTA + d + ".json";
  let g = await ganhadores(env);
  let i = g.findIndex((x) => x.chave === chave);
  if (i >= 0) return i < TOTAL ? json({ ganhou: true, numero: i + 1 }) : json({ ganhou: false, restam: 0 });
  if (g.length >= TOTAL) return json({ ganhou: false, restam: 0 });
  const ip = await resumo(`${request.headers.get("cf-connecting-ip") || "local"}|${new Date().toISOString().slice(0, 10)}|arcvalion-monge`);
  for (const x of g) { const o = await env.RADAR.get(x.chave); if (o) { try { if ((await o.json()).ip === ip) return json({ ganhou: false, restam: TOTAL - g.length, erro: "Este aparelho ou esta rede já levou uma carta hoje." }, 429); } catch {} } }
  await env.RADAR.put(chave, JSON.stringify({ d, quando: new Date().toISOString(), ip }), { httpMetadata: { contentType: "application/json" } });
  // dois pedidos quase juntos podem passar da conta: confere de novo e desfaz o que ficou além do 7º
  g = await ganhadores(env); i = g.findIndex((x) => x.chave === chave);
  if (i < 0 || i >= TOTAL) { await env.RADAR.delete(chave); return json({ ganhou: false, restam: 0 }); }
  return json({ ganhou: true, numero: i + 1 });
}
