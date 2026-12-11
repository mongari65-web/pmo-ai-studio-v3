"use client"
import { useState, useEffect, useMemo, useCallback } from "react"
import { useParams } from "next/navigation"
import AppLayout from "@/components/layout/AppLayout"
import { NavButtons } from "@/components/ui/BackButton"
import { createClient } from "@/lib/supabase/client"
import { useProject } from "@/hooks/useProject"
import { toast } from "sonner"
import {
  ResponsiveContainer, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ReferenceLine,
} from "recharts"
import { Plus, Trash2, Pencil, X, Check, ChevronLeft, ChevronRight, AlertTriangle } from "lucide-react"
import {
  Member, Absence, Assignment, AbsenceKind, ABSENCE_KINDS, LEVEL_STYLE,
  addDays, mondayOf, todayIso, shortDate, longDate, isHoliday, weekDays,
  weekCapacity, weekAssigned, loadLevel, fmtDays, overloadIfAssigned, LINE_COLORS, occupancyPct,
} from "@/lib/equipe"

type Tab = "plan" | "stats" | "affectations" | "absences" | "equipe"
const TABS: { key: Tab; label: string }[] = [
  { key: "plan", label: "Plan de charge" },
  { key: "stats", label: "Synthèse" },
  { key: "affectations", label: "Affectations" },
  { key: "absences", label: "Absences" },
  { key: "equipe", label: "Équipe" },
]
const WEEKS = 12

const input: React.CSSProperties = {
  width: "100%", fontSize: 16, padding: "9px 11px", border: "1px solid var(--border)", borderRadius: 8,
  background: "var(--bg)", color: "var(--text-1)", fontFamily: "inherit", boxSizing: "border-box",
}
const label: React.CSSProperties = { fontSize: 13, color: "var(--text-3)", marginBottom: 4, display: "block" }
const card: React.CSSProperties = { background: "var(--bg-card)", border: "1px solid var(--border)", borderRadius: 12, padding: 16 }
const btnPrimary: React.CSSProperties = {
  display: "inline-flex", alignItems: "center", gap: 6, padding: "9px 16px", background: "var(--primary)", color: "#fff",
  border: "none", borderRadius: 8, fontSize: 14, fontWeight: 600, cursor: "pointer", fontFamily: "inherit",
}
const btnGhost: React.CSSProperties = {
  display: "inline-flex", alignItems: "center", gap: 6, padding: "9px 14px", background: "transparent", color: "var(--text-2)",
  border: "1px solid var(--border)", borderRadius: 8, fontSize: 14, cursor: "pointer", fontFamily: "inherit",
}
const iconBtn: React.CSSProperties = {
  padding: "6px 9px", background: "transparent", border: "1px solid var(--border)", borderRadius: 7,
  cursor: "pointer", color: "var(--text-3)", display: "inline-flex",
}

type MemberForm = { id?: string; name: string; role: string; days_per_week: string; daily_rate: string; skills: string }
type AbsenceForm = { member_id: string; kind: AbsenceKind; start_date: string; end_date: string; note: string }
type AssignForm = { id?: string; project_id: string; member_id: string; start_date: string; end_date: string; days_per_week: string; note: string }

export default function EquipeChargePage() {
  const { id } = useParams<{ id: string }>()
  const { project } = useProject(id)
  const supabase = useMemo(() => createClient(), [])

  const [members, setMembers] = useState<Member[]>([])
  const [absences, setAbsences] = useState<Absence[]>([])
  const [assignments, setAssignments] = useState<Assignment[]>([])
  const [projects, setProjects] = useState<Record<string, string>>({})
  const [loading, setLoading] = useState(true)
  const [missingTables, setMissingTables] = useState(false)

  const [tab, setTab] = useState<Tab>("plan")
  const [from, setFrom] = useState(() => mondayOf(todayIso()))
  const [scope, setScope] = useState<"all" | "project">("all")

  const [memberForm, setMemberForm] = useState<MemberForm | null>(null)
  const [absForm, setAbsForm] = useState<AbsenceForm | null>(null)
  const [asgForm, setAsgForm] = useState<AssignForm | null>(null)
  const [asgScope, setAsgScope] = useState<"project" | "all">("project")

  const load = useCallback(async () => {
    const [m, a, s, p] = await Promise.all([
      supabase.from("team_members").select("*").order("name"),
      supabase.from("team_absences").select("*").order("start_date", { ascending: false }),
      supabase.from("team_assignments").select("*").order("start_date"),
      supabase.from("projects").select("id,name"),
    ])
    const err = m.error || a.error || s.error
    if (err) {
      if (err.code === "42P01" || /does not exist|schema cache/i.test(err.message)) setMissingTables(true)
      else toast.error("Chargement impossible : " + err.message)
      setLoading(false)
      return
    }
    setMissingTables(false)
    type Row = Record<string, unknown>
    setMembers(((m.data ?? []) as Row[]).map(x => ({ ...x, days_per_week: Number(x.days_per_week), daily_rate: x.daily_rate == null ? null : Number(x.daily_rate), skills: (x.skills as string[] | null) ?? [] }) as Member))
    setAbsences((a.data ?? []) as Absence[])
    setAssignments(((s.data ?? []) as Row[]).map(x => ({ ...x, days_per_week: Number(x.days_per_week) }) as Assignment))
    setProjects(Object.fromEntries(((p.data ?? []) as { id: string; name: string }[]).map(x => [x.id, x.name])))
    setLoading(false)
  }, [supabase])

  useEffect(() => { const t = setTimeout(load, 0); return () => clearTimeout(t) }, [load])

  const memberById = useMemo(() => Object.fromEntries(members.map(m => [m.id, m])), [members])
  const projectAssignments = useMemo(() => assignments.filter(a => a.project_id === id), [assignments, id])
  const shownAssignments = useMemo(
    () => (asgScope === "all" ? assignments : projectAssignments).slice().sort((x, y) => x.start_date.localeCompare(y.start_date)),
    [asgScope, assignments, projectAssignments]
  )
  const projectOptions = useMemo(() => Object.entries(projects).sort((a, b) => a[1].localeCompare(b[1], "fr")), [projects])

  // ---------- Équipe ----------
  async function saveMember() {
    const f = memberForm; if (!f) return
    const dpw = Number(f.days_per_week.replace(",", "."))
    if (!f.name.trim()) return toast.error("Le nom est obligatoire")
    if (!(dpw > 0 && dpw <= 5)) return toast.error("Les jours par semaine doivent être entre 0,5 et 5")
    const row = {
      name: f.name.trim(), role: f.role.trim() || null, days_per_week: dpw,
      daily_rate: f.daily_rate ? Number(f.daily_rate.replace(",", ".")) : null,
      skills: f.skills.split(",").map(s => s.trim()).filter(Boolean),
    }
    const { error } = f.id ? await supabase.from("team_members").update(row).eq("id", f.id)
                           : await supabase.from("team_members").insert(row)
    if (error) return toast.error("Enregistrement impossible : " + error.message)
    toast.success(f.id ? "Personne modifiée" : "Personne ajoutée")
    setMemberForm(null); load()
  }
  async function deleteMember(m: Member) {
    if (!window.confirm(`Supprimer ${m.name} ? Ses absences et ses affectations (tous projets) seront aussi supprimées.`)) return
    const { error } = await supabase.from("team_members").delete().eq("id", m.id)
    if (error) return toast.error(error.message)
    load()
  }

  // ---------- Absences ----------
  async function saveAbsence() {
    const f = absForm; if (!f) return
    if (!f.member_id) return toast.error("Choisis une personne")
    if (!f.start_date || !f.end_date) return toast.error("Renseigne les dates")
    if (f.end_date < f.start_date) return toast.error("La date de fin est avant le début")
    const { error } = await supabase.from("team_absences").insert({
      member_id: f.member_id, kind: f.kind, start_date: f.start_date, end_date: f.end_date, note: f.note.trim() || null,
    })
    if (error) return toast.error("Enregistrement impossible : " + error.message)
    toast.success("Absence ajoutée")
    setAbsForm(null); load()
  }
  async function deleteAbsence(a: Absence) {
    if (!window.confirm("Supprimer cette absence ?")) return
    const { error } = await supabase.from("team_absences").delete().eq("id", a.id)
    if (error) return toast.error(error.message)
    load()
  }

  // ---------- Affectations ----------
  const asgCandidate = useMemo(() => {
    const f = asgForm
    if (!f || !f.member_id || !f.start_date || !f.end_date || f.end_date < f.start_date) return null
    const dpw = Number(f.days_per_week.replace(",", "."))
    if (!(dpw > 0 && dpw <= 5)) return null
    return { member: memberById[f.member_id], cand: { start_date: f.start_date, end_date: f.end_date, days_per_week: dpw } }
  }, [asgForm, memberById])

  const asgOverload = useMemo(() => {
    if (!asgCandidate || !asgCandidate.member) return []
    return overloadIfAssigned(asgCandidate.member, absences, assignments, asgCandidate.cand, asgForm?.id)
  }, [asgCandidate, absences, assignments, asgForm?.id])

  async function saveAssignment() {
    const f = asgForm; if (!f) return
    if (!f.member_id) return toast.error("Choisis une personne")
    if (!asgCandidate) return toast.error("Vérifie les dates et le nombre de jours par semaine (0,5 à 5)")
    if (asgOverload.length > 0) {
      const lines = asgOverload.slice(0, 4).map(o => `semaine du ${shortDate(o.monday)} : ${fmtDays(o.assigned)} j pour ${fmtDays(o.capacity)} j disponibles`).join("\n")
      const more = asgOverload.length > 4 ? `\n… et ${asgOverload.length - 4} autre(s) semaine(s)` : ""
      if (!window.confirm(`Surcharge pour ${asgCandidate.member?.name} :\n${lines}${more}\n\nEnregistrer quand même ?`)) return
    }
    const row = {
      member_id: f.member_id, project_id: f.project_id || id, start_date: f.start_date, end_date: f.end_date,
      days_per_week: asgCandidate.cand.days_per_week, note: f.note.trim() || null,
    }
    const { error } = f.id ? await supabase.from("team_assignments").update(row).eq("id", f.id)
                           : await supabase.from("team_assignments").insert(row)
    if (error) return toast.error("Enregistrement impossible : " + error.message)
    toast.success(f.id ? "Affectation modifiée" : "Affectation ajoutée")
    setAsgForm(null); load()
  }
  async function deleteAssignment(a: Assignment) {
    if (!window.confirm("Supprimer cette affectation ?")) return
    const { error } = await supabase.from("team_assignments").delete().eq("id", a.id)
    if (error) return toast.error(error.message)
    load()
  }

  // ---------- Plan de charge ----------
  const weeks = useMemo(() => Array.from({ length: WEEKS }, (_, i) => addDays(from, i * 7)), [from])
  const plan = useMemo(() => {
    const rows = members.map(m => {
      const mine = assignments.filter(a => a.member_id === m.id)
      const cells = weeks.map(w => {
        const total = weekAssigned(mine, w)
        const proj = weekAssigned(mine.filter(a => a.project_id === id), w)
        const cap = weekCapacity(m, absences, w)
        return { w, total, proj, cap, level: loadLevel(total, cap) }
      })
      return { m, cells }
    })
    const over: { name: string; w: string; total: number; cap: number }[] = []
    rows.forEach(r => r.cells.forEach(c => { if (c.level === "over") over.push({ name: r.m.name, w: c.w, total: c.total, cap: c.cap }) }))
    return { rows, over }
  }, [members, assignments, absences, weeks, id])

  // ---------- Synthèse (statistiques et graphiques) ----------
  const stats = useMemo(() => {
    let totalAssigned = 0, totalCap = 0, free = 0, cost = 0, absDays = 0
    const byWeek = weeks.map((w, i) => {
      let total = 0, proj = 0, cap = 0
      plan.rows.forEach(r => { const c = r.cells[i]; total += c.total; proj += c.proj; cap += c.cap; free += Math.max(0, c.cap - c.total); cost += c.total * (r.m.daily_rate ?? 0) })
      totalAssigned += total; totalCap += cap
      return { name: shortDate(w), "Ce projet": Number(proj.toFixed(2)), "Tous projets": Number(total.toFixed(2)), "Capacité": Number(cap.toFixed(2)) }
    })
    members.forEach(m => weeks.forEach(w => {
      absDays += weekDays(w).filter(d => !isHoliday(d) && absences.some(a => a.member_id === m.id && a.start_date <= d && d <= a.end_date)).length
    }))
    const members12 = plan.rows.map(r => r.m.name)
    const occByWeek = weeks.map((w, i) => {
      const row: Record<string, string | number> = { name: shortDate(w) }
      plan.rows.forEach(r => { row[r.m.name] = occupancyPct(r.cells[i].total, r.cells[i].cap) })
      return row
    })
    const topProjects = Object.keys(projects).map(pid => {
      const list = assignments.filter(a => a.project_id === pid)
      return { pid, name: projects[pid], jours: weeks.reduce((x, w) => x + weekAssigned(list, w), 0) }
    }).filter(x => x.jours > 0.05).sort((x, y) => y.jours - x.jours).slice(0, 6)
    const projByWeek = weeks.map(w => {
      const row: Record<string, string | number> = { name: shortDate(w) }
      topProjects.forEach(t => { row[t.name] = Number(weekAssigned(assignments.filter(a => a.project_id === t.pid), w).toFixed(2)) })
      return row
    })
    return { byWeek, members12, occByWeek, topProjects, projByWeek, totalAssigned, totalCap, free, cost, absDays,
             taux: totalCap > 0.001 ? Math.round((totalAssigned / totalCap) * 100) : 0 }
  }, [weeks, plan, members, absences, assignments, projects])

  const empty = !loading && !missingTables && members.length === 0

  return (
    <AppLayout>
      <div style={{ padding: "20px 28px 40px", maxWidth: 1200 }}>
        <NavButtons backHref={`/projects/${id}`} />
        <div style={{ fontSize: 12, letterSpacing: 2, color: "var(--text-3)", marginBottom: 6 }}>{"// ÉQUIPE ET CHARGE"}</div>
        <h1 style={{ fontSize: 26, fontWeight: 700, color: "var(--text-1)", margin: "0 0 4px" }}>Équipe et charge</h1>
        <p style={{ fontSize: 14, color: "var(--text-3)", margin: "0 0 18px" }}>Projet : {project?.name ?? "…"}</p>

        {missingTables && (
          <div style={{ ...card, borderColor: "#d97706", marginBottom: 16 }}>
            <b style={{ color: "var(--text-1)" }}>Base de données à préparer</b>
            <p style={{ fontSize: 14, color: "var(--text-2)", margin: "6px 0 0" }}>
              Les tables de l&apos;équipe n&apos;existent pas encore. Lance le fichier <code>010_equipe_charge.sql</code> dans Supabase (SQL Editor), puis recharge cette page.
            </p>
          </div>
        )}

        {/* Onglets */}
        <div style={{ display: "flex", gap: 6, overflowX: "auto", marginBottom: 18, paddingBottom: 2 }}>
          {TABS.map(t => (
            <button key={t.key} onClick={() => setTab(t.key)} style={{
              flexShrink: 0, whiteSpace: "nowrap", padding: "8px 16px", borderRadius: 20, fontSize: 14, fontWeight: 600, cursor: "pointer", fontFamily: "inherit",
              border: "1px solid " + (tab === t.key ? "var(--primary)" : "var(--border)"),
              background: tab === t.key ? "var(--primary-bg)" : "transparent",
              color: tab === t.key ? "var(--primary-light)" : "var(--text-2)",
            }}>{t.label}</button>
          ))}
        </div>

        {loading && <p style={{ color: "var(--text-3)" }}>Chargement…</p>}

        {empty && tab !== "equipe" && (
          <div style={{ ...card, textAlign: "center", padding: 28 }}>
            <p style={{ color: "var(--text-1)", fontWeight: 600, margin: "0 0 6px" }}>Commence par ajouter ton équipe</p>
            <p style={{ color: "var(--text-3)", fontSize: 14, margin: "0 0 14px" }}>Les personnes que tu ajoutes ici sont disponibles pour tous tes projets.</p>
            <button style={btnPrimary} onClick={() => { setTab("equipe"); setMemberForm({ name: "", role: "", days_per_week: "5", daily_rate: "", skills: "" }) }}>
              <Plus size={16} /> Ajouter une personne
            </button>
          </div>
        )}

        {/* ---------------- PLAN DE CHARGE ---------------- */}
        {tab === "plan" && !empty && !loading && !missingTables && (
          <div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 8, alignItems: "center", marginBottom: 12 }}>
              <button style={iconBtn} onClick={() => setFrom(addDays(from, -28))} aria-label="Semaines précédentes"><ChevronLeft size={16} /></button>
              <button style={btnGhost} onClick={() => setFrom(mondayOf(todayIso()))}>Aujourd&apos;hui</button>
              <button style={iconBtn} onClick={() => setFrom(addDays(from, 28))} aria-label="Semaines suivantes"><ChevronRight size={16} /></button>
              <span style={{ fontSize: 13, color: "var(--text-3)" }}>{shortDate(weeks[0])} au {shortDate(addDays(weeks[WEEKS - 1], 4))}</span>
              <div style={{ marginLeft: "auto", display: "flex", gap: 6 }}>
                {([["all", "Tous les projets"], ["project", "Ce projet"]] as const).map(([k, l]) => (
                  <button key={k} onClick={() => setScope(k)} style={{
                    padding: "6px 12px", borderRadius: 16, fontSize: 13, cursor: "pointer", fontFamily: "inherit",
                    border: "1px solid " + (scope === k ? "var(--primary)" : "var(--border)"),
                    background: scope === k ? "var(--primary-bg)" : "transparent", color: scope === k ? "var(--primary-light)" : "var(--text-2)",
                  }}>{l}</button>
                ))}
              </div>
            </div>

            {plan.over.length > 0 ? (
              <div style={{ ...card, borderColor: "#dc2626", marginBottom: 12, padding: 12 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 8, color: "#dc2626", fontWeight: 700, fontSize: 14 }}>
                  <AlertTriangle size={16} /> {plan.over.length} semaine(s) en surcharge sur la période
                </div>
                <ul style={{ margin: "8px 0 0", paddingLeft: 18, fontSize: 13.5, color: "var(--text-2)" }}>
                  {plan.over.slice(0, 5).map((o, i) => (
                    <li key={i}>{o.name}, semaine du {shortDate(o.w)} : {fmtDays(o.total)} j pour {fmtDays(o.cap)} j disponibles</li>
                  ))}
                  {plan.over.length > 5 && <li>… et {plan.over.length - 5} autre(s)</li>}
                </ul>
              </div>
            ) : (
              <p style={{ fontSize: 13.5, color: "#1f9d6b", margin: "0 0 12px" }}>Aucune surcharge sur la période affichée.</p>
            )}

            <div style={{ overflowX: "auto", border: "1px solid var(--border)", borderRadius: 12, background: "var(--bg-card)" }}>
              <table className="plan-table" style={{ borderCollapse: "collapse", fontSize: 13, minWidth: "100%" }}>
                <thead>
                  <tr>
                    <th style={{ padding: "8px 10px", textAlign: "left", fontSize: 12, color: "var(--text-3)", minWidth: 120, borderBottom: "2px solid var(--border)" }}>PERSONNE</th>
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
                  {plan.rows.map(r => (
                    <tr key={r.m.id} style={{ borderBottom: "1px solid var(--border)" }}>
                      <td style={{ padding: "8px 10px", fontWeight: 600, color: "var(--text-1)", whiteSpace: "nowrap" }}>
                        {r.m.name}<div style={{ fontWeight: 400, fontSize: 11.5, color: "var(--text-3)" }}>{fmtDays(r.m.days_per_week)} j/sem</div>
                      </td>
                      {r.cells.map(c => {
                        const st = LEVEL_STYLE[c.level]
                        const shown = scope === "all" ? c.total : c.proj
                        return (
                          <td key={c.w} title={`Affecté ${fmtDays(c.total)} j (dont ce projet ${fmtDays(c.proj)} j) · capacité ${fmtDays(c.cap)} j`}
                            style={{ padding: "6px 2px", textAlign: "center", background: st.bg, color: st.color, fontWeight: 600 }}>
                            {shown > 0.001 ? fmtDays(shown) : "·"}
                            <div style={{ fontSize: 10.5, fontWeight: 400, color: "var(--text-3)" }}>/{fmtDays(c.cap)}</div>
                          </td>
                        )
                      })}
                    </tr>
                  ))}
                  <tr>
                    <td style={{ padding: "8px 10px", fontWeight: 700, color: "var(--text-1)" }}>Total</td>
                    {weeks.map((w, i) => {
                      const t = plan.rows.reduce((s, r) => s + (scope === "all" ? r.cells[i].total : r.cells[i].proj), 0)
                      return <td key={w} style={{ textAlign: "center", fontWeight: 700, color: "var(--text-1)", padding: "8px 2px" }}>{t > 0.001 ? fmtDays(t) : "·"}</td>
                    })}
                  </tr>
                </tbody>
              </table>
            </div>

            <div style={{ display: "flex", flexWrap: "wrap", gap: 12, marginTop: 10, fontSize: 12.5, color: "var(--text-3)" }}>
              {(["ok", "warn", "over"] as const).map(k => (
                <span key={k} style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
                  <i style={{ width: 12, height: 12, borderRadius: 3, background: LEVEL_STYLE[k].bg, border: `1px solid ${LEVEL_STYLE[k].color}`, display: "inline-block" }} />{LEVEL_STYLE[k].label}
                </span>
              ))}
              <span>Chiffre : jours affectés · sous le chiffre : jours disponibles (après absences et jours fériés)</span>
            </div>
          </div>
        )}

        {/* ---------------- SYNTHÈSE ---------------- */}
        {tab === "stats" && !empty && !loading && !missingTables && (
          <div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 8, alignItems: "center", marginBottom: 14 }}>
              <button style={iconBtn} onClick={() => setFrom(addDays(from, -28))} aria-label="Semaines précédentes"><ChevronLeft size={16} /></button>
              <button style={btnGhost} onClick={() => setFrom(mondayOf(todayIso()))}>Aujourd&apos;hui</button>
              <button style={iconBtn} onClick={() => setFrom(addDays(from, 28))} aria-label="Semaines suivantes"><ChevronRight size={16} /></button>
              <span style={{ fontSize: 13, color: "var(--text-3)" }}>{shortDate(weeks[0])} au {shortDate(addDays(weeks[WEEKS - 1], 4))} · tous projets</span>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: 12, marginBottom: 16 }}>
              {[
                { l: "Taux d'occupation", v: `${stats.taux} %`, c: stats.taux > 100 ? "#dc2626" : stats.taux >= 90 ? "#d97706" : "#1f9d6b" },
                { l: "Semaines en surcharge", v: String(plan.over.length), c: plan.over.length ? "#dc2626" : "#1f9d6b" },
                { l: "Jours libres à affecter", v: fmtDays(stats.free), c: "var(--primary-light)" },
                { l: "Jours affectés", v: `${fmtDays(stats.totalAssigned)} / ${fmtDays(stats.totalCap)}`, c: "var(--text-1)" },
                { l: "Jours d'absence", v: fmtDays(stats.absDays), c: "#d97706" },
                { l: "Coût prévisionnel", v: stats.cost > 0 ? `${Math.round(stats.cost).toLocaleString("fr-FR")} €` : "—", c: "var(--text-1)" },
              ].map(k => (
                <div key={k.l} style={{ ...card, padding: 14, textAlign: "center" }}>
                  <div style={{ fontSize: 22, fontWeight: 700, color: k.c }}>{k.v}</div>
                  <div style={{ fontSize: 12.5, color: "var(--text-3)", marginTop: 4 }}>{k.l}</div>
                </div>
              ))}
            </div>

            <div style={{ ...card, padding: "14px 6px 8px", marginBottom: 16 }}>
              <div style={{ fontWeight: 700, color: "var(--text-1)", fontSize: 14, margin: "0 10px 2px" }}>Charge et capacité par semaine</div>
              <div style={{ fontSize: 12.5, color: "var(--text-3)", margin: "0 10px 8px" }}>Quand la courbe de charge passe au-dessus de la capacité (rouge), l&apos;équipe est en surcharge.</div>
              <ResponsiveContainer width="100%" height={280}>
                <LineChart data={stats.byWeek} margin={{ top: 8, right: 16, left: 0, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                  <XAxis dataKey="name" tick={{ fill: "var(--text-3)", fontSize: 11 }} />
                  <YAxis width={34} tick={{ fill: "var(--text-3)", fontSize: 11 }} />
                  <Tooltip contentStyle={{ background: "var(--bg-card)", border: "1px solid var(--border)", borderRadius: 8 }} formatter={(v) => `${fmtDays(Number(v))} j`} />
                  <Legend wrapperStyle={{ fontSize: 12 }} />
                  <Line type="monotone" dataKey="Ce projet" stroke="#5B9BFF" strokeWidth={2.5} dot={{ r: 3 }} />
                  <Line type="monotone" dataKey="Tous projets" stroke="#94a3b8" strokeWidth={2.5} dot={{ r: 3 }} />
                  <Line type="monotone" dataKey="Capacité" stroke="#dc2626" strokeWidth={2.5} strokeDasharray="6 4" dot={false} />
                </LineChart>
              </ResponsiveContainer>
            </div>

            <div style={{ ...card, padding: "14px 6px 8px", marginBottom: 16 }}>
              <div style={{ fontWeight: 700, color: "var(--text-1)", fontSize: 14, margin: "0 10px 2px" }}>Taux d&apos;occupation par personne</div>
              <div style={{ fontSize: 12.5, color: "var(--text-3)", margin: "0 10px 8px" }}>Une courbe par personne, semaine après semaine. Au-dessus de 100 %, la personne est en surcharge.</div>
              <ResponsiveContainer width="100%" height={280}>
                <LineChart data={stats.occByWeek} margin={{ top: 8, right: 16, left: 0, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                  <XAxis dataKey="name" tick={{ fill: "var(--text-3)", fontSize: 11 }} />
                  <YAxis width={40} domain={[0, (max: number) => Math.max(120, max)]} tickFormatter={v => `${v}%`} tick={{ fill: "var(--text-3)", fontSize: 11 }} />
                  <Tooltip contentStyle={{ background: "var(--bg-card)", border: "1px solid var(--border)", borderRadius: 8 }} formatter={(v) => `${v} %`} />
                  <Legend wrapperStyle={{ fontSize: 12 }} />
                  <ReferenceLine y={100} stroke="#dc2626" strokeDasharray="4 3" />
                  {stats.members12.map((n, i) => <Line key={n} type="monotone" dataKey={n} stroke={LINE_COLORS[i % LINE_COLORS.length]} strokeWidth={2.2} dot={{ r: 2.5 }} />)}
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
                    <XAxis dataKey="name" tick={{ fill: "var(--text-3)", fontSize: 11 }} />
                    <YAxis width={34} tick={{ fill: "var(--text-3)", fontSize: 11 }} />
                    <Tooltip contentStyle={{ background: "var(--bg-card)", border: "1px solid var(--border)", borderRadius: 8 }} formatter={(v) => `${fmtDays(Number(v))} j`} />
                    <Legend wrapperStyle={{ fontSize: 12 }} />
                    {stats.topProjects.map((t, i) => <Line key={t.pid} type="monotone" dataKey={t.name} stroke={t.pid === id ? "#5B9BFF" : LINE_COLORS[(i + 1) % LINE_COLORS.length]} strokeWidth={t.pid === id ? 3 : 2} dot={{ r: 2.5 }} />)}
                  </LineChart>
                </ResponsiveContainer>
              )}
            </div>
          </div>
        )}

        {/* ---------------- AFFECTATIONS ---------------- */}
        {tab === "affectations" && !empty && !loading && !missingTables && (
          <div>
            {!asgForm && (
              <button style={{ ...btnPrimary, marginBottom: 14 }} onClick={() => setAsgForm({ project_id: id, member_id: "", start_date: project?.start_date?.slice(0, 10) ?? todayIso(), end_date: project?.end_date?.slice(0, 10) ?? addDays(todayIso(), 90), days_per_week: "2", note: "" })}>
                <Plus size={16} /> Affecter une personne
              </button>
            )}
            {asgForm && (
              <div style={{ ...card, borderColor: "var(--primary)", marginBottom: 16 }}>
                <b style={{ color: "var(--primary-light)", fontSize: 14 }}>{asgForm.id ? "Modifier l'affectation" : "Nouvelle affectation"}</b>
                <div style={{ marginTop: 12 }}><span style={label}>Projet</span>
                  <select style={input} value={asgForm.project_id} onChange={e => setAsgForm({ ...asgForm, project_id: e.target.value })}>
                    {projectOptions.map(([pid, pname]) => <option key={pid} value={pid}>{pname}{pid === id ? " (ce projet)" : ""}</option>)}
                  </select></div>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginTop: 12 }}>
                  <div><span style={label}>Personne</span>
                    <select style={input} value={asgForm.member_id} onChange={e => setAsgForm({ ...asgForm, member_id: e.target.value })}>
                      <option value="">Choisir…</option>
                      {members.map(m => <option key={m.id} value={m.id}>{m.name}{m.role ? ` (${m.role})` : ""}</option>)}
                    </select></div>
                  <div><span style={label}>Jours par semaine</span>
                    <input style={input} inputMode="decimal" value={asgForm.days_per_week} onChange={e => setAsgForm({ ...asgForm, days_per_week: e.target.value })} /></div>
                  <div><span style={label}>Du</span>
                    <input type="date" style={input} value={asgForm.start_date} onChange={e => setAsgForm({ ...asgForm, start_date: e.target.value })} /></div>
                  <div><span style={label}>Au</span>
                    <input type="date" style={input} value={asgForm.end_date} onChange={e => setAsgForm({ ...asgForm, end_date: e.target.value })} /></div>
                </div>
                <div style={{ marginTop: 12 }}><span style={label}>Note (facultatif)</span>
                  <input style={input} value={asgForm.note} onChange={e => setAsgForm({ ...asgForm, note: e.target.value })} placeholder="Rôle sur le projet, remarque…" /></div>
                {asgCandidate?.member && (
                  <div style={{ marginTop: 12, fontSize: 13.5, color: asgOverload.length ? "#dc2626" : "#1f9d6b" }}>
                    {asgOverload.length
                      ? `Surcharge sur ${asgOverload.length} semaine(s) pour ${asgCandidate.member.name}, par exemple la semaine du ${shortDate(asgOverload[0].monday)} : ${fmtDays(asgOverload[0].assigned)} j pour ${fmtDays(asgOverload[0].capacity)} j disponibles.`
                      : `${asgCandidate.member.name} peut absorber cette charge sur toute la période.`}
                  </div>
                )}
                <div style={{ display: "flex", gap: 8, marginTop: 14 }}>
                  <button style={btnPrimary} onClick={saveAssignment}><Check size={16} /> Enregistrer</button>
                  <button style={btnGhost} onClick={() => setAsgForm(null)}><X size={16} /> Annuler</button>
                </div>
              </div>
            )}
            <div style={{ display: "flex", gap: 6, marginBottom: 12 }}>
              {([["project", "Ce projet"], ["all", "Tous les projets"]] as const).map(([k, l]) => (
                <button key={k} onClick={() => setAsgScope(k)} style={{
                  padding: "6px 12px", borderRadius: 16, fontSize: 13, cursor: "pointer", fontFamily: "inherit",
                  border: "1px solid " + (asgScope === k ? "var(--primary)" : "var(--border)"),
                  background: asgScope === k ? "var(--primary-bg)" : "transparent", color: asgScope === k ? "var(--primary-light)" : "var(--text-2)",
                }}>{l}</button>
              ))}
            </div>
            {shownAssignments.length === 0 && !asgForm && (
              <p style={{ color: "var(--text-3)", fontSize: 14 }}>{asgScope === "all" ? "Aucune affectation sur tes projets." : "Personne n'est encore affecté à ce projet."}</p>
            )}
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              {shownAssignments.map(a => {
                const m = memberById[a.member_id]
                return (
                  <div key={a.id} style={{ ...card, display: "flex", gap: 12, alignItems: "center", flexWrap: "wrap" }}>
                    <div style={{ flex: "1 1 200px", minWidth: 0 }}>
                      <div style={{ fontWeight: 700, color: "var(--text-1)" }}>{m?.name ?? "Personne supprimée"}{m?.role && <span style={{ fontWeight: 400, color: "var(--text-3)" }}> · {m.role}</span>}</div>
                      {(asgScope === "all" || a.project_id !== id) && (
                        <div style={{ fontSize: 12.5, color: "var(--primary-light)", marginTop: 2 }}>Projet : {projects[a.project_id] ?? "—"}{a.project_id === id ? " (ce projet)" : ""}</div>
                      )}
                      <div style={{ fontSize: 13.5, color: "var(--text-2)", marginTop: 2 }}>{longDate(a.start_date)} → {longDate(a.end_date)} · {fmtDays(a.days_per_week)} j/semaine</div>
                      {a.note && <div style={{ fontSize: 13, color: "var(--text-3)", marginTop: 2 }}>{a.note}</div>}
                    </div>
                    <div style={{ display: "flex", gap: 6 }}>
                      <button style={iconBtn} aria-label="Modifier" onClick={() => setAsgForm({ id: a.id, project_id: a.project_id, member_id: a.member_id, start_date: a.start_date, end_date: a.end_date, days_per_week: String(a.days_per_week), note: a.note ?? "" })}><Pencil size={14} /></button>
                      <button style={{ ...iconBtn, color: "#dc2626" }} aria-label="Supprimer" onClick={() => deleteAssignment(a)}><Trash2 size={14} /></button>
                    </div>
                  </div>
                )
              })}
            </div>
            {Object.keys(projects).length > 1 && (
              <p style={{ fontSize: 12.5, color: "var(--text-3)", marginTop: 14 }}>Le contrôle de surcharge tient compte des affectations de tous tes projets.</p>
            )}
          </div>
        )}

        {/* ---------------- ABSENCES ---------------- */}
        {tab === "absences" && !empty && !loading && !missingTables && (
          <div>
            {!absForm && (
              <button style={{ ...btnPrimary, marginBottom: 14 }} onClick={() => setAbsForm({ member_id: "", kind: "conge", start_date: todayIso(), end_date: todayIso(), note: "" })}>
                <Plus size={16} /> Ajouter une absence
              </button>
            )}
            {absForm && (
              <div style={{ ...card, borderColor: "var(--primary)", marginBottom: 16 }}>
                <b style={{ color: "var(--primary-light)", fontSize: 14 }}>Nouvelle absence</b>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginTop: 12 }}>
                  <div><span style={label}>Personne</span>
                    <select style={input} value={absForm.member_id} onChange={e => setAbsForm({ ...absForm, member_id: e.target.value })}>
                      <option value="">Choisir…</option>
                      {members.map(m => <option key={m.id} value={m.id}>{m.name}</option>)}
                    </select></div>
                  <div><span style={label}>Motif</span>
                    <select style={input} value={absForm.kind} onChange={e => setAbsForm({ ...absForm, kind: e.target.value as AbsenceKind })}>
                      {(Object.keys(ABSENCE_KINDS) as AbsenceKind[]).map(k => <option key={k} value={k}>{ABSENCE_KINDS[k].label}</option>)}
                    </select></div>
                  <div><span style={label}>Du</span>
                    <input type="date" style={input} value={absForm.start_date} onChange={e => setAbsForm({ ...absForm, start_date: e.target.value, end_date: absForm.end_date < e.target.value ? e.target.value : absForm.end_date })} /></div>
                  <div><span style={label}>Au (inclus)</span>
                    <input type="date" style={input} value={absForm.end_date} onChange={e => setAbsForm({ ...absForm, end_date: e.target.value })} /></div>
                </div>
                <div style={{ marginTop: 12 }}><span style={label}>Note (facultatif)</span>
                  <input style={input} value={absForm.note} onChange={e => setAbsForm({ ...absForm, note: e.target.value })} placeholder="Semaine d'école, congés de fin d'année…" /></div>
                <div style={{ display: "flex", gap: 8, marginTop: 14 }}>
                  <button style={btnPrimary} onClick={saveAbsence}><Check size={16} /> Enregistrer</button>
                  <button style={btnGhost} onClick={() => setAbsForm(null)}><X size={16} /> Annuler</button>
                </div>
              </div>
            )}
            {absences.length === 0 && !absForm && <p style={{ color: "var(--text-3)", fontSize: 14 }}>Aucune absence saisie. Les jours fériés français sont déjà pris en compte automatiquement.</p>}
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              {absences.map(a => {
                const k = ABSENCE_KINDS[a.kind] ?? ABSENCE_KINDS.autre
                return (
                  <div key={a.id} style={{ ...card, display: "flex", gap: 12, alignItems: "center", flexWrap: "wrap", padding: 14 }}>
                    <span style={{ padding: "3px 10px", borderRadius: 14, fontSize: 12.5, fontWeight: 700, color: k.color, border: `1px solid ${k.color}`, whiteSpace: "nowrap" }}>{k.label}</span>
                    <div style={{ flex: "1 1 180px", minWidth: 0 }}>
                      <div style={{ fontWeight: 700, color: "var(--text-1)" }}>{memberById[a.member_id]?.name ?? "—"}</div>
                      <div style={{ fontSize: 13.5, color: "var(--text-2)" }}>{longDate(a.start_date)}{a.end_date !== a.start_date && ` → ${longDate(a.end_date)}`}{a.note && ` · ${a.note}`}</div>
                    </div>
                    <button style={{ ...iconBtn, color: "#dc2626" }} aria-label="Supprimer" onClick={() => deleteAbsence(a)}><Trash2 size={14} /></button>
                  </div>
                )
              })}
            </div>
          </div>
        )}

        {/* ---------------- ÉQUIPE ---------------- */}
        {tab === "equipe" && !loading && !missingTables && (
          <div>
            {!memberForm && (
              <button style={{ ...btnPrimary, marginBottom: 14 }} onClick={() => setMemberForm({ name: "", role: "", days_per_week: "5", daily_rate: "", skills: "" })}>
                <Plus size={16} /> Ajouter une personne
              </button>
            )}
            {memberForm && (
              <div style={{ ...card, borderColor: "var(--primary)", marginBottom: 16 }}>
                <b style={{ color: "var(--primary-light)", fontSize: 14 }}>{memberForm.id ? "Modifier la personne" : "Nouvelle personne"}</b>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginTop: 12 }}>
                  <div><span style={label}>Nom *</span>
                    <input style={input} value={memberForm.name} onChange={e => setMemberForm({ ...memberForm, name: e.target.value })} /></div>
                  <div><span style={label}>Rôle</span>
                    <input style={input} value={memberForm.role} onChange={e => setMemberForm({ ...memberForm, role: e.target.value })} placeholder="Développeur, architecte…" /></div>
                  <div><span style={label}>Jours disponibles par semaine</span>
                    <input style={input} inputMode="decimal" value={memberForm.days_per_week} onChange={e => setMemberForm({ ...memberForm, days_per_week: e.target.value })} /></div>
                  <div><span style={label}>Taux journalier (facultatif)</span>
                    <input style={input} inputMode="decimal" value={memberForm.daily_rate} onChange={e => setMemberForm({ ...memberForm, daily_rate: e.target.value })} /></div>
                </div>
                <div style={{ marginTop: 12 }}><span style={label}>Compétences (séparées par des virgules)</span>
                  <input style={input} value={memberForm.skills} onChange={e => setMemberForm({ ...memberForm, skills: e.target.value })} /></div>
                <p style={{ fontSize: 12.5, color: "var(--text-3)", margin: "10px 0 0" }}>Exemple : 2,5 jours par semaine pour un temps partiel, ou 5 pour un temps plein.</p>
                <div style={{ display: "flex", gap: 8, marginTop: 14 }}>
                  <button style={btnPrimary} onClick={saveMember}><Check size={16} /> Enregistrer</button>
                  <button style={btnGhost} onClick={() => setMemberForm(null)}><X size={16} /> Annuler</button>
                </div>
              </div>
            )}
            {members.length === 0 && !memberForm && <p style={{ color: "var(--text-3)", fontSize: 14 }}>Aucune personne pour l&apos;instant.</p>}
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              {members.map(m => (
                <div key={m.id} style={{ ...card, display: "flex", gap: 12, alignItems: "center", flexWrap: "wrap" }}>
                  <div style={{ flex: "1 1 220px", minWidth: 0 }}>
                    <div style={{ fontWeight: 700, color: "var(--text-1)" }}>{m.name}{m.role && <span style={{ fontWeight: 400, color: "var(--text-3)" }}> · {m.role}</span>}</div>
                    <div style={{ fontSize: 13.5, color: "var(--text-2)", marginTop: 2 }}>
                      {fmtDays(m.days_per_week)} j/semaine{m.daily_rate != null && ` · ${m.daily_rate.toLocaleString("fr-FR")} €/j`}
                    </div>
                    {m.skills.length > 0 && (
                      <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginTop: 8 }}>
                        {m.skills.map(s => <span key={s} style={{ fontSize: 12, padding: "2px 9px", borderRadius: 12, background: "var(--primary-bg)", color: "var(--primary-light)", border: "1px solid var(--border)" }}>{s}</span>)}
                      </div>
                    )}
                  </div>
                  <div style={{ display: "flex", gap: 6 }}>
                    <button style={iconBtn} aria-label="Modifier" onClick={() => setMemberForm({ id: m.id, name: m.name, role: m.role ?? "", days_per_week: String(m.days_per_week), daily_rate: m.daily_rate == null ? "" : String(m.daily_rate), skills: m.skills.join(", ") })}><Pencil size={14} /></button>
                    <button style={{ ...iconBtn, color: "#dc2626" }} aria-label="Supprimer" onClick={() => deleteMember(m)}><Trash2 size={14} /></button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </AppLayout>
  )
}
