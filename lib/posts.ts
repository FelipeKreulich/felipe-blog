import { getTranslations } from "next-intl/server";
import { db } from "@/lib/db";
import type { Locale, Prisma } from "@prisma/client";

export type PostCard = {
  id: string; href: string; cover: string | null; title: string; excerpt: string; meta: string; tag: string | null; tagSlug: string | null;
};

// Público = publicado e já com data <= agora (data futura = agendado).
export const live = () => ({ lte: new Date() });

export const readMinutes = (md: string) => Math.max(1, Math.ceil(md.trim().split(/\s+/).length / 200));

// Posts publicados no idioma, já formatados para card.
export async function getPostCards(locale: string, take?: number, where?: Prisma.PostWhereInput): Promise<PostCard[]> {
  const t = await getTranslations({ locale, namespace: "home" });
  const fmt = new Intl.DateTimeFormat(locale === "pt" ? "pt-BR" : "en-US", { day: "2-digit", month: "short", year: "numeric" });
  const posts = await db.post.findMany({
    where: { AND: [{ publishedAt: live(), translations: { some: { locale: locale as Locale } } }, where ?? {}] },
    orderBy: { publishedAt: "desc" },
    take,
    include: { translations: { where: { locale: locale as Locale } }, tags: true },
  });
  return posts.map((p) => {
    const tr = p.translations[0];
    const tag = p.tags[0];
    return {
      id: p.id,
      href: `/posts/${tr.slug}`,
      cover: p.coverImage,
      title: tr.title,
      excerpt: tr.excerpt,
      meta: `${fmt.format(p.publishedAt!)} · ${t("minRead", { n: readMinutes(tr.content) })}`,
      tag: tag ? (locale === "pt" ? tag.namePt : tag.nameEn) : null,
      tagSlug: tag?.slug ?? null,
    };
  });
}

// "Mais lidos": top 5 por visualizações nos últimos 30 dias; completa com os mais recentes.
export async function getMostRead(locale: string, n = 5): Promise<PostCard[]> {
  const since = new Date(Date.now() - 30 * 864e5);
  const top = await db.postViewDay.groupBy({
    by: ["postId"], where: { day: { gte: since } }, _sum: { count: true },
    orderBy: { _sum: { count: "desc" } }, take: n * 2, // folga: alguns podem não ter tradução neste idioma
  });
  const ids = top.map((t) => t.postId);
  const ranked = (await getPostCards(locale, undefined, { id: { in: ids } })).sort((a, b) => ids.indexOf(a.id) - ids.indexOf(b.id)).slice(0, n);
  if (ranked.length === n) return ranked;
  const fill = await getPostCards(locale, n - ranked.length, { id: { notIn: ranked.map((p) => p.id) } });
  return [...ranked, ...fill];
}
