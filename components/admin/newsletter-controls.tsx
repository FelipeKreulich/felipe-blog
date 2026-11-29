import { sendNewsletter, sendNewsletterTest } from "@/lib/admin-actions";
import { ActionButton } from "@/components/admin/action-button";
import { Badge, btnAccent, btnGhost } from "@/components/admin/ui";

// Teste (só para o admin) + envio/retoma da edição. Usado em /admin/newsletter e no editor do post.
export function NewsletterControls({ post, confirmed }: {
  post: { id: string; title: string; newsletterSentAt: Date | null; delivered: number };
  confirmed: number;
}) {
  if (post.newsletterSentAt) {
    return <Badge>Enviado em {new Intl.DateTimeFormat("pt-BR", { dateStyle: "medium" }).format(post.newsletterSentAt)}</Badge>;
  }
  const resume = post.delivered > 0;
  const missing = Math.max(0, confirmed - post.delivered);
  return (
    <span className="inline-flex flex-wrap items-center gap-3">
      <ActionButton action={sendNewsletterTest.bind(null, post.id)} className={btnGhost}>Enviar teste para mim</ActionButton>
      <ActionButton action={sendNewsletter.bind(null, post.id)} className={btnAccent}
        confirm={resume
          ? `Retomar "${post.title}": enviar aos ~${missing} assinante(s) que ainda não receberam? Não dá para desfazer.`
          : `Enviar "${post.title}" para ${confirmed} assinante(s)? Não dá para desfazer.`}>
        {resume ? `Retomar envio (${post.delivered} já receberam)` : "Enviar edição"}
      </ActionButton>
    </span>
  );
}
