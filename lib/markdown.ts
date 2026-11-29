import { unified } from "unified";
import remarkParse from "remark-parse";
import remarkGfm from "remark-gfm";
import remarkRehype from "remark-rehype";
import rehypePrettyCode from "rehype-pretty-code";
import rehypeStringify from "rehype-stringify";
import { visit } from "unist-util-visit";
import type { Root, Element } from "hast";

export type TocItem = { id: string; text: string; level: 2 | 3 };

// Allow only http(s), mailto, or relative URLs (no scheme). Drops javascript:, data:, vbscript:, etc.
const SAFE_URL = /^(?:https?:|mailto:|[/#?]|[^:/?#]*(?:[/?#]|$))/i;

function rehypeSafeLinks() {
  return (tree: Root) => {
    visit(tree, "element", (node) => {
      const p = node.properties;
      for (const attr of ["href", "src"]) {
        const v = p[attr];
        if (v != null && !SAFE_URL.test(String(v).trim())) delete p[attr];
      }
      if (node.tagName === "a" && typeof p.href === "string" && /^https?:/i.test(p.href)) {
        p.rel = ["noopener", "noreferrer"];
      }
    });
  };
}

const slug = (s: string) =>
  s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "secao";

const textOf = (n: Element): string =>
  n.children.map((c) => (c.type === "text" ? c.value : c.type === "element" ? textOf(c) : "")).join("");

// ids "h-<slug>" para h2/h3 (prefixo: nunca colide com ids da página), deduplicados; índice em file.data.toc
function rehypeHeadingIds() {
  return (tree: Root, file: { data: Record<string, unknown> }) => {
    const seen = new Set<string>();
    const toc: TocItem[] = [];
    visit(tree, "element", (node) => {
      if (node.tagName !== "h2" && node.tagName !== "h3") return;
      const text = textOf(node).trim();
      const base = `h-${slug(text)}`;
      let id = base;
      for (let i = 2; seen.has(id); i++) id = `${base}-${i}`;
      seen.add(id);
      node.properties.id = id;
      toc.push({ id, text, level: node.tagName === "h2" ? 2 : 3 });
    });
    file.data.toc = toc;
  };
}

// Markdown -> HTML no servidor. Sem HTML cru (remark-rehype descarta por padrão) = seguro contra XSS.
const processor = unified()
  .use(remarkParse)
  .use(remarkGfm)
  .use(remarkRehype)
  .use(rehypeSafeLinks)
  .use(rehypeHeadingIds)
  .use(rehypePrettyCode, { theme: { light: "github-light", dark: "github-dark-dimmed" }, keepBackground: false })
  .use(rehypeStringify);

export async function renderMarkdown(md: string) {
  return String(await processor.process(md));
}

export async function renderMarkdownWithToc(md: string) {
  const file = await processor.process(md);
  return { html: String(file), toc: (file.data.toc ?? []) as TocItem[] };
}
