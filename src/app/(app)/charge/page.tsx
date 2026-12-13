"use client"
import { useState, useEffect, useMemo, useCallback } from "react"
import Link from "next/link"
import AppLayout from "@/components/layout/AppLayout"
import { createClient } from "@/lib/supabase/client"
import { toast } from "sonner"
import {
  ResponsiveContainer, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ReferenceLine,
} from "recharts"
import { ChevronLeft, ChevronRight, ChevronDown, ChevronUp, AlertTriangle, ArrowRight } from "lucide-react"
import {
  Member, Absence, Assignment, LEVEL_STYLE, LINE_COLORS,
  addDays, mondayOf, todayIso, shortDate, isHoliday, weekDays,
  weekCapacity, weekAssigned, loadLevel, fmtDays, occupancyPct, availability,
} from "@/lib/equipe"

type Tab = "synthese" | "personnes" | "projets" | "libres"
const TABS: { key: Tab; label: string }[] = [
  { key: "synthese", label: "Synthèse" },
  { key: "personnes", label: "Par personne" },
  { key: "projets", label: "Par projet" },
  { key: "libres", label: "Qui est libre ?" },
]
const WEEKS = 12
type Proj = { id: string; name: string; status: string }

const card: React.CSSProperties = { background: "var(--bg-card)", border: "1px solid var(--border)", borderRadius: 12, padding: 16 }
const btnGhost: React.CSSProperties = {
  display: "inline-flex", alignItems: "center", gap: 6, padding: "9px 14px", background: "transparent", color: "var(--text-2)",
  border: "1px solid var(--border)", borderRadius: 8, fontSize: 14, cursor: "pointer", fontFamily: "inherit",
}
const iconBtn: React.CSSProperties = {
  padding: "6px 9px", background: "transparent", border: "1px solid var(--border)", borderRadius: 7,
  cursor: "pointer", color: "var(--text-3)", display: "inline-flex",
}
const tip = { background: "var(--bg-card)", border: "1px solid var(--border)", borderRadius: 8 }
const axis = { fill: "var(--text-3)", fontSize: 11 }

export default function ChargePortefeuillePage() {
  const supabase = useMemo(() => createClient(), [])
  const [members, setMembers] = useState<Member[]>([])
  const [absences, setAbsences] = useState<Absence[]>([])
  const [allAssignments, setAllAssignments] = useState<Assignment[]>([])
  const [projects, setProjects] = useState<Proj[]>([])
  const [loading, setLoading] = useState(true)
  const [missingTables, setMissingTables] = useState(false)

  const [tab, setTab] = useState<Tab>("synthese")
  const [from, setFrom] = useState(() => mondayOf(todayIso()))
  const [hidden, setHidden] = useState<string[]>([])
  const [open, setOpen] = useState<string[]>([])
  const [qStart, setQStart] = useState(() => addDays(mondayOf(todayIso()), 7))
  const [qEnd, setQEnd] = useState(() => addDays(mondayOf(todayIso()), 7 + 27))
  const [qDays, setQDays] = useState(3)
  const [qSkill, setQSkill] = useState("")

  const load = useCallback(async () => {
    const [m, a, s, p] = await Promise.all([
      supabase.from("team_members").select("*").order("name"),
      supabase.from("team_absences").select("*"),
      supabase.from("team_assignments").select("*").order("start_date"),
      supabase.from("projects").select("id,name,status"),
    ])
    const err = m.error || a.error || s.error
    if (err) {
      if (err.code === "42P01" || /does not exist|schema cache/i.test(err.message)) setMissingTables(true)
      else toast.error("Chargement impossible : " + err.message)
      setLoading(false)
      return
    }
    type Row = Record<string, unknown>
    setMembers(((m.data ?? []) as Row[]).map(x => ({ ...x, days_per_week: Number(x.days_per_week), daily_rate: x.daily_rate == null ? null : Number(x.daily_rate), skills: (x.skills as string[] | null) ?? [] }) as Member))
    setAbsences((a.data ?? []) as Absence[])
    setAllAssignments(((s.data ?? []) as Row[]).map(x => ({ ...x, days_per_week: Number(x.days_per_week) }) as Assignment))
    setProjects(((p.data ?? []) as Proj[]).sort((x, y) => x.name.localeCompare(y.name, "fr")))
    setLoading(false)
  }, [supabase])

  useEffect(() => { const t = setTimeout(load, 0); return () => clearTimeout(t) }, [load])

  const activeProjects = useMemo(() => projects.filter(p => p.status === "active"), [projects])
  const shownIds = useMemo(() => new Set(activeProjects.filter(p => !hidden.includes(p.id)).map(p => p.id)), [activeProjects, hidden])
  const assignments = useMemo(() => allAssignments.filter(a => shownIds.has(a.project_id)), [allAssignments, shownIds])
  const projName = useMemo(() => Object.fromEntries(projects.map(p => [p.id, p.name])), [projects])

  const weeks = useMemo(() => Array.from({ length: WEEKS }, (_, i) => addDays(from, i * 7)), [from])

  const plan = useMemo(() => {
    const rows = members.map(m => {
      const mine = assignments.filter(a => a.member_id === m.id)
      const cells = weeks.map(w => {
        const total = weekAssigned(mine, w)
        const cap = weekCapacity(m, absences, w)
        const byProj: Record<string, number> = {}
        shownIds.forEach(pid => { const d = weekAssigned(mine.filter(a => a.project_id === pid), w); if (d > 0.001) byProj[pid] = d })
        return { w, total, cap, level: loadLevel(total, cap), byProj }
      })
      return { m, cells }
    })
    const over: { name: string; w: string; total: number; cap: number }[] = []
    rows.forEach(r => r.cells.forEach(c => { if (c.level === "over") over.push({ name: r.m.name, w: c.w, total: c.total, cap: c.cap }) }))
    return { rows, over }
  }, [members, assignments, absences, weeks, shownIds])

  const stats = useMemo(() => {
    let totalAssigned = 0, totalCap = 0, free = 0, cost = 0
    const byWeek = weeks.map((w, i) => {
      let total = 0, cap = 0
      plan.rows.forEach(r => { const c = r.cells[i]; total += c.total; cap += c.cap; free += Math.max(0, c.cap - c.total); cost += c.total * (r.m.daily_rate ?? 0) })
      totalAssigned += total; totalCap += cap
      return { name: shortDate(w), "Charge": Number(total.toFixed(2)), "Capacité": Number(cap.toFixed(2)) }
    })
    const names = plan.rows.map(r => r.m.name)
    const occByWeek = weeks.map((w, i) => {
      const row: Record<string, string | number> = { name: shortDate(w) }
      plan.rows.forEach(r => { row[r.m.name] = occupancyPct(r.cells[i].total, r.cells[i].cap) })
      return row
    })
    const topProjects = activeProjects.filter(p => shownIds.has(p.id)).map(p => {
      const list = assignments.filter(a => a.project_id === p.id)
      return { pid: p.id, name: p.name, jours: weeks.reduce((x, w) => x + weekAssigned(list, w), 0) }
    }).filter(x => x.jours > 0.05).sort((x, y) => y.jours - x.jours).slice(0, 6)
    const projByWeek = weeks.map(w => {
      const row: Record<string, string | number> = { name: shortDate(w) }
      topProjects.forEach(t => { row[t.name] = Number(weekAssigned(assignments.filter(a => a.project_id === t.pid), w).toFixed(2)) })
      return row
    })
    const overPeople = new Set(plan.over.map(o => o.name)).size
    return { byWeek, names, occByWeek, topProjects, projByWeek, totalAssigned, totalCap, free, cost, overPeople,
             taux: totalCap > 0.001 ? Math.round((totalAssigned / totalCap) * 100) : 0 }
  }, [weeks, plan, activeProjects, shownIds, assignments])

  const projectRows = useMemo(() => activeProjects.filter(p => shownIds.has(p.id)).map(p => {
    const list = assignments.filter(a => a.project_id === p.id)
    const cells = weeks.map(w => weekAssigned(list, w))
    const people = new Set(list.map(a => a.member_id)).size
    return { p, cells, people, total: cells.reduce((x, y) => x + y, 0) }
  }), [activeProjects, shownIds, assignments, weeks])

  const libres = useMemo(() => {
    if (!qStart || !qEnd || qEnd < qStart) return []
    const needle = qSkill.trim().toLowerCase()
    return members
      .filter(m => !needle || (m.role ?? "").toLowerCase().includes(needle) || m.skills.some(k => k.toLowerCase().includes(needle)))
      .map(m => ({ m, ...availability(m, absences, assignments, qStart, qEnd) }))
      .map(x => ({ ...x, fits: x.minFree + 0.001 >= qDays }))
      .sort((a, b) => Number(b.fits) - Number(a.fits) || b.minFree - a.minFree || b.avgFree - a.avgFree)
  }, [members, absences, assignments, qStart, qEnd, qDays, qSkill])

  const empty = !loading && !missingTables && members.length === 0
  const ready = !loading && !missingTables && !empty

  const toggleHidden = (id: string) => setHidden(h => h.includes(id) ? h.filter(x => x !== id) : [...h, id])
  const toggleOpen = (id: string) => setOpen(o => o.includes(id) ? o.filter(x => x !== id) : [...o, id])

  return (
    <AppLayout>
      <div style={{ padding: "20px 28px 40px", maxWidth: 1200 }}>
        <div style={{ fontSize: 12, letterSpacing: 2, color: "var(--text-3)", marginBottom: 6 }}>{"// CHARGE PORTEFEUILLE"}</div>
        <h1 style={{ fontSize: 26, fontWeight: 700, color: "var(--text-1)", margin: "0 0 4px" }}>Charge de l&apos;équipe, tous projets</h1>
        <p style={{ fontSize: 14, color: "var(--text-3)", margin: "0 0 18px" }}>
          Vue consolidée des {activeProjects.length} projet(s) actif(s) : qui est chargé, où, et quand. Les affectations se saisissent dans l&apos;outil « Équipe et charge » de chaque projet.
        </p>

        {missingTables && (
          <div style={{ ...card, borderColor: "#d97706", marginBottom: 16 }}>
            <b style={{ color: "var(--text-1)" }}>Base de données à préparer</b>
            <p style={{ fontSize: 14, color: "var(--text-2)", margin: "6px 0 0" }}>Lance le fichier <code>010_equipe_charge.sql</code> dans Supabase, puis recharge cette page.</p>
          </div>
        )}

        {loading && <p style={{ color: "var(--text-3)" }}>Chargement…</p>}

        {empty && (
          <div style={{ ...card, textAlign: "center", padding: 28 }}>
            <p style={{ color: "var(--text-1)", fontWeight: 600, margin: "0 0 6px" }}>Aucune personne dans l&apos;équipe pour le moment</p>
            <p style={{ color: "var(--text-3)", fontSize: 14, margin: "0 0 14px" }}>Ouvre un projet, puis l&apos;outil « Équipe et charge », pour ajouter des personnes et les affecter.</p>
            <Link href="/projects" style={{ ...btnGhost, textDecoration: "none" }}>Mes projets <ArrowRight size={15} /></Link>
          </div>
        )}

        {ready && (
          <>
            <div style={{ display: "flex", gap: 6, overflowX: "auto", marginBottom: 14, paddingBottom: 2 }}>
              {TABS.map(t => (
                <button key={t.key} onClick={() => setTab(t.key)} style={{
                  flexShrink: 0, whiteSpace: "nowrap", padding: "8px 16px", borderRadius: 20, fontSize: 14, fontWeight: 600, cursor: "pointer", fontFamily: "inherit",
                  border: "1px solid " + (tab === t.key ? "var(--primary)" : "var(--border)"),
                  background: tab === t.key ? "var(--primary-bg)" : "transparent",
                  color: tab === t.key ? "var(--primary-light)" : "var(--text-2)",
                }}>{t.label}</button>
              ))}
            </div>

            <div style={{ display: "flex", flexWrap: "wrap", gap: 8, alignItems: "center", marginBottom: 12 }}>
              <button style={iconBtn} onClick={() => setFrom(addDays(from, -28))} aria-label="Semaines précédentes"><ChevronLeft size={16} /></button>
              <button style={btnGhost} onClick={() => setFrom(mondayOf(todayIso()))}>Aujourd&apos;hui</button>
              <button style={iconBtn} onClick={() => setFrom(addDays(from, 28))} aria-label="Semaines suivantes"><ChevronRight size={16} /></button>
              <span style={{ fontSize: 13, color: "var(--text-3)" }}>{shortDate(weeks[0])} au {shortDate(addDays(weeks[WEEKS - 1], 4))}</span>
            </div>

            {activeProjects.length > 1 && (
              <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginBottom: 14 }}>
                {activeProjects.map(p => {
                  const on = shownIds.has(p.id)
                  return (
                    <button key={p.id} onClick={() => toggleHidden(p.id)} style={{
                      padding: "5px 11px", borderRadius: 16, fontSize: 12.5, cursor: "pointer", fontFamily: "inherit",
                      border: "1px solid " + (on ? "var(--primary)" : "var(--border)"),
                      background: on ? "var(--primary-bg)" : "transparent", color: on ? "var(--primary-light)" : "var(--text-3)",
                      textDecoration: on ? "none" : "line-through",
                    }}>{p.name}</button>
                  )
                })}
              </div>
            )}

            {plan.over.length > 0 ? (
              <div style={{ ...card, borderColor: "#dc2626", marginBottom: 14, padding: 12 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 8, color: "#dc2626", fontWeight: 700, fontSize: 14 }}>
                  <AlertTriangle size={16} /> {plan.over.length} semaine(s) en surcharge, {stats.overPeople} personne(s) concernée(s)
                </div>
                <ul style={{ margin: "8px 0 0", paddingLeft: 18, fontSize: 13.5, color: "var(--text-2)" }}>
                  {plan.over.slice(0, 5).map((o, i) => (
                    <li key={i}>{o.name}, semaine du {shortDate(o.w)} : {fmtDays(o.total)} j pour {fmtDays(o.cap)} j disponibles</li>
                  ))}
                  {plan.over.length > 5 && <li>… et {plan.over.length - 5} autre(s)</li>}
                </ul>
              </div>
            ) : (
              <p style={{ fontSize: 13.5, color: "#1f9d6b", margin: "0 0 14px" }}>Aucune surcharge sur la période affichée.</p>
            )}

            {/* ---------- SYNTHÈSE ---------- */}
            {tab === "synthese" && (
              <div>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: 12, marginBottom: 16 }}>
                  {[
                    { l: "Taux d'occupation", v: `${stats.taux} %`, c: stats.taux > 100 ? "#dc2626" : stats.taux >= 90 ? "#d97706" : "#1f9d6b" },
                    { l: "Personnes en surcharge", v: String(stats.overPeople), c: stats.overPeople ? "#dc2626" : "#1f9d6b" },
                    { l: "Jours libres à affecter", v: fmtDays(stats.free), c: "var(--primary-light)" },
                    { l: "Jours affectés", v: `${fmtDays(stats.totalAssigned)} / ${fmtDays(stats.totalCap)}`, c: "var(--text-1)" },
                    { l: "Projets mobilisant l'équipe", v: String(projectRows.filter(r => r.total > 0.05).length), c: "var(--text-1)" },
                    { l: "Coût prévisionnel", v: stats.cost > 0 ? `${Math.round(stats.cost).toLocaleString("fr-FR")} €` : "—", c: "var(--text-1)" },
                  ].map(k => (
                    <div key={k.l} style={{ ...card, padding: 14, textAlign: "center" }}>
                      <div style={{ fontSize: 22, fontWeight: 700, color: k.c }}>{k.v}</div>
                      <div style={{ fontSize: 12.5, color: "var(--text-3)", marginTop: 4 }}>{k.l}</div>
                    </div>
                  ))}
                </div>

                <div style={{ ...card, padding: "14px 6px 8px", marginBottom: 16 }}>
                  <div style={{ fontWeight: 700, color: "var(--text-1)", fontSize: 14, margin: "0 10px 2px" }}>Charge totale et capacité de l&apos;équipe</div>
                  <div style={{ fontSize: 12.5, color: "var(--text-3)", margin: "0 10px 8px" }}>Quand la charge passe au-dessus de la capacité (rouge), l&apos;équipe ne peut pas tout tenir.</div>
                  <ResponsiveContainer width="100%" height={280}>
                    <LineChart data={stats.byWeek} margin={{ top: 8, right: 16, left: 0, bottom: 0 }}>
                      <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                      <XAxis dataKey="name" tick={axis} />
                      <YAxis width={34} tick={axis} />
                      <Tooltip contentStyle={tip} formatter={(v) => `${fmtDays(Number(v))} j`} />
                      <Legend wrapperStyle={{ fontSize: 12 }} />
                      <Line type="monotone" dataKey="Charge" stroke="#5B9BFF" strokeWidth={2.8} dot={{ r: 3 }} />
                      <Line type="monotone" dataKey="Capacité" stroke="#dc2626" strokeWidth={2.5} strokeDasharray="6 4" dot={false} />
                    </LineChart>
                  </ResponsiveContainer>
                </div>

                <div style={{ ...card, padding: "14px 6px 8px", marginBottom: 16 }}>
                  <div style={{ fontWeight: 700, color: "var(--text-1)", fontSize: 14, margin: "0 10px 2px" }}>Taux d&apos;occupation par personne</div>
                  <div style={{ fontSize: 12.5, color: "var(--text-3)", margin: "0 10px 8px" }}>Une courbe par personne. Au-dessus de la ligne rouge (100 %), c&apos;est une surcharge.</div>
                  <ResponsiveContainer width="100%" height={300}>
                    <LineChart data={stats.occByWeek} margin={{ top: 8, right: 16, left: 0, bottom: 0 }}>
                      <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                      <XAxis dataKey="name" tick={axis} />
                      <YAxis width={40} domain={[0, (max: number) => Math.max(120, max)]} tickFormatter={v => `${v}%`} tick={axis} />
                      <Tooltip contentStyle={tip} formatter={(v) => `${v} %`} />
                      <Legend wrapperStyle={{ fontSize: 12 }} />
                      <ReferenceLine y={100} stroke="#dc2626" strokeDasharray="4 3" />
                      {stats.names.map((n, i) => <Line key={n} type="monotone" dataKey={n} stroke={LINE_COLORS[i % LINE_COLORS.length]} strokeWidth={2.2} dot={{ r: 2.5 }} />)}
                    </LineChart>
                  </ResponsiveContainer>
                </div>

                <div style={{ ...card, padding: "14px 6px 8px" }}>
                  <div style={{ fontWeight: 700, color: "var(--text-1)", fontSize: 14, margin: "0 10px 2px" }}>Jours affectés par projet et par semaine</div>
                  <div style={{ fontSize: 12.5, color: "var(--text-3)", margin: "0 10px 8px" }}>Les 6 projets qui mobilisent le plus l&apos;équipe sur la période.</div>
                  {stats.topProjects.length === 0 ? (
                    <p style={{ margin: "0 10px 10px", color: "var(--text-3)", fontSize: 14 }}>Aucune affectation sur la période.</p>
                  ) : (
                    <ResponsiveContainer width="100%" height={280}>
                      <LineChart data={stats.projByWeek} margin={{ top: 8, right: 16, left: 0, bottom: 0 }}>
                        <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                        <XAxis dataKey="name" tick={axis} />
                        <YAxis width={34} tick={axis} />
                        <Tooltip contentStyle={tip} formatter={(v) => `${fmtDays(Number(v))} j`} />
                        <Legend wrapperStyle={{ fontSize: 12 }} />
                        {stats.topProjects.map((t, i) => <Line key={t.pid} type="monotone" dataKey={t.name} stroke={LINE_COLORS[i % LINE_COLORS.length]} strokeWidth={2.2} dot={{ r: 2.5 }} />)}
                      </LineChart>
                    </ResponsiveContainer>
                  )}
                </div>
              </div>
            )}

            {/* ---------- PAR PERSONNE ---------- */}
            {tab === "personnes" && (
              <div>
                <div style={{ overflowX: "auto", border: "1px solid var(--border)", borderRadius: 12, background: "var(--bg-card)" }}>
                  <table className="plan-table" style={{ borderCollapse: "collapse", fontSize: 13, minWidth: "100%" }}>
                    <thead>
                      <tr>
                        <th style={{ padding: "8px 10px", textAlign: "left", fontSize: 12, color: "var(--text-3)", minWidth: 130, borderBottom: "2px solid var(--border)" }}>PERSONNE</th>
                        {weeks.map(w => {
                          const hol = weekDays(w).filter(isHoliday).length
                          return (
                            <th key={w} style={{ padding: "8px 4px", fontSize: 12, color: "var(--text-3)", minWidth: 52, textAlign: "center", borderBottom: "2px solid var(--border)", whiteSpace: "nowrap" }}>
                              {shortDate(w)}{hol > 0 && <div style={{ fontSize: 10, color: "#d97706" }}>férié</div>}
                            </th>
                          )
                        })}
                      </tr>
                    </thead>
                    <tbody>
                      {plan.rows.map(r => {
                        const isOpen = open.includes(r.m.id)
                        const pids = Array.from(new Set(r.cells.flatMap(c => Object.keys(c.byProj))))
                        return (
                          <PersonRows key={r.m.id}>
                            <tr style={{ borderBottom: "1px solid var(--border)", cursor: pids.length ? "pointer" : "default" }} onClick={() => pids.length && toggleOpen(r.m.id)}>
                              <td style={{ padding: "8px 10px", fontWeight: 600, color: "var(--text-1)", whiteSpace: "nowrap" }}>
                                <span style={{ display: "inline-flex", alignItems: "center", gap: 4 }}>
                                  {pids.length > 0 && (isOpen ? <ChevronUp size={13} /> : <ChevronDown size={13} />)}{r.m.name}
                                </span>
                                <div style={{ fontWeight: 400, fontSize: 11.5, color: "var(--text-3)" }}>{fmtDays(r.m.days_per_week)} j/sem · {pids.length} projet(s)</div>
                              </td>
                              {r.cells.map(c => {
                                const st = LEVEL_STYLE[c.level]
                                return (
                                  <td key={c.w} title={`Affecté ${fmtDays(c.total)} j · capacité ${fmtDays(c.cap)} j`}
                                    style={{ padding: "6px 2px", textAlign: "center", background: st.bg, color: st.color, fontWeight: 600 }}>
                                    {c.total > 0.001 ? fmtDays(c.total) : "·"}
                                    <div style={{ fontSize: 10.5, fontWeight: 400, color: "var(--text-3)" }}>/{fmtDays(c.cap)}</div>
                                  </td>
                                )
                              })}
                            </tr>
                            {isOpen && pids.map(pid => (
                              <tr key={pid} style={{ borderBottom: "1px solid var(--border)" }}>
                                <td style={{ padding: "5px 10px 5px 28px", fontSize: 12.5, color: "var(--text-2)", whiteSpace: "nowrap" }}>{projName[pid] ?? "Projet"}</td>
                                {r.cells.map(c => (
                                  <td key={c.w} style={{ textAlign: "center", fontSize: 12.5, color: "var(--text-2)" }}>{c.byProj[pid] ? fmtDays(c.byProj[pid]) : "·"}</td>
                                ))}
                              </tr>
                            ))}
                          </PersonRows>
                        )
                      })}
                      <tr>
                        <td style={{ padding: "8px 10px", fontWeight: 700, color: "var(--text-1)" }}>Total équipe</td>
                        {weeks.map((w, i) => {
                          const t = plan.rows.reduce((s, r) => s + r.cells[i].total, 0)
                          return <td key={w} style={{ textAlign: "center", fontWeight: 700, color: "var(--text-1)", padding: "8px 2px" }}>{t > 0.001 ? fmtDays(t) : "·"}</td>
                        })}
                      </tr>
                    </tbody>
                  </table>
                </div>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 12, marginTop: 10, fontSize: 12.5, color: "var(--text-3)" }}>
                  {(["ok", "warn", "over"] as const).map(k => (
                    <span key={k} style={{ display: "inline-flex", alignItems: "center", gap: 5 }}>
                      <span style={{ width: 12, height: 12, borderRadius: 3, background: LEVEL_STYLE[k].bg, border: "1px solid " + LEVEL_STYLE[k].color }} />{LEVEL_STYLE[k].label}
                    </span>
                  ))}
                  <span>Touche une personne pour voir sa charge projet par projet.</span>
                </div>
              </div>
            )}

            {/* ---------- QUI EST LIBRE ---------- */}
            {tab === "libres" && (
              <div>
                <div style={{ ...card, display: "flex", flexWrap: "wrap", gap: 12, alignItems: "flex-end", marginBottom: 14 }}>
                  <label style={{ fontSize: 13, color: "var(--text-3)", display: "grid", gap: 4 }}>Du
                    <input type="date" value={qStart} onChange={e => setQStart(e.target.value)} style={{ padding: "7px 9px", border: "1px solid var(--border)", borderRadius: 7, background: "var(--bg)", color: "var(--text-1)", fontFamily: "inherit" }} />
                  </label>
                  <label style={{ fontSize: 13, color: "var(--text-3)", display: "grid", gap: 4 }}>Au
                    <input type="date" value={qEnd} onChange={e => setQEnd(e.target.value)} style={{ padding: "7px 9px", border: "1px solid var(--border)", borderRadius: 7, background: "var(--bg)", color: "var(--text-1)", fontFamily: "inherit" }} />
                  </label>
                  <label style={{ fontSize: 13, color: "var(--text-3)", display: "grid", gap: 4 }}>Jours par semaine nécessaires
                    <input type="number" min={0.5} max={5} step={0.5} value={qDays} onChange={e => setQDays(Number(e.target.value) || 0)} style={{ width: 90, padding: "7px 9px", border: "1px solid var(--border)", borderRadius: 7, background: "var(--bg)", color: "var(--text-1)", fontFamily: "inherit" }} />
                  </label>
                  <label style={{ fontSize: 13, color: "var(--text-3)", display: "grid", gap: 4, flex: "1 1 160px" }}>Compétence ou rôle (facultatif)
                    <input value={qSkill} onChange={e => setQSkill(e.target.value)} placeholder="ex. testeur, Java" style={{ padding: "7px 9px", border: "1px solid var(--border)", borderRadius: 7, background: "var(--bg)", color: "var(--text-1)", fontFamily: "inherit" }} />
                  </label>
                </div>
                {qEnd < qStart && <div style={{ color: "#dc2626", fontSize: 13.5, marginBottom: 10 }}>La date de fin doit être après la date de début.</div>}
                <div style={{ display: "grid", gap: 8 }}>
                  {libres.map(x => (
                    <div key={x.m.id} style={{ ...card, padding: 12, display: "flex", flexWrap: "wrap", alignItems: "center", gap: 10, borderColor: x.fits ? "rgba(54,179,126,0.5)" : "var(--border)" }}>
                      <div style={{ flex: "1 1 180px", minWidth: 0 }}>
                        <div style={{ fontWeight: 700, color: "var(--text-1)" }}>{x.m.name}</div>
                        <div style={{ fontSize: 12.5, color: "var(--text-3)" }}>{x.m.role || "Rôle non renseigné"}{x.m.skills.length ? " · " + x.m.skills.join(", ") : ""}</div>
                      </div>
                      <div style={{ fontSize: 13, color: "var(--text-2)" }}>
                        Libre en moyenne <b>{fmtDays(x.avgFree)} j</b> / semaine<br />
                        Au plus juste <b>{fmtDays(x.minFree)} j</b> / semaine
                      </div>
                      <span style={{ padding: "4px 10px", borderRadius: 20, fontSize: 12.5, fontWeight: 700, background: x.fits ? "rgba(54,179,126,0.16)" : "rgba(226,75,74,0.14)", color: x.fits ? "#1f9d6b" : "#dc2626" }}>
                        {x.fits ? "Disponible" : "Pas assez de jours"}
                      </span>
                    </div>
                  ))}
                  {libres.length === 0 && <div style={{ ...card, color: "var(--text-3)", fontSize: 13.5 }}>Aucune personne ne correspond.</div>}
                </div>
                <div style={{ marginTop: 10, fontSize: 12.5, color: "var(--text-3)" }}>La disponibilité tient compte des congés, jours fériés et affectations sur tous les projets actifs.</div>
              </div>
            )}

            {/* ---------- PAR PROJET ---------- */}
            {tab === "projets" && (
              <div>
                {projectRows.length === 0 ? (
                  <div style={{ ...card, color: "var(--text-3)", fontSize: 14 }}>Aucun projet actif sélectionné.</div>
                ) : (
                  <div style={{ overflowX: "auto", border: "1px solid var(--border)", borderRadius: 12, background: "var(--bg-card)" }}>
                    <table className="plan-table" style={{ borderCollapse: "collapse", fontSize: 13, minWidth: "100%" }}>
                      <thead>
                        <tr>
                          <th style={{ padding: "8px 10px", textAlign: "left", fontSize: 12, color: "var(--text-3)", minWidth: 150, borderBottom: "2px solid var(--border)" }}>PROJET</th>
                          {weeks.map(w => (
                            <th key={w} style={{ padding: "8px 4px", fontSize: 12, color: "var(--text-3)", minWidth: 48, textAlign: "center", borderBottom: "2px solid var(--border)", whiteSpace: "nowrap" }}>{shortDate(w)}</th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {projectRows.map(r => (
                          <tr key={r.p.id} style={{ borderBottom: "1px solid var(--border)" }}>
                            <td style={{ padding: "8px 10px", whiteSpace: "nowrap" }}>
                              <Link href={`/projects/${r.p.id}/equipe-charge`} style={{ fontWeight: 600, color: "var(--text-1)", textDecoration: "none" }}>{r.p.name}</Link>
                              <div style={{ fontSize: 11.5, color: "var(--text-3)" }}>{r.people} personne(s) · {fmtDays(r.total)} j sur la période</div>
                            </td>
                            {r.cells.map((d, i) => (
                              <td key={i} style={{ textAlign: "center", padding: "6px 2px", color: d > 0.001 ? "var(--primary-light)" : "var(--text-3)", fontWeight: d > 0.001 ? 600 : 400,
                                background: d > 0.001 ? "rgba(91,155,255,0.12)" : "transparent" }}>{d > 0.001 ? fmtDays(d) : "·"}</td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
                <p style={{ fontSize: 12.5, color: "var(--text-3)", marginTop: 10 }}>Jours affectés par semaine, toutes personnes confondues. Touche un projet pour ouvrir son plan de charge.</p>
              </div>
            )}
          </>
        )}
      </div>
    </AppLayout>
  )
}

function PersonRows({ children }: { children: React.ReactNode }) { return <>{children}</> }
