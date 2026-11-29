import { Link } from "@/i18n/routing";
import type { PostCard } from "@/lib/posts";

// Lista de jornal: filetes em vez de cartões (relacionados, pesquisa).
export function PostList({ posts, columns = 3 }: { posts: PostCard[]; columns?: 1 | 3 }) {
  return (
    <ul className={columns === 3 ? "grid md:grid-cols-3" : "grid"}>
      {posts.map((c, i) => (
        <li key={c.id} className={`space-y-2 py-5 ${i ? "border-t" : ""} ${columns === 3 ? "md:border-t-0 md:px-6 md:first:pl-0 md:[&:not(:first-child)]:border-l" : ""}`}>
          {c.tag && c.tagSlug && <Link href={`/tags/${c.tagSlug}`} className="block font-mono text-[11px] uppercase tracking-[0.12em] text-accent underline-offset-4 hover:underline">{c.tag}</Link>}
          <h3 className="text-[22px] leading-tight text-balance">
            <Link href={c.href} className="decoration-accent underline-offset-4 hover:underline focus-visible:underline">{c.title}</Link>
          </h3>
          <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted-foreground">{c.meta}</p>
        </li>
      ))}
    </ul>
  );
}
