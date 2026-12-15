"use client"
import { useState } from "react"
import Link from "next/link"
import PublicLayout from "@/components/public/PublicLayout"
import { BETA_FEATURES } from "@/lib/beta"
import { Check, Lock, Sparkles } from "lucide-react"

const FREE_FEATURES = Object.values(BETA_FEATURES).filter(f => f.status !== "closed")
const PRO_FEATURES = Object.values(BETA_FEATURES).filter(f => f.status === "closed")

const OPTIONS = [
  { t: "Kits et fiches", d: "Modèles prêts à l'emploi pour piloter un projet." },
  { t: "Formations", d: "Parcours pour progresser en gestion de projet et de programme." },
  { t: "Assistance", d: "Un coup de main pour démarrer ou débloquer un projet." },
]

const FAQ = [
  ["Est-ce vraiment gratuit ?", "Oui. Pendant la bêta, tu utilises PMO AI Studio sans rien payer et sans carte bancaire."],
  ["Quand les offres ouvrent-elles ?", "Pas de date fixée. Laisse ton e-mail : tu seras prévenu avant l'ouverture, sans engagement."],
  ["Que deviennent mes projets ?", "Ils restent à toi. Ce que tu crées pendant la bêta sera toujours là à l'ouverture des offres."],
]

export default function PricingPage() {
  const [email, setEmail] = useState("")
  const [state, setState] = useState<"idle" | "sending" | "done" | "error">("idle")
  const [msg, setMsg] = useState("")

  async function submit(e: React.FormEvent) {
    e.preventDefault()
    if (state === "sending") return
    setState("sending"); setMsg("")
    try {
      const r = await fetch("/api/waitlist", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ email }) })
      const j = await r.json().catch(() => ({}))
      if (r.ok) { setState("done") } else { setState("error"); setMsg(j.error || "Une erreur est survenue. Réessaie.") }
    } catch {
      setState("error"); setMsg("Connexion impossible. Réessaie.")
    }
  }

  const card: React.CSSProperties = { background: "#fff", border: "1px solid #e2e8f0", borderRadius: 18, padding: "28px 26px" }

  return (
    <PublicLayout>
      <div style={{ maxWidth: 1000, margin: "0 auto", padding: "56px 5% 72px" }}>
        <div style={{ textAlign: "center", marginBottom: 40 }}>
          <div style={{ display: "inline-block", padding: "6px 16px", borderRadius: 20, background: "#f0fdf4", border: "1px solid #bbf7d0", color: "#166534", fontSize: 13.5, fontWeight: 700, marginBottom: 16 }}>
            🌱 Bêta ouverte · gratuite
          </div>
          <h1 style={{ fontSize: "clamp(28px,4.5vw,42px)", fontWeight: 900, letterSpacing: "-1px", margin: "0 0 14px", color: "#0f172a" }}>Tarifs</h1>
          <p style={{ fontSize: 16.5, color: "#64748b", lineHeight: 1.75, maxWidth: 620, margin: "0 auto" }}>
            Aujourd&apos;hui, tout ce qui est ouvert est gratuit. Les offres payantes ne sont pas encore ouvertes : voici ce qui existe, et ce qui arrivera.
          </p>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(300px,1fr))", gap: 20, marginBottom: 20 }}>
          <div style={{ ...card, borderColor: "#bbf7d0" }}>
            <div style={{ fontSize: 13, fontWeight: 700, color: "#166534", textTransform: "uppercase", letterSpacing: "0.1em" }}>Disponible maintenant</div>
            <h2 style={{ fontSize: 26, fontWeight: 900, margin: "6px 0 4px", color: "#0f172a" }}>Gratuit</h2>
            <p style={{ fontSize: 14, color: "#64748b", margin: "0 0 18px" }}>Pendant la bêta, sans paiement.</p>
            <ul style={{ listStyle: "none", padding: 0, margin: "0 0 22px", display: "grid", gap: 10 }}>
              {FREE_FEATURES.map(f => (
                <li key={f.label} style={{ display: "flex", gap: 10, alignItems: "flex-start", fontSize: 14.5, color: "#334155" }}>
                  <Check size={17} style={{ color: "#16a34a", flexShrink: 0, marginTop: 2 }} />
                  <span>{f.label}{f.status === "limited" ? <span style={{ color: "#94a3b8" }}> (limité en bêta)</span> : null}</span>
                </li>
              ))}
              <li style={{ display: "flex", gap: 10, alignItems: "flex-start", fontSize: 14.5, color: "#334155" }}>
                <Check size={17} style={{ color: "#16a34a", flexShrink: 0, marginTop: 2 }} />
                <span>Blog, guides et vidéos pour se former</span>
              </li>
            </ul>
            <Link href="/auth/register" style={{ display: "block", textAlign: "center", padding: "12px 0", borderRadius: 10, fontSize: 14.5, fontWeight: 700, background: "linear-gradient(135deg,#1e40af,#3b82f6)", color: "#fff", textDecoration: "none" }}>
              Créer mon compte gratuit (bêta)
            </Link>
          </div>

          <div style={{ ...card, borderColor: "#ddd6fe", background: "#faf5ff" }}>
            <div style={{ fontSize: 13, fontWeight: 700, color: "#6d28d9", textTransform: "uppercase", letterSpacing: "0.1em" }}>Bientôt</div>
            <h2 style={{ fontSize: 26, fontWeight: 900, margin: "6px 0 4px", color: "#0f172a" }}>Pro</h2>
            <p style={{ fontSize: 14, color: "#64748b", margin: "0 0 18px" }}>Tarif annoncé à l&apos;ouverture. Disponible avec Pro :</p>
            <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "grid", gap: 10 }}>
              {PRO_FEATURES.map(f => (
                <li key={f.label} style={{ display: "flex", gap: 10, alignItems: "flex-start", fontSize: 14.5, color: "#334155" }}>
                  <Lock size={16} style={{ color: "#7c3aed", flexShrink: 0, marginTop: 3 }} />
                  <span>{f.label}</span>
                </li>
              ))}
              <li style={{ display: "flex", gap: 10, alignItems: "flex-start", fontSize: 14.5, color: "#334155" }}>
                <Sparkles size={16} style={{ color: "#7c3aed", flexShrink: 0, marginTop: 3 }} />
                <span>Plus d&apos;usage de l&apos;IA</span>
              </li>
            </ul>
          </div>
        </div>

        <div style={{ ...card, marginBottom: 20 }}>
          <h2 style={{ fontSize: 20, fontWeight: 800, margin: "0 0 4px", color: "#0f172a" }}>Options à venir</h2>
          <p style={{ fontSize: 14, color: "#64748b", margin: "0 0 16px" }}>En plus de l&apos;abonnement, des options à la carte.</p>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))", gap: 12 }}>
            {OPTIONS.map(o => (
              <div key={o.t} style={{ background: "#f8fafc", border: "1px solid #e2e8f0", borderRadius: 12, padding: "14px 16px" }}>
                <div style={{ fontSize: 15, fontWeight: 700, color: "#0f172a", marginBottom: 4 }}>{o.t}</div>
                <div style={{ fontSize: 13.5, color: "#64748b", lineHeight: 1.6 }}>{o.d}</div>
              </div>
            ))}
          </div>
        </div>

        <div style={{ ...card, textAlign: "center", marginBottom: 20, borderColor: "#bfdbfe" }}>
          <h2 style={{ fontSize: 22, fontWeight: 800, margin: "0 0 8px", color: "#0f172a" }}>Prévenez-moi à l&apos;ouverture</h2>
          <p style={{ fontSize: 14.5, color: "#64748b", margin: "0 0 18px" }}>Une seule adresse e-mail, un seul message le jour de l&apos;ouverture. Aucun engagement.</p>
          {state === "done" ? (
            <p style={{ fontSize: 15, fontWeight: 700, color: "#166534", margin: 0 }}>Merci, c&apos;est noté. Tu seras prévenu à l&apos;ouverture.</p>
          ) : (
            <form onSubmit={submit} style={{ display: "flex", gap: 10, justifyContent: "center", flexWrap: "wrap" }}>
              <input type="email" required value={email} onChange={e => setEmail(e.target.value)} placeholder="nom@entreprise.com" aria-label="Adresse e-mail"
                style={{ flex: "1 1 260px", maxWidth: 340, padding: "12px 14px", borderRadius: 10, border: "1.5px solid #cbd5e1", fontSize: 15 }} />
              <button type="submit" disabled={state === "sending"}
                style={{ padding: "12px 22px", borderRadius: 10, border: "none", background: "#1e40af", color: "#fff", fontSize: 14.5, fontWeight: 700, cursor: "pointer" }}>
                {state === "sending" ? "Envoi…" : "Prévenez-moi"}
              </button>
            </form>
          )}
          {state === "error" && <p style={{ fontSize: 13.5, color: "#dc2626", margin: "12px 0 0" }}>{msg}</p>}
        </div>

        <div style={{ ...card }}>
          <h2 style={{ fontSize: 18, fontWeight: 800, margin: "0 0 14px", color: "#0f172a" }}>Questions fréquentes</h2>
          <div style={{ display: "grid", gap: 12 }}>
            {FAQ.map(([q, a]) => (
              <div key={q} style={{ background: "#f8fafc", borderRadius: 10, padding: "12px 16px" }}>
                <p style={{ fontSize: 14.5, fontWeight: 700, color: "#0f172a", margin: "0 0 4px" }}>{q}</p>
                <p style={{ fontSize: 14, color: "#64748b", margin: 0, lineHeight: 1.6 }}>{a}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </PublicLayout>
  )
}
