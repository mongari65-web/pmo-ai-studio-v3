import { NextResponse } from "next/server"
import { createClient } from "@/lib/supabase/server"
import { BETA_MODE, BETA_FEATURES, PAID_PLANS, isClosedInBeta } from "@/lib/beta"

type FeatureGuard = { ok: true } | { ok: false; response: NextResponse }

/** Bloque côté serveur une fonctionnalité fermée pendant la bêta (admins et plans payants exemptés). */
export async function requireFeature(feature: string): Promise<FeatureGuard> {
  if (!BETA_MODE || !isClosedInBeta(feature)) return { ok: true }
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return { ok: false, response: NextResponse.json({ error: "Non authentifié" }, { status: 401 }) }
  const { data: profile } = await supabase.from("profiles").select("plan_id, is_admin").eq("id", user.id).single()
  if (profile?.is_admin === true || PAID_PLANS.includes(profile?.plan_id ?? "")) return { ok: true }
  const label = BETA_FEATURES[feature]?.label ?? "Cette fonctionnalité"
  return { ok: false, response: NextResponse.json({ error: `${label} : disponible après la bêta` }, { status: 403 }) }
}
