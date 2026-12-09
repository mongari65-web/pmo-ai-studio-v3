import { NextResponse } from "next/server"
import { createClient } from "@/lib/supabase/server"

type AdminGuard =
  | { ok: true; userId: string }
  | { ok: false; response: NextResponse }

/**
 * Autorise uniquement les vrais administrateurs :
 * profiles.is_admin = true OU présence dans admin_users.
 * Le plan (pro / premium) ne donne JAMAIS un droit admin.
 */
export async function requireAdmin(): Promise<AdminGuard> {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) {
    return { ok: false, response: NextResponse.json({ error: "Non authentifié" }, { status: 401 }) }
  }

  const { data: profile } = await supabase
    .from("profiles")
    .select("is_admin, is_banned")
    .eq("id", user.id)
    .single()

  let isAdmin = profile?.is_admin === true && profile?.is_banned !== true
  if (!isAdmin) {
    const { data: adminUser } = await supabase
      .from("admin_users")
      .select("role")
      .eq("user_id", user.id)
      .maybeSingle()
    isAdmin = !!adminUser
  }

  if (!isAdmin) {
    return { ok: false, response: NextResponse.json({ error: "Accès admin requis" }, { status: 403 }) }
  }
  return { ok: true, userId: user.id }
}
