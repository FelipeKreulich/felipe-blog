// Envio/retoma da newsletter com Resend FALSO (nenhum e-mail sai) e BD local descartável.
import { test, mock } from "node:test";
import assert from "node:assert/strict";

const url = process.env.DATABASE_URL ?? "";
if (!/@(127\.0\.0\.1|localhost)[:/]/.test(url)) throw new Error("Só corre contra uma BD local (DATABASE_URL em localhost).");

const calls: { to: string[]; key?: string }[] = [];
let failOnCall = -1;
mock.module("resend", {
  namedExports: {
    Resend: class {
      batch = {
        send: async (emails: { to: string }[], opts?: { idempotencyKey?: string }) => {
          if (calls.length === failOnCall) { failOnCall = -1; return { error: { message: "falha simulada" } }; }
          calls.push({ to: emails.map((e) => e.to), key: opts?.idempotencyKey });
          return { error: null };
        },
      };
      emails = { send: async (e: { to: string }) => { calls.push({ to: [e.to] }); return { error: null }; } };
    },
  },
});
mock.module("@/lib/admin", { namedExports: { requireAdmin: async () => ({ id: "admin-test", email: "admin@example.test" }), slugify: (s: string) => s } });
mock.module("@/lib/rate-limit", { namedExports: { hit: async () => ({ ok: true }) } });
mock.module("next/cache", { namedExports: { revalidatePath: () => {} } });

test("falha a meio → retoma só para quem falta, sem duplicados; teste só para o admin", async () => {
  const { db } = await import("@/lib/db");
  const { sendNewsletter, sendNewsletterTest } = await import("@/lib/admin-actions");
  const author = await db.user.upsert({ where: { email: "nl-author@example.test" }, update: {}, create: { email: "nl-author@example.test" } });
  const post = await db.post.create({ data: { authorId: author.id, publishedAt: new Date(), translations: { create: { locale: "pt", slug: `nl-${Date.now()}`, title: "T", excerpt: "E", content: "C" } } } });
  const subs = await Promise.all(Array.from({ length: 150 }, (_, i) =>
    db.subscriber.create({ data: { email: `nl-${post.id}-${i}@example.test`, confirmedAt: new Date() } })));
  const others = await db.subscriber.count({ where: { confirmedAt: { not: null } } }) - subs.length;
  try {
    failOnCall = 1; // 1.º lote (100) passa, 2.º falha
    assert.match((await sendNewsletter(post.id)).error ?? "", /Falha/);
    assert.equal(await db.newsletterDelivery.count({ where: { postId: post.id } }), 100);
    assert.equal((await db.post.findUnique({ where: { id: post.id } }))!.newsletterSentAt, null);

    assert.match((await sendNewsletter(post.id)).ok ?? "", /Enviado/);
    const all = calls.flatMap((c) => c.to);
    assert.equal(new Set(all).size, all.length, "ninguém recebe duas vezes");
    assert.equal(all.length, 150 + others);
    assert.ok(calls.every((c) => c.key?.startsWith(`nl-${post.id}-`)));
    assert.ok((await db.post.findUnique({ where: { id: post.id } }))!.newsletterSentAt);
    assert.match((await sendNewsletter(post.id)).error ?? "", /já foi enviada/);

    calls.length = 0;
    assert.match((await sendNewsletterTest(post.id)).ok ?? "", /admin@example\.test/);
    assert.deepEqual(calls, [{ to: ["admin@example.test"] }]);
  } finally {
    await db.subscriber.deleteMany({ where: { id: { in: subs.map((s) => s.id) } } });
    await db.post.delete({ where: { id: post.id } });
    await db.$disconnect();
  }
});
