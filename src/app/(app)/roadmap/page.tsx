"use client"
import BackButton from "@/components/ui/BackButton"
import { useEffect, useState, useMemo } from "react"
import { createClient } from "@/lib/supabase/client"
import AppLayout from "@/components/layout/AppLayout"
import Link from "next/link"
import { Plus, RefreshCw, Pencil, Trash2, Check, X, Sparkles, Info } from "lucide-react"
import { toast } from "sonner"
import { Emo } from "@/components/ui/EmojiIcon"

interface RoadmapItem {
  id:string; title:string; description:string; category:string; status:"planned"|"in-progress"|"done"|"cancelled"
  quarter:string; priority:"high"|"medium"|"low"; projectId?:string; projectName?:string; tags:string[]
}

const STATUS_CFG = {
  "planned":    { label:"Planifié",    color:"var(--text-2)", bg:"rgba(100,116,139,0.12)", emoji:"📋" },
  "in-progress":{ label:"En cours",   color:"var(--c-amber)", bg:"rgba(245,158,11,0.14)",  emoji:"🔄" },
  "done":       { label:"Terminé",    color:"var(--c-green)", bg:"rgba(34,197,94,0.14)",   emoji:"✅" },
  "cancelled":  { label:"Annulé",     color:"var(--c-red)", bg:"rgba(239,68,68,0.14)",   emoji:"❌" },
}
const PRI_CFG = {
  "high":   { label:"Haute",   color:"var(--c-red)",   bg:"rgba(239,68,68,0.14)" },
  "medium": { label:"Moyenne", color:"var(--c-amber)", bg:"rgba(245,158,11,0.14)" },
  "low":    { label:"Faible",  color:"var(--c-green)", bg:"rgba(34,197,94,0.14)" },
}
const CATEGORIES = ["Feature","Amélioration","Bug","Infrastructure","Sécurité","Performance","UX","API"]
// Trimestres proposés : le trimestre précédent, l'actuel et les 6 suivants (+ ceux déjà utilisés)
function buildQuarters(items: { quarter: string }[]): string[] {
  const now = new Date()
  let q = Math.floor(now.getMonth() / 3) + 1
  let y = now.getFullYear()
  q -= 1; if (q === 0) { q = 4; y -= 1 }
  const list: string[] = []
  for (let i = 0; i < 8; i++) { list.push(`Q${q} ${y}`); q += 1; if (q === 5) { q = 1; y += 1 } }
  items.forEach(i => { if (i.quarter && !list.includes(i.quarter)) list.push(i.quarter) })
  const key = (s: string) => { const m = s.match(/Q(\d) (\d{4})/); return m ? +m[2] * 4 + +m[1] : 0 }
  return list.sort((a, b) => key(a) - key(b))
}

const CAT_HINT: Record<string,string> = {
  "Feature":"Nouvelle fonctionnalité ou nouveau livrable", "Amélioration":"Évolution d'un existant",
  "Bug":"Correction d'un défaut", "Infrastructure":"Socle technique, hébergement, outillage",
  "Sécurité":"Protection des données, conformité", "Performance":"Rapidité, montée en charge",
  "UX":"Ergonomie, parcours utilisateur", "API":"Interfaces et intégrations avec d'autres systèmes",
}
const PRI_HINT: Record<string,string> = {
  high:"À ne pas rater : bloque d'autres éléments ou forte valeur", medium:"Important, mais peut glisser d'un trimestre",
  low:"Utile, à faire si la capacité le permet",
}
const STATUS_HINT: Record<string,string> = {
  planned:"Prévu, pas encore démarré", "in-progress":"Travail commencé", done:"Livré",
}

const empty = ():RoadmapItem => ({
  id:Date.now().toString(), title:"", description:"", category:"Feature",
  status:"planned", quarter:"Q2 2026", priority:"medium", tags:[]
})

export default function RoadmapPage() {
  const [items, setItems]       = useState<RoadmapItem[]>([])
  const [projects, setProjects] = useState<any[]>([])
  const [showForm, setShowForm] = useState(false)
  const [newItem, setNewItem]   = useState<RoadmapItem>(empty())
  const [editId, setEditId]     = useState<string|null>(null)
  const [filterQ, setFilterQ]   = useState("all")
  const [filterStatus, setFilterStatus] = useState("all")
  const [view, setView]         = useState<"kanban"|"timeline">("kanban")
  const supabase = createClient()
  const QUARTERS = useMemo(() => buildQuarters(items), [items])
  const [showAI, setShowAI]     = useState(false)
  const [aiContext, setAiContext] = useState("")
  const [aiProject, setAiProject] = useState("")
  const [aiHorizon, setAiHorizon] = useState(4)
  const [aiReplace, setAiReplace] = useState(false)
  const [aiLoading, setAiLoading] = useState(false)

  useEffect(() => { loadData() }, [])

  const loadData = async () => {
    const { data: projs }   = await supabase.from("projects").select("id,name,icon").order("created_at", { ascending:false })
    const { data: { user } } = await supabase.auth.getUser()
    if (user) {
      const { data: stored } = await supabase.from("project_tools")
        .select("data").eq("project_id", "roadmap-global-"+user.id).eq("tool_type","roadmap").maybeSingle()
      if (stored?.data?.items) setItems(stored.data.items)
    }
    setProjects(projs ?? [])
  }

  const saveItems = async (its:RoadmapItem[]) => {
    setItems(its)
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) return
    await supabase.from("project_tools").upsert({
      project_id:"roadmap-global-"+user.id, tool_type:"roadmap",
      data:{ items:its }, updated_at:new Date().toISOString()
    }, { onConflict:"project_id,tool_type" })
  }

  const addItem = () => {
    if (!newItem.title) { toast.error("Titre obligatoire"); return }
    saveItems([...items, { ...newItem, id:Date.now().toString() }])
    setNewItem(empty()); setShowForm(false)
    toast.success("Élément ajouté")
  }

  const generateAI = async () => {
    const proj = projects.find(p => p.id === aiProject)
    const context = aiContext.trim()
    if (!context && !proj) { toast.error("Décrivez en quelques mots ce que vous voulez planifier"); return }
    setAiLoading(true)
    try {
      const curIdx = QUARTERS.findIndex(q => q === buildQuarters([])[1])
      const start = curIdx >= 0 ? curIdx : 0
      const quarters = QUARTERS.slice(start, start + aiHorizon)
      const res = await fetch("/api/generate", {
        method:"POST", headers:{ "Content-Type":"application/json" },
        body: JSON.stringify({ tool:"roadmap-global", projectName: proj?.name || context.slice(0, 80),
          projectDescription: context || proj?.name, quarters })
      })
      const json = await res.json()
      if (json.error) throw new Error(json.error)
      const raw: any[] = json.data?.items ?? []
      if (raw.length === 0) throw new Error("Aucun élément généré, reformulez votre description")
      const st = ["planned","in-progress","done"], pr = ["high","medium","low"]
      const gen: RoadmapItem[] = raw.map((r, i) => ({
        id: Date.now().toString() + "-" + i, title: String(r.title ?? "").slice(0, 120), description: String(r.description ?? ""),
        category: CATEGORIES.includes(r.category) ? r.category : "Feature",
        status: st.includes(r.status) ? r.status : "planned",
        quarter: quarters.includes(r.quarter) ? r.quarter : quarters[0],
        priority: pr.includes(r.priority) ? r.priority : "medium",
        projectId: proj?.id, projectName: proj?.name, tags: Array.isArray(r.tags) ? r.tags : [],
      })).filter(i => i.title)
      await saveItems(aiReplace ? gen : [...items, ...gen])
      setShowAI(false)
      toast.success(gen.length + " éléments ajoutés à votre roadmap")
    } catch (e: any) { toast.error(e.message) }
    finally { setAiLoading(false) }
  }

  const filtered = items.filter(i =>
    (filterQ==="all"||i.quarter===filterQ) &&
    (filterStatus==="all"||i.status===filterStatus)
  )

  // Grouper par trimestre pour le kanban
  const byQuarter = useMemo(() => {
    const map: Record<string,RoadmapItem[]> = {}
    QUARTERS.forEach(q => { map[q] = filtered.filter(i=>i.quarter===q) })
    return map
  }, [filtered])

  const activeQuarters = QUARTERS.filter(q => byQuarter[q]?.length > 0 || filterQ === q || filterQ === "all")

  // Stats
  const stats = {
    total:     items.length,
    done:      items.filter(i=>i.status==="done").length,
    inProgress:items.filter(i=>i.status==="in-progress").length,
    planned:   items.filter(i=>i.status==="planned").length,
  }

  const inp = { width:"100%", fontSize:12.5, border:"1px solid var(--border)", borderRadius:6, padding:"6px 8px", background:"var(--bg)", color:"var(--text-1)", boxSizing:"border-box" as const }

  return (
    <AppLayout>
      <div style={{ padding:"20px 24px", background:"var(--bg)", minHeight:"100%", display:"flex", flexDirection:"column", gap:14 }}>

        <BackButton href="/dashboard"/>
        {/* Header */}
        <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between" }}>
          <div>
            <p style={{ fontSize:11.5, color:"var(--text-3)", textTransform:"uppercase", letterSpacing:"1px", margin:"0 0 4px" }}>// ROADMAP</p>
            <h1 style={{ fontSize:22, fontWeight:800, color:"var(--text-1)", margin:0 }}>Feuille de Route Produit</h1>
            <p style={{ fontSize:13, color:"var(--text-3)", margin:"4px 0 0" }}>Vision trimestrielle — planification stratégique</p>
          </div>
          <div style={{ display:"flex", gap:8 }}>
            <button onClick={loadData} style={{ display:"flex", alignItems:"center", gap:5, padding:"7px 12px", border:"1px solid var(--border)", borderRadius:8, background:"transparent", color:"var(--text-2)", fontSize:12, cursor:"pointer" }}>
              <RefreshCw size={13}/>
            </button>
            <button onClick={() => { setShowAI(!showAI); setShowForm(false) }} style={{ display:"flex", alignItems:"center", gap:5, padding:"7px 14px", background:"var(--accent-bg, rgba(183,121,31,0.12))", color:"var(--accent, #B7791F)", border:"1px solid var(--accent, #B7791F)", borderRadius:8, fontSize:12, fontWeight:600, cursor:"pointer" }}>
              <Sparkles size={13}/> Générer avec l'IA
            </button>
            <button onClick={() => { setShowForm(!showForm); setShowAI(false) }} style={{ display:"flex", alignItems:"center", gap:5, padding:"7px 14px", background:"var(--primary)", color:"#fff", border:"none", borderRadius:8, fontSize:12, fontWeight:600, cursor:"pointer" }}>
              <Plus size={13}/> Ajouter
            </button>
          </div>
        </div>

        {/* KPIs */}
        <div style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:10 }}>
          {[
            { label:"Total",      value:stats.total,      color:"var(--primary)" },
            { label:<><Emo e="✅"/> Terminés</>,value:stats.done,       color:"var(--c-green)" },
            { label:<><Emo e="🔄"/> En cours</>,value:stats.inProgress, color:"var(--c-amber)" },
            { label:<><Emo e="📋"/> Planifiés</>,value:stats.planned,   color:"#64748b" },
          ].map((k, ki) => (
            <div key={ki} style={{ background:"var(--bg-card)", border:"1px solid var(--border)", borderRadius:10, padding:"10px 14px", textAlign:"center" }}>
              <div style={{ fontSize:20, fontWeight:800, color:k.color }}>{k.value}</div>
              <div style={{ fontSize:11.5, color:"var(--text-3)", marginTop:2 }}>{k.label}</div>
            </div>
          ))}
        </div>

        {/* Formulaire */}
        {showAI && (
          <div style={{ background:"var(--bg-card)", border:"1px solid var(--accent, #B7791F)", borderRadius:12, padding:16 }}>
            <h4 style={{ fontSize:13, fontWeight:700, color:"var(--text-1)", margin:"0 0 6px", display:"flex", alignItems:"center", gap:6 }}><Sparkles size={14}/> Générer une roadmap avec l'IA</h4>
            <p style={{ fontSize:12.5, color:"var(--text-2)", margin:"0 0 12px", lineHeight:1.5 }}>
              Décrivez ce que vous voulez planifier : l'IA propose une dizaine d'éléments répartis par trimestre. Vous pourrez ensuite les modifier, les supprimer ou en ajouter à la main.
            </p>
            <div style={{ marginBottom:8 }}>
              <div style={{ fontSize:11.5, color:"var(--text-3)", marginBottom:3 }}>Objectif et contexte *</div>
              <textarea value={aiContext} onChange={e=>setAiContext(e.target.value)} rows={4} style={{ ...inp, resize:"vertical" }}
                placeholder={"Exemple : Rationaliser le portefeuille applicatif d'un organisme public (120 applications), migrer 30 applications vers le cloud, mettre en place un référentiel unique et former les équipes. Équipe de 8 personnes, budget limité."}/>
            </div>
            <div style={{ display:"grid", gridTemplateColumns:"2fr 1fr", gap:8, marginBottom:8 }}>
              <div><div style={{ fontSize:11.5, color:"var(--text-3)", marginBottom:3 }}>Projet lié (facultatif)</div>
                <select value={aiProject} onChange={e=>setAiProject(e.target.value)} style={inp}>
                  <option value="">— Aucun —</option>
                  {projects.map(p=><option key={p.id} value={p.id}>{p.name}</option>)}</select></div>
              <div><div style={{ fontSize:11.5, color:"var(--text-3)", marginBottom:3 }}>Horizon</div>
                <select value={aiHorizon} onChange={e=>setAiHorizon(+e.target.value)} style={inp}>
                  {[2,3,4,6].map(n=><option key={n} value={n}>{n} trimestres</option>)}</select></div>
            </div>
            <label style={{ display:"flex", alignItems:"center", gap:6, fontSize:12, color:"var(--text-2)", marginBottom:12, cursor:"pointer" }}>
              <input type="checkbox" checked={aiReplace} onChange={e=>setAiReplace(e.target.checked)}/> Remplacer ma roadmap actuelle (sinon, les éléments sont ajoutés)
            </label>
            <div style={{ display:"flex", gap:8 }}>
              <button onClick={generateAI} disabled={aiLoading} style={{ padding:"7px 18px", background:"var(--primary)", color:"#fff", border:"none", borderRadius:8, fontSize:12, fontWeight:600, cursor:aiLoading?"wait":"pointer", opacity:aiLoading?0.7:1 }}>
                {aiLoading ? "Génération en cours…" : "Générer ma roadmap"}</button>
              <button onClick={() => setShowAI(false)} style={{ padding:"7px 14px", background:"transparent", border:"1px solid var(--border)", borderRadius:8, fontSize:12, color:"var(--text-2)", cursor:"pointer" }}>Annuler</button>
            </div>
          </div>
        )}

        {showForm && (
          <div style={{ background:"var(--bg-card)", border:"1px solid rgba(47,111,237,0.3)", borderRadius:12, padding:"16px" }}>
            <h4 style={{ fontSize:13, fontWeight:700, color:"var(--text-1)", margin:"0 0 8px" }}>+ Nouvel élément de roadmap</h4>
            <div style={{ display:"flex", gap:8, alignItems:"flex-start", background:"var(--bg-card2)", border:"1px solid var(--border)", borderRadius:8, padding:"8px 10px", marginBottom:12 }}>
              <Info size={14} style={{ color:"var(--primary)", flexShrink:0, marginTop:2 }}/>
              <p style={{ fontSize:12, color:"var(--text-2)", margin:0, lineHeight:1.5 }}>
                Un élément = un livrable ou un chantier que vous prévoyez de réaliser. Donnez-lui un titre court (verbe + objet, par ex. « Migrer l'annuaire vers le cloud »), choisissez le trimestre visé, puis précisez son importance et où il en est. La description sert à expliquer le quoi et le pourquoi en une ou deux phrases.
              </p>
            </div>
            <div style={{ display:"grid", gridTemplateColumns:"2fr 1fr 1fr 1fr 1fr", gap:8, marginBottom:8 }}>
              <div><div style={{ fontSize:11.5, color:"var(--text-3)", marginBottom:3 }}>Titre *</div>
                <input value={newItem.title} onChange={e=>setNewItem(p=>({...p,title:e.target.value}))} placeholder="Ex. Migrer l'annuaire vers le cloud" style={inp}/></div>
              <div><div style={{ fontSize:11.5, color:"var(--text-3)", marginBottom:3 }}>Trimestre</div>
                <select value={newItem.quarter} onChange={e=>setNewItem(p=>({...p,quarter:e.target.value}))} style={inp}>
                  {QUARTERS.map(q=><option key={q}>{q}</option>)}</select><div style={{ fontSize:11, color:"var(--text-3)", marginTop:3 }}>Période visée pour la livraison</div></div>
              <div><div style={{ fontSize:11.5, color:"var(--text-3)", marginBottom:3 }}>Catégorie</div>
                <select value={newItem.category} onChange={e=>setNewItem(p=>({...p,category:e.target.value}))} style={inp}>
                  {CATEGORIES.map(c=><option key={c}>{c}</option>)}</select><div style={{ fontSize:11, color:"var(--text-3)", marginTop:3 }}>{CAT_HINT[newItem.category]}</div></div>
              <div><div style={{ fontSize:11.5, color:"var(--text-3)", marginBottom:3 }}>Priorité</div>
                <select value={newItem.priority} onChange={e=>setNewItem(p=>({...p,priority:e.target.value as any}))} style={inp}>
                  <option value="high">Haute</option><option value="medium">Moyenne</option><option value="low">Faible</option></select><div style={{ fontSize:11, color:"var(--text-3)", marginTop:3 }}>{PRI_HINT[newItem.priority]}</div></div>
              <div><div style={{ fontSize:11.5, color:"var(--text-3)", marginBottom:3 }}>Statut</div>
                <select value={newItem.status} onChange={e=>setNewItem(p=>({...p,status:e.target.value as any}))} style={inp}>
                  <option value="planned">Planifié</option><option value="in-progress">En cours</option><option value="done">Terminé</option></select><div style={{ fontSize:11, color:"var(--text-3)", marginTop:3 }}>{STATUS_HINT[newItem.status]}</div></div>
            </div>
            <div style={{ marginBottom:8 }}>
              <div style={{ fontSize:11.5, color:"var(--text-3)", marginBottom:3 }}>Description</div>
              <textarea value={newItem.description} onChange={e=>setNewItem(p=>({...p,description:e.target.value}))} rows={2} placeholder="Ex. Déplacer l'annuaire interne vers un service cloud pour supprimer le serveur vieillissant et fiabiliser les connexions."
                style={{ ...inp, resize:"vertical" }}/>
            </div>
            <div style={{ display:"flex", gap:8 }}>
              <button onClick={addItem} style={{ padding:"7px 18px", background:"var(--primary)", color:"#fff", border:"none", borderRadius:8, fontSize:12, fontWeight:600, cursor:"pointer" }}>✓ Ajouter</button>
              <button onClick={() => { setShowForm(false); setNewItem(empty()) }} style={{ padding:"7px 14px", background:"transparent", border:"1px solid var(--border)", borderRadius:8, fontSize:12, color:"var(--text-2)", cursor:"pointer" }}>Annuler</button>
            </div>
          </div>
        )}

        {/* Filtres + vue */}
        <div style={{ display:"flex", gap:8, alignItems:"center", flexWrap:"wrap" }}>
          <div style={{ display:"flex", gap:4 }}>
            {["all",...QUARTERS].map(q => (
              <button key={q} onClick={()=>setFilterQ(q)}
                style={{ padding:"5px 12px", borderRadius:20, fontSize:12.5, fontWeight:500, cursor:"pointer", border:"1px solid "+(filterQ===q?"var(--primary)":"var(--border)"), background:filterQ===q?"var(--primary-bg)":"transparent", color:filterQ===q?"var(--primary-light)":"var(--text-3)" }}>
                {q==="all"?"Tous":q}
              </button>
            ))}
          </div>
          <div style={{ display:"flex", gap:4 }}>
            {["all","planned","in-progress","done"].map(s => {
              const cfg = STATUS_CFG[s as keyof typeof STATUS_CFG]
              return (
                <button key={s} onClick={()=>setFilterStatus(s)}
                  style={{ padding:"5px 12px", borderRadius:20, fontSize:12.5, fontWeight:500, cursor:"pointer", border:"1px solid "+(filterStatus===s?(cfg?.color||"var(--primary)"):"var(--border)"), background:filterStatus===s?(cfg?.bg||"var(--primary-bg)"):"transparent", color:filterStatus===s?(cfg?.color||"var(--primary-light)"):"var(--text-3)" }}>
                  {s==="all"?"Tous statuts":<><Emo e={cfg?.emoji ?? ""}/> {cfg?.label}</>}
                </button>
              )
            })}
          </div>
        </div>

        {/* ── Vue Kanban par trimestre ── */}
        {items.length === 0 ? (
          <div style={{ textAlign:"center", padding:"60px 20px" }}>
            <div style={{ fontSize:40, marginBottom:12 }}>🗺️</div>
            <p style={{ color:"var(--text-2)", fontSize:14 }}>Roadmap vide</p>
            <p style={{ color:"var(--text-3)", fontSize:12 }}>Deux façons de démarrer : « Générer avec l'IA » pour obtenir une première roadmap en quelques secondes, ou « Ajouter » pour saisir vos éléments un par un.</p>
          </div>
        ) : (
          <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:14 }}>
            {activeQuarters.filter(q=>byQuarter[q]?.length>0).map(quarter => (
              <div key={quarter} style={{ background:"var(--bg-card)", border:"1px solid var(--border)", borderRadius:12, overflow:"hidden" }}>
                {/* Header trimestre */}
                <div style={{ padding:"10px 14px", borderBottom:"1px solid var(--border)", background:"rgba(47,111,237,0.06)", display:"flex", alignItems:"center", justifyContent:"space-between" }}>
                  <span style={{ fontSize:13, fontWeight:800, color:"var(--primary-light)" }}>{quarter}</span>
                  <span style={{ fontSize:11.5, padding:"1px 8px", borderRadius:8, background:"var(--primary-bg)", color:"var(--primary-light)", fontWeight:600 }}>{byQuarter[quarter].length}</span>
                </div>

                {/* Items */}
                <div style={{ padding:"10px" }}>
                  {byQuarter[quarter].map(item => {
                    const sta = STATUS_CFG[item.status]
                    const pri = PRI_CFG[item.priority]
                    const isEditing = editId === item.id
                    return (
                      <div key={item.id} style={{ background:"var(--bg)", border:"1px solid var(--border)", borderRadius:8, padding:"10px 12px", marginBottom:8 }}>
                        {isEditing ? (
                          <div>
                            <input value={item.title} onChange={e=>setItems(prev=>prev.map(i=>i.id===item.id?{...i,title:e.target.value}:i))}
                              style={{ ...inp, marginBottom:6 }}/>
                            <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:6, marginBottom:6 }}>
                              <select value={item.status} onChange={e=>setItems(prev=>prev.map(i=>i.id===item.id?{...i,status:e.target.value as any}:i))} style={inp}>
                                {Object.entries(STATUS_CFG).map(([k,v])=><option key={k} value={k}>{v.label}</option>)}
                              </select>
                              <select value={item.priority} onChange={e=>setItems(prev=>prev.map(i=>i.id===item.id?{...i,priority:e.target.value as any}:i))} style={inp}>
                                {Object.entries(PRI_CFG).map(([k,v])=><option key={k} value={k}>{v.label}</option>)}
                              </select>
                            </div>
                            <div style={{ display:"flex", gap:4 }}>
                              <button onClick={() => { saveItems(items); setEditId(null) }} style={{ padding:"3px 8px", background:"var(--primary)", color:"#fff", border:"none", borderRadius:5, cursor:"pointer" }}><Check size={11}/></button>
                              <button onClick={() => setEditId(null)} style={{ padding:"3px 8px", background:"transparent", border:"1px solid var(--border)", borderRadius:5, cursor:"pointer", color:"var(--text-3)" }}><X size={11}/></button>
                            </div>
                          </div>
                        ) : (
                          <>
                            <div style={{ display:"flex", alignItems:"flex-start", gap:6, marginBottom:5 }}>
                              <span style={{ fontSize:12, fontWeight:700, color:"var(--text-1)", flex:1, lineHeight:1.3 }}>{item.title}</span>
                              <div style={{ display:"flex", gap:3, flexShrink:0 }}>
                                <button onClick={() => setEditId(item.id)} style={{ padding:"2px 5px", background:"transparent", border:"1px solid var(--border)", borderRadius:4, cursor:"pointer", color:"var(--text-3)" }}><Pencil size={9}/></button>
                                <button onClick={() => saveItems(items.filter(i=>i.id!==item.id))} style={{ padding:"2px 5px", background:"transparent", border:"1px solid rgba(239,68,68,0.3)", borderRadius:4, cursor:"pointer", color:"var(--c-red)" }}><Trash2 size={9}/></button>
                              </div>
                            </div>
                            {item.description && <p style={{ fontSize:11.5, color:"var(--text-3)", margin:"0 0 6px", lineHeight:1.4 }}>{item.description.slice(0,80)}{item.description.length>80?"…":""}</p>}
                            <div style={{ display:"flex", gap:4, flexWrap:"wrap" }}>
                              <span style={{ fontSize:11, padding:"1px 6px", borderRadius:4, background:sta.bg, color:sta.color, fontWeight:600 }}><Emo e={sta.emoji}/> {sta.label}</span>
                              <span style={{ fontSize:11, padding:"1px 6px", borderRadius:4, background:pri.bg, color:pri.color, fontWeight:600 }}>{pri.label}</span>
                              <span style={{ fontSize:11, padding:"1px 6px", borderRadius:4, background:"var(--bg-card)", color:"var(--text-3)", border:"1px solid var(--border)" }}>{item.category}</span>
                            </div>
                          </>
                        )}
                      </div>
                    )
                  })}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </AppLayout>
  )
}
