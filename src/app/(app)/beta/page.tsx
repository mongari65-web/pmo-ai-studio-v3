import Link from "next/link"
import { BETA_FEATURES } from "@/lib/beta"

export default async function BetaPage({ searchParams }: { searchParams: Promise<{ feature?: string }> }) {
  const { feature } = await searchParams
  const label = (feature && BETA_FEATURES[feature]?.label) || "Cette fonctionnalité"

  return (
    <div style={{ display:"flex", alignItems:"center", justifyContent:"center", minHeight:"70vh", padding:24 }}>
      <div style={{ maxWidth:480, textAlign:"center" }}>
        <div style={{ fontSize:13.5, fontWeight:700, letterSpacing:1, color:"var(--primary-t)", marginBottom:12 }}>VERSION BÊTA</div>
        <h1 style={{ fontSize:22, fontWeight:700, color:"var(--text-1)", margin:"0 0 10px" }}>{label} arrive bientôt</h1>
        <p style={{ fontSize:14, color:"var(--text-2)", lineHeight:1.6, margin:"0 0 24px" }}>
          PMO AI Studio est en bêta gratuite : certaines fonctionnalités sont volontairement fermées pour le moment.
          Elles seront ouvertes progressivement, en fonction de vos retours.
        </p>
        <Link href="/dashboard" style={{ display:"inline-block", padding:"9px 18px", background:"var(--primary)", color:"#fff", borderRadius:"var(--r8)", fontSize:13, fontWeight:600, textDecoration:"none" }}>
          Retour au dashboard
        </Link>
      </div>
    </div>
  )
}
