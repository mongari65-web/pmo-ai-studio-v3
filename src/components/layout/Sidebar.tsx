"use client"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { createClient } from "@/lib/supabase/client"
import { LogoIcon } from "@/components/ui/LogoSVG"
import { useAccess } from "@/hooks/useAccess"
import { BETA_MODE, BETA_AI_CALLS, closedFeatureForPath } from "@/lib/beta"
import { useRouter } from "next/navigation"
import { useState, useEffect } from "react"
import { LayoutDashboard, FolderKanban, Wand2, BarChart3, Bell, Settings, LogOut, ChevronLeft, ChevronRight, X, GraduationCap, Package, Lock, Brain, Users, Briefcase, Building2, CalendarRange, Target, Map, Zap, BookOpen, Share2, Compass, Lightbulb, Megaphone, MessageSquare, LifeBuoy, ShieldCheck, Download, Workflow, Route } from "lucide-react"

// Groupes sidebar (regroupement logique ; "match" = pages voisines rattachées à la même entrée)
const NAV_GROUPS: { label: string | null; items: any[] }[] = [
  {
    label: null,
    items: [
      { href:"/dashboard", icon:LayoutDashboard, label:"Dashboard" },
      { href:"/projects",  icon:FolderKanban,    label:"Mes projets" },
      { href:"/guide",     icon:Wand2,           label:"Guide CP", hl:true },
    ]
  },
  {
    label: "Pilotage de projet",
    items: [
      { href:"/templates",  icon:Package,   label:"Templates Pro", pro:true },
      { href:"/propale",    icon:Briefcase, label:"Propale / Contrat", hl:true },
      { href:"/ressources", icon:Users,     label:"Ressources et charge" },
      { href:"/members",    icon:Share2,    label:"Équipe et partage", match:["/members","/share"] },
      { href:"/clients",    icon:Building2, label:"Clients" },
    ]
  },
  {
    label: "Programmes et portefeuille",
    items: [
      { href:"/portfolio",  icon:BarChart3,     label:"Portfolio RAG" },
      { href:"/charge",     icon:Users,         label:"Charge portefeuille" },
      { href:"/timeline",   icon:CalendarRange, label:"Timeline" },
      { href:"/okr-global", icon:Target,        label:"OKR Global" },
      { href:"/roadmap",    icon:Map,           label:"Roadmap produit" },
    ]
  },
  {
    label: "Se former",
    items: [
      { href:"/scrum-guide",         icon:Zap,           label:"Guide Agile" },
      { href:"/blog?cat=devops",     icon:Workflow,      label:"Guide DevOps", match:["/blog?cat=devops"] },
      { href:"/blog?cat=toc",        icon:Route,         label:"TOC et chaîne critique", match:["/blog?cat=toc"] },
      { href:"/nouveau-pm",          icon:Compass,       label:"Guide Nouveau PM" },
      { href:"/conseils-management", icon:Lightbulb,     label:"Conseils Management" },
      { href:"/simulateur-certif",   icon:GraduationCap, label:"Certification PMP", hl:true, pro:true, match:["/simulateur-certif","/quiz-certif"] },
      { href:"/disc",                icon:Brain,         label:"Analyse DISC", hl:true },
      { href:"/blog",                icon:BookOpen,      label:"Blog PMO" },
    ]
  },
]
const BOT = [
  { href:"/notifications", icon:Bell,     label:"Notifications", badge:true },
  { href:"/exports",       icon:Download, label:"Mes exports" },
  { href:"/settings",      icon:Settings, label:"Mon compte" },
]
// Limites IA par plan (miroir de src/lib/ia-quota.ts, côté client)
const AI_LIMITS: Record<string, number> = { free: BETA_AI_CALLS, starter:20, pro:200, premium:300 }

const LI = ({ href, icon:Icon, label, active, collapsed, extra, pro, onClick }: any) => (
  <Link href={href} onClick={onClick} title={collapsed?label:""} style={{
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

export default function Sidebar({ mobile = false, open = false, onClose }: { mobile?: boolean; open?: boolean; onClose?: () => void }) {
  const pathname = usePathname()
  const router = useRouter()
  const [colState, setCol] = useState(false)
  const col = mobile ? false : colState
  const [unread, setUnread] = useState(0)
  const [quota, setQuota] = useState<{ n:number; max:number } | null>(null)
  const [isAdmin, setIsAdmin] = useState(false)
  const supabase = createClient()

  useEffect(() => {
    supabase.from("notifications").select("id",{count:"exact",head:true}).eq("read",false)
      .then(({count})=>setUnread(count??0))
  }, [pathname])

  useEffect(() => {
    supabase.auth.getUser().then(({ data:{ user } }) => {
      if (!user) return
      supabase.from("profiles").select("plan_id, ai_calls_count, is_admin").eq("id", user.id).single()
        .then(({ data }) => {
          if (data) setQuota({ n: data.ai_calls_count ?? 0, max: AI_LIMITS[data.plan_id ?? "free"] ?? BETA_AI_CALLS })
          if (data?.is_admin) setIsAdmin(true)
          else supabase.from("admin_users").select("user_id").eq("user_id", user.id).maybeSingle().then(({ data: a }) => { if (a) setIsAdmin(true) })
        })
    })
  }, [pathname])

  const { full, loading: accessLoading } = useAccess()
  const betaRestricted = BETA_MODE && !accessLoading && !full
  const isActive = (href: string) => pathname===href||(href!=="/dashboard"&&pathname.startsWith(href+"/"))
  const logout = async () => { await supabase.auth.signOut(); router.push("/auth/login") }

  return (
    <aside style={mobile
      ? { width:290, background:"var(--sidebar)", borderRight:"1px solid rgba(255,255,255,0.1)", display:"flex", flexDirection:"column", height:"100dvh", position:"fixed", left:0, top:0, bottom:0, zIndex:60, transform:open?"translateX(0)":"translateX(-105%)", transition:"transform 0.25s ease", boxShadow:open?"0 0 40px rgba(0,0,0,0.5)":"none" }
      : { width:col?60:220, flexShrink:0, background:"var(--sidebar)", borderRight:"1px solid rgba(255,255,255,0.06)", display:"flex", flexDirection:"column", height:"100vh", position:"sticky", top:0, transition:"width 0.2s ease" }}>
      <div style={{ display:"flex", alignItems:"center", gap:10, padding:"14px 14px 12px", borderBottom:"1px solid rgba(255,255,255,0.08)" }}>
        <div style={{ width:36, height:36, flexShrink:0 }}><LogoIcon size={36}/></div>
        {!col && <div style={{ flex:1 }}><div style={{ fontFamily:"var(--font-display)", fontSize:16, fontWeight:700, color:"#fff", lineHeight:1.1 }}>PMO AI Studio{BETA_MODE && <span style={{ marginLeft:6, fontSize:9, fontWeight:700, padding:"1px 6px", borderRadius:8, background:"rgba(123,94,255,0.35)", border:"1px solid rgba(169,200,255,0.6)", color:"#D6E4FF", verticalAlign:"middle" }}>BÊTA</span>}</div><div style={{ fontSize:11, color:"var(--side-muted)" }}>Pilotez. Apprenez. Excellez.</div></div>}
        <button onClick={()=>{ if (mobile) onClose?.(); else setCol(!col) }} style={{ background:"none", border:"none", cursor:"pointer", color:"var(--side-muted)", padding:4, marginLeft:col?"auto":0, display:"flex", alignItems:"center" }}>
          {mobile ? <X size={20}/> : col ? <ChevronRight size={13}/> : <ChevronLeft size={13}/>}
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
                        {group.items.map(({href,icon,label,hl,pro,match}:any)=>(
              <LI onClick={onClose} key={href} href={href} icon={icon} label={label} active={(match||[href]).some((m:string)=>isActive(m))} collapsed={col}
                extra={!col ? (betaRestricted && closedFeatureForPath(href) ? <span style={{ marginLeft:"auto", fontSize:9, padding:"1px 6px", background:"var(--primary-bg)", color:"var(--primary-t)", borderRadius:10, fontWeight:700 }}>Bientôt</span> : hl ? <span style={{ marginLeft:"auto", fontSize:9, padding:"1px 6px", background:"var(--warning-bg)", color:"var(--warning)", borderRadius:10, fontWeight:700 }}>IA</span> : (pro && !BETA_MODE) ? <Lock size={11} style={{ marginLeft:"auto", color:"var(--text-3)", flexShrink:0 }}/> : null) : null}/>
            ))}
          </div>
        ))}
      </nav>

      <div style={{ height:1, background:"rgba(255,255,255,0.08)", margin:"0 8px" }}/>

      <div style={{ padding:"10px 8px", display:"flex", flexDirection:"column", gap:1 }}>
        {(mobile ? [] : BOT).map(({href,icon,label,badge})=>(
          <LI onClick={onClose} key={href} href={href} icon={icon} label={label} active={isActive(href)} collapsed={col}
            extra={badge && unread>0 && !col ? <span style={{ marginLeft:"auto", background:"var(--danger-b)", color:"#fff", borderRadius:10, fontSize:9, padding:"1px 5px", fontWeight:700 }}>{unread>9?"9+":unread}</span> : null}/>
        ))}
        {/* Bêta : quota IA, nouveautés, avis, aide */}
        {quota && !col && (
          <div style={{ margin:"4px 2px 6px", padding:"8px 10px", borderRadius:10, background:"rgba(255,255,255,0.06)", border:"1px solid rgba(255,255,255,0.1)" }}>
            <div style={{ display:"flex", justifyContent:"space-between", fontSize:11, color:"var(--side-text)" }}>
              <span>Appels IA ce mois</span><b style={{ color:"#fff" }}>{quota.n} / {quota.max}</b>
            </div>
            <div style={{ height:5, borderRadius:3, background:"rgba(255,255,255,0.12)", marginTop:6, overflow:"hidden" }}>
              <div style={{ width:Math.min(100, Math.round(quota.n/quota.max*100))+"%", height:"100%", background:quota.n>=quota.max?"#ef4444":"linear-gradient(90deg,#7B5EFF,#3B82F6)" }}/>
            </div>
          </div>
        )}
        <LI onClick={onClose} href="/changelog" icon={Megaphone} label="Nouveautés" active={isActive("/changelog")} collapsed={col}/>
        <LI onClick={onClose} href="/feedback" icon={MessageSquare} label={BETA_MODE?"Donner mon avis":"Nous écrire"} active={isActive("/feedback")} collapsed={col}/>
        <LI onClick={onClose} href="/contact" icon={LifeBuoy} label="Centre d'aide" active={isActive("/contact")} collapsed={col}/>
        {isAdmin && <LI onClick={onClose} href="/admin" icon={ShieldCheck} label="Administration" active={isActive("/admin")} collapsed={col}/>}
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
