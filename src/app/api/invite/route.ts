import { requireUser } from "@/lib/auth/require-user"
import { NextRequest, NextResponse } from "next/server"
import { createAdminClient } from "@/lib/supabase/admin"
import { projectSharedEmail } from "@/lib/email/templates"
import { sendEmail } from "@/lib/email/send"

// Limite : 10 invitations par heure et par utilisateur (mémoire d'instance)
const sent = new Map<string, number[]>()
function tooManyInvites(userId: string) {
  const now = Date.now()
  const recent = (sent.get(userId) ?? []).filter(t => now - t < 3_600_000)
  recent.push(now)
  sent.set(userId, recent)
  return recent.length > 10
}

export async function POST(req: NextRequest) {
  const guard = await requireUser()
  if (!guard.ok) return guard.response
  try {
    const supabase = createAdminClient()
    const { email, role, projectId, projectName, senderName } = await req.json()

    if (!email || !projectId) {
      return NextResponse.json({ error: "Paramètres manquants" }, { status: 400 })
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(email))) {
      return NextResponse.json({ error: "E-mail invalide" }, { status: 400 })
    }
    // On n'invite que sur ses propres projets
    const { data: proj } = await supabase.from("projects").select("user_id").eq("id", projectId).single()
    if (!proj || proj.user_id !== guard.userId) {
      return NextResponse.json({ error: "Projet non autorisé" }, { status: 403 })
    }
    if (tooManyInvites(guard.userId)) {
      return NextResponse.json({ error: "Trop d'invitations, réessayez plus tard" }, { status: 429 })
    }

    const roleLabel = role === "owner" ? "Propriétaire" : role === "editor" ? "Éditeur" : "Lecteur"

    const template = projectSharedEmail({
      recipientName: email.split("@")[0],
      senderName: senderName ?? "Un chef de projet",
      projectName: projectName ?? "Projet",
      projectId,
      role: roleLabel,
    })

    const result = await sendEmail({
      to: email,
      subject: template.subject,
      html: template.html,
    })

    if (!result.success) throw new Error(result.error ?? "Erreur envoi email")

    return NextResponse.json({ success: true, messageId: result.messageId })
  } catch(e: any) {
    console.error("[Invite] Error:", e.message)
    return NextResponse.json({ error: e.message }, { status: 500 })
  }
}
