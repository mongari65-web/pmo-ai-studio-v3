import Link from "next/link"
import { BETA_FEATURES } from "@/lib/beta"

export default async function BetaPage({ searchParams }: { searchParams: Promise<{ feature?: string }> }) {
  const { feature } = await searchParams
  const label = (feature && BETA_FEATURES[feature]?.label) || "Cette fonctionnalité"

  return (
    <div style={{ display:"flex", alignItems:"center", justifyContent:"center", minHeight:"70vh", padding:24 }}>
      <div style={{ maxWidth:480, textAlign:"center" }}>
        <div style={{ fontSize:13.5, fontWeight:700, letterSpacing:1, color:"var(--primary-t)", marginBottom:12 }}>DISPONIBLE AVEC PRO</div>
        <h1 style={{ fontSize:22, fontWeight:700, color:"var(--text-1)", margin:"0 0 10px" }}>{label}</h1>
        <p style={{ fontSize:14, color:"var(--text-2)", lineHeight:1.6, margin:"0 0 24px" }}>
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
