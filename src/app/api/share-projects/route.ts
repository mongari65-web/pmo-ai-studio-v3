import { requireUser } from "@/lib/auth/require-user"
import { NextRequest, NextResponse } from "next/server"
import { createClient } from "@supabase/supabase-js"

const supabaseAdmin = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
)

// Anti-énumération : 20 recherches par minute et par utilisateur (mémoire d'instance)
const lookups = new Map<string, number[]>()
function tooManyLookups(userId: string) {
  const now = Date.now()
  const recent = (lookups.get(userId) ?? []).filter(t => now - t < 60_000)
  recent.push(now)
  lookups.set(userId, recent)
  return recent.length > 20
}

// GET /api/share-projects?email=xxx : recherche par e-mail EXACT (id, e-mail, nom uniquement)
// GET /api/share-projects           : membres avec qui j'ai déjà partagé (admin : tous les inscrits)
export async function GET(req: NextRequest) {
  const guard = await requireUser()
  if (!guard.ok) return guard.response
  try {
    const email = new URL(req.url).searchParams.get("email")?.trim().toLowerCase()
    if (email) {
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
        return NextResponse.json({ error: "E-mail invalide" }, { status: 400 })
      if (tooManyLookups(guard.userId))
        return NextResponse.json({ error: "Trop de recherches, réessayez dans une minute" }, { status: 429 })
      const { data } = await supabaseAdmin
        .from("profiles").select("id, email, full_name")
        .ilike("email", email).neq("id", guard.userId).limit(1)
      const m = data?.[0]
      if (!m || m.email?.toLowerCase() !== email)
        return NextResponse.json({ member: null })
      return NextResponse.json({ member: { id: m.id, email: m.email, full_name: m.full_name } })
    }

    const { data: me } = await supabaseAdmin.from("profiles").select("is_admin").eq("id", guard.userId).single()
    if (me?.is_admin === true) {
      const { data: profiles } = await supabaseAdmin
        .from("profiles").select("id, email, full_name, plan_id, created_at").order("full_name")
      return NextResponse.json({ members: (profiles ?? []).map((p: any) => ({ ...p, plan: p.plan_id })) })
    }

    // Utilisateur standard : uniquement les personnes avec qui il a déjà partagé un de ses projets
    const { data: mine } = await supabaseAdmin.from("projects").select("id").eq("user_id", guard.userId)
    const ids = (mine ?? []).map((p: any) => p.id)
    if (!ids.length) return NextResponse.json({ members: [] })
    const { data: pm } = await supabaseAdmin.from("project_members").select("email").in("project_id", ids)
    const emails = Array.from(new Set((pm ?? []).map((r: any) => String(r.email).toLowerCase())))
    if (!emails.length) return NextResponse.json({ members: [] })
    const { data: profiles } = await supabaseAdmin
      .from("profiles").select("id, email, full_name, created_at").in("email", emails).neq("id", guard.userId)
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
