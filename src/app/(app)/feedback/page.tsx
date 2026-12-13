"use client"
import { useState } from "react"
import AppLayout from "@/components/layout/AppLayout"
import BackButton from "@/components/ui/BackButton"
import { createClient } from "@/lib/supabase/client"
import { toast } from "sonner"
import { Star, Send, CheckCircle2 } from "lucide-react"

const KINDS = [
  { key: "idee", label: "Une idée" },
  { key: "bug", label: "Un problème" },
  { key: "question", label: "Une question" },
  { key: "autre", label: "Autre chose" },
] as const

export default function FeedbackPage() {
  const [supabase] = useState(() => createClient())
  const [kind, setKind] = useState<(typeof KINDS)[number]["key"]>("idee")
  const [rating, setRating] = useState(0)
  const [message, setMessage] = useState("")
  const [sending, setSending] = useState(false)
  const [sent, setSent] = useState(false)

  const send = async () => {
    const text = message.trim()
    if (text.length < 3) { toast.error("Écris au moins quelques mots."); return }
    setSending(true)
    let page: string | null = null
    try {
      const ref = document.referrer
      if (ref && new URL(ref).origin === window.location.origin) page = new URL(ref).pathname
    } catch { /* pas de page d'origine */ }
    const { data: row, error } = await supabase.from("feedback").insert({ kind, rating: rating || null, message: text, page }).select("id").single()
    setSending(false)
    if (error) {
      if (error.code === "42P01" || /does not exist|schema cache/i.test(error.message)) toast.error("Le formulaire n'est pas encore activé. Écris-nous à contact@pmoai.studio.")
      else toast.error("Envoi impossible : " + error.message)
      return
    }
    // Prévient l'équipe par e-mail ; un échec ici ne doit pas gêner l'utilisateur.
    if (row?.id) fetch("/api/feedback/notify", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id: row.id }) }).catch(() => {})
    setSent(true)
    setMessage(""); setRating(0)
  }

  const field: React.CSSProperties = { width: "100%", padding: "10px 12px", border: "1px solid var(--border)", borderRadius: 9, background: "var(--bg)", color: "var(--text-1)", fontSize: 14, fontFamily: "inherit" }

  return (
    <AppLayout>
      <div style={{ padding: "20px 24px", maxWidth: 680 }}>
        <BackButton href="/dashboard" />
        <h1 style={{ fontSize: 22, fontWeight: 800, color: "var(--text-1)", margin: "14px 0 4px" }}>Donner mon avis</h1>
        <p style={{ fontSize: 14, color: "var(--text-3)", margin: "0 0 18px" }}>PMO AI Studio est en bêta : ton retour oriente directement les prochaines évolutions. Chaque message est lu.</p>

        {sent ? (
          <div style={{ background: "var(--bg-card)", border: "1px solid rgba(54,179,126,0.5)", borderRadius: 14, padding: 20, display: "grid", gap: 10, justifyItems: "start" }}>
            <CheckCircle2 size={26} color="#1f9d6b" />
            <div style={{ fontSize: 16, fontWeight: 700, color: "var(--text-1)" }}>Merci, ton avis est bien reçu.</div>
            <button onClick={() => setSent(false)} style={{ padding: "8px 14px", border: "1px solid var(--border)", borderRadius: 8, background: "transparent", color: "var(--text-2)", cursor: "pointer", fontFamily: "inherit" }}>Envoyer un autre avis</button>
          </div>
        ) : (
          <div style={{ background: "var(--bg-card)", border: "1px solid var(--border)", borderRadius: 14, padding: 18, display: "grid", gap: 16 }}>
            <div>
              <div style={{ fontSize: 13, fontWeight: 600, color: "var(--text-3)", marginBottom: 8 }}>Ton message concerne</div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                {KINDS.map(k => (
                  <button key={k.key} onClick={() => setKind(k.key)} style={{ padding: "6px 14px", borderRadius: 20, fontSize: 13.5, cursor: "pointer", fontFamily: "inherit",
                    border: "1px solid " + (kind === k.key ? "var(--primary)" : "var(--border)"), background: kind === k.key ? "var(--primary-bg)" : "transparent", color: kind === k.key ? "var(--primary-light)" : "var(--text-2)" }}>{k.label}</button>
                ))}
              </div>
            </div>
            <div>
              <div style={{ fontSize: 13, fontWeight: 600, color: "var(--text-3)", marginBottom: 8 }}>Ta note globale (facultatif)</div>
              <div style={{ display: "flex", gap: 4 }}>
                {[1, 2, 3, 4, 5].map(n => (
                  <button key={n} onClick={() => setRating(rating === n ? 0 : n)} aria-label={n + " sur 5"} style={{ background: "transparent", border: "none", cursor: "pointer", padding: 2 }}>
                    <Star size={26} color="#eab308" fill={n <= rating ? "#eab308" : "none"} />
                  </button>
                ))}
              </div>
            </div>
            <div>
              <div style={{ fontSize: 13, fontWeight: 600, color: "var(--text-3)", marginBottom: 8 }}>Ton message</div>
              <textarea value={message} onChange={e => setMessage(e.target.value)} rows={6} maxLength={4000} placeholder="Ce qui te plaît, ce qui te bloque, ce qu'il manque…" style={{ ...field, resize: "vertical" }} />
            </div>
            <button onClick={send} disabled={sending} style={{ justifySelf: "start", display: "inline-flex", alignItems: "center", gap: 8, padding: "10px 18px", background: "var(--primary)", color: "#fff", border: "none", borderRadius: 9, fontSize: 14, fontWeight: 600, cursor: sending ? "default" : "pointer", opacity: sending ? 0.7 : 1, fontFamily: "inherit" }}>
              <Send size={14} /> {sending ? "Envoi…" : "Envoyer"}
            </button>
          </div>
        )}
      </div>
    </AppLayout>
  )
}
