import { NextRequest, NextResponse } from "next/server"
import { createClient } from "@/lib/supabase/server"

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

/** Inscrit une adresse e-mail sur la liste « Prévenez-moi à l'ouverture des offres ». Route publique. */
export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => ({}))
  const email = String(body?.email ?? "").trim().toLowerCase()
  if (!EMAIL_RE.test(email) || email.length > 200) {
    return NextResponse.json({ error: "Adresse e-mail invalide." }, { status: 400 })
  }

  const source = body?.source === "blog" ? "blog" : "pricing"
  const supabase = await createClient()
  const { error } = await supabase.from("waitlist").insert({ email, source })

  // 23505 = adresse déjà inscrite : on répond « ok » pour ne rien révéler.
  if (error && error.code !== "23505") {
    console.error("[waitlist]", error.code, error.message)
    const notReady = error.code === "42P01" || error.code === "PGRST205"
    return NextResponse.json(
      { error: notReady ? "L'inscription n'est pas encore activée." : "Impossible d'enregistrer pour le moment." },
      { status: 500 }
    )
  }
  return NextResponse.json({ ok: true })
}
