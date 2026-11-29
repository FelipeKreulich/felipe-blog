import { notFound } from "next/navigation";
import { hasLocale } from "next-intl";
import { getTranslations } from "next-intl/server";
import { routing } from "@/i18n/routing";
import { getPost } from "@/lib/post";
import { readMinutes } from "@/lib/posts";
import { ogImage, ogSize } from "@/lib/og";

export const size = ogSize;
export const contentType = "image/png";

export async function generateImageMetadata({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  const { locale, slug } = await params;
  const r = hasLocale(routing.locales, locale) ? await getPost(locale, slug) : null;
  return [{ id: "og", size: ogSize, contentType, alt: r && "tr" in r && r.tr ? r.tr.title : "The Commit Times" }];
}

export default async function Image({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  const { locale, slug } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  const r = await getPost(locale, slug);
  if (!r || !("tr" in r) || !r.tr) notFound();
  const t = await getTranslations({ locale, namespace: "home" });
  const { tr, post } = r;
  const date = new Intl.DateTimeFormat(locale === "pt" ? "pt-BR" : "en-US", { day: "2-digit", month: "short", year: "numeric" }).format(post.publishedAt!);
  const tag = post.tags[0] ? (locale === "pt" ? post.tags[0].namePt : post.tags[0].nameEn) : null;
  return ogImage({ title: tr.title, tag, meta: [date, t("minRead", { n: readMinutes(tr.content) })] });
}
