"use client";
import { useEffect } from "react";
import { useTranslations } from "next-intl";

// Acrescenta "Copiar" a cada <pre> do HTML do post (vem do markdown via innerHTML, por isso é DOM direto).
export function CodeCopy({ target }: { target: string }) {
  const t = useTranslations("code");
  useEffect(() => {
    const pres = document.querySelectorAll<HTMLPreElement>(`#${target} pre`);
    const cleanups: (() => void)[] = [];
    pres.forEach((pre) => {
      pre.classList.add("group", "relative", "pt-12");
      const btn = document.createElement("button");
      btn.type = "button";
      btn.setAttribute("aria-label", t("label"));
      btn.className = "absolute right-2 top-2 min-h-8 min-w-8 border border-border bg-background px-2.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.12em] text-muted-foreground transition-opacity hover:text-foreground focus-visible:outline-2 focus-visible:outline-accent md:opacity-0 md:group-hover:opacity-100 md:group-focus-within:opacity-100";
      const live = document.createElement("span");
      live.setAttribute("aria-live", "polite");
      live.textContent = t("copy");
      btn.append(live);
      let timer: ReturnType<typeof setTimeout>;
      const show = (text: string, accent: boolean) => {
        live.textContent = text;
        btn.classList.toggle("text-accent", accent);
        clearTimeout(timer);
        timer = setTimeout(() => { live.textContent = t("copy"); btn.classList.remove("text-accent"); }, 2000);
      };
      btn.onclick = () => {
        const code = pre.querySelector("code");
        // sem <code>, copia um clone do <pre> sem o botão (textContent: o clone não tem layout)
        const text = code ? code.innerText : (() => { const c = pre.cloneNode(true) as HTMLElement; c.querySelector("button")?.remove(); return c.textContent ?? ""; })();
        navigator.clipboard.writeText(text).then(() => show(t("copied"), true), () => show(t("error"), false));
      };
      pre.append(btn);
      cleanups.push(() => { clearTimeout(timer); btn.remove(); pre.classList.remove("group", "relative", "pt-12"); });
    });
    return () => cleanups.forEach((c) => c());
  }, [target, t]);
  return null;
}
