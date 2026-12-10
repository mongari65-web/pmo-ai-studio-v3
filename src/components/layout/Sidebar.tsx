"use client"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { createClient } from "@/lib/supabase/client"
import { LogoIcon } from "@/components/ui/LogoSVG"
import { useAccess } from "@/hooks/useAccess"
import { BETA_MODE, closedFeatureForPath } from "@/lib/beta"
import { useRouter } from "next/navigation"
import { useState, useEffect } from "react"
import { Sun as PhSun, Moon as PhMoon } from "@phosphor-icons/react"
import { useTheme } from "@/hooks/useTheme"
import { LayoutDashboard, FolderKanban, Wand2, BarChart3, Bell, CreditCard, Settings, LogOut, ChevronLeft, ChevronRight, ArrowLeft, GraduationCap, Package, Lock, Brain, Users, FileText, Briefcase, Building2, Settings2, CalendarRange, Target, Map, Zap, BookOpen, Share2} from "lucide-react"

// Groupes sidebar avec séparateurs
const NAV_GROUPS = [
  {
    label: null, // Pas de titre pour le groupe principal
    items: [
      { href:"/dashboard",    icon:LayoutDashboard, label:"Dashboard" },
      { href:"/projects",     icon:FolderKanban,    label:"Mes projets" },
      { href:"/guide",        icon:Wand2,           label:"Guide CP",    hl:true },
    ]
  },
  {
    label: "Vue Portfolio",
    items: [
      { href:"/portfolio",    icon:BarChart3,    label:"Portfolio RAG" },
      { href:"/timeline",     icon:CalendarRange, label:"Timeline" },
      { href:"/okr-global",   icon:Target,        label:"OKR Global" },
      { href:"/roadmap",      icon:Map,           label:"Roadmap" },
    ]
  },
  {
    label: "Outils CP",
    items: [

      { href:"/propale",      icon:Briefcase,   label:"Propale / Contrat", hl:true },
      { href:"/templates",    icon:Package,     label:"Templates Pro",     pro:true },
    ]
  },
  {
    label: "Gestion",
    items: [
      { href:"/ressources",   icon:Users,     label:"Ressources" },
      { href:"/clients",      icon:Building2, label:"Clients" },
      { href:"/members",       icon:Users,     label:"Membres" },
      { href:"/share",         icon:Share2,    label:"Partager projets" },
    ]
  },
  {
    label: "Formation Gestion de Projet",
    items: [
      { href:"/simulateur-certif",icon:GraduationCap, label:"Simulateur Certif.",    hl:true, pro:true },
      { href:"/quiz-certif",     icon:Zap,            label:"Quiz Certifications",  hl:true },
      { href:"/conseils-management", icon:GraduationCap,  label:"Conseils Management" },
      { href:"/blog",         icon:BookOpen,       label:"Blog PMO" },
      { href:"/nouveau-pm",   icon:GraduationCap,  label:"Guide Nouveau PM" },
      { href:"/scrum-guide",  icon:Zap,            label:"Guide Scrum" },
      { href:"/disc",         icon:Brain,          label:"Analyse DISC",     hl:true },
    ]
  },
  {
    label: null,
    items: [
      { href:"/configuration",icon:Settings2, label:"Configuration" },
    ]
  },
]
const TOP = NAV_GROUPS.flatMap(g => g.items)
const BOT = [
  { href:"/notifications", icon:Bell,       label:"Notifications", badge:true },
  { href:"/pricing",       icon:CreditCard, label:"Abonnement" },
  { href:"/settings",      icon:Settings,   label:"Paramètres" },
]

const LI = ({ href, icon:Icon, label, active, collapsed, extra, pro }: any) => (
  <Link href={href} title={collapsed?label:""} style={{
    display:"flex", alignItems:"center", gap:10,
    padding: collapsed ? "9px 0" : "8px 10px",
    justifyContent: collapsed ? "center" : "flex-start",
    borderRadius:10, textDecoration:"none", fontSize:13.5,
    fontWeight: active ? 600 : 400,
    color: active ? "#FFFFFF" : "var(--side-text)",
    background: active ? "var(--side-active)" : "transparent",
    borderLeft: active ? "2px solid var(--accent)" : "2px solid transparent",
    transition:"all 0.12s", position:"relative"
  }}
  onMouseEnter={e=>{if(!active)(e.currentTarget as any).style.background="rgba(255,255,255,0.06)"}}
  onMouseLeave={e=>{if(!active)(e.currentTarget as any).style.background="transparent"}}>
    <Icon size={15} style={{ flexShrink:0 }}/>
    {!collapsed && <span>{label}</span>}
    {extra}
  </Link>
)

export default function Sidebar() {
  const pathname = usePathname()
  const router = useRouter()
  const [col, setCol] = useState(false)
  const [unread, setUnread] = useState(0)
  const supabase = createClient()

  useEffect(() => {
    supabase.from("notifications").select("id",{count:"exact",head:true}).eq("read",false)
      .then(({count})=>setUnread(count??0))
  }, [pathname])

  const { full, loading: accessLoading } = useAccess()
  const betaRestricted = BETA_MODE && !accessLoading && !full
  const isActive = (href: string) => pathname===href||(href!=="/dashboard"&&pathname.startsWith(href+"/"))
  const logout = async () => { await supabase.auth.signOut(); router.push("/auth/login") }
  const goBack = () => router.back()
  const { theme, toggle: toggleTheme } = useTheme()

  return (
    <aside style={{ width:col?60:220, flexShrink:0, background:"var(--sidebar)", borderRight:"1px solid rgba(255,255,255,0.06)", display:"flex", flexDirection:"column", height:"100vh", position:"sticky", top:0, transition:"width 0.2s ease" }}>
      <div style={{ display:"flex", alignItems:"center", gap:10, padding:"14px 14px 12px", borderBottom:"1px solid rgba(255,255,255,0.08)" }}>
        <div style={{ width:36, height:36, flexShrink:0 }}><LogoIcon size={36}/></div>
        {!col && <div style={{ flex:1 }}><div style={{ fontFamily:"var(--font-display)", fontSize:16, fontWeight:700, color:"#fff", lineHeight:1.1 }}>PMO AI Studio</div><div style={{ fontSize:11, color:"var(--side-muted)" }}>Pilotez. Apprenez. Excellez.</div></div>}
        <button onClick={()=>setCol(!col)} style={{ background:"none", border:"none", cursor:"pointer", color:"var(--side-muted)", padding:4, marginLeft:col?"auto":0, display:"flex", alignItems:"center" }}>
          {col ? <ChevronRight size={13}/> : <ChevronLeft size={13}/>}
        </button>
      </div>

      <nav style={{ flex:1, padding:"8px 8px", display:"flex", flexDirection:"column", gap:0, overflowY:"auto", overflowX:"hidden", minHeight:0, scrollbarWidth:"thin" }}>
        {NAV_GROUPS.map((group, gi) => (
          <div key={gi} style={{ marginBottom:4 }}>
            {group.label && !col && (
              <div style={{ fontSize:10.5, fontWeight:600, color:"var(--side-muted)", textTransform:"uppercase", letterSpacing:"0.08em", padding:"8px 10px 4px", marginTop:gi>0?4:0 }}>
                {group.label}
              </div>
            )}
                        {group.items.map(({href,icon,label,hl,pro}:any)=>(
              <LI key={href} href={href} icon={icon} label={label} active={isActive(href)} collapsed={col}
                extra={!col ? (betaRestricted && closedFeatureForPath(href) ? <span style={{ marginLeft:"auto", fontSize:9, padding:"1px 6px", background:"var(--primary-bg)", color:"var(--primary-t)", borderRadius:10, fontWeight:700 }}>Bientôt</span> : hl ? <span style={{ marginLeft:"auto", fontSize:9, padding:"1px 6px", background:"var(--warning-bg)", color:"var(--warning)", borderRadius:10, fontWeight:700 }}>IA</span> : (pro && !BETA_MODE) ? <Lock size={11} style={{ marginLeft:"auto", color:"var(--text-3)", flexShrink:0 }}/> : null) : null}/>
            ))}
          </div>
        ))}
      </nav>

      <div style={{ height:1, background:"rgba(255,255,255,0.08)", margin:"0 8px" }}/>

      <div style={{ padding:"10px 8px", display:"flex", flexDirection:"column", gap:1 }}>
        {BOT.map(({href,icon,label,badge})=>(
          <LI key={href} href={href} icon={icon} label={label} active={isActive(href)} collapsed={col}
            extra={badge && unread>0 && !col ? <span style={{ marginLeft:"auto", background:"var(--danger-b)", color:"#fff", borderRadius:10, fontSize:9, padding:"1px 5px", fontWeight:700 }}>{unread>9?"9+":unread}</span> : null}/>
        ))}
        <button onClick={toggleTheme} title={theme==="light"?"Passer en thème sombre":"Passer en thème clair"} style={{ display:"flex", alignItems:"center", gap:10, padding:col?"9px 0":"8px 10px", justifyContent:col?"center":"flex-start", borderRadius:"var(--r8)", border:"none", background:"transparent", color:"var(--side-text)", fontSize:13, cursor:"pointer", width:"100%", fontFamily:"inherit" }}
          onMouseEnter={e=>(e.currentTarget as any).style.background="rgba(255,255,255,0.06)"}
          onMouseLeave={e=>(e.currentTarget as any).style.background="transparent"}>
          {theme==="light" ? <PhMoon size={18} weight="duotone" color="#B9A8FF" style={{ flexShrink:0 }}/> : <PhSun size={18} weight="duotone" color="#F3C969" style={{ flexShrink:0 }}/>}
          {!col && <span>{theme==="light"?"Thème sombre":"Thème clair"}</span>}
        </button>
        <button onClick={goBack} style={{ display:"flex", alignItems:"center", gap:10, padding:col?"9px 0":"8px 10px", justifyContent:col?"center":"flex-start", borderRadius:"var(--r8)", border:"1px solid rgba(255,255,255,0.08)", background:"transparent", cursor:"pointer", fontSize:13, color:"var(--primary-light)", width:"100%", marginBottom:4 }} title="Page précédente">
          <ArrowLeft size={16}/>
          {!col && <span>Retour</span>}
        </button>
        <button onClick={logout} style={{ display:"flex", alignItems:"center", gap:10, padding:col?"9px 0":"8px 10px", justifyContent:col?"center":"flex-start", borderRadius:"var(--r8)", border:"none", background:"transparent", cursor:"pointer", fontSize:13, color:"var(--danger)", width:"100%", marginTop:2, transition:"all 0.12s" }}
          title={col?"Déconnexion":""}
          onMouseEnter={e=>(e.currentTarget as any).style.background="var(--danger-bg)"}
          onMouseLeave={e=>(e.currentTarget as any).style.background="transparent"}>
          <LogOut size={15} style={{ flexShrink:0 }}/>{!col&&"Déconnexion"}
        </button>
      </div>
    </aside>
  )
}
