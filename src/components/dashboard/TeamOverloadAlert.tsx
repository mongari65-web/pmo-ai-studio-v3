"use client"
import { useEffect, useMemo, useState } from "react"
import Link from "next/link"
import { AlertTriangle, ArrowRight } from "lucide-react"
import { createClient } from "@/lib/supabase/client"
import { Member, Absence, Assignment, upcomingOverloads, shortDate, fmtDays } from "@/lib/equipe"

// Alerte du Dashboard : personnes en surcharge dans les 4 prochaines semaines (projets actifs uniquement).
// Ne s'affiche que s'il y a une surcharge ; reste invisible si l'outil équipe n'est pas utilisé.
export default function TeamOverloadAlert() {
  const supabase = useMemo(() => createClient(), [])
  const [members, setMembers] = useState<Member[]>([])
  const [absences, setAbsences] = useState<Absence[]>([])
  const [assignments, setAssignments] = useState<Assignment[]>([])

  useEffect(() => {
    const t = setTimeout(async () => {
      const [m, a, s, p] = await Promise.all([
        supabase.from("team_members").select("*"),
        supabase.from("team_absences").select("*"),
        supabase.from("team_assignments").select("*"),
        supabase.from("projects").select("id,status"),
      ])
      if (m.error || a.error || s.error) return
      type Row = Record<string, unknown>
      const active = new Set(((p.data ?? []) as { id: string; status: string }[]).filter(x => x.status === "active").map(x => x.id))
      setMembers(((m.data ?? []) as Row[]).map(x => ({ ...x, days_per_week: Number(x.days_per_week), daily_rate: null, skills: (x.skills as string[] | null) ?? [] }) as Member))
      setAbsences((a.data ?? []) as Absence[])
      setAssignments(((s.data ?? []) as Row[]).map(x => ({ ...x, days_per_week: Number(x.days_per_week) }) as Assignment).filter(x => active.has(x.project_id)))
    }, 0)
    return () => clearTimeout(t)
  }, [supabase])

  const over = useMemo(() => upcomingOverloads(members, absences, assignments, 4), [members, absences, assignments])
  if (over.length === 0) return null

  const people = Array.from(new Set(over.map(o => o.name)))
  const worst = over.reduce((w, o) => (o.assigned - o.capacity > w.assigned - w.capacity ? o : w), over[0])
  return (
    <Link href="/charge" style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 10, padding: "12px 16px", borderRadius: 12, textDecoration: "none",
      background: "rgba(226,75,74,0.10)", border: "1px solid rgba(226,75,74,0.4)", color: "var(--text-1)" }}>
      <AlertTriangle size={18} color="#dc2626" />
      <span style={{ flex: "1 1 220px", fontSize: 13.5 }}>
        <b>Surcharge d&apos;équipe dans les 4 prochaines semaines</b> : {people.slice(0, 3).join(", ")}{people.length > 3 ? " et " + (people.length - 3) + " autre(s)" : ""}.
        Pic : {worst.name}, semaine du {shortDate(worst.monday)} ({fmtDays(worst.assigned)} j pour {fmtDays(worst.capacity)} j disponibles).
      </span>
      <span style={{ display: "inline-flex", alignItems: "center", gap: 4, fontSize: 13, fontWeight: 600, color: "var(--primary-light)" }}>Voir la charge <ArrowRight size={13} /></span>
    </Link>
  )
}
