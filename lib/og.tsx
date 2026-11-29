import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { site } from "@/lib/site";

export const ogSize = { width: 1200, height: 630 };
const C = { bg: "#1e1f21", paper: "#e8e3d8", muted: "#9a968d", line: "#36373b", accent: "#e0694a" };
const font = (f: string) => readFile(join(process.cwd(), "assets/fonts", f));

// Capa de jornal: cabeçalho, linha de metadados, título (ou slogan) e rodapé com o domínio.
export async function ogImage({ title, meta = [], tag }: { title: string; meta?: string[]; tag?: string | null }) {
  const [serif, mono] = await Promise.all([font("InstrumentSerif-Regular.ttf"), font("GeistMono-Regular.ttf")]);
  const sep = <span style={{ margin: "0 12px" }}>·</span>;
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", background: C.bg, color: C.paper, padding: 72, fontFamily: "Serif" }}>
        <div style={{ display: "flex", justifyContent: "center", fontSize: 40 }}>THE COMMIT TIMES</div>
        <div style={{ display: "flex", flexDirection: "column", marginTop: 16 }}>
          <div style={{ height: 2, background: C.paper }} />
          <div style={{ height: 1, background: C.paper, marginTop: 4 }} />
        </div>
        <div style={{ display: "flex", marginTop: 48, fontFamily: "Mono", fontSize: 20, letterSpacing: 2.4, color: C.muted, textTransform: "uppercase" }}>
          {meta[0]}
          {tag && <>{sep}<span style={{ color: C.accent }}>{tag}</span></>}
          {meta.slice(1).map((m) => <span key={m} style={{ display: "flex" }}>{sep}{m}</span>)}
        </div>
        <div style={{ display: "block", marginTop: 24, fontSize: title.length > 70 ? 60 : 72, lineHeight: 1.05, lineClamp: 3 }}>{title}</div>
        <div style={{ marginTop: "auto", display: "flex", flexDirection: "column" }}>
          <div style={{ height: 1, background: C.line }} />
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 20, fontFamily: "Mono", fontSize: 18, color: C.muted }}>
            {new URL(site.url).host}
            <div style={{ width: 14, height: 14, background: C.accent }} />
          </div>
        </div>
      </div>
    ),
    { ...ogSize, fonts: [{ name: "Serif", data: serif, style: "normal" }, { name: "Mono", data: mono, style: "normal" }] },
  );
}
