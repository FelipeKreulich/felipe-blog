import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/routing";
import type { PostCard } from "@/lib/posts";

export async function MostRead({ posts }: { posts: PostCard[] }) {
  const t = await getTranslations("home");
  if (posts.length === 0) return null;
  return (
    <section aria-labelledby="most-read-title">
      <h2 id="most-read-title" className="border-y py-3 font-mono text-[11px] uppercase tracking-[0.12em] text-muted-foreground">{t("mostRead")}</h2>
      <ol role="list" className="divide-y md:grid md:grid-cols-5 md:divide-x md:divide-y-0">
        {posts.map((p, i) => (
          <li key={p.id} className="flex items-start gap-5 py-5 md:flex-col md:gap-3 md:px-5 md:first:pl-0 md:last:pr-0">
            <span aria-hidden="true" className="w-8 shrink-0 font-serif text-[40px] leading-none text-accent">{i + 1}</span>
            <div className="space-y-2">
              <Link href={p.href} className="font-serif text-lg leading-snug decoration-accent underline-offset-4 hover:underline">{p.title}</Link>
              <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted-foreground">{p.meta}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
