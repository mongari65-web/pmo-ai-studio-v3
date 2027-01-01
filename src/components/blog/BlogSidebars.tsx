"use client"
import { useState } from "react"
import Link from "next/link"
import { Heart, History, Play, Sparkles, Mail, Check } from "lucide-react"
import { ARTICLES, CATEGORIES } from "@/lib/blog-data"

const card: React.CSSProperties = { background:"var(--bg-card)", border:"1px solid var(--border)", borderRadius:14, padding:16, marginBottom:16 }
const h3: React.CSSProperties = { fontSize:14, fontWeight:800, color:"var(--text-1)", margin:"0 0 12px", display:"flex", alignItems:"center", gap:7 }

function Mini({ slug }: { slug: string }) {
  const a = ARTICLES.find(x => x.slug === slug)
  if (!a) return null
  return (
    <Link href={`/blog/${a.slug}`} style={{ display:"block", textDecoration:"none", fontSize:13, lineHeight:1.4, color:"var(--text-2)", padding:"6px 0", borderTop:"1px solid var(--border)" }}>
      {a.title}
    </Link>
  )
}

export function BlogLeftSidebar({ cat, onCat, history, favs, onClearHistory }: {
  cat: string; onCat: (c: string) => void; history: string[]; favs: string[]; onClearHistory: () => void
}) {
  return (
    <aside className="blog-side" aria-label="Rubriques du blog">
      <div style={card}>
        <h3 style={h3}>Rubriques</h3>
        {CATEGORIES.map(c => {
          const n = c.id === "all" ? ARTICLES.length : ARTICLES.filter(a => a.category === c.id).length
          const on = cat === c.id
          return (
            <button key={c.id} onClick={() => onCat(c.id)}
              style={{ display:"flex", width:"100%", justifyContent:"space-between", alignItems:"center", gap:8, padding:"7px 8px", marginBottom:2, borderRadius:8, border:"none", cursor:"pointer", fontSize:13, fontWeight:on?700:500, background:on?c.color+"22":"transparent", color:on?c.color:"var(--text-2)", textAlign:"left" }}>
              <span>{c.label}</span>
              <span style={{ fontSize:12, color:"var(--text-3)" }}>{n}</span>
            </button>
          )
        })}
      </div>
      <div style={card}>
        <h3 style={{ ...h3, justifyContent:"space-between" }}>
          <span style={{ display:"flex", alignItems:"center", gap:7 }}><History size={15}/> Mon historique</span>
          {history.length > 0 && <button onClick={onClearHistory} style={{ fontSize:12, background:"none", border:"none", color:"var(--text-3)", cursor:"pointer" }}>Effacer</button>}
        </h3>
        {history.length === 0
          ? <p style={{ fontSize:13, color:"var(--text-3)", margin:0 }}>Les articles que vous lisez apparaîtront ici.</p>
          : history.slice(0, 6).map(s => <Mini key={s} slug={s}/>)}
      </div>
      <div style={card}>
        <h3 style={h3}><Heart size={15}/> Mes favoris</h3>
        {favs.length === 0
          ? <p style={{ fontSize:13, color:"var(--text-3)", margin:0 }}>Touchez le cœur d&apos;un article pour le garder ici.</p>
          : favs.map(s => <Mini key={s} slug={s}/>)}
      </div>
    </aside>
  )
}

export function NewsletterForm() {
  const [email, setEmail] = useState("")
  const [state, setState] = useState<"idle"|"loading"|"ok"|"err">("idle")
  const [msg, setMsg] = useState("")
  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    setState("loading"); setMsg("")
    try {
      const r = await fetch("/api/waitlist", { method:"POST", headers:{ "Content-Type":"application/json" }, body: JSON.stringify({ email, source:"blog" }) })
      const j = await r.json().catch(() => ({}))
      if (r.ok) { setState("ok"); setEmail("") } else { setState("err"); setMsg(j.error || "Impossible d'enregistrer pour le moment.") }
    } catch { setState("err"); setMsg("Problème de connexion, réessayez.") }
  }
  if (state === "ok") return <p style={{ fontSize:13.5, color:"var(--success)", margin:0, display:"flex", alignItems:"center", gap:6, justifyContent:"center" }}><Check size={15}/> Merci, c&apos;est noté !</p>
  return (
    <form onSubmit={submit} style={{ display:"flex", gap:8, flexWrap:"wrap", justifyContent:"center" }}>
      <input type="email" required value={email} onChange={e => setEmail(e.target.value)} placeholder="votre@email.com" aria-label="Votre adresse e-mail"
        style={{ flex:"1 1 160px", minWidth:0, padding:"10px 14px", background:"var(--bg)", border:"1px solid var(--border)", borderRadius:8, fontSize:13, color:"var(--text-1)", outline:"none" }}/>
      <button type="submit" disabled={state === "loading"} style={{ padding:"10px 18px", background:"var(--primary)", color:"#fff", border:"none", borderRadius:8, fontSize:13, fontWeight:700, cursor:"pointer" }}>
        {state === "loading" ? "..." : "S'abonner"}
      </button>
      {state === "err" && <p style={{ width:"100%", fontSize:12.5, color:"var(--danger)", margin:0 }}>{msg}</p>}
    </form>
  )
}

export function BlogRightSidebar() {
  const recent = [...ARTICLES].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 5)
  return (
    <aside className="blog-side" aria-label="Autour du blog">
      <div style={card}>
        <h3 style={h3}><Play size={15}/> Vidéo du moment</h3>
        <p style={{ fontSize:13, color:"var(--text-3)", margin:"0 0 12px", lineHeight:1.5 }}>Retrouvez les vidéos de la chaîne « PMP en Action » : une histoire de projet, puis l&apos;outil pour la résoudre.</p>
        <a href="https://youtube.com/@pmp-en-action" target="_blank" rel="noopener noreferrer"
          style={{ display:"block", textAlign:"center", padding:"9px 12px", borderRadius:8, background:"#ef4444", color:"#fff", fontSize:13, fontWeight:700, textDecoration:"none" }}>
          Voir la chaîne et s&apos;abonner
        </a>
      </div>
      <div style={card}>
        <h3 style={h3}>Articles récents</h3>
        {recent.map(a => (
          <Link key={a.slug} href={`/blog/${a.slug}`} style={{ display:"block", textDecoration:"none", padding:"7px 0", borderTop:"1px solid var(--border)" }}>
            <div style={{ fontSize:13, lineHeight:1.4, color:"var(--text-2)" }}>{a.title}</div>
            <div style={{ fontSize:12, color:"var(--text-3)", marginTop:2 }}>{new Date(a.date).toLocaleDateString("fr-FR", { day:"numeric", month:"short", year:"numeric" })}</div>
          </Link>
        ))}
      </div>
      <div style={{ ...card, background:"var(--primary-bg)", borderColor:"var(--primary)" }}>
        <h3 style={h3}><Sparkles size={15}/> Créer un compte gratuit</h3>
        <ul style={{ margin:"0 0 14px", paddingLeft:18, fontSize:13, color:"var(--text-2)", lineHeight:1.7 }}>
          <li>10+ outils de gestion de projet</li>
          <li>L&apos;IA pour gagner du temps</li>
          <li>Blog, guides et vidéos pour se former</li>
        </ul>
        <Link href="/auth/register" style={{ display:"block", textAlign:"center", padding:"9px 12px", borderRadius:8, background:"var(--primary)", color:"#fff", fontSize:13, fontWeight:700, textDecoration:"none" }}>
          Créer mon compte
        </Link>
      </div>
      <div style={card}>
        <h3 style={h3}><Mail size={15}/> Nouveaux articles</h3>
        <p style={{ fontSize:13, color:"var(--text-3)", margin:"0 0 12px", lineHeight:1.5 }}>Recevez les nouveaux articles par e-mail.</p>
        <NewsletterForm/>
      </div>
    </aside>
  )
}
