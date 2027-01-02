"use client"
import { useState } from "react"
import Link from "next/link"
import { Heart, History, Play, Sparkles, Mail, Check, Clock, LayoutGrid, BookOpen, Map, Gauge, Layers, RefreshCw, Settings, Link2, Users, Award, Bot } from "lucide-react"
import type { LucideIcon } from "lucide-react"
import { ARTICLES, CATEGORIES } from "@/lib/blog-data"

const CAT_ICON: Record<string, LucideIcon> = {
  all: LayoutGrid, fondamentaux: BookOpen, cadrage: Map, pmo: Gauge, programmes: Layers,
  agile: RefreshCw, devops: Settings, toc: Link2, ia: Bot, leadership: Users, certification: Award,
}

/** Carte à bandeau coloré avec cercles décoratifs (même esprit que le bandeau du haut du blog) */
function Panel({ title, color, Icon, right, children, tint }: {
  title: string; color: string; Icon: LucideIcon; right?: React.ReactNode; children: React.ReactNode; tint?: boolean
}) {
  return (
    <section style={{ background:"var(--bg-card)", border:"1px solid "+(tint ? color+"66" : "var(--border)"), borderRadius:16, overflow:"hidden", marginBottom:16 }}>
      <div style={{ position:"relative", overflow:"hidden", background:color+"22", padding:"12px 14px", display:"flex", alignItems:"center", gap:8 }}>
        <div style={{ position:"absolute", right:-18, top:-24, width:72, height:72, borderRadius:"50%", background:color, opacity:0.14 }}/>
        <div style={{ position:"absolute", right:34, bottom:-28, width:46, height:46, borderRadius:"50%", background:color, opacity:0.10 }}/>
        <Icon size={16} style={{ color, position:"relative" }}/>
        <h3 style={{ fontSize:14, fontWeight:800, color:"var(--text-1)", margin:0, position:"relative", flex:1 }}>{title}</h3>
        {right && <div style={{ position:"relative" }}>{right}</div>}
      </div>
      <div style={{ padding:14 }}>{children}</div>
    </section>
  )
}

function Mini({ slug }: { slug: string }) {
  const a = ARTICLES.find(x => x.slug === slug)
  if (!a) return null
  return (
    <Link href={`/blog/${a.slug}`} style={{ display:"flex", gap:8, alignItems:"flex-start", textDecoration:"none", fontSize:13, lineHeight:1.4, color:"var(--text-2)", padding:"8px 10px", marginBottom:6, borderRadius:10, background:a.color+"14", borderLeft:"3px solid "+a.color }}>
      {a.title}
    </Link>
  )
}

export function BlogLeftSidebar({ cat, onCat, history, favs, onClearHistory }: {
  cat: string; onCat: (c: string) => void; history: string[]; favs: string[]; onClearHistory: () => void
}) {
  return (
    <aside className="blog-side" aria-label="Rubriques du blog">
      <Panel title="Rubriques" color="#3b82f6" Icon={LayoutGrid}>
        <div style={{ margin:"-6px -6px" }}>
          {CATEGORIES.map(c => {
            const n = c.id === "all" ? ARTICLES.length : ARTICLES.filter(a => a.category === c.id).length
            const on = cat === c.id
            const Icon = CAT_ICON[c.id] || LayoutGrid
            return (
              <button key={c.id} onClick={() => onCat(c.id)}
                style={{ display:"flex", width:"100%", alignItems:"center", gap:10, padding:"7px 8px", marginBottom:5, borderRadius:11, border:"1px solid "+(on ? c.color : c.color+"33"), cursor:"pointer", fontSize:13, fontWeight:on?800:600, background:on ? c.color : c.color+"14", color:on ? "#fff" : "var(--text-1)", textAlign:"left" }}>
                <span style={{ width:28, height:28, borderRadius:8, display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0, background:on ? "rgba(255,255,255,0.22)" : c.color+"30" }}>
                  <Icon size={15} style={{ color:on ? "#fff" : c.color }}/>
                </span>
                <span style={{ flex:1, lineHeight:1.25 }}>{c.label}</span>
                <span style={{ fontSize:12, fontWeight:700, padding:"1px 8px", borderRadius:20, background:on ? "rgba(255,255,255,0.25)" : "var(--bg-card)", color:on ? "#fff" : "var(--text-2)" }}>{n}</span>
              </button>
            )
          })}
        </div>
      </Panel>
      <Panel title="Mon historique" color="#8b5cf6" Icon={History}
        right={history.length > 0 ? <button onClick={onClearHistory} style={{ fontSize:12, background:"none", border:"none", color:"var(--text-2)", cursor:"pointer", textDecoration:"underline" }}>Effacer</button> : undefined}>
        {history.length === 0
          ? <p style={{ fontSize:13, color:"var(--text-3)", margin:0, lineHeight:1.5 }}>Les articles que vous lisez apparaîtront ici.</p>
          : history.slice(0, 6).map(s => <Mini key={s} slug={s}/>)}
      </Panel>
      <Panel title="Mes favoris" color="#ef4444" Icon={Heart}>
        {favs.length === 0
          ? <p style={{ fontSize:13, color:"var(--text-3)", margin:0, lineHeight:1.5 }}>Touchez le cœur d&apos;un article pour le garder ici.</p>
          : favs.map(s => <Mini key={s} slug={s}/>)}
      </Panel>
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
  // Un article mis à jour remonte dans la liste : on trie sur la date la plus récente (publication ou mise à jour)
  const last = (a: typeof ARTICLES[number]) => (a.updated && a.updated > a.date ? a.updated : a.date)
  const recent = [...ARTICLES].sort((a, b) => last(b).localeCompare(last(a))).slice(0, 12)
  return (
    <aside className="blog-side" aria-label="Autour du blog">
      <Panel title="Vidéo du moment" color="#ef4444" Icon={Play}>
        <p style={{ fontSize:13, color:"var(--text-3)", margin:"0 0 12px", lineHeight:1.5 }}>Retrouvez les vidéos de la chaîne « PMO AI Studio » : une histoire de projet, puis l&apos;outil pour la résoudre.</p>
        <a href="https://youtube.com/@pmoaistudio" target="_blank" rel="noopener noreferrer"
          style={{ display:"block", textAlign:"center", padding:"9px 12px", borderRadius:10, background:"#ef4444", color:"#fff", fontSize:13, fontWeight:700, textDecoration:"none" }}>
          Voir la chaîne et s&apos;abonner
        </a>
      </Panel>
      <Panel title="Articles récents" color="#3b82f6" Icon={Clock}>
        <div style={{ maxHeight:520, overflowY:"auto", margin:"-4px -6px -4px -4px", padding:"4px 6px 4px 4px" }}>
        {recent.map(a => (
          <Link key={a.slug} href={`/blog/${a.slug}`} style={{ display:"block", textDecoration:"none", padding:"8px 10px", marginBottom:6, borderRadius:10, background:a.color+"14", borderLeft:"3px solid "+a.color }}>
            <div style={{ fontSize:13, lineHeight:1.4, color:"var(--text-1)" }}>{a.title}</div>
            <div style={{ fontSize:12, color:"var(--text-3)", marginTop:2 }}>{a.updated && a.updated > a.date
              ? "Mis à jour le " + new Date(last(a)).toLocaleDateString("fr-FR", { day:"numeric", month:"short", year:"numeric" })
              : new Date(a.date).toLocaleDateString("fr-FR", { day:"numeric", month:"short", year:"numeric" })}</div>
          </Link>
        ))}
        </div>
      </Panel>
      <Panel title="Créer un compte gratuit" color="#8b5cf6" Icon={Sparkles} tint>
        <ul style={{ margin:"0 0 14px", paddingLeft:18, fontSize:13, color:"var(--text-2)", lineHeight:1.7 }}>
          <li>10+ outils de gestion de projet</li>
          <li>L&apos;IA pour gagner du temps</li>
          <li>Blog, guides et vidéos pour se former</li>
        </ul>
        <Link href="/auth/register" style={{ display:"block", textAlign:"center", padding:"9px 12px", borderRadius:10, background:"var(--primary)", color:"#fff", fontSize:13, fontWeight:700, textDecoration:"none" }}>
          Créer mon compte
        </Link>
      </Panel>
      <Panel title="Nouveaux articles" color="#f59e0b" Icon={Mail}>
        <p style={{ fontSize:13, color:"var(--text-3)", margin:"0 0 12px", lineHeight:1.5 }}>Recevez les nouveaux articles par e-mail.</p>
        <NewsletterForm/>
      </Panel>
    </aside>
  )
}
