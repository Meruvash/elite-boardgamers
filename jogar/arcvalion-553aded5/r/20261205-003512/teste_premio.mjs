// TESTE do contador do Monge Estudioso (functions/jogar/arcvalion-premio.js) com um bucket R2 de mentira.
// Rode: node teste_premio.mjs
import { onRequestGet, onRequestPost } from '../../../../functions/jogar/arcvalion-premio.js';
let erros = 0; const ok = (c, t) => { if (!c) { erros++; console.log('FALHOU:', t); } };
function bucket() { const m = new Map(); let t = Date.now(); return { m,
  async list({ prefix }) { return { objects: [...m.entries()].filter(([k]) => k.startsWith(prefix)).map(([k, v]) => ({ key: k, uploaded: new Date(v.t) })) }; },
  async get(k) { const v = m.get(k); return v ? { json: async () => JSON.parse(v.b) } : null; },
  async put(k, b) { m.set(k, { b, t: t += 1000 }); }, async delete(k) { m.delete(k); } }; }
const env = { RADAR: bucket() };
const post = (d, ip, origin = 'https://eliteboardgamers.com.br', corpo) => onRequestPost({ env, request: new Request('https://eliteboardgamers.com.br/jogar/arcvalion-premio', { method: 'POST', headers: { origin, 'cf-connecting-ip': ip }, body: corpo ?? JSON.stringify({ d }) }) }).then(async r => ({ s: r.status, ...(await r.json()) }));
const id = n => n.toString(16).padStart(32, '0');
let r = await (await onRequestGet({ env })).json(); ok(r.total === 7 && r.restam === 7, 'começa com 7 vagas');
ok((await post(id(1), '1.1.1.1', 'https://outro.site')).s === 403, 'só aceita pedido do site'); ok((await post('xyz', '1.1.1.1')).s === 400, 'recusa identificador inválido'); ok((await post(id(1), '1.1.1.1', undefined, '{')).s === 400, 'recusa corpo inválido');
r = await post(id(1), '1.1.1.1'); ok(r.ganhou && r.numero === 1, 'o primeiro leva o número 1');
r = await post(id(1), '1.1.1.1'); ok(r.ganhou && r.numero === 1 && env.RADAR.m.size === 1, 'pedir de novo devolve o mesmo número, sem gastar vaga');
r = await post(id(99), '1.1.1.1'); ok(!r.ganhou && r.s === 429 && env.RADAR.m.size === 1, 'a mesma rede não leva duas no mesmo dia');
for (let k = 2; k <= 7; k++) { r = await post(id(k), '2.2.2.' + k); ok(r.ganhou && r.numero === k, 'o ' + k + 'º leva o número ' + k); }
r = await post(id(8), '3.3.3.3'); ok(!r.ganhou && r.restam === 0 && env.RADAR.m.size === 7, 'o 8º não leva');
r = await (await onRequestGet({ env })).json(); ok(r.restam === 0, 'não restam vagas'); r = await post(id(3), '9.9.9.9'); ok(r.ganhou && r.numero === 3, 'quem ganhou continua ganhador');
ok([...env.RADAR.m.values()].every(v => { const j = JSON.parse(v.b); return Object.keys(j).sort().join() === 'd,ip,quando' && !/\d+\.\d+\.\d+\.\d+/.test(v.b); }), 'guarda só o identificador, a data e o resumo do IP');
console.log(erros ? `PRÊMIO: ${erros} falha(s)` : 'PRÊMIO: contador dos 7 OK'); process.exit(erros ? 1 : 0);
