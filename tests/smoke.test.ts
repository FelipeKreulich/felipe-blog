// Smoke tests HTTP contra um servidor a correr (npm run dev/start, ou um preview):
//   SMOKE_URL=https://preview.vercel.app npm run test:smoke
// Só leitura e pedidos que não enviam e-mail: nunca inscreve nem confirma ninguém.
import { test } from "node:test";
import assert from "node:assert/strict";
import { randomBytes } from "node:crypto";

const BASE = (process.env.SMOKE_URL ?? "http://localhost:3000").replace(/\/$/, "");
const get = (path: string) => fetch(BASE + path, { redirect: "follow" });
const unsubscribe = (token: string, body: string) =>
  fetch(`${BASE}/api/newsletter/unsubscribe?token=${token}`, { method: "POST", body, headers: { "content-type": "application/x-www-form-urlencoded" } });

// URL do post mais recente, tirado do RSS e reescrito para BASE (o feed usa o domínio de produção)
async function latestPostPath() {
  const xml = await (await get("/feed.xml")).text();
  const url = xml.match(/<item>[\s\S]*?<link>([^<]+)<\/link>/)?.[1];
  assert.ok(url, "o RSS devia ter pelo menos um post");
  return new URL(url).pathname;
}

test("newsletter: home tem o formulário de inscrição", async () => {
  const html = await (await get("/")).text();
  assert.match(html, /id="nl-email"[^>]*name="email"|name="email"[^>]*id="nl-email"/);
});

test("newsletter: unsubscribe rejeita pedidos mal formados", async () => {
  assert.equal((await unsubscribe(randomBytes(24).toString("base64url"), "x=1")).status, 400); // sem List-Unsubscribe
  assert.equal((await unsubscribe("curto", "List-Unsubscribe=One-Click")).status, 400);
});

test("newsletter: unsubscribe com token desconhecido responde 200 (não revela nada)", async () => {
  assert.equal((await unsubscribe(randomBytes(24).toString("base64url"), "List-Unsubscribe=One-Click")).status, 200);
});

test("newsletter: confirmar sem token mostra 'link inválido'", async () => {
  const res = await get("/newsletter/confirm");
  assert.equal(res.status, 200);
  assert.match(await res.text(), /Link inválido/);
});

test("comentários: post mostra a secção e, sem sessão, o convite para entrar", async () => {
  const path = await latestPostPath();
  const res = await get(path);
  assert.equal(res.status, 200);
  const html = await res.text();
  assert.match(html, /id="comments"/);
  assert.match(html, /href="[^"]*\/signin\?next=/);
  assert.doesNotMatch(html, /<textarea/, "visitante sem sessão não devia ver o formulário");
});
