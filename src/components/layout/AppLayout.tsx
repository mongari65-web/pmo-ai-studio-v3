"use client"
import React, { useState, useEffect } from "react"
import { LogoIcon } from "@/components/ui/LogoSVG"
import Sidebar from "@/components/layout/Sidebar"
import { useTheme } from "@/hooks/useTheme"
import { Sun, Moon, CaretUp, CaretDown } from "@phosphor-icons/react"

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
function InspirePhrase({ light = false }: { light?: boolean }) {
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
    <div style={{ display:"inline-flex", alignItems:"center", gap:6, background:light?"rgba(255,255,255,0.7)":"rgba(255,255,255,0.06)", border:light?"0.5px solid rgba(123,94,255,0.35)":"0.5px solid rgba(255,255,255,0.12)", borderRadius:20, padding:"3px 12px" }}>
      <span style={{ color:"#2F6FED", fontSize:12 }}>✦</span>
      <span style={{ fontSize:11, color:light?"#4B4A7A":"rgba(255,255,255,0.7)", fontStyle:"italic", opacity:vis?1:0, transition:"opacity 0.5s" }}>{INSPIRE[idx]}</span>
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

const S: Record<string,string> = {
  wrap:"display:flex;height:100vh;background:var(--bg);overflow:hidden",
  main:"flex:1;display:flex;flex-direction:column;overflow:hidden",
  banner:"position:relative;width:100%;height:130px;flex-shrink:0;overflow:hidden",
  img:"position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:center 35%;filter:brightness(0.58) saturate(1.1)",
  overlay:"position:absolute;inset:0;background:linear-gradient(90deg,rgba(12,68,124,0.90) 0%,rgba(12,68,124,0.42) 45%,rgba(24,95,165,0.68) 100%)",
  inner:"position:absolute;inset:0;display:flex;align-items:center;justify-content:space-between;padding:0 28px",
  logoBox:"width:46px;height:46px;border-radius:12px;background:rgba(255,255,255,0.18);border:1.5px solid rgba(255,255,255,0.38);display:flex;align-items:center;justify-content:center;font-size:22px;font-weight:800;color:#fff;flex-shrink:0",
  title:"font-size:19px;font-weight:700;color:#fff;letter-spacing:-0.3px;line-height:1.1",
  sub:"font-size:11px;color:rgba(255,255,255,0.78);margin-top:4px",
  dot:"display:inline-flex;align-items:center;gap:5px;margin-top:6px;background:rgba(255,255,255,0.14);border:1px solid rgba(255,255,255,0.28);border-radius:20px;padding:2px 10px",
  socialBtn:"width:34px;height:34px;border-radius:8px;background:rgba(255,255,255,0.12);border:1px solid rgba(255,255,255,0.25);display:flex;align-items:center;justify-content:center;color:rgba(255,255,255,0.85);text-decoration:none;cursor:pointer;transition:all 0.15s",
}

export default function AppLayout({ children }: { children: React.ReactNode }) {
  const { theme, toggle: toggleTheme } = useTheme()
  // En-tête : grand (photo entière) ou réduit (bande fine) — choix mémorisé
  const [collapsed, setCollapsed] = useState(false)
  useEffect(() => { try { setCollapsed(localStorage.getItem("pmo-banner") === "min") } catch {} }, [])
  const toggleBanner = () => setCollapsed(c => { const n = !c; try { localStorage.setItem("pmo-banner", n ? "min" : "max") } catch {} return n })
  const dotColor = collapsed ? "#2F6FED" : "#F59E0B"
  const socials = (
              <div style={{ display:"flex", gap:6 }}>
              {SOCIALS.map(s => (
                <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" title={s.label}
                  style={{ width:34, height:34, borderRadius:8, background:collapsed?"rgba(255,255,255,0.12)":"rgba(123,94,255,0.1)", border:collapsed?"1px solid rgba(255,255,255,0.25)":"1px solid rgba(123,94,255,0.3)", display:"flex", alignItems:"center", justifyContent:"center", color:collapsed?"rgba(255,255,255,0.85)":"#3B3A6B", textDecoration:"none", transition:"all 0.15s" }}
                  onMouseEnter={e=>{const el=e.currentTarget as HTMLAnchorElement;el.style.background=collapsed?"rgba(255,255,255,0.25)":"rgba(123,94,255,0.22)";el.style.transform="translateY(-2px)"}}
                  onMouseLeave={e=>{const el=e.currentTarget as HTMLAnchorElement;el.style.background=collapsed?"rgba(255,255,255,0.12)":"rgba(123,94,255,0.1)";el.style.transform="translateY(0)"}}>
                  <span dangerouslySetInnerHTML={{ __html: s.svg }}/>
                </a>
              ))}
              </div>
  )
  return (
    <div style={{ display:"flex", height:"100vh", background:"var(--bg)", overflow:"hidden" }}>
      <div className="no-print"><Sidebar/></div>
      <div style={{ flex:1, display:"flex", flexDirection:"column", overflow:"hidden" }}>
        <div className="no-print" style={collapsed
          ? { position:"relative", width:"100%", height:130, flexShrink:0, overflow:"hidden" }
          : { position:"relative", width:"100%", aspectRatio:"3.232 / 1", minHeight:340, maxHeight:440, flexShrink:0, overflow:"hidden", background:"linear-gradient(135deg,#F3EFFF 0%,#E4EEFF 100%)" }}>
          {collapsed ? (
            <>
              <img src="/banner-header.jpg" alt="" style={{ position:"absolute", inset:0, width:"100%", height:"100%", objectFit:"cover", objectPosition:"center 55%", filter:"brightness(0.7) saturate(1.1)" }}/>
              <div style={{ position:"absolute", inset:0, background:"linear-gradient(90deg,rgba(123,94,255,0.92) 0%,rgba(59,130,246,0.55) 50%,rgba(59,130,246,0.75) 100%)" }}/>
            </>
          ) : (
            <img src="/banner-header.jpg" alt="Pilotage de projet : ville, transports, industrie et salle de pilotage" style={{ position:"absolute", top:0, right:0, width:"55%", height:"100%", objectFit:"cover", borderLeft:"4px solid #fff" }}/>
          )}
          <div style={collapsed
            ? { position:"absolute", inset:0, display:"flex", alignItems:"center", justifyContent:"space-between", padding:"0 28px" }
            : { position:"absolute", top:0, left:0, bottom:0, width:"45%", display:"flex", flexDirection:"column", alignItems:"flex-start", justifyContent:"flex-start", gap:16, padding:"22px 28px 0" }}>
            {!collapsed && socials}
            <div style={{ display:"flex", alignItems:"center", gap:14 }}>
              <div style={{ width:collapsed?46:84, height:collapsed?46:84, flexShrink:0 }}><LogoIcon size={collapsed?46:84}/></div>
              <div>
                <div style={{ display:"flex", alignItems:"center", gap:8, marginBottom:4 }}>
                  <div style={{ fontSize:20, fontWeight:700, color:collapsed?"#fff":"#1a1a2e" }}>PMO AI Studio</div>
                  <div style={{ background:collapsed?"rgba(47,111,237,0.25)":"rgba(123,94,255,0.12)", border:collapsed?"1px solid rgba(47,111,237,0.5)":"1px solid rgba(123,94,255,0.35)", borderRadius:4, padding:"1px 7px", fontSize:10, color:collapsed?"#A9C8FF":"#5B3FE0" }}>standards de gestion de projet</div>
                </div>
                <div style={{ fontSize:15, fontWeight:500, color:collapsed?"#E0DEFF":"#4B4A7A", letterSpacing:"0.3px", marginBottom:6 }}>
                  {"Pilotez"}<span style={{ color:dotColor }}>.</span>{" Apprenez"}<span style={{ color:dotColor }}>.</span>{" Excellez"}<span style={{ color:dotColor }}>.</span>
                </div>
                <InspirePhrase light={!collapsed}/>
              </div>
            </div>
            <div style={{ display:"flex", flexDirection:"column", alignItems:collapsed?"flex-end":"flex-start", gap:8 }}>
              <div style={{ display:"flex", alignItems:"center", gap:10, flexWrap:"wrap" }}>
                <button onClick={toggleTheme} title={theme==="light"?"Passer en thème sombre":"Passer en thème clair"} aria-label="Changer de thème"
                  style={{ display:"flex", alignItems:"center", gap:8, height:40, padding:"0 14px", marginRight:10, borderRadius:10, background:collapsed?"rgba(232,194,106,0.2)":"rgba(232,194,106,0.35)", border:collapsed?"1.5px solid #E8C26A":"1.5px solid #C9A24A", color:collapsed?"#F3D58A":"#7A5A0A", fontSize:13, fontWeight:600, cursor:"pointer", fontFamily:"inherit", transition:"all 0.2s" }}
                  onMouseEnter={e=>{e.currentTarget.style.background="rgba(232,194,106,0.36)"}}
                  onMouseLeave={e=>{e.currentTarget.style.background=collapsed?"rgba(232,194,106,0.2)":"rgba(232,194,106,0.35)"}}>
                  {theme==="light" ? <Moon size={24} weight="duotone"/> : <Sun size={24} weight="duotone"/>}
                  <span>{theme==="light" ? "Thème sombre" : "Thème clair"}</span>
                </button>
                <div style={{ display:"flex", flexDirection:"column", alignItems:"center", gap:2 }}>
                  <svg width="28" height="20" viewBox="0 0 28 20" fill="none"><path d="M2 3 L8 13 L14 17 L20 13 L26 3" stroke="#A9C8FF" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/><circle cx="14" cy="17" r="2" fill="#A9C8FF"/><circle cx="2" cy="3" r="1.5" fill="#2F6FED"/><circle cx="26" cy="3" r="1.5" fill="#2F6FED"/></svg>
                  <span style={{ fontSize:collapsed?8:10, color:collapsed?"rgba(255,255,255,0.45)":"#4B4A7A" }}>Cycle V</span>
                </div>
                <div style={{ display:"flex", flexDirection:"column", alignItems:"center", gap:2 }}>
                  <svg width="28" height="20" viewBox="0 0 28 20" fill="none"><rect x="1" y="1" width="10" height="4" rx="1" fill="#5B8DD9" opacity="0.85"/><rect x="5" y="7" width="10" height="4" rx="1" fill="#5B8DD9" opacity="0.7"/><rect x="9" y="13" width="10" height="4" rx="1" fill="#5B8DD9" opacity="0.55"/></svg>
                  <span style={{ fontSize:collapsed?8:10, color:collapsed?"rgba(255,255,255,0.45)":"#4B4A7A" }}>Waterfall</span>
                </div>
                <div style={{ display:"flex", flexDirection:"column", alignItems:"center", gap:2 }}>
                  <svg width="28" height="20" viewBox="0 0 28 20" fill="none"><path d="M3 10 C3 5 9 1 14 1 C19 1 25 5 25 10 C25 15 19 19 14 19 C9 19 3 15 3 10" stroke="#22c55e" strokeWidth="1.5" fill="none"/><path d="M10 1.5 C7 5 7 15 10 18.5" stroke="#22c55e" strokeWidth="1" fill="none" opacity="0.5"/><path d="M3 10 L25 10" stroke="#22c55e" strokeWidth="1" opacity="0.4"/></svg>
                  <span style={{ fontSize:collapsed?8:10, color:collapsed?"rgba(255,255,255,0.45)":"#4B4A7A" }}>Agile</span>
                </div>
                <div style={{ display:"flex", flexDirection:"column", alignItems:"center", gap:2 }}>
                  <svg width="28" height="20" viewBox="0 0 28 20" fill="none"><path d="M3 18 C3 10 8 2 14 2 C20 2 25 10 25 18" stroke="#f59e0b" strokeWidth="1.5" fill="none" strokeLinecap="round"/><rect x="10" y="13" width="8" height="5" rx="1" fill="rgba(245,158,11,0.2)" stroke="#f59e0b" strokeWidth="1"/><circle cx="14" cy="2" r="1.5" fill="#f59e0b"/></svg>
                  <span style={{ fontSize:collapsed?8:10, color:collapsed?"rgba(255,255,255,0.45)":"#4B4A7A" }}>Scrum</span>
                </div>
                <div style={{ display:"flex", flexDirection:"column", alignItems:"center", gap:2 }}>
                  <svg width="28" height="20" viewBox="0 0 28 20" fill="none"><rect x="1" y="1" width="7" height="18" rx="1.5" fill="rgba(239,68,68,0.15)" stroke="#ef4444" strokeWidth="1"/><rect x="10" y="1" width="7" height="13" rx="1.5" fill="rgba(245,158,11,0.15)" stroke="#f59e0b" strokeWidth="1"/><rect x="19" y="1" width="7" height="9" rx="1.5" fill="rgba(34,197,94,0.15)" stroke="#22c55e" strokeWidth="1"/></svg>
                  <span style={{ fontSize:collapsed?8:10, color:collapsed?"rgba(255,255,255,0.45)":"#4B4A7A" }}>Kanban</span>
                </div>
                <div style={{ display:"flex", flexDirection:"column", alignItems:"center", gap:2 }}>
                  <svg width="28" height="20" viewBox="0 0 28 20" fill="none"><polygon points="14,1 27,7 27,15 14,19 1,15 1,7" fill="rgba(47,111,237,0.15)" stroke="#2F6FED" strokeWidth="1.5"/><circle cx="14" cy="10" r="2.5" fill="#2F6FED"/></svg>
                  <span style={{ fontSize:collapsed?8:10, color:collapsed?"rgba(255,255,255,0.45)":"#4B4A7A" }}>PRINCE2</span>
                </div>
              </div>
              {collapsed && socials}
            </div>
          </div>
          {!collapsed && (
            <div style={{ position:"absolute", left:28, bottom:26, width:"calc(45% - 48px)" }}>
              <div style={{ fontFamily:"'Space Grotesk', Inter, sans-serif", fontSize:26, fontWeight:800, lineHeight:1.12, letterSpacing:"-0.5px", background:"linear-gradient(90deg,#7B5EFF 0%,#3B82F6 55%,#EC4899 100%)", WebkitBackgroundClip:"text", backgroundClip:"text", color:"transparent", WebkitTextFillColor:"transparent" }}>
                Prise en main de vos projets, étape par étape
              </div>
              <div style={{ marginTop:8, fontSize:13.5, fontWeight:500, lineHeight:1.4, color:"#3B3A6B" }}>
                <b style={{ color:"#5B3FE0" }}>Apprenez en pilotant</b> : guide de pilotage de projet pour <b style={{ color:"#5B3FE0" }}>chefs de projet</b> et <b style={{ color:"#5B3FE0" }}>directeurs de projet</b>, juniors et seniors.
              </div>
            </div>
          )}
          <button onClick={toggleBanner} title={collapsed?"Agrandir l'en-tête":"Réduire l'en-tête"} aria-label={collapsed?"Agrandir l'en-tête":"Réduire l'en-tête"}
            style={{ position:"absolute", bottom:14, right:14, width:34, height:34, borderRadius:"50%", background:"rgba(11,18,32,0.7)", border:"1px solid rgba(255,255,255,0.5)", color:"#fff", display:"flex", alignItems:"center", justifyContent:"center", cursor:"pointer" }}>
            {collapsed ? <CaretDown size={18} weight="bold"/> : <CaretUp size={18} weight="bold"/>}
          </button>
          <div style={{ position:"absolute", left:0, right:0, bottom:0, height:6, display:"flex" }}>
            {["#ef4444","#f59e0b","#22c55e","#3b82f6","#ec4899"].map(c => <div key={c} style={{ flex:1, background:c }}/>)}
          </div>
        </div>
        <main style={{ flex:1, overflowY:"auto", background:"var(--bg)" }}>{children}</main>
      </div>
    </div>
  )
}
