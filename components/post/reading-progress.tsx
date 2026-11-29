"use client";
import { useEffect, useRef } from "react";

// Progresso de leitura do <article> alvo (não da página): barra fixa de 4px, decorativa.
export function ReadingProgress({ target }: { target: string }) {
  const bar = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = document.getElementById(target);
    if (!el || !bar.current) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const { top, height } = el.getBoundingClientRect();
      const total = height - innerHeight;
      const p = total > 0 ? Math.min(1, Math.max(0, -top / total)) : 1;
      bar.current!.style.transform = `scaleX(${p})`;
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", onScroll, { passive: true });
    return () => { removeEventListener("scroll", onScroll); removeEventListener("resize", onScroll); cancelAnimationFrame(raf); };
  }, [target]);
  return (
    <div ref={bar} aria-hidden="true" style={{ transform: "scaleX(0)" }}
      className="fixed inset-x-0 top-0 z-50 h-1 origin-left bg-accent transition-transform duration-100 ease-linear motion-reduce:transition-none" />
  );
}
