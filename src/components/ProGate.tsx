"use client"
import { useEffect, useState } from "react"
import { createClient } from "@/lib/supabase/client"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { BETA_MODE, isOpenInBeta } from "@/lib/beta"
import { Lock } from "lucide-react"

interface ProGateProps {
  feature: string
  featureLabel: string
  children: React.ReactNode
  requiredPlan?: "pro" | "team"
}

export default function ProGate({ feature, featureLabel, children, requiredPlan = "pro" }: ProGateProps) {
  const [plan, setPlan] = useState<string | null>(null)
  const [loading, setLoading] = useState(true)
  const supabase = createClient()

  useEffect(() => {
    supabase.auth.getUser().then(({ data: { user } }) => {
      if (!user) { setLoading(false); return }
      supabase.from("profiles").select("plan_id").eq("id", user.id).single()
        .then(({ data }) => {
          setPlan(data?.plan_id ?? "free")
          setLoading(false)
        })
    })
  }, [])

  if (loading) return (

      <div style={{ display:"flex", alignItems:"center", justifyContent:"center", height:"60vh" }}>
        <div style={{ fontSize:13, color:"var(--text-3)" }}>Vérification de l'accès...</div>
      </div>

  )

  // Accès autorisé si Pro ou Team (Team inclut tout)
  const hasAccess = plan === "pro" || plan === "team" || plan === "premium" || plan === "starter" || (BETA_MODE && isOpenInBeta(feature))
  if (hasAccess) return <>{children}</>

  // Message « Disponible avec Pro » (aucun prix : les offres ne sont pas encore ouvertes)
  return (
    <div style={{ display:"flex", alignItems:"center", justifyContent:"center", minHeight:"70vh", padding:24 }}>
      <div style={{ maxWidth:480, width:"100%", textAlign:"center" }}>
        <div style={{ width:72, height:72, borderRadius:"50%", background:"var(--warning-bg)", border:"2px solid #EF9F27", display:"flex", alignItems:"center", justifyContent:"center", margin:"0 auto 20px" }}>
          <Lock size={32} style={{ color:"var(--warning)" }}/>
        </div>
        <div style={{ fontSize:13.5, fontWeight:700, letterSpacing:1, color:"var(--primary-t)", marginBottom:10 }}>DISPONIBLE AVEC PRO</div>
        <h1 style={{ fontSize:22, fontWeight:700, color:"var(--text-1)", margin:"0 0 10px" }}>{featureLabel}</h1>
        <p style={{ fontSize:14, color:"var(--text-2)", margin:"0 0 24px", lineHeight:1.6 }}>
          PMO AI Studio est en bêta gratuite. Cette fonctionnalité fera partie de l&apos;offre Pro, qui n&apos;est pas encore ouverte.
          Laissez votre e-mail sur la page des offres : vous serez prévenu à l&apos;ouverture.
        </p>
        <div style={{ display:"flex", gap:10, justifyContent:"center", flexWrap:"wrap" }}>
          <Link href="/pricing" style={{ display:"inline-block", padding:"9px 18px", background:"var(--primary)", color:"#fff", borderRadius:"var(--r8)", fontSize:13, fontWeight:600, textDecoration:"none" }}>
            Voir les offres
          </Link>
          <Link href="/dashboard" style={{ display:"inline-block", padding:"9px 18px", border:"1px solid var(--border)", color:"var(--text-2)", borderRadius:"var(--r8)", fontSize:13, fontWeight:600, textDecoration:"none" }}>
            Retour au dashboard
          </Link>
        </div>
      </div>
    </div>
  )
}
