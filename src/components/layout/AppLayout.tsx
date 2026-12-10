"use client"
import React, { useState, useEffect } from "react"
import Sidebar from "@/components/layout/Sidebar"

const INSPIRE = [
  "Un bon CP anticipe, il ne subit pas.",
  "Chaque jalon franchi est une victoire.",
  "Le risque non identifie est le plus dangereux.",
  "Un projet sans WBS est un voyage sans carte.",
  "La communication represente 90% du travail d'un CP.",
  "Mesurer pour piloter, piloter pour livrer.",
  "Le CPI ne ment pas — agissez avant qu'il soit trop tard.",
  "La valeur livree, pas les heures passees.",
  "Le meilleur outil PMO est celui qu'on utilise vraiment.",
]
function InspirePhrase() {
  const [idx, setIdx] = useState(0)
  const [vis, setVis] = useState(true)
  useEffect(() => {
    const t = setInterval(() => {
      setVis(false)
      setTimeout(() => { setIdx(i => (i+1) % INSPIRE.length); setVis(true) }, 500)
    }, 4000)
    return () => clearInterval(t)
  }, [])
  return (
    <div style={{ display:"inline-flex", alignItems:"center", gap:6, background:"var(--accent-bg)", border:"1px solid var(--border)", borderRadius:20, padding:"4px 14px" }}>
      <span style={{ color:"var(--primary)", fontSize:12 }}>✦</span>
      <span style={{ fontSize:12, color:"var(--text-2)", fontStyle:"italic", opacity:vis?1:0, transition:"opacity 0.5s" }}>{INSPIRE[idx]}</span>
    </div>
  )
}

const SOCIALS = [
  { label:"Email",    href:"mailto:contact@pmoai.studio",     svg:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" width="14" height="14"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>' },
  { label:"LinkedIn", href:"https://linkedin.com",            svg:'<svg viewBox="0 0 24 24" fill="currentColor" width="14" height="14"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7H10v-7a6 6 0 0 1 6-6zM2 9h4v12H2z"/><circle cx="4" cy="4" r="2"/></svg>' },
  { label:"X",        href:"https://x.com",                   svg:'<svg viewBox="0 0 24 24" fill="currentColor" width="13" height="13"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>' },
  { label:"Telegram", href:"https://t.me",                    svg:'<svg viewBox="0 0 24 24" fill="currentColor" width="14" height="14"><path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.562 8.248-1.97 9.289c-.145.658-.537.818-1.084.508l-3-2.21-1.447 1.394c-.16.16-.295.295-.605.295l.213-3.053 5.56-5.023c.242-.213-.054-.333-.373-.12L7.088 13.88l-2.95-.924c-.642-.2-.657-.642.136-.95l11.57-4.461c.537-.194 1.006.131.718.703z"/></svg>' },
  { label:"Facebook", href:"https://facebook.com",            svg:'<svg viewBox="0 0 24 24" fill="currentColor" width="14" height="14"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>' },
  { label:"Gmail",    href:"https://mail.google.com/mail/?view=cm&to=contact@pmoai.studio", svg:'<svg viewBox="0 0 24 24" width="14" height="14"><path fill="#EA4335" d="M6 18V9.5L12 14l6-4.5V18H6z"/><path fill="#34A853" d="M18 9.5V18h2V8l-2 1.5z"/><path fill="#4285F4" d="M6 9.5V18H4V8l2 1.5z"/><path fill="#FBBC05" d="M4 8l8 6 8-6H4z"/></svg>' },
]

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <div style={{ display:"flex", height:"100vh", background:"var(--bg)", overflow:"hidden" }}>
      <div className="no-print"><Sidebar/></div>
      <div style={{ flex:1, display:"flex", flexDirection:"column", overflow:"hidden", minWidth:0 }}>
        <header className="no-print" style={{ flexShrink:0, height:56, display:"flex", alignItems:"center", justifyContent:"space-between", gap:16, padding:"0 28px", background:"var(--bg-card)", borderBottom:"1px solid var(--border)" }}>
          <InspirePhrase/>
          <div style={{ display:"flex", gap:6 }}>
            {SOCIALS.map(s => (
              <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" title={s.label} aria-label={s.label}
                style={{ width:32, height:32, borderRadius:10, background:"var(--bg-card2)", border:"1px solid var(--border)", display:"flex", alignItems:"center", justifyContent:"center", color:"var(--text-2)", textDecoration:"none" }}>
                <span dangerouslySetInnerHTML={{ __html: s.svg }}/>
              </a>
            ))}
          </div>
        </header>
        <main style={{ flex:1, overflowY:"auto", background:"var(--bg)" }}>{children}</main>
      </div>
    </div>
  )
}
