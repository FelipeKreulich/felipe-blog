import Image from "next/image";
import { Link } from "@/i18n/routing";
import type { PostCard } from "@/lib/posts";
import { Share } from "@/components/post/share";

// O link do título cobre o cartão inteiro (after:inset-0); tag e partilha ficam por cima (z-10), sem links aninhados.
export function PostGrid({ posts }: { posts: PostCard[] }) {
  return (
    <div className="grid border-l border-t sm:grid-cols-2 lg:grid-cols-3">
      {posts.map((c) => (
        <article key={c.id} className="group relative flex flex-col border-b border-r transition-colors hover:bg-card">
          {c.cover && (
            <div className="relative aspect-[3/2] overflow-hidden border-b">
              <Image src={c.cover} alt="" fill sizes="(min-width: 1024px) 384px, (min-width: 640px) 50vw, 100vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]" />
            </div>
          )}
          <div className="flex flex-1 flex-col gap-3 p-6 pb-0">
            {c.tag && c.tagSlug && (
              <Link href={`/tags/${c.tagSlug}`} className="relative z-10 self-start font-mono text-[11px] uppercase tracking-wider text-accent hover:underline underline-offset-4">
                {c.tag}
              </Link>
            )}
            <h3 className="text-3xl leading-tight text-balance">
              <Link href={c.href} className="after:absolute after:inset-0 focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:outline-accent">{c.title}</Link>
            </h3>
            <p className="line-clamp-3 text-sm leading-relaxed text-muted-foreground">{c.excerpt}</p>
          </div>
          <div className="flex items-center justify-between gap-3 p-6 pt-4">
            <p className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">{c.meta}</p>
            <div className="relative z-10"><Share path={c.href} title={c.title} compact /></div>
          </div>
        </article>
      ))}
    </div>
  );
}
