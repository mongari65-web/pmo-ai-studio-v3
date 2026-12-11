"use client"
import { NavButtons } from "@/components/ui/BackButton"
import { useState, useEffect, useRef, useCallback } from "react"
import { useParams } from "next/navigation"
import AppLayout from "@/components/layout/AppLayout"
import ToolLayout from "@/components/tools/ToolLayout"
import { useProject, useToolData } from "@/hooks/useProject"
import { toast } from "sonner"
import { ZoomIn, ZoomOut, Maximize2, RotateCcw } from "lucide-react"
import { exportSVGasPNG } from "@/lib/exportAll"
import EmojiIcon, { Emo } from "@/components/ui/EmojiIcon"

interface Branch { id: string; label: string; color: string; children: { id: string; label: string }[] }
interface MindMapData { center: string; branches: Branch[] }

// Icône choisie selon le sujet de la branche (mots-clés), sinon icône par défaut
const TOPIC_ICONS: [RegExp, string][] = [
  [/cartograph|inventaire|applicati|patrimoine/, "🗺️"], [/gouvern|comit|pilotage/, "🏛️"],
  [/critic|risque|alerte|menace/, "⚠️"], [/dette|technique|obsol|legacy/, "🔧"],
  [/roadmap|feuille de route|trajectoire/, "🧭"], [/backlog|priorit|wsjf|scoring/, "📋"],
  [/time|classific|matrice/, "🔀"], [/doublon|identific|detect|redond/, "🔍"],
  [/budget|cout|tco|roi|financ|invest/, "💰"], [/planning|jalon|calendrier|delai|echeance/, "📅"],
  [/equipe|ressource|acteur|partie prenante|organisation/, "👥"], [/qualite|test|recette|controle/, "✅"],
  [/migrat|transition|cloud|modernis/, "☁️"], [/securite|conform|rgpd|audit/, "🛡️"],
  [/donnee|data|base de|reporting/, "🗄️"], [/objectif|vision|strateg|cible/, "🎯"],
  [/communic|sensibilis/, "📣"], [/document|livrable|rapport/, "📄"], [/livraison|deploiement|mise en/, "🚀"],
]
const norm = (t: string) => (t ?? "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "")
function topicIcon(label: string, fallback: string) {
  const t = norm(label)
  return TOPIC_ICONS.find(([re]) => re.test(t))?.[1] ?? fallback
}
// Coupe un libellé en lignes (mots entiers) pour qu'il tienne dans une bulle
function wrapLabel(text: string, maxChars: number, maxLines: number): string[] {
  const words = (text ?? "").split(/\s+/).filter(Boolean)
  const lines: string[] = []; let cur = ""
  for (let w of words) {
    while (w.length > maxChars) { if (cur) { lines.push(cur); cur = "" } lines.push(w.slice(0, maxChars - 1) + "-"); w = w.slice(maxChars - 1) }
    if ((cur + " " + w).trim().length <= maxChars) cur = (cur + " " + w).trim()
    else { lines.push(cur); cur = w }
  }
  if (cur) lines.push(cur)
  if (lines.length > maxLines) { const k = lines.slice(0, maxLines); k[maxLines - 1] = k[maxLines - 1].replace(/.{0,1}$/, "…"); return k }
  return lines
}

const EMOJIS = ["🎯","📅","💰","⚠️","👥","📡","✅","🏁","🔧","💡","📊","🔬"]

function MindMapSVG({ data, svgRef }: { data: MindMapData; svgRef: React.RefObject<SVGSVGElement> }) {
  const [hovered, setHovered] = useState<string | null>(null)
  const [transform, setTransform] = useState({ x: 0, y: 0, scale: 1 })
  const [dragging, setDragging] = useState(false)
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 })
  const containerRef = useRef<HTMLDivElement>(null)

  const cx = 580; const cy = 460
  const branchR = 215; const childR = 400
  const n = data.branches?.length ?? 0

  // Wheel zoom
  const onWheel = useCallback((e: WheelEvent) => {
    e.preventDefault()
    const delta = e.deltaY > 0 ? 0.9 : 1.1
    setTransform(t => ({ ...t, scale: Math.min(3, Math.max(0.3, t.scale * delta)) }))
  }, [])

  useEffect(() => {
    const el = containerRef.current
    if (el) { el.addEventListener("wheel", onWheel, { passive: false }); return () => el.removeEventListener("wheel", onWheel) }
  }, [onWheel])

  const onMouseDown = (e: React.MouseEvent) => {
    if (e.button !== 0) return
    setDragging(true)
    setDragStart({ x: e.clientX - transform.x, y: e.clientY - transform.y })
  }
  const onMouseMove = (e: React.MouseEvent) => {
    if (!dragging) return
    setTransform(t => ({ ...t, x: e.clientX - dragStart.x, y: e.clientY - dragStart.y }))
  }
  const onMouseUp = () => setDragging(false)

  const zoom = (d: number) => setTransform(t => ({ ...t, scale: Math.min(3, Math.max(0.3, t.scale * d)) }))
  const reset = () => setTransform({ x: 0, y: 0, scale: 1 })
  const fit = () => { reset() }

  return (
    <div style={{border:"1px solid var(--border)", borderRadius:14, height:"max(620px, calc(100vh - 320px))", position:"relative", overflow:"hidden", background:"var(--bg)"}}>
      {/* Controls */}
      <div style={{position:"absolute",top:12,right:12,zIndex:10,display:"flex",gap:6}}>
        <button onClick={() => zoom(1.2)} style={{display:"flex",alignItems:"center",justifyContent:"center",width:30,height:30,background:"var(--bg-card)",color:"var(--text-2)",border:"1px solid var(--border)",borderRadius:8,cursor:"pointer"}} title="Zoom +">
          <ZoomIn size={14}/>
        </button>
        <button onClick={() => zoom(0.8)} style={{display:"flex",alignItems:"center",justifyContent:"center",width:30,height:30,background:"var(--bg-card)",color:"var(--text-2)",border:"1px solid var(--border)",borderRadius:8,cursor:"pointer"}} title="Zoom -">
          <ZoomOut size={14}/>
        </button>
        <button onClick={fit} style={{display:"flex",alignItems:"center",justifyContent:"center",width:30,height:30,background:"var(--bg-card)",color:"var(--text-2)",border:"1px solid var(--border)",borderRadius:8,cursor:"pointer"}} title="Ajuster">
          <Maximize2 size={14}/>
        </button>
        <button onClick={reset} style={{display:"flex",alignItems:"center",justifyContent:"center",width:30,height:30,background:"var(--bg-card)",color:"var(--text-2)",border:"1px solid var(--border)",borderRadius:8,cursor:"pointer"}} title="Réinitialiser">
          <RotateCcw size={14}/>
        </button>
      </div>

      {/* Zoom level */}
      <div style={{position:"absolute",top:12,left:12,zIndex:10}}>
        <span style={{background:"var(--bg-card)",border:"1px solid var(--border)",borderRadius:8,padding:"5px 10px",fontSize:13.5,color:"var(--text-3)",fontFamily:"var(--font-mono)"}}>
          {Math.round(transform.scale * 100)}% · Molette pour zoomer · Clic+glisser pour déplacer
        </span>
      </div>

      <div ref={containerRef} style={{ width: "100%", height: "100%", cursor: dragging ? "grabbing" : "grab" }}
        onMouseDown={onMouseDown} onMouseMove={onMouseMove} onMouseUp={onMouseUp} onMouseLeave={onMouseUp}>
        <svg ref={svgRef} viewBox="0 0 1160 920" width="100%" height="100%"
          style={{ transform: `translate(${transform.x}px, ${transform.y}px) scale(${transform.scale})`, transformOrigin: "center", transition: dragging ? "none" : "transform 0.1s" }}>

          {/* Background */}
          <defs>
            <pattern id="mmgrid" width="50" height="50" patternUnits="userSpaceOnUse">
              <path d="M 50 0 L 0 0 0 50" fill="none" stroke="var(--border)" strokeWidth="0.5"/>
            </pattern>
            <radialGradient id="centerGrad" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="var(--bg-card2)"/>
              <stop offset="100%" stopColor="var(--bg-card)"/>
            </radialGradient>
          </defs>
          <rect width="1160" height="920" fill="url(#mmgrid)" opacity="0.6"/>

          {/* Branches */}
          {data.branches?.map((branch, i) => {
            const angle = (i / n) * 2 * Math.PI - Math.PI / 2
            const bx = cx + branchR * Math.cos(angle)
            const by = cy + branchR * Math.sin(angle)
            const isH = hovered === branch.id
            const nc = branch.children?.length ?? 0
            const emoji = topicIcon(branch.label, EMOJIS[i % EMOJIS.length])

            return (
              <g key={branch.id}>
                {/* Main line */}
                <line x1={cx} y1={cy} x2={bx} y2={by}
                  stroke={branch.color} strokeWidth={isH ? 3 : 2} strokeOpacity={isH ? 1 : 0.6}
                  style={{ transition: "all 0.2s" }}/>

                {/* Children */}
                {branch.children?.map((child, j) => {
                  const spread = Math.min(0.4, (0.8 * 2 * Math.PI / Math.max(n, 1)) / Math.max(nc, 1))
                  const ca = angle + (j - (nc - 1) / 2) * spread
                  const chx = cx + childR * Math.cos(ca)
                  const chy = cy + childR * Math.sin(ca)
                  return (
                    <g key={child.id}>
                      <line x1={bx} y1={by} x2={chx} y2={chy}
                        stroke={branch.color} strokeWidth={1} strokeOpacity={0.35} strokeDasharray="4 3"/>
                      {(() => {
                        const rr = Math.max(26, Math.min(40, childR * spread / 2 - 3))
                        const lines = wrapLabel(child.label, rr > 34 ? 13 : 10, 3)
                        const lh = 11
                        return (
                          <>
                            <circle cx={chx} cy={chy} r={rr} fill="var(--bg-card)" stroke={branch.color} strokeWidth={1.2} strokeOpacity={0.7}/>
                            <text x={chx} y={chy - ((lines.length - 1) * lh) / 2} textAnchor="middle" dominantBaseline="middle"
                              fill="var(--text-1)" fontSize="9" fontWeight="500">
                              <title>{child.label}</title>
                              {lines.map((ln, k) => <tspan key={k} x={chx} dy={k === 0 ? 0 : lh}>{ln}</tspan>)}
                            </text>
                          </>
                        )
                      })()}
                    </g>
                  )
                })}

                {/* Branch circle */}
                <g onMouseEnter={() => setHovered(branch.id)} onMouseLeave={() => setHovered(null)}
                   style={{ cursor: "pointer" }}>
                  <circle cx={bx} cy={by} r={isH ? 54 : 50}
                    fill={branch.color + "1a"} stroke={branch.color} strokeWidth={isH ? 2.5 : 1.5}
                    style={{ transition: "all 0.2s", filter: isH ? `drop-shadow(0 0 8px ${branch.color}88)` : "none" }}/>
                  <text x={bx} y={by - 16} textAnchor="middle" fontSize="20" dominantBaseline="middle">{emoji}</text>
                  <text x={bx} y={by + 6} textAnchor="middle" fill="var(--text-1)" fontSize="10" fontWeight="700">
                    <title>{branch.label}</title>
                    {wrapLabel(branch.label, 13, 2).map((ln, k) => <tspan key={k} x={bx} dy={k === 0 ? 0 : 12}>{ln}</tspan>)}
                  </text>
                </g>
              </g>
            )
          })}

          {/* Center */}
          <circle cx={cx} cy={cy} r={75} fill="url(#centerGrad)" stroke="var(--primary)" strokeWidth={2}/>
          <circle cx={cx} cy={cy} r={68} fill="none" stroke="var(--primary)" strokeWidth={1} strokeOpacity={0.3}/>
          <text x={cx} y={cy - 18} textAnchor="middle" fill="var(--primary-t, var(--primary-light))" fontSize="12" fontWeight="700">
            <title>{data.center}</title>
            {wrapLabel(data.center, 20, 2).map((ln, k) => <tspan key={k} x={cx} dy={k === 0 ? 0 : 14}>{ln}</tspan>)}
          </text>
          <text x={cx} y={cy + 20} textAnchor="middle" fill="var(--text-2)" fontSize="9">Mind Map</text>
          <text x={cx} y={cy + 34} textAnchor="middle" fill="var(--text-3)" fontSize="8">PMO AI Studio</text>
        </svg>
      </div>
    </div>
  )
}

export default function MindMapPage() {
  const { id } = useParams<{ id: string }>()
  const { project } = useProject(id)
  const { data, history, loading, setLoading, save, loadHistory, deleteHistory } = useToolData(id, "mindmap")
  const [mmData, setMmData] = useState<MindMapData | null>(null)
  const svgRef = useRef<SVGSVGElement>(null)

  useEffect(() => {
    if (data?.center || data?.branches) setMmData(data as MindMapData)
  }, [data])

  const generate = async () => {
    if (!project) return
    setLoading(true); toast.info("Génération Mind Map...")
    try {
      const res = await fetch("/api/generate", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ tool: "mindmap", projectName: project.name, projectDescription: project.description })
      })
      const json = await res.json()
      if (json.error) throw new Error(json.error)
      setMmData(json.data); await save(json.data)
      toast.success("Mind Map généré")
    } catch (e: any) { toast.error(e.message) }
    finally { setLoading(false) }
  }

  return (
    <AppLayout>
      <ToolLayout title="Mind Map" icon="🧠" subtitle="// VISUALISATION"
        history={history}
        onLoadHistory={(e) => { loadHistory(e); if (e.data?.center || e.data?.branches) setMmData(e.data) }}
        onGenerate={generate} generateLabel="Générer Mind Map" generating={loading}
        projectName={project?.name}
        svgRef={svgRef as any}
        jsonData={mmData}
        exportFilename={`MindMap_${project?.name ?? ""}`}>

        {!mmData && !loading && (
          <div style={{border:"1px solid var(--border)"}}>
            <div className="text-5xl mb-3"><EmojiIcon emoji="🧠" size={56}/></div>
            <p className="font-semibold text-foreground mb-1">Aucun Mind Map</p>
            <p className="text-sm text-muted-foreground">Cliquez sur "Générer Mind Map"</p>
          </div>
        )}

        {loading && (
          <div style={{border:"1px solid var(--border)"}}>
            <div className="text-5xl mb-3 animate-pulse"><EmojiIcon emoji="🧠" size={56}/></div>
            <p>Génération du Mind Map...</p>
          </div>
        )}

        {mmData && !loading && (
          <div style={{display:"flex",flexDirection:"column",gap:12}}>
            <div style={{display:"flex"}}>
              {mmData.branches?.map(b => (
                <div key={b.id} style={{display:"inline-flex", padding:"4px 12px", borderRadius:20, margin:4, border:`1px solid ${b.color}44`, background:b.color+"11", color:b.color, fontSize:13, fontWeight:500}}>
                  {b.label}
                </div>
              ))}
              <button onClick={() => { if (svgRef.current) exportSVGasPNG(svgRef.current as any, `MindMap_${project?.name ?? "projet"}`) }}
                style={{display:"flex",alignItems:"center",gap:6,padding:"6px 12px",background:"var(--bg-card)",color:"var(--text-2)",border:"1px solid var(--border)",borderRadius:8,fontSize:13,fontWeight:600,cursor:"pointer"}}>
                <Emo e="📸"/> Export PNG
              </button>
            </div>
            <MindMapSVG data={mmData} svgRef={svgRef as any}/>
          </div>
        )}
      </ToolLayout>
    </AppLayout>
  )
}
