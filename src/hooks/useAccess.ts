"use client"
import { useEffect, useState } from "react"
import { createClient } from "@/lib/supabase/client"
import { BETA_MODE, PAID_PLANS } from "@/lib/beta"

/** full = accès complet (hors bêta, admin ou plan payant). Tant que le profil charge, full = false. */
export function useAccess() {
  const [full, setFull] = useState<boolean>(!BETA_MODE)
  const [loading, setLoading] = useState<boolean>(BETA_MODE)

  useEffect(() => {
    if (!BETA_MODE) return
    const supabase = createClient()
    supabase.auth.getUser().then(({ data: { user } }) => {
      if (!user) { setLoading(false); return }
      supabase.from("profiles").select("plan_id, is_admin").eq("id", user.id).single()
        .then(({ data }) => {
          setFull(data?.is_admin === true || PAID_PLANS.includes(data?.plan_id ?? ""))
          setLoading(false)
        })
    })
  }, [])

  return { full, loading }
}
