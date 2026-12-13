import { NextRequest, NextResponse } from "next/server"
import { requireUser } from "@/lib/auth/require-user"
import { createClient } from "@/lib/supabase/server"
import { sendEmail } from "@/lib/email/send"

const KIND_LABEL: Record<string, string> = { idee: "Idée", bug: "Problème", question: "Question", autre: "Autre" }

const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;")

/** Prévient l'équipe par e-mail qu'un avis vient d'être déposé. Appelé par le formulaire après l'enregistrement. */
export async function POST(req: NextRequest) {
  const guard = await requireUser()
  if (!guard.ok) return guard.response

  const { id } = await req.json().catch(() => ({ id: null }))
  if (!id || typeof id !== "string") return NextResponse.json({ error: "id manquant" }, { status: 400 })

  // Lecture avec la session de l'utilisateur : la politique RLS ne renvoie que ses propres avis.
  const supabase = await createClient()
  const { data: fb } = await supabase
    .from("feedback")
    .select("id, kind, rating, message, page, created_at")
    .eq("id", id)
    .maybeSingle()
  if (!fb) return NextResponse.json({ error: "Avis introuvable" }, { status: 404 })

  // Garde-fou : on ne notifie que les avis tout juste créés.
  if (Date.now() - new Date(fb.created_at).getTime() > 10 * 60 * 1000) {
    return NextResponse.json({ skipped: true })
  }

  const kind = KIND_LABEL[fb.kind] ?? fb.kind
  const stars = fb.rating ? "★".repeat(fb.rating) + "☆".repeat(5 - fb.rating) : "pas de note"
  const to = process.env.FEEDBACK_NOTIFY_EMAIL || "contact@pmoai.studio"

  const html = `
    <div style="font-family:'Segoe UI',Arial,sans-serif;max-width:600px;margin:0 auto;border:1px solid #e2e8f0;border-radius:12px;overflow:hidden;">
      <div style="background:#0B1220;padding:20px 28px;">
        <h1 style="color:#fff;margin:0;font-size:18px;">Nouvel avis · ${esc(kind)}</h1>
      </div>
      <div style="padding:24px 28px;font-size:14px;color:#0f172a;">
        <p style="margin:0 0 6px;"><strong>De :</strong> ${esc(guard.email ?? "inconnu")}</p>
        <p style="margin:0 0 6px;"><strong>Note :</strong> ${stars}</p>
        ${fb.page ? `<p style="margin:0 0 6px;"><strong>Page :</strong> ${esc(fb.page)}</p>` : ""}
        <div style="margin-top:16px;padding:14px;background:#f8fafc;border:1px solid #e2e8f0;border-radius:10px;white-space:pre-wrap;line-height:1.6;">${esc(fb.message)}</div>
        <p style="margin:18px 0 0;"><a href="https://pmoai.studio/admin/feedback" style="color:#1e40af;font-weight:700;">Ouvrir Administration &gt; Avis →</a></p>
      </div>
    </div>`

  const res = await sendEmail({
    to,
    subject: `[Avis] ${kind}${fb.rating ? ` · ${fb.rating}/5` : ""}`,
    html,
    text: `Nouvel avis (${kind}) de ${guard.email ?? "inconnu"} — note : ${stars}\n\n${fb.message}`,
    replyTo: guard.email ?? undefined,
  })

  return NextResponse.json({ success: res.success })
}
