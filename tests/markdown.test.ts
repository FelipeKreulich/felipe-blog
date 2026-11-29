import { test } from "node:test";
import assert from "node:assert/strict";
import { renderMarkdownWithToc } from "../lib/markdown";

test("headings h2/h3 recebem ids h-<slug> sem acentos e deduplicados", async () => {
  const { html, toc } = await renderMarkdownWithToc("# Título\n\n## Introdução à API\n\n### Detalhe *fino*\n\n## Introdução à API\n\n## !!!\n\n## comments");
  assert.deepEqual(toc, [
    { id: "h-introducao-a-api", text: "Introdução à API", level: 2 },
    { id: "h-detalhe-fino", text: "Detalhe fino", level: 3 },
    { id: "h-introducao-a-api-2", text: "Introdução à API", level: 2 },
    { id: "h-secao", text: "!!!", level: 2 },
    { id: "h-comments", text: "comments", level: 2 },
  ]);
  assert.match(html, /<h2 id="h-introducao-a-api-2">/);
  assert.doesNotMatch(html, /<h1 id=/);
});
