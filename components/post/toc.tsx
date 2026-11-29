"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import type { TocItem } from "@/lib/markdown";

function Links({ items, active }: { items: TocItem[]; active?: string }) {
  return (
    <ul className="space-y-2 font-serif text-base">
      {items.map((it) => (
        <li key={it.id} className={it.level === 3 ? "pl-3" : undefined}>
          <a
            href={`#${it.id}`}
            aria-current={active === it.id ? "true" : undefined}
            className="block border-l-2 border-transparent pl-3 text-muted-foreground transition-colors hover:text-foreground aria-[current=true]:border-accent aria-[current=true]:text-foreground"
          >
            {it.text}
          </a>
        </li>
      ))}
    </ul>
  );
}

// Mobile/tablet: <details> fechado logo depois dos metadados.
export function TocMobile({ items }: { items: TocItem[] }) {
  const t = useTranslations("post");
  return (
    <nav aria-label={t("tocLabel")} className="text-left min-[1280px]:hidden">
      <details className="group border-b pb-3">
        <summary className="-my-2 cursor-pointer list-none py-2 font-mono text-[11px] uppercase tracking-[0.12em] text-muted-foreground [&::-webkit-details-marker]:hidden">
          <span aria-hidden="true" className="mr-2 group-open:hidden">▸</span>
          <span aria-hidden="true" className="mr-2 hidden group-open:inline">▾</span>
          {t("toc")} ({items.length})
        </summary>
        <div className="mt-4"><Links items={items} /></div>
      </details>
    </nav>
  );
}

// Desktop (≥1280px): coluna sticky; item ativo pelo IntersectionObserver.
export function TocAside({ items }: { items: TocItem[] }) {
  const t = useTranslations("post");
  const [active, setActive] = useState<string>(items[0]?.id);
  useEffect(() => {
    const els = items.map((it) => document.getElementById(it.id)).filter((e): e is HTMLElement => !!e);
    const visible = new Set<string>();
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) visible.add(e.target.id);
          else visible.delete(e.target.id);
        }
        const first = els.find((el) => visible.has(el.id));
        if (first) setActive(first.id);
      },
      { rootMargin: "-96px 0px -65% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [items]);
  return (
    <nav aria-label={t("tocLabel")} className="sticky top-24 hidden w-[220px] self-start border-t pt-3 min-[1280px]:block">
      <p className="mb-4 font-mono text-[11px] uppercase tracking-[0.12em] text-muted-foreground">{t("toc")}</p>
      <Links items={items} active={active} />
    </nav>
  );
}
