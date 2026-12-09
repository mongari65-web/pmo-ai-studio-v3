import { requireUser } from "@/lib/auth/require-user"
import { NextRequest, NextResponse } from "next/server"
import { createClient } from "@supabase/supabase-js"

const supabaseAdmin = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
)

export async function GET() {
  const guard = await requireUser()
  if (!guard.ok) return guard.response
  // Retourner la liste des membres inscrits + leurs projets
  try {
    const { data: profiles } = await supabaseAdmin
      .from("profiles")
      .select("id, email, full_name, plan, created_at")
      .order("full_name")
    return NextResponse.json({ members: profiles ?? [] })
  } catch (e: any) {
    return NextResponse.json({ error: e.message }, { status: 500 })
  }
}

export async function POST(req: NextRequest) {
  const guard = await requireUser()
  if (!guard.ok) return guard.response
  try {
    const { targetUserId, projectIds, role } = await req.json()
    if (!targetUserId || !projectIds?.length || !role)
      return NextResponse.json({ error: "Paramètres manquants" }, { status: 400 })

    // Récupérer email du membre cible
    const { data: targetProfile } = await supabaseAdmin
      .from("profiles")
      .select("email, full_name")
      .eq("id", targetUserId)
      .single()

    // Récupérer infos des projets
    const { data: projects } = await supabaseAdmin
      .from("projects")
      .select("id, name, user_id")
      .in("id", projectIds)

    // Sécurité : on ne partage que ses propres projets
    const notOwned = projectIds.filter((pid: string) => !projects?.some((p: any) => p.id === pid && p.user_id === guard.userId))
    if (notOwned.length > 0)
      return NextResponse.json({ error: "Projet non autorisé" }, { status: 403 })

    // Insérer dans project_members (upsert pour éviter doublons)
    const inserts = projectIds.map((pid: string) => ({
      project_id: pid,
      email: targetProfile?.email,
      role,
      status: "accepted",
      invited_by: guard.userId,
    }))

    // Supprimer les entrées existantes puis réinsérer
    await supabaseAdmin
      .from("project_members")
      .delete()
      .eq("email", targetProfile?.email)
      .in("project_id", projectIds)

    const { error } = await supabaseAdmin
      .from("project_members")
      .insert(inserts)

    if (error) return NextResponse.json({ error: error.message }, { status: 500 })

    // Envoyer email de notification
    if (targetProfile?.email) {
      const projectNames = projects?.map((p: any) => p.name).join(", ") ?? ""
      await fetch(`${process.env.NEXT_PUBLIC_APP_URL}/api/email/send-export`, {
        method: "POST",
        headers: { "Content-Type": "application/json", "x-internal-secret": process.env.INTERNAL_API_SECRET ?? "" },
        body: JSON.stringify({
          to: targetProfile.email,
          subject: `Projets partagés avec vous | PMO AI Studio`,
          message: `Bonjour ${targetProfile.full_name ?? ""},\n\nLes projets suivants ont été partagés avec vous en tant que "${role}" :\n\n${projects?.map((p:any)=>"• "+p.name).join("\n")}\n\nConnectez-vous sur PMO AI Studio pour y accéder.\n\nCordialement`,
          toolType: "share",
          projectName: projectNames,
        })
      }).catch(() => {})
    }

    return NextResponse.json({ success: true, count: projectIds.length })
  } catch (e: any) {
    return NextResponse.json({ error: e.message }, { status: 500 })
  }
}
