import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { cache } from "react";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { db } from "@/lib/db";
import { getPostCards } from "@/lib/posts";
import { sameAlternates } from "@/lib/seo";
import { PostGrid } from "@/components/site/post-grid";

export const revalidate = 60;

const getTag = cache((slug: string) => db.tag.findUnique({ where: { slug } }));
const tagName = (tag: { namePt: string; nameEn: string }, locale: string) => (locale === "pt" ? tag.namePt : tag.nameEn);

export async function generateMetadata({ params }: PageProps<"/[locale]/tags/[tag]">): Promise<Metadata> {
  const { locale, tag: slug } = await params;
  const tag = await getTag(slug);
  if (!tag) return {};
  const t = await getTranslations({ locale, namespace: "tags" });
  const name = tagName(tag, locale);
  return { title: name, description: t("description", { name }), alternates: sameAlternates(locale, `/tags/${tag.slug}`) };
}

export default async function TagPage({ params }: PageProps<"/[locale]/tags/[tag]">) {
  const { locale, tag: slug } = await params;
  setRequestLocale(locale);
  const tag = await getTag(slug);
  if (!tag) notFound();
  const [t, posts] = await Promise.all([getTranslations("tags"), getPostCards(locale, undefined, { tags: { some: { id: tag.id } } })]);

  return (
    <div className="space-y-10">
      <header>
        <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted-foreground">{t("kicker")}</p>
        <h1 className="mt-3 text-[56px] leading-none">{tagName(tag, locale)}</h1>
        <div className="mt-6 border-t-2 border-foreground" />
        <div className="mt-1 border-t border-foreground" />
        <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.12em] text-muted-foreground">{t("count", { n: posts.length })}</p>
      </header>
      {posts.length > 0 ? <PostGrid posts={posts} /> : <p className="text-2xl italic text-muted-foreground">{t("empty")}</p>}
    </div>
  );
}
