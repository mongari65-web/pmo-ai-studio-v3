import { NextResponse } from "next/server"
import { createClient } from "@/lib/supabase/server"

type UserGuard =
  | { ok: true; userId: string; email: string | null; internal: boolean }
  | { ok: false; response: NextResponse }

const unauthorized = () =>
  ({ ok: false, response: NextResponse.json({ error: "Non authentifié" }, { status: 401 }) }) as const

/** Appel serveur à serveur : en-tête x-internal-secret = INTERNAL_API_SECRET (variable d'environnement). */
export function hasInternalSecret(req: Request): boolean {
  const secret = process.env.INTERNAL_API_SECRET
  return !!secret && req.headers.get("x-internal-secret") === secret
}

/** Exige un utilisateur connecté (session Supabase). */
export async function requireUser(): Promise<UserGuard> {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return unauthorized()
  return { ok: true, userId: user.id, email: user.email ?? null, internal: false }
}

/** Utilisateur connecté OU appel interne signé par le secret. */
export async function requireUserOrInternal(req: Request): Promise<UserGuard> {
  if (hasInternalSecret(req)) return { ok: true, userId: "", email: null, internal: true }
  return requireUser()
}
