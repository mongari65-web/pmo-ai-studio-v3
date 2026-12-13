"use client"
import { useState } from "react"
import { useParams } from "next/navigation"
import { useProject } from "@/hooks/useProject"
import AppLayout from "@/components/layout/AppLayout"
import Link from "next/link"
import { ArrowLeft, Users, Calendar, DollarSign, Tag, UserPlus, FileText } from "lucide-react"

import { projectColor } from "@/lib/projectColor"
import { CaretDown, ArrowCounterClockwise, ArrowsClockwise, BookOpenText, Brain, CalendarBlank, CalendarCheck, ChartBar, ClipboardText, Coins, Database, FileText as PhFileText, Flag, Flask, FrameCorners, GearSix, GitBranch, GridFour, Kanban, LinkSimple, ListChecks, MagnifyingGlass, MapTrifold, Megaphone, Notepad, Package, PresentationChart, PushPin, Rainbow, Robot, ShareNetwork, Target, TreeStructure, TrendUp, Users as PhUsers, UsersThree, Warning, WarningOctagon, UsersFour } from "@phosphor-icons/react"

const TOOL_ICONS: Record<string,[any,string]> = {
  "wbs": [TreeStructure, "#5B9BFF"],
  "workpackages": [Package, "#5B9BFF"],
  "gantt": [CalendarBlank, "#5B9BFF"],
  "jalons": [Flag, "#F3C969"],
  "raid": [Warning, "#FF8A80"],
  "budget": [Coins, "#F3C969"],
  "mindmap": [Brain, "#B9A8FF"],
  "documents": [PhFileText, "#B9A8FF"],
  "pert": [ShareNetwork, "#5B9BFF"],
  "decisions": [PushPin, "#F3C969"],
  "communication": [Megaphone, "#5EEAD4"],
  "swot": [MagnifyingGlass, "#B9A8FF"],
  "okr": [Target, "#F3C969"],
  "sprint": [ArrowsClockwise, "#7EE0A8"],
  "members": [UsersThree, "#5EEAD4"],
  "equipe-charge": [UsersFour, "#5EEAD4"],
  "scrum-guide": [BookOpenText, "#7EE0A8"],
  "fiche-mission": [ClipboardText, "#5B9BFF"],
  "rainbow": [Rainbow, "#B9A8FF"],
  "codir": [PresentationChart, "#5B9BFF"],
  "integrations": [LinkSimple, "#5EEAD4"],
  "widget": [FrameCorners, "#5EEAD4"],
  "raci": [PhUsers, "#5EEAD4"],
  "backlog": [ListChecks, "#7EE0A8"],
  "kanban": [Kanban, "#7EE0A8"],
  "velocity": [TrendUp, "#7EE0A8"],
  "user-stories": [Notepad, "#7EE0A8"],
  "retrospective": [ArrowCounterClockwise, "#FF8A80"],
  "cicd": [GearSix, "#7EE0A8"],
  "test-plan": [Flask, "#7EE0A8"],
  "cpmai": [Robot, "#B9A8FF"],
  "dataset": [Database, "#B9A8FF"],
  "cartographie-si": [MapTrifold, "#5EEAD4"],
  "matrice-time": [GridFour, "#5EEAD4"],
  "dependances-si": [GitBranch, "#5EEAD4"],
  "impact-retrait": [WarningOctagon, "#FF8A80"],
  "backlog-wsjf": [ChartBar, "#5EEAD4"],
  "roadmap-nnl": [CalendarCheck, "#5EEAD4"],
}

const TOOLS = [
  { key:"wbs",          label:"WBS Dict",      icon:"🗂️",  desc:"Structure découpage",  color:"var(--primary-light)" },
  { key:"workpackages", label:"Work Packages",  icon:"📦",  desc:"Lots de travaux",       color:"#3C3489" },
  { key:"gantt",        label:"Gantt",          icon:"📅",  desc:"Planning visuel",       color:"#639922" },
  { key:"jalons",       label:"Jalons",         icon:"🏁",  desc:"Étapes clés",           color:"#854F0B" },
  { key:"raid",         label:"RAID",           icon:"⚠️",  desc:"Risques & Actions",     color:"#A32D2D" },
  { key:"budget",       label:"Budget EVM",     icon:"💰",  desc:"Earned Value",          color:"#27500A" },
  { key:"mindmap",      label:"Mind Map",       icon:"🧠",  desc:"Carte mentale",         color:"var(--primary-light)" },
  { key:"documents",    label:"Documents",      icon:"📄",  desc:"Bibliothèque",          color:"var(--text-2)" },
  { key:"pert",         label:"PERT",           icon:"🔀",  desc:"Chemin critique",       color:"#3C3489" },
  { key:"decisions",    label:"Décisions",      icon:"📌",  desc:"Registre CODIR",        color:"var(--primary)" },
  { key:"communication",label:"Communication",  icon:"📣",  desc:"Plan parties prenantes",color:"#0EA5E9" },
  { key:"swot",         label:"SWOT",           icon:"🔍",  desc:"Analyse stratégique",   color:"var(--primary-dark)" },
  { key:"okr",          label:"OKR Tracker",    icon:"🎯",  desc:"Objectifs & KRs",      color:"#f59e0b" },
  { key:"sprint",       label:"Sprint Review",  icon:"🔄",  desc:"Revue de sprint",          color:"#22c55e" },
  { key:"equipe-charge", label:"Équipe et charge", icon:"👥", desc:"Plan de charge, absences", color:"#5EEAD4" },
  { key:"members",      label:"Inviter Membre", icon:"👥",  desc:"Collaborateurs",        color:"var(--primary)" },
  { key:"scrum-guide",  label:"Guide Agile",     icon:"🔄",  desc:"Guide interactif",color:"#22c55e" },
  { key:"fiche-mission",label:"Fiche Mission",  icon:"📋",  desc:"Cadrage 1 page",        color:"#1e3a5f" },
  { key:"rainbow",      label:"Page RAINBOW",   icon:"🌈",  desc:"Rapport gouvernance",   color:"var(--primary-dark)" },
  { key:"codir",        label:"Rapport CODIR",  icon:"📊",  desc:"Comité de pilotage",    color:"#312e81" },
  { key:"integrations", label:"Intégrations",   icon:"🔗",  desc:"Jira / Notion / CSV",  color:"#0052CC" },
  { key:"widget",       label:"Widget Embed",   icon:"🖼️",  desc:"Iframe SharePoint",     color:"#0ea5e9" },
  { key:"raci",         label:"RACI Pro",       icon:"👥",  desc:"Matrice RACI/DACI",    color:"var(--primary)" },

  // ── Agile / Scrum ──────────────────────────────────────────────────────────
  { key:"backlog",      label:"Product Backlog", icon:"📋",  desc:"User Stories & Epics",  color:"var(--primary)" },
  { key:"kanban",       label:"Kanban Board",    icon:"🗂️",  desc:"Flux continu WIP",       color:"#06b6d4" },
  { key:"velocity",     label:"Vélocité",        icon:"📈",  desc:"Story points & burndown",color:"#22c55e" },
  { key:"user-stories", label:"User Stories",    icon:"📝",  desc:"BDD / Critères acceptation",color:"#8b5cf6" },
  { key:"retrospective",label:"Rétrospective",   icon:"🔄",  desc:"Start/Stop/Continue",   color:"#ef4444" },

  // ── DevOps / CI-CD ─────────────────────────────────────────────────────────
  { key:"cicd",         label:"Pipeline CI/CD",  icon:"⚙️",  desc:"Build · Test · Deploy",  color:"#22c55e" },
  { key:"test-plan",    label:"Plan de Tests",   icon:"🧪",  desc:"TDD / BDD / ATDD",       color:"#3b82f6" },

  // ── AI / CPMAI ─────────────────────────────────────────────────────────────
  { key:"cpmai",        label:"Pipeline CPMAI",  icon:"🤖",  desc:"6 phases DIKUW",         color:"#f97316" },
  { key:"dataset",      label:"Datasets",        icon:"🗄️",  desc:"Sources & qualité data", color:"#f59e0b" },

  // ── Rationalisation SI (CP MOE / PO) ──────────────────────────────────────
  { key:"cartographie-si", label:"Cartographie SI", icon:"🗺️", desc:"Inventaire applicatif",          color:"#0d9488" },
  { key:"matrice-time",    label:"Matrice TIME",    icon:"🎯", desc:"Tolerate/Invest/Migrate/Eliminate",color:"#0f766e" },
  { key:"dependances-si",  label:"Dépendances",     icon:"🔗", desc:"Carte des interconnexions",       color:"#0891b2" },
  { key:"impact-retrait",  label:"Impact Retrait",  icon:"⚠️", desc:"Risques de décommissionnement",   color:"#b45309" },
  { key:"backlog-wsjf",    label:"Backlog WSJF",    icon:"📊", desc:"Priorisation SI",                 color:"var(--primary)" },
  { key:"roadmap-nnl",     label:"Roadmap N/N/L",   icon:"🗓️", desc:"Now / Next / Later",              color:"#312e81" },
]

const TOOL_GROUPS: { key:string; label:string; color:string; open:boolean; tools:string[] }[] = [
  { key:"cadrage",  label:"Cadrage",                   color:"#5B9BFF", open:true,  tools:["fiche-mission","wbs","workpackages","communication","raci","swot"] },
  { key:"planif",   label:"Planification",             color:"#5EEAD4", open:true,  tools:["gantt","jalons","pert","mindmap","equipe-charge"] },
  { key:"pilotage", label:"Pilotage et risques",       color:"#FF8A80", open:false, tools:["raid","budget","decisions","okr","codir","rainbow"] },
  { key:"agile",    label:"Agile",                     color:"#7EE0A8", open:false, tools:["backlog","user-stories","kanban","velocity","sprint","retrospective","scrum-guide"] },
  { key:"tech",     label:"Tech et IA",                color:"#B9A8FF", open:false, tools:["cicd","test-plan","cpmai","dataset"] },
  { key:"si",       label:"Cartographie SI",           color:"#5EEAD4", open:false, tools:["cartographie-si","matrice-time","dependances-si","impact-retrait","backlog-wsjf","roadmap-nnl"] },
  { key:"docs",     label:"Documents et intégrations", color:"#F3C969", open:false, tools:["documents","integrations","widget"] },
]

export default function ProjectPage() {
  const { id } = useParams<{ id: string }>()
  const [openGroups, setOpenGroups] = useState<Record<string,boolean>>(() => Object.fromEntries(TOOL_GROUPS.map(g => [g.key, g.open])))
  const { project, loading } = useProject(id)

  if (loading) return <AppLayout><div style={{ padding:40, color:"var(--text-3)", textAlign:"center" }}>Chargement...</div></AppLayout>
  if (!project) return <AppLayout><div style={{ padding:40, color:"var(--text-2)" }}>Projet introuvable.</div></AppLayout>

  const color = projectColor(project)

  return (
    <AppLayout>
      <div style={{ background:"var(--bg)", minHeight:"100%" }}>

        {/* Bannière projet */}
        <div style={{ position:"relative", background:`linear-gradient(135deg, ${color}40 0%, ${color}12 100%)`, borderBottom:`2px solid ${color}66`, borderLeft:`6px solid ${color}`, padding:"20px 28px 16px", overflow:"hidden" }}>
          <div style={{ position:"absolute", right:-20, top:-20, width:120, height:120, borderRadius:"50%", background:`${color}18` }}/>
          <div style={{ position:"absolute", right:80, bottom:-40, width:80, height:80, borderRadius:"50%", background:`${color}12` }}/>

          <Link href="/dashboard" style={{ display:"inline-flex", alignItems:"center", gap:6, fontSize:13.5, color:"var(--text-2)", textDecoration:"none", marginBottom:12 }}>
            <ArrowLeft size={12}/> Tableau de bord
          </Link>

          <div className="proj-hero-row" style={{ display:"flex", alignItems:"flex-start", justifyContent:"space-between" }}>
            <div className="proj-hero-id" style={{ display:"flex", alignItems:"center", gap:14 }}>
              {/* Icône projet */}
              <div style={{ width:52, height:52, borderRadius:12, background:`${color}33`, border:`1.5px solid ${color}88`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:26, flexShrink:0 }}>
                {project.icon ?? "📋"}
              </div>
              <div>
                <div style={{ display:"flex", alignItems:"center", flexWrap:"wrap", gap:8, marginBottom:4 }}>
                  <h1 style={{ fontSize:18, fontWeight:700, color:"var(--text-1)", margin:0 }}>{project.name}</h1>
                  <span style={{ fontSize:13, padding:"2px 8px", background:`${color}18`, color, border:`1px solid ${color}33`, borderRadius:20, fontWeight:600 }}>
                    {project.methodology ?? "PMI/PMBOK"}
                  </span>
                  <span style={{ fontSize:13, padding:"2px 8px", background:"#EAF3DE", color:"#27500A", border:"1px solid #C0DD97", borderRadius:20, fontWeight:600 }}>
                    ● En ligne
                  </span>
                </div>
                {project.description && (
                  <p style={{ fontSize:13, color:"var(--text-2)", margin:"0 0 8px", maxWidth:600, lineHeight:1.5 }}>{project.description}</p>
                )}
                <div style={{ display:"flex", gap:14, flexWrap:"wrap" }}>
                  {project.client && <span style={{ display:"flex", alignItems:"center", gap:4, fontSize:13.5, color:"var(--text-2)" }}><Tag size={11}/> {project.client}</span>}
                  {project.start_date && <span style={{ display:"flex", alignItems:"center", gap:4, fontSize:13.5, color:"var(--text-2)" }}><Calendar size={11}/> {new Date(project.start_date).toLocaleDateString("fr-FR")} → {project.end_date?new Date(project.end_date).toLocaleDateString("fr-FR"):"?"}</span>}
                  {project.budget>0 && <span style={{ display:"flex", alignItems:"center", gap:4, fontSize:13.5, color:"#27500A", fontWeight:500 }}><DollarSign size={11}/> {parseFloat(project.budget).toLocaleString("fr-FR")} €</span>}
                  {project.team?.length>0 && <span style={{ display:"flex", alignItems:"center", gap:4, fontSize:13.5, color:"var(--text-2)" }}><Users size={11}/> {project.team.length} membres</span>}
                </div>
              </div>
            </div>

            {/* Progress */}
            <div className="proj-hero-ring" style={{ flexShrink:0, textAlign:"center" }}>
              <div style={{ position:"relative", width:64, height:64 }}>
                <svg viewBox="0 0 64 64" style={{ width:"100%", height:"100%", transform:"rotate(-90deg)" }}>
                  <circle cx="32" cy="32" r="26" fill="none" stroke="var(--border)" strokeWidth="5"/>
                  <circle cx="32" cy="32" r="26" fill="none" stroke={color} strokeWidth="5"
                    strokeDasharray={`${(project.completion??0)*1.633} 163.3`} strokeLinecap="round"/>
                </svg>
                <div style={{ position:"absolute", inset:0, display:"flex", alignItems:"center", justifyContent:"center", fontSize:13, fontWeight:700, color:"var(--text-1)" }}>
                  {project.completion??0}%
                </div>
              </div>
              <p style={{ fontSize:13, color:"var(--text-3)", marginTop:4 }}>Avancement</p>
            </div>
          </div>
        </div>

        <div className="proj-body" style={{ padding:"20px 28px" }}>
          {/* Actions */}
          <div className="proj-actions" style={{ display:"flex", justifyContent:"flex-end", gap:8, marginBottom:16 }}>
            <Link href={`/projects/${id}/rainbow`} style={{ display:"flex", alignItems:"center", gap:6, padding:"7px 14px", background:"rgba(124,58,237,0.15)", border:"1px solid rgba(124,58,237,0.3)", borderRadius:"var(--r8)", fontSize:13, color:"var(--primary-light)", textDecoration:"none", fontWeight:600 }}>🌈 RAINBOW</Link>
            <Link href={`/projects/${id}/report`} style={{ display:"flex", alignItems:"center", gap:6, padding:"7px 14px", background:"var(--primary-bg)", border:"1px solid #B5D4F4", borderRadius:"var(--r8)", fontSize:13, color:"var(--primary-t)", textDecoration:"none", fontWeight:500 }}>
              <FileText size={13}/> Rapport PDF
            </Link>
            <Link href={`/projects/${id}/members`} style={{ display:"flex", alignItems:"center", gap:6, padding:"7px 14px", background:"var(--bg-card)", border:"1px solid var(--border)", borderRadius:"var(--r8)", fontSize:13, color:"var(--text-1)", textDecoration:"none" }}>
              <UserPlus size={13}/> Gérer les membres
            </Link>
          </div>

          {/* Outils par thème */}
          <div style={{ display:"flex", flexDirection:"column", gap:12, marginBottom:16 }}>
            {TOOL_GROUPS.map(g => {
              const list = g.tools.map(k => TOOLS.find(t => t.key === k)).filter(Boolean) as typeof TOOLS
              const isOpen = openGroups[g.key]
              return (
                <div key={g.key} style={{ background:"var(--bg-card)", border:"1px solid var(--border)", borderRadius:"var(--r12)", overflow:"hidden" }}>
                  <button onClick={() => setOpenGroups(o => ({ ...o, [g.key]: !o[g.key] }))} aria-expanded={isOpen}
                    style={{ width:"100%", display:"flex", alignItems:"center", gap:12, padding:"16px 20px", background:"transparent", border:"none", cursor:"pointer", fontFamily:"inherit", textAlign:"left" }}>
                    <span style={{ width:6, height:24, borderRadius:3, background:g.color }}/>
                    <span style={{ fontSize:17, fontWeight:700, color:"var(--text-1)" }}>{g.label}</span>
                    <span style={{ fontSize:13, color:"var(--text-3)" }}>{list.length} outils</span>
                    <CaretDown size={18} color="var(--text-2)" style={{ marginLeft:"auto", transform:isOpen?"rotate(180deg)":"none", transition:"transform 0.15s" }}/>
                  </button>
                  {isOpen && (
                    <div className="tool-grid" style={{ display:"grid", gridTemplateColumns:"repeat(3, minmax(0, 1fr))", gap:12, padding:"0 20px 20px" }}>
                      {list.map(tool => (
                        <Link key={tool.key} href={`/projects/${id}/${tool.key}`} className="tool-card" style={{ display:"block", textDecoration:"none", padding:"18px", background:"var(--bg)", border:"1px solid var(--border)", borderRadius:"var(--r8)", transition:"all 0.12s" }}
                          onMouseEnter={e=>{const el=e.currentTarget as any;el.style.borderColor=(TOOL_ICONS[tool.key]?.[1]??"var(--primary)");el.style.background="var(--bg-card2)";el.style.transform="translateY(-2px)"}}
                          onMouseLeave={e=>{const el=e.currentTarget as any;el.style.borderColor="var(--border)";el.style.background="var(--bg)";el.style.transform="none"}}>
                          {(() => { const ic = TOOL_ICONS[tool.key]; const Ic = ic?.[0]; return Ic ? (
                            <div className="tool-ic" style={{ width:72, height:72, borderRadius:18, background:"var(--bg-card2)", border:"1px solid var(--border)", display:"flex", alignItems:"center", justifyContent:"center", marginBottom:12 }}>
                              <Ic size={48} weight="duotone" color={ic[1]}/>
                            </div>) : <div style={{ fontSize:32, marginBottom:12 }}>{tool.icon}</div> })()}
                          <p style={{ fontSize:15, fontWeight:600, color:"var(--text-1)", margin:"0 0 3px" }}>{tool.label}</p>
                          <p style={{ fontSize:13, color:"var(--text-3)", margin:0 }}>{tool.desc}</p>
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              )
            })}
          </div>

          {/* Équipe */}
          {project.team?.length>0 && (
            <div style={{ background:"var(--card)", border:"1px solid var(--border)", borderRadius:"var(--r12)", padding:"14px 20px" }}>
              <div style={{ display:"flex", alignItems:"center", gap:6, marginBottom:10 }}>
                <Users size={13} style={{ color:"var(--text-2)" }}/>
                <p style={{ fontSize:13.5, fontWeight:600, color:"var(--text-2)", textTransform:"uppercase", letterSpacing:"0.8px", margin:0 }}>Équipe · {project.team.length} membres</p>
              </div>
              <div style={{ display:"flex", flexWrap:"wrap", gap:8 }}>
                {project.team.map((m:string) => (
                  <div key={m} style={{ display:"flex", alignItems:"center", gap:7, padding:"5px 10px", background:"var(--bg)", border:"1px solid var(--border)", borderRadius:20 }}>
                    <div style={{ width:22, height:22, borderRadius:"50%", background:"var(--primary-bg)", border:"1px solid #B5D4F4", display:"flex", alignItems:"center", justifyContent:"center", fontSize:13, fontWeight:700, color:"var(--primary-t)" }}>
                      {m.charAt(0).toUpperCase()}
                    </div>
                    <span style={{ fontSize:13.5, color:"var(--text-1)" }}>{m}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </AppLayout>
  )
}
