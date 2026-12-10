import { requireUser } from "@/lib/auth/require-user"
import { requireAdmin } from "@/lib/auth/require-admin"
import { NextRequest, NextResponse } from "next/server"
import { createClient } from "@/lib/supabase/server"
import { createAdminClient } from "@/lib/supabase/admin"
import { PMP_QUESTIONS as PMP_BASE } from "@/lib/pmp-questions"
import { PMP_QUESTIONS_AVANCEES } from "@/lib/pmp-questions-avancees"

const PMP_QUESTIONS = [...PMP_BASE, ...PMP_QUESTIONS_AVANCEES]

// GET            : insère les questions si la table est vide (utilisateur connecté)
// GET ?reset=1   : ADMIN uniquement — remplace toute la banque par la version du code
export async function GET(req: NextRequest) {
  const reset = new URL(req.url).searchParams.get("reset") === "1"
  const guard = reset ? await requireAdmin() : await requireUser()
  if (!guard.ok) return guard.response
  try {
    const supabase = reset ? createAdminClient() : await createClient()

    if (reset) {
      const { error } = await supabase.from("pmp_questions").delete().gte("id", 0)
      if (error) throw error
    } else {
      const { count } = await supabase.from("pmp_questions").select("*", { count: "exact", head: true })
      if (count && count > 0) {
        return NextResponse.json({ message: `${count} questions déjà en base`, seeded: false })
      }
    }

    const batchSize = 50
    let inserted = 0
    for (let i = 0; i < PMP_QUESTIONS.length; i += batchSize) {
      const batch = PMP_QUESTIONS.slice(i, i + batchSize)
      const { error } = await supabase.from("pmp_questions").insert(batch)
      if (error) throw error
      inserted += batch.length
    }
    return NextResponse.json({ message: `${inserted} questions insérées en base`, seeded: true })
  } catch (e: any) {
    return NextResponse.json({ error: e.message }, { status: 500 })
  }
}
