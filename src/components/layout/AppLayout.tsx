"use client"
import React, { useState, useEffect, useSyncExternalStore } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Menu as MenuIcon, LayoutDashboard, FolderKanban, Wand2, Bell, Settings as SettingsIcon } from "lucide-react"
import { LogoIcon } from "@/components/ui/LogoSVG"
import Sidebar from "@/components/layout/Sidebar"
import { useTheme } from "@/hooks/useTheme"
import { Sun, Moon, CaretUp, CaretDown, SealCheck } from "@phosphor-icons/react"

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
  const collapsed = useSyncExternalStore(
    cb => { window.addEventListener("pmo-banner", cb); window.addEventListener("storage", cb); return () => { window.removeEventListener("pmo-banner", cb); window.removeEventListener("storage", cb) } },
    () => { try { return localStorage.getItem("pmo-banner") === "min" } catch { return false } },
    () => false
  )
  const toggleBanner = () => { try { localStorage.setItem("pmo-banner", collapsed ? "max" : "min") } catch {} window.dispatchEvent(new Event("pmo-banner")) }
  const dotColor = "#2F6FED"
  // Version mobile (< 769 px) : menu en tiroir, bandeau fin, barre du bas
  // Téléphone en mode paysage : l'écran est large (850 px) mais très bas (390 px), on garde la version mobile
  const MOBILE_Q = "(max-width: 768px), (max-height: 500px)"
  const isMobile = useSyncExternalStore(
    cb => { const m = window.matchMedia(MOBILE_Q); m.addEventListener("change", cb); return () => m.removeEventListener("change", cb) },
    () => window.matchMedia(MOBILE_Q).matches,
    () => false
  )
  const isShort = useSyncExternalStore(
    cb => { const m = window.matchMedia("(max-height: 500px)"); m.addEventListener("change", cb); return () => m.removeEventListener("change", cb) },
    () => window.matchMedia("(max-height: 500px)").matches,
    () => false
  )
  const [drawer, setDrawer] = useState(false)
  const pathname = usePathname()
  const MOBILE_TABS = [
    { href:"/dashboard",     label:"Dashboard", Icon:LayoutDashboard },
    { href:"/projects",      label:"Projets",   Icon:FolderKanban },
    { href:"/guide",         label:"Guide CP",  Icon:Wand2 },
    { href:"/notifications", label:"Alertes",   Icon:Bell },
    { href:"/settings",      label:"Compte",    Icon:SettingsIcon },
  ]
  const socials = (
              <div style={{ display:"flex", gap:6 }}>
              {SOCIALS.map(s => (
                <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" title={s.label}
                  style={{ width:34, height:34, borderRadius:8, background:"rgba(255,255,255,0.12)", border:"1px solid rgba(255,255,255,0.25)", display:"flex", alignItems:"center", justifyContent:"center", color:"rgba(255,255,255,0.85)", textDecoration:"none", transition:"all 0.15s" }}
                  onMouseEnter={e=>{const el=e.currentTarget as HTMLAnchorElement;el.style.background="rgba(255,255,255,0.25)";el.style.transform="translateY(-2px)"}}
                  onMouseLeave={e=>{const el=e.currentTarget as HTMLAnchorElement;el.style.background="rgba(255,255,255,0.12)";el.style.transform="translateY(0)"}}>
                  <span dangerouslySetInnerHTML={{ __html: s.svg }}/>
                </a>
              ))}
              </div>
  )
  const themeBtn = (
                <button onClick={toggleTheme} title={theme==="light"?"Passer en thème sombre":"Passer en thème clair"} aria-label="Changer de thème"
                  style={{ display:"flex", alignItems:"center", gap:8, height:40, padding:"0 14px", borderRadius:10, background:"rgba(232,194,106,0.2)", border:"1.5px solid #E8C26A", color:"#F3D58A", fontSize:13, fontWeight:600, cursor:"pointer", fontFamily:"inherit", transition:"all 0.2s" }}
                  onMouseEnter={e=>{e.currentTarget.style.background="rgba(232,194,106,0.36)"}}
                  onMouseLeave={e=>{e.currentTarget.style.background="rgba(232,194,106,0.2)"}}>
                  {theme==="light" ? <Moon size={24} weight="duotone"/> : <Sun size={24} weight="duotone"/>}
                  <span>{theme==="light" ? "Thème sombre" : "Thème clair"}</span>
                </button>
  )
  const methods = (
    <>
                <div style={{ display:"flex", flexDirection:"column", alignItems:"center", gap:2 }}>
                  <svg width="28" height="20" viewBox="0 0 28 20" fill="none"><path d="M2 3 L8 13 L14 17 L20 13 L26 3" stroke="#A9C8FF" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/><circle cx="14" cy="17" r="2" fill="#A9C8FF"/><circle cx="2" cy="3" r="1.5" fill="#2F6FED"/><circle cx="26" cy="3" r="1.5" fill="#2F6FED"/></svg>
                  <span style={{ fontSize:collapsed?8:10, color:"rgba(255,255,255,0.45)" }}>Cycle V</span>
                </div>
                <div style={{ display:"flex", flexDirection:"column", alignItems:"center", gap:2 }}>
                  <svg width="28" height="20" viewBox="0 0 28 20" fill="none"><rect x="1" y="1" width="10" height="4" rx="1" fill="#5B8DD9" opacity="0.85"/><rect x="5" y="7" width="10" height="4" rx="1" fill="#5B8DD9" opacity="0.7"/><rect x="9" y="13" width="10" height="4" rx="1" fill="#5B8DD9" opacity="0.55"/></svg>
                  <span style={{ fontSize:collapsed?8:10, color:"rgba(255,255,255,0.45)" }}>Waterfall</span>
                </div>
                <div style={{ display:"flex", flexDirection:"column", alignItems:"center", gap:2 }}>
                  <svg width="28" height="20" viewBox="0 0 28 20" fill="none"><path d="M3 10 C3 5 9 1 14 1 C19 1 25 5 25 10 C25 15 19 19 14 19 C9 19 3 15 3 10" stroke="#22c55e" strokeWidth="1.5" fill="none"/><path d="M10 1.5 C7 5 7 15 10 18.5" stroke="#22c55e" strokeWidth="1" fill="none" opacity="0.5"/><path d="M3 10 L25 10" stroke="#22c55e" strokeWidth="1" opacity="0.4"/></svg>
                  <span style={{ fontSize:collapsed?8:10, color:"rgba(255,255,255,0.45)" }}>Agile</span>
                </div>
                <div style={{ display:"flex", flexDirection:"column", alignItems:"center", gap:2 }}>
                  <svg width="28" height="20" viewBox="0 0 28 20" fill="none"><path d="M3 18 C3 10 8 2 14 2 C20 2 25 10 25 18" stroke="#f59e0b" strokeWidth="1.5" fill="none" strokeLinecap="round"/><rect x="10" y="13" width="8" height="5" rx="1" fill="rgba(245,158,11,0.2)" stroke="#f59e0b" strokeWidth="1"/><circle cx="14" cy="2" r="1.5" fill="#f59e0b"/></svg>
                  <span style={{ fontSize:collapsed?8:10, color:"rgba(255,255,255,0.45)" }}>Scrum</span>
                </div>
                <div style={{ display:"flex", flexDirection:"column", alignItems:"center", gap:2 }}>
                  <svg width="28" height="20" viewBox="0 0 28 20" fill="none"><rect x="1" y="1" width="7" height="18" rx="1.5" fill="rgba(239,68,68,0.15)" stroke="#ef4444" strokeWidth="1"/><rect x="10" y="1" width="7" height="13" rx="1.5" fill="rgba(245,158,11,0.15)" stroke="#f59e0b" strokeWidth="1"/><rect x="19" y="1" width="7" height="9" rx="1.5" fill="rgba(34,197,94,0.15)" stroke="#22c55e" strokeWidth="1"/></svg>
                  <span style={{ fontSize:collapsed?8:10, color:"rgba(255,255,255,0.45)" }}>Kanban</span>
                </div>
                <div style={{ display:"flex", flexDirection:"column", alignItems:"center", gap:2 }}>
                  <svg width="28" height="20" viewBox="0 0 28 20" fill="none"><polygon points="14,1 27,7 27,15 14,19 1,15 1,7" fill="rgba(47,111,237,0.15)" stroke="#2F6FED" strokeWidth="1.5"/><circle cx="14" cy="10" r="2.5" fill="#2F6FED"/></svg>
                  <span style={{ fontSize:collapsed?8:10, color:"rgba(255,255,255,0.45)" }}>PRINCE2</span>
                </div>
    </>
  )
  return (
    <div style={{ display:"flex", height:"100dvh", background:"var(--bg)", overflow:"hidden", paddingLeft:"env(safe-area-inset-left)", paddingRight:"env(safe-area-inset-right)" }}>
      <div className="no-print"><Sidebar mobile={isMobile} open={drawer} onClose={()=>setDrawer(false)}/></div>
      {isMobile && drawer && <div className="no-print" onClick={()=>setDrawer(false)} style={{ position:"fixed", inset:0, background:"rgba(0,0,0,0.55)", zIndex:55 }}/>}
      <div style={{ flex:1, display:"flex", flexDirection:"column", overflow:"hidden" }}>
        {isMobile ? (
        <>
          <div className="no-print" style={{ display:"flex", alignItems:"center", gap:10, height:56, padding:"0 12px", background:"var(--sidebar)", borderBottom:"1px solid rgba(255,255,255,0.08)", flexShrink:0 }}>
            <button onClick={()=>setDrawer(true)} aria-label="Ouvrir le menu" style={{ background:"none", border:"none", color:"#fff", padding:6, display:"flex", cursor:"pointer" }}><MenuIcon size={24}/></button>
            <div style={{ width:32, height:32, flexShrink:0 }}><LogoIcon size={32}/></div>
            <div style={{ flex:1, minWidth:0, fontFamily:"var(--font-display)", fontSize:16, fontWeight:700, color:"#fff", whiteSpace:"nowrap", overflow:"hidden", textOverflow:"ellipsis" }}>PMO AI Studio</div>
            <button onClick={toggleTheme} aria-label="Changer de thème" style={{ display:"flex", alignItems:"center", gap:6, height:36, padding:"0 12px", borderRadius:18, background:"rgba(232,194,106,0.2)", border:"1.5px solid #E8C26A", color:"#F3D58A", fontSize:12, fontWeight:600, cursor:"pointer", fontFamily:"inherit" }}>
              {theme==="light" ? <Moon size={18} weight="duotone"/> : <Sun size={18} weight="duotone"/>}
              <span>{theme==="light" ? "Sombre" : "Clair"}</span>
            </button>
          </div>
          {isShort ? null : collapsed ? (
          <button className="no-print" onClick={toggleBanner} aria-label="Afficher le bandeau" style={{ display:"flex", alignItems:"center", justifyContent:"center", gap:6, height:28, flexShrink:0, border:"none", borderBottom:"3px solid #7B5EFF", background:"var(--sidebar)", color:"rgba(255,255,255,0.8)", fontSize:12, fontFamily:"inherit", cursor:"pointer" }}>
            <CaretDown size={14} weight="bold"/> Afficher le bandeau
          </button>
          ) : (
          <div className="no-print" style={{ position:"relative", height:92, flexShrink:0, overflow:"hidden" }}>
            <img src="/banner-header.jpg" alt="" style={{ position:"absolute", inset:0, width:"100%", height:"100%", objectFit:"cover", objectPosition:"center 55%" }}/>
            <div style={{ position:"absolute", inset:0, background:"linear-gradient(90deg,rgba(91,63,224,0.92) 0%,rgba(59,130,246,0.7) 100%)" }}/>
            <div style={{ position:"absolute", left:16, right:16, top:0, bottom:4, display:"flex", flexDirection:"column", justifyContent:"center" }}>
              <div style={{ fontFamily:"'Space Grotesk', Inter, sans-serif", fontSize:17, fontWeight:800, color:"#fff", lineHeight:1.15 }}>Prise en main de vos projets, étape par étape</div>
              <div style={{ marginTop:4, fontSize:11.5, color:"rgba(255,255,255,0.88)" }}>Apprenez en pilotant</div>
            </div>
            <button onClick={toggleBanner} title="Réduire le bandeau" aria-label="Réduire le bandeau"
              style={{ position:"absolute", top:6, right:8, width:30, height:30, borderRadius:"50%", background:"rgba(11,18,32,0.7)", border:"1px solid rgba(255,255,255,0.5)", color:"#fff", display:"flex", alignItems:"center", justifyContent:"center", cursor:"pointer", padding:0 }}>
              <CaretUp size={16} weight="bold"/>
            </button>
            <div style={{ position:"absolute", left:0, right:0, bottom:0, height:4, display:"flex" }}>
              {["#ef4444","#f59e0b","#22c55e","#3b82f6","#ec4899"].map(c => <div key={c} style={{ flex:1, background:c }}/>)}
            </div>
          </div>
          )}
        </>
        ) : collapsed ? (
        <div className="no-print" style={{ position:"relative", width:"100%", height:130, flexShrink:0, overflow:"hidden" }}>
          <img src="/banner-header.jpg" alt="" style={{ position:"absolute", inset:0, width:"100%", height:"100%", objectFit:"cover", objectPosition:"center 55%", filter:"brightness(0.7) saturate(1.1)" }}/>
          <div style={{ position:"absolute", inset:0, background:"linear-gradient(90deg,rgba(123,94,255,0.92) 0%,rgba(59,130,246,0.55) 50%,rgba(59,130,246,0.75) 100%)" }}/>
          <div style={{ position:"absolute", inset:0, display:"flex", alignItems:"center", justifyContent:"space-between", padding:"0 28px" }}>
            <div style={{ display:"flex", alignItems:"center", gap:14 }}>
              <div style={{ width:46, height:46, flexShrink:0 }}><LogoIcon size={46}/></div>
              <div>
                <div style={{ display:"flex", alignItems:"center", gap:8, marginBottom:4 }}>
                  <div style={{ fontSize:20, fontWeight:700, color:"#fff" }}>PMO AI Studio</div>
                  <div style={{ background:"rgba(47,111,237,0.25)", border:"1px solid rgba(47,111,237,0.5)", borderRadius:4, padding:"1px 7px", fontSize:10, color:"#A9C8FF" }}>standards de gestion de projet</div>
                </div>
                <div style={{ fontSize:15, fontWeight:500, color:"#E0DEFF", letterSpacing:"0.3px", marginBottom:6 }}>
                  {"Pilotez"}<span style={{ color:dotColor }}>.</span>{" Apprenez"}<span style={{ color:dotColor }}>.</span>{" Excellez"}<span style={{ color:dotColor }}>.</span>
                </div>
                <InspirePhrase/>
              </div>
            </div>
            <div style={{ display:"flex", flexDirection:"column", alignItems:"flex-end", gap:8 }}>
              <div style={{ display:"flex", alignItems:"center", gap:10 }}>
                {themeBtn}
                {methods}
              </div>
              {socials}
            </div>
          </div>
          <button onClick={toggleBanner} title="Agrandir l'en-tête" aria-label="Agrandir l'en-tête"
            style={{ position:"absolute", bottom:14, right:14, width:34, height:34, borderRadius:"50%", background:"rgba(11,18,32,0.7)", border:"1px solid rgba(255,255,255,0.5)", color:"#fff", display:"flex", alignItems:"center", justifyContent:"center", cursor:"pointer" }}>
            <CaretDown size={18} weight="bold"/>
          </button>
        </div>
        ) : (
        <div className="no-print" style={{ position:"relative", width:"100%", height:"clamp(400px, 35vw, 480px)", flexShrink:0, overflow:"hidden", background:"#0B1220" }}>
          <img src="/banner-header.jpg" alt="Pilotage de projet : ville, transports, industrie et salle de pilotage" style={{ position:"absolute", inset:0, width:"100%", height:"100%", objectFit:"cover", objectPosition:"center 55%" }}/>
          <div style={{ position:"absolute", left:28, top:24, bottom:30, width:"clamp(340px, 31%, 440px)", display:"flex", flexDirection:"column", justifyContent:"space-between", padding:"22px 26px", borderRadius:22, background:"rgba(14,24,48,0.58)", border:"1px solid rgba(255,255,255,0.28)", backdropFilter:"blur(14px)", WebkitBackdropFilter:"blur(14px)", boxShadow:"0 10px 40px rgba(0,0,0,0.35)" }}>
            <div style={{ display:"flex", alignItems:"center", gap:12 }}>
              <div style={{ width:46, height:46, flexShrink:0 }}><LogoIcon size={46}/></div>
              <div>
                <div style={{ fontSize:18, fontWeight:700, color:"#fff", lineHeight:1.1 }}>PMO AI Studio</div>
                <div style={{ marginTop:5, display:"inline-block", background:"rgba(123,94,255,0.35)", border:"1px solid rgba(169,200,255,0.6)", borderRadius:12, padding:"1px 9px", fontSize:10, letterSpacing:"0.6px", color:"#D6E4FF" }}>PILOTAGE AUGMENTÉ</div>
              </div>
            </div>
            <div>
              <div style={{ fontFamily:"'Space Grotesk', Inter, sans-serif", fontSize:"clamp(26px, 2.5vw, 34px)", fontWeight:800, lineHeight:1.1, letterSpacing:"-0.5px", color:"#fff" }}>
                Ne subissez plus la trajectoire.
                <span style={{ display:"block", background:"linear-gradient(90deg,#A78BFA 0%,#60A5FA 55%,#F472B6 100%)", WebkitBackgroundClip:"text", backgroundClip:"text", color:"transparent", WebkitTextFillColor:"transparent" }}>Prenez les commandes.</span>
              </div>
              <div style={{ marginTop:12, fontSize:13, lineHeight:1.5, color:"rgba(235,240,255,0.92)" }}>
                <b style={{ color:"#fff" }}>Prise en main de vos projets, étape par étape.</b> Apprenez en pilotant : le guide des chefs de projet et directeurs de projet, juniors et seniors.
              </div>
            </div>
            <div style={{ display:"flex", gap:10, flexWrap:"wrap" }}>
              <Link href="/dashboard" style={{ display:"inline-flex", alignItems:"center", gap:6, height:38, padding:"0 18px", borderRadius:19, background:"linear-gradient(90deg,#7B5EFF,#3B82F6)", color:"#fff", fontSize:12.5, fontWeight:600, textDecoration:"none" }}>Démarrer le pilotage <span aria-hidden>→</span></Link>
              <Link href="/guide" style={{ display:"inline-flex", alignItems:"center", gap:6, height:38, padding:"0 18px", borderRadius:19, background:"rgba(255,255,255,0.12)", border:"1px solid rgba(255,255,255,0.55)", color:"#fff", fontSize:12.5, fontWeight:600, textDecoration:"none" }}>Explorer le guide <span aria-hidden>›</span></Link>
            </div>
          </div>
          <div style={{ position:"absolute", top:16, right:16, display:"flex", flexDirection:"column", alignItems:"flex-end", gap:8 }}>
            <div style={{ display:"flex", alignItems:"center", gap:12, flexWrap:"wrap", justifyContent:"flex-end", padding:"8px 14px", borderRadius:26, background:"rgba(14,24,48,0.6)", border:"1px solid rgba(255,255,255,0.28)", backdropFilter:"blur(10px)", WebkitBackdropFilter:"blur(10px)" }}>
              {themeBtn}
              {methods}
            </div>
            <div style={{ padding:"6px 8px", borderRadius:12, background:"rgba(14,24,48,0.6)", border:"1px solid rgba(255,255,255,0.28)", backdropFilter:"blur(10px)", WebkitBackdropFilter:"blur(10px)" }}>{socials}</div>
            <div style={{ width:390, maxWidth:"100%", padding:"14px 16px", borderRadius:18, background:"rgba(14,24,48,0.62)", border:"1px solid rgba(255,255,255,0.28)", backdropFilter:"blur(12px)", WebkitBackdropFilter:"blur(12px)" }}>
              <div style={{ display:"flex", alignItems:"center", gap:14 }}>
                <img src="/fondateur.jpg" alt="Abdelhafid TOUIL" style={{ width:84, height:84, borderRadius:"50%", objectFit:"cover", border:"3px solid #E8C26A", flexShrink:0 }}/>
                <div style={{ minWidth:0 }}>
                  <div style={{ fontSize:16, fontWeight:700, color:"#fff", lineHeight:1.15 }}>Abdelhafid TOUIL</div>
                  <div style={{ marginTop:3, fontSize:11.5, lineHeight:1.35, color:"rgba(225,232,248,0.95)" }}>Chef de projet transverse MOA et technique</div>
                  <div style={{ marginTop:5, fontSize:12.5, fontWeight:600, color:"#F3D58A" }}>22 ans d'expérience</div>
                </div>
              </div>
              <div style={{ display:"flex", flexWrap:"wrap", gap:6, marginTop:12 }}>
                {[["PMP","#F97316"],["PRINCE2","#A855F7"],["SAFe 6","#22C55E"],["DASM","#3B82F6"],["AgilePM","#14B8A6"],["DevOps","#EC4899"]].map(([n,c]) => (
                  <span key={n} style={{ display:"inline-flex", alignItems:"center", gap:4, height:24, padding:"0 9px 0 6px", borderRadius:12, background:c+"33", border:"1px solid "+c, color:"#fff", fontSize:11, fontWeight:600 }}>
                    <SealCheck size={14} weight="fill" color={c}/>{n}
                  </span>
                ))}
              </div>
            </div>
            <InspirePhrase/>
          </div>
          <button onClick={toggleBanner} title="Réduire l'en-tête" aria-label="Réduire l'en-tête"
            style={{ position:"absolute", bottom:16, right:14, width:34, height:34, borderRadius:"50%", background:"rgba(11,18,32,0.7)", border:"1px solid rgba(255,255,255,0.5)", color:"#fff", display:"flex", alignItems:"center", justifyContent:"center", cursor:"pointer" }}>
            <CaretUp size={18} weight="bold"/>
          </button>
          <div style={{ position:"absolute", left:0, right:0, bottom:0, height:6, display:"flex" }}>
            {["#ef4444","#f59e0b","#22c55e","#3b82f6","#ec4899"].map(c => <div key={c} style={{ flex:1, background:c }}/>)}
          </div>
        </div>
        )}
        <main style={{ flex:1, overflowY:"auto", background:"var(--bg)" }}>{children}</main>
        {isMobile && (
          <nav className="no-print" style={{ display:"flex", flexShrink:0, background:"var(--sidebar)", borderTop:"1px solid rgba(255,255,255,0.12)", paddingBottom:"env(safe-area-inset-bottom)" }}>
            {MOBILE_TABS.map(({ href, label, Icon }) => {
              const active = pathname === href || pathname.startsWith(href + "/")
              return (
                <Link key={href} href={href} style={{ flex:1, display:"flex", flexDirection:"column", alignItems:"center", gap:3, padding:"8px 0 7px", textDecoration:"none", fontSize:10.5, fontWeight:active?600:500, color:active?"#A78BFA":"var(--side-muted)" }}>
                  <Icon size={22}/>{label}
                </Link>
              )
            })}
          </nav>
        )}
      </div>
    </div>
  )
}
