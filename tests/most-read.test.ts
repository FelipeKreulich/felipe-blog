// "Mais lidos": ordem por views (30 dias) e preenchimento com os mais recentes. BD local descartável.
import { test, mock } from "node:test";
import assert from "node:assert/strict";

if (!/@(127\.0\.0\.1|localhost)[:/]/.test(process.env.DATABASE_URL ?? "")) throw new Error("Só corre contra uma BD local (DATABASE_URL em localhost).");
mock.module("next-intl/server", { namedExports: { getTranslations: async () => (k: string) => k } });

test("top por views nos últimos 30 dias, depois os mais recentes, sem repetir", async () => {
  const { db } = await import("@/lib/db");
  const { getMostRead } = await import("@/lib/posts");
  const author = await db.user.upsert({ where: { email: "mr-author@example.test" }, update: {}, create: { email: "mr-author@example.test" } });
  const tag = `mr-${Date.now()}`;
  const mk = (i: number, ago: number) => db.post.create({ data: {
    authorId: author.id, publishedAt: new Date(Date.now() - ago * 864e5),
    translations: { create: { locale: "pt", slug: `${tag}-${i}`, title: `${tag}-${i}`, excerpt: "e", content: "c" } } } });
  const posts = await Promise.all([0, 1, 2, 3, 4, 5, 6].map((i) => mk(i, 100 + i))); // antigos: não entram como "recentes"
  const day = (ago: number) => new Date(Date.now() - ago * 864e5);
  try {
    await db.postViewDay.createMany({ data: [
      { postId: posts[3].id, day: day(1), count: 5 }, { postId: posts[3].id, day: day(2), count: 5 }, // 10
      { postId: posts[1].id, day: day(3), count: 7 },
      { postId: posts[5].id, day: day(40), count: 999 }, // fora da janela
    ] });
    const ids = (await getMostRead("pt")).map((p) => p.id);
    assert.equal(ids.length, new Set(ids).size, "sem repetidos");
    assert.deepEqual(ids.slice(0, 2), [posts[3].id, posts[1].id]);
    assert.equal(ids.length, Math.min(5, await db.post.count({ where: { publishedAt: { lte: new Date() }, translations: { some: { locale: "pt" } } } })));
  } finally {
    await db.post.deleteMany({ where: { id: { in: posts.map((p) => p.id) } } });
    await db.$disconnect();
  }
});
