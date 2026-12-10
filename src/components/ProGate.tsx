"use client"
import { useEffect, useState } from "react"
import { createClient } from "@/lib/supabase/client"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { BETA_MODE, isOpenInBeta } from "@/lib/beta"
import { Lock, Crown, Zap, ArrowRight } from "lucide-react"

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

  // Mur d'accès Pro
  return (

      <div style={{ display:"flex", alignItems:"center", justifyContent:"center", minHeight:"70vh", padding:24 }}>
        <div style={{ maxWidth:520, width:"100%", textAlign:"center" }}>

          {/* Icône lock */}
          <div style={{ width:72, height:72, borderRadius:"50%", background:"var(--warning-bg)", border:"2px solid #EF9F27", display:"flex", alignItems:"center", justifyContent:"center", margin:"0 auto 20px" }}>
            <Lock size={32} style={{ color:"var(--warning)" }}/>
          </div>

          <h1 style={{ fontSize:22, fontWeight:700, color:"var(--text-1)", margin:"0 0 8px" }}>
            Accès réservé aux abonnés Pro
          </h1>
          <p style={{ fontSize:14, color:"var(--text-2)", margin:"0 0 28px", lineHeight:1.6 }}>
            <strong>{featureLabel}</strong> est disponible à partir du plan <strong>Pro</strong>.
            Passez au plan Pro pour accéder à cette fonctionnalité et à bien d'autres.
          </p>

          {/* Comparaison plans */}
          <div style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:12, marginBottom:24 }}>
            {/* Plan Gratuit */}
            <div style={{ background:"var(--card)", border:"1px solid var(--border)", borderRadius:"var(--r12)", padding:20, textAlign:"left" }}>
              <div style={{ display:"flex", alignItems:"center", gap:8, marginBottom:12 }}>
                <Zap size={18} style={{ color:"var(--text-3)" }}/>
                <span style={{ fontSize:14, fontWeight:700, color:"var(--text-1)" }}>Gratuit</span>
              </div>
              <p style={{ fontSize:22, fontWeight:700, color:"var(--text-1)", margin:"0 0 12px" }}>0€</p>
              {["1 projet","20 générations IA/mois","WBS, Gantt, RAID"].map(f => (
                <div key={f} style={{ display:"flex", alignItems:"center", gap:6, marginBottom:5 }}>
                  <span style={{ fontSize:12, color:"var(--text-3)" }}>✓</span>
                  <span style={{ fontSize:12, color:"var(--text-2)" }}>{f}</span>
                </div>
              ))}
              <div style={{ display:"flex", alignItems:"center", gap:6, marginBottom:5 }}>
                <Lock size={12} style={{ color:"var(--danger)" }}/>
                <span style={{ fontSize:12, color:"var(--danger)", textDecoration:"line-through" }}>{featureLabel}</span>
              </div>
              <div style={{ marginTop:14, padding:"8px 0", textAlign:"center", background:"var(--bg)", borderRadius:"var(--r6)", fontSize:12, color:"var(--text-3)" }}>
                Votre plan actuel
              </div>
            </div>

            {/* Plan Starter */}
            <div style={{ background:"var(--card)", border:"1px solid var(--border)", borderRadius:"var(--r12)", padding:16, textAlign:"left" }}>
              <div style={{ display:"flex", alignItems:"center", gap:6, marginBottom:8 }}>
                <Zap size={16} style={{ color:"var(--c-blue)" }}/>
                <span style={{ fontSize:13, fontWeight:700, color:"var(--text-1)" }}>Starter</span>
              </div>
              <p style={{ fontSize:20, fontWeight:700, color:"var(--text-1)", margin:"0 0 10px" }}>9<span style={{ fontSize:12 }}>/mois</span></p>
              {["3 projets","20 req IA/mois","WBS + RAID + Gantt"].map(f => (
                <div key={f} style={{ display:"flex", alignItems:"center", gap:5, marginBottom:4 }}>
                  <span style={{ fontSize:12.5, color:"var(--c-blue)" }}>v</span>
                  <span style={{ fontSize:12.5, color:"var(--text-2)" }}>{f}</span>
                </div>
              ))}
              <a href="/pricing" style={{ display:"flex", alignItems:"center", justifyContent:"center", marginTop:12, padding:"7px 0", background:"rgba(96,165,250,0.15)", color:"var(--c-blue)", borderRadius:"var(--r8)", fontSize:12, fontWeight:600, textDecoration:"none" }}>Choisir Starter</a>
            </div>

            {/* Plan Pro */}
            <div style={{ background:"var(--primary-bg)", border:"2px solid var(--primary)", borderRadius:"var(--r12)", padding:20, textAlign:"left", position:"relative" }}>
              <div style={{ position:"absolute", top:-10, left:"50%", transform:"translateX(-50%)", background:"var(--primary)", color:"#fff", fontSize:11.5, fontWeight:700, padding:"2px 12px", borderRadius:20 }}>
                RECOMMANDÉ
              </div>
              <div style={{ display:"flex", alignItems:"center", gap:8, marginBottom:12 }}>
                <Crown size={18} style={{ color:"var(--primary)" }}/>
                <span style={{ fontSize:14, fontWeight:700, color:"var(--primary-t)" }}>Pro</span>
              </div>
              <p style={{ fontSize:22, fontWeight:700, color:"var(--primary-t)", margin:"0 0 12px" }}>17€<span style={{ fontSize:13, fontWeight:400 }}>/mois</span></p>
              {["20 projets","150 générations IA/mois","Tous les outils PMO",featureLabel,"Export PDF/Word/PPTX"].map(f => (
                <div key={f} style={{ display:"flex", alignItems:"center", gap:6, marginBottom:5 }}>
                  <span style={{ fontSize:12, color:"var(--primary)" }}>✓</span>
                  <span style={{ fontSize:12, color:"var(--primary-t)", fontWeight: f===featureLabel?600:400 }}>{f}</span>
                </div>
              ))}
              <Link href="/pricing"
                style={{ display:"flex", alignItems:"center", justifyContent:"center", gap:6, marginTop:14, padding:"9px 0", background:"var(--primary)", color:"#fff", borderRadius:"var(--r8)", fontSize:13, fontWeight:600, textDecoration:"none" }}>
                Passer au Pro <ArrowRight size={14}/>
              </Link>
            </div>

            {/* Plan Premium */}
            <div style={{ background:"rgba(234,179,8,0.08)", border:"1px solid rgba(234,179,8,0.35)", borderRadius:"var(--r12)", padding:16, textAlign:"left" }}>
              <div style={{ display:"flex", alignItems:"center", gap:6, marginBottom:8 }}>
                <Crown size={16} style={{ color:"var(--c-amber)" }}/>
                <span style={{ fontSize:13, fontWeight:700, color:"var(--c-amber)" }}>Premium</span>
              </div>
              <p style={{ fontSize:20, fontWeight:700, color:"var(--c-amber)", margin:"0 0 10px" }}>23<span style={{ fontSize:12 }}>/mois</span></p>
              {["20 projets","300 req IA/mois","PMP 45 questions"].map(f => (
                <div key={f} style={{ display:"flex", alignItems:"center", gap:5, marginBottom:4 }}>
                  <span style={{ fontSize:12.5, color:"var(--c-amber)" }}>v</span>
                  <span style={{ fontSize:12.5, color:"var(--text-2)" }}>{f}</span>
                </div>
              ))}
              <a href="/pricing" style={{ display:"flex", alignItems:"center", justifyContent:"center", marginTop:12, padding:"7px 0", background:"rgba(245,158,11,0.15)", color:"var(--c-amber)", borderRadius:"var(--r8)", fontSize:12, fontWeight:600, textDecoration:"none" }}>Choisir Premium</a>
            </div>
          </div>

          <Link href="/dashboard" style={{ fontSize:13, color:"var(--text-3)", textDecoration:"none" }}>
            ← Retour au dashboard
          </Link>
        </div>
      </div>

  )
}
