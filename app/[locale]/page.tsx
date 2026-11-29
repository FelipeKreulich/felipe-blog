import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { sameAlternates, absolute, localePath } from "@/lib/seo";
import { site } from "@/lib/site";
import { JsonLd } from "@/components/site/json-ld";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { Link } from "@/i18n/routing";
import { getMostRead, getPostCards } from "@/lib/posts";
import { MostRead } from "@/components/site/most-read";
import { PostGrid } from "@/components/site/post-grid";
import { EditorNote } from "@/components/site/editor-note";
import { Newsletter } from "@/components/site/newsletter";

export const revalidate = 60;

export async function generateMetadata({ params }: PageProps<"/[locale]">): Promise<Metadata> {
  const { locale } = await params;
  return { alternates: sameAlternates(locale) };
}

export default async function Home({ params, searchParams }: PageProps<"/[locale]">) {
  const { locale } = await params;
  const deleted = (await searchParams).account === "deleted";
  setRequestLocale(locale);
  const t = await getTranslations("home");
  const [posts, mostRead] = await Promise.all([getPostCards(locale, 5), getMostRead(locale)]); // posts: manchete + 3 + 1 para saber se há mais

  if (posts.length === 0) {
    return <p className="py-24 text-center font-heading text-3xl italic text-muted-foreground">{t("empty")}</p>;
  }

  const [l, ...rest] = posts;
  const latest = rest.slice(0, 3);
  const hasMore = rest.length > 3;

  const tp = await getTranslations("profile");
  const ts = await getTranslations("site");
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite", "@id": absolute("/#website"), url: absolute(localePath(locale)), name: "The Commit Times",
        description: ts("tagline"), inLanguage: locale === "pt" ? "pt-BR" : "en",
        publisher: { "@id": absolute("/#author") },
      },
      { "@type": "Person", "@id": absolute("/#author"), name: "Felipe Kreulich", url: site.github, sameAs: [site.github, site.buyMeACoffee, site.linkedin].filter(Boolean) },
    ],
  };
  return (
    <div className="space-y-12">
      <JsonLd data={jsonLd} />
      {deleted && <p role="status" className="border-l-2 border-accent bg-card p-4 text-sm">{tp("accountDeleted")}</p>}
      <article className="group grid gap-6 border-b pb-12 md:grid-cols-[2fr_1fr] md:gap-10">
        {l.cover && (
          <Link href={l.href} className="relative block aspect-[21/9] overflow-hidden border md:col-span-2">
            <Image src={l.cover} alt="" fill priority sizes="(min-width: 1152px) 1152px, 100vw"
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.02]" />
          </Link>
        )}
        <div className="space-y-4">
          {l.tag && l.tagSlug && <Link href={`/tags/${l.tagSlug}`} className="font-mono text-[11px] uppercase tracking-wider text-accent underline-offset-4 hover:underline">{l.tag}</Link>}
          <h1 className="text-5xl leading-[1.02] text-balance sm:text-7xl"><Link href={l.href} className="decoration-accent decoration-2 underline-offset-8 group-hover:underline">{l.title}</Link></h1>
        </div>
        <div className="flex flex-col justify-end gap-4 md:border-l md:pl-10">
          <p className="text-lg leading-relaxed text-muted-foreground text-pretty">{l.excerpt}</p>
          <p className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">{l.meta}</p>
        </div>
      </article>

      <MostRead posts={mostRead} />

      {latest.length > 0 && (
        <section>
          <div className="mb-6 flex items-baseline justify-between">
            <h2 className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">{t("latest")}</h2>
          </div>
          <PostGrid posts={latest} />
          {hasMore && (
            <div className="mt-8 flex justify-center">
              <Link href="/posts"
                className="group inline-flex items-center gap-2 border border-foreground px-5 py-2.5 font-mono text-[11px] uppercase tracking-wider transition-colors hover:bg-foreground hover:text-background">
                {t("seeMore")}
                <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" />
              </Link>
            </div>
          )}
        </section>
      )}

      <EditorNote />

      <Newsletter />
    </div>
  );
}
