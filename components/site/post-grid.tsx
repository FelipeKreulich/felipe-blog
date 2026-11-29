import Image from "next/image";
import { Link } from "@/i18n/routing";
import type { PostCard } from "@/lib/posts";
import { Share } from "@/components/post/share";

export function PostGrid({ posts }: { posts: PostCard[] }) {
  return (
    <div className="grid border-l border-t sm:grid-cols-2 lg:grid-cols-3">
      {posts.map((c) => (
        <article
          key={c.id}
          className="group flex flex-col border-b border-r transition-colors hover:bg-card"
        >
          <Link href={c.href} className="flex flex-1 flex-col gap-3 p-6 pb-0">
            {c.cover && (
              <div className="relative -mx-6 -mt-6 mb-3 aspect-[3/2] overflow-hidden border-b">
                <Image
                  src={c.cover}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 384px, (min-width: 640px) 50vw, 100vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
              </div>
            )}
            {c.tag && (
              <span className="font-mono text-[11px] uppercase tracking-wider text-accent">
                {c.tag}
              </span>
            )}
            <h3 className="text-3xl leading-tight text-balance">{c.title}</h3>
            <p className="line-clamp-3 text-sm leading-relaxed text-muted-foreground">
              {c.excerpt}
            </p>
          </Link>
          <div className="flex items-center justify-between gap-3 p-6 pt-4">
            <p className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
              {c.meta}
            </p>
            <Share path={c.href} title={c.title} compact />
          </div>
        </article>
      ))}
    </div>
  );
}
