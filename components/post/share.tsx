"use client";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { useLocale, useTranslations } from "next-intl";
import { Check, Link2, Mail, Share2 } from "lucide-react";
import { Linkedin, Reddit, Telegram, Whatsapp, XIcon } from "@/components/site/brand-icons";
import { absolute, localePath } from "@/lib/seo";

const noop = () => () => {};
type Props = { path: string; title: string; compact?: boolean };

export function Share({ path, title, compact }: Props) {
  const t = useTranslations("share");
  const locale = useLocale();
  const url = absolute(localePath(locale, path));
  const [copied, setCopied] = useState(false);
  const [open, setOpen] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  // Partilha nativa só em ecrãs táteis (telemóvel); no servidor é sempre false.
  const canNative = useSyncExternalStore(noop, () => typeof navigator.share === "function" && matchMedia("(pointer: coarse)").matches, () => false);
  useEffect(() => {
    if (!open) return;
    const close = (e: Event) => {
      if (e instanceof KeyboardEvent ? e.key === "Escape" : !box.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("keydown", close);
    document.addEventListener("pointerdown", close);
    return () => { document.removeEventListener("keydown", close); document.removeEventListener("pointerdown", close); };
  }, [open]);

  const u = encodeURIComponent(url), ti = encodeURIComponent(title);
  const nets = [
    { name: "X", label: t("on", { name: "X" }), Icon: XIcon, href: `https://x.com/intent/post?text=${ti}&url=${u}` },
    { name: "LinkedIn", label: t("on", { name: "LinkedIn" }), Icon: Linkedin, href: `https://www.linkedin.com/sharing/share-offsite/?url=${u}` },
    { name: "WhatsApp", label: t("on", { name: "WhatsApp" }), Icon: Whatsapp, href: `https://wa.me/?text=${encodeURIComponent(`${title} ${url}`)}` },
    { name: "Telegram", label: t("on", { name: "Telegram" }), Icon: Telegram, href: `https://t.me/share/url?url=${u}&text=${ti}` },
    { name: "Reddit", label: t("on", { name: "Reddit" }), Icon: Reddit, href: `https://www.reddit.com/submit?url=${u}&title=${ti}` },
    { name: "email", label: t("email"), Icon: Mail, href: `mailto:?subject=${ti}&body=${encodeURIComponent(`${title}\n\n${url}`)}` },
  ];
  const copy = async () => {
    try { await navigator.clipboard.writeText(url); setCopied(true); setTimeout(() => setCopied(false), 2000); } catch { /* clipboard bloqueado: o utilizador ainda tem as outras opções */ }
  };
  const native = () => navigator.share({ title, url }).catch(() => {});

  const sq = "inline-flex size-9 items-center justify-center border text-muted-foreground transition-colors hover:border-accent hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";
  const items = (
    <>
      <button type="button" onClick={copy} className={sq} aria-label={copied ? t("copied") : t("copy")} title={copied ? t("copied") : t("copy")}>
        {copied ? <Check className="size-4 text-accent" /> : <Link2 className="size-4" />}
      </button>
      {nets.map(({ name, label, Icon, href }) => (
        <a key={name} href={href} target={name === "email" ? undefined : "_blank"} rel="noopener noreferrer" className={sq}
          aria-label={label} title={label}>
          <Icon className="size-4" />
        </a>
      ))}
      <span role="status" className="sr-only">{copied ? t("copied") : ""}</span>
    </>
  );

  if (compact) {
    return (
      <div ref={box} className="relative">
        <button type="button" aria-label={t("label", { title })} aria-expanded={canNative ? undefined : open}
          onClick={() => (canNative ? native() : setOpen((o) => !o))}
          className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-muted-foreground transition-colors hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent">
          <Share2 className="size-3.5" /> {t("short")}
        </button>
        {open && (
          <div className="absolute bottom-full right-0 z-10 mb-2 flex gap-1 border border-foreground bg-background p-2 shadow-lg">{items}</div>
        )}
      </div>
    );
  }
  return (
    <div className="flex flex-wrap items-center gap-3">
      <span className="font-mono text-[11px] uppercase tracking-wider text-accent">{t("title")}</span>
      <div className="flex flex-wrap gap-1.5">
        {items}
        {canNative && (
          <button type="button" onClick={native} className={sq} aria-label={t("more")} title={t("more")}><Share2 className="size-4" /></button>
        )}
      </div>
    </div>
  );
}
