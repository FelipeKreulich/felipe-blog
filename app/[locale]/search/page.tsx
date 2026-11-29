import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import type { Locale } from "@prisma/client";
import { getPostCards } from "@/lib/posts";
import { PostList } from "@/components/post/post-list";

export async function generateMetadata({ params }: PageProps<"/[locale]/search">): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "search" });
  return { title: t("title"), robots: { index: false, follow: true } };
}

// shortcut: ILIKE no Postgres, sem índice de texto; trocar por full-text quando houver centenas de posts
export default async function SearchPage({ params, searchParams }: PageProps<"/[locale]/search">) {
  const { locale } = await params;
  setRequestLocale(locale);
  const raw = (await searchParams).q;
  const q = (typeof raw === "string" ? raw : "").trim().slice(0, 100);
  const t = await getTranslations("search");
  // Prisma não escapa os curingas do LIKE (testado): sem isto, "%" ou "_" devolvem tudo.
  const contains = { contains: q.replace(/[\\%_]/g, "\\$&"), mode: "insensitive" as const };
  const posts = q.length >= 2
    ? await getPostCards(locale, 30, {
        translations: { some: { locale: locale as Locale, OR: [{ title: contains }, { excerpt: contains }, { content: contains }] } },
      })
    : [];

  return (
    <div className="mx-auto max-w-3xl space-y-10">
      <form role="search" action="" className="space-y-2">
        <label htmlFor="q" className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted-foreground">{t("label")}</label>
        <input id="q" name="q" type="search" defaultValue={q} maxLength={100} autoFocus={!q} placeholder={t("placeholder")}
          className="w-full border-0 border-b-2 border-foreground bg-transparent pb-2 text-[32px] outline-none placeholder:text-muted-foreground/60 focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-4 focus-visible:ring-offset-background" />
      </form>
      {q.length === 1 && <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted-foreground">{t("tooShort")}</p>}
      {q.length >= 2 && (
        <section aria-live="polite">
          <p className="border-y py-2 font-mono text-[11px] uppercase tracking-[0.12em] text-muted-foreground">{t("results", { n: posts.length })}</p>
          {posts.length ? <PostList posts={posts} columns={1} highlight={q} /> : <p className="py-10 text-3xl italic">{t("empty", { q })}</p>}
        </section>
      )}
    </div>
  );
}
