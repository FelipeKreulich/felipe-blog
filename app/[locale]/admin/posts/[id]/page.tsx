import { requireAdmin } from "@/lib/admin";
import { notFound } from "next/navigation";
import { db } from "@/lib/db";
import { PostEditor } from "@/components/admin/post-editor";
import { NewsletterControls } from "@/components/admin/newsletter-controls";

export default async function EditPost({
  params,
  searchParams,
}: PageProps<"/[locale]/admin/posts/[id]">) {
  await requireAdmin(); // não depender só do layout: página e layout renderizam em paralelo
  const { id } = await params;
  const [post, tags, confirmed] = await Promise.all([
    db.post.findUnique({
      where: { id },
      include: {
        translations: true,
        tags: { select: { id: true } },
        _count: { select: { deliveries: true } },
      },
    }),
    db.tag.findMany({ orderBy: { namePt: "asc" } }),
    db.subscriber.count({ where: { confirmedAt: { not: null } } }),
  ]);
  if (!post) notFound();
  const tr = (l: "pt" | "en") => post.translations.find((t) => t.locale === l);
  return (
    <div className="space-y-10">
      <PostEditor
        tags={tags}
        justCreated={(await searchParams).saved === "1"}
        post={{
          id: post.id,
          coverImage: post.coverImage,
          published: !!post.publishedAt && post.publishedAt <= new Date(),
          scheduledAt: post.publishedAt && post.publishedAt > new Date() ? post.publishedAt.toISOString() : null,
          tagIds: post.tags.map((t) => t.id),
          pt: tr("pt") ?? null,
          en: tr("en") ?? null,
        }}
      />
      {post.publishedAt && post.publishedAt <= new Date() && (
        <section className="flex flex-wrap items-center justify-between gap-4 border-t pt-6">
          <h2 className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
            Newsletter
          </h2>
          <NewsletterControls
            confirmed={confirmed}
            post={{
              id: post.id,
              title: tr("pt")?.title ?? "",
              newsletterSentAt: post.newsletterSentAt,
              delivered: post._count.deliveries,
            }}
          />
        </section>
      )}
    </div>
  );
}
