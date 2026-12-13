// Équipe et charge : types et calculs (capacité, jours fériés, charge par semaine)
// Les dates sont des textes "AAAA-MM-JJ" ; les calculs se font en UTC pour éviter les décalages d'heure.

export type Member = {
  id: string; name: string; role: string | null; skills: string[]
  days_per_week: number; daily_rate: number | null; notes: string | null
}
export type AbsenceKind = "conge" | "ecole" | "maladie" | "autre"
export type Absence = {
  id: string; member_id: string; start_date: string; end_date: string
  kind: AbsenceKind; note: string | null
}
export type Assignment = {
  id: string; member_id: string; project_id: string
  start_date: string; end_date: string; days_per_week: number; note: string | null
}

export const ABSENCE_KINDS: Record<AbsenceKind, { label: string; color: string }> = {
  conge:   { label: "Congé", color: "#d97706" },
  ecole:   { label: "École", color: "#2563eb" },
  maladie: { label: "Arrêt", color: "#dc2626" },
  autre:   { label: "Autre", color: "#7c3aed" },
}

// ---------- Dates ----------
const DAY = 86400000
export const parseDate = (s: string) => new Date(s + "T00:00:00Z")
export const isoDate = (d: Date) => d.toISOString().slice(0, 10)
export const todayIso = () => {
  const n = new Date()
  return isoDate(new Date(Date.UTC(n.getFullYear(), n.getMonth(), n.getDate())))
}
export const addDays = (s: string, n: number) => isoDate(new Date(parseDate(s).getTime() + n * DAY))
export const mondayOf = (s: string) => addDays(s, -((parseDate(s).getUTCDay() + 6) % 7))
export const weekDays = (monday: string) => [0, 1, 2, 3, 4].map(i => addDays(monday, i))
export const shortDate = (s: string) => { const [, m, d] = s.split("-"); return `${d}/${m}` }
export const longDate = (s: string) => { const [y, m, d] = s.split("-"); return `${d}/${m}/${y}` }

// ---------- Jours fériés français ----------
function easterSunday(year: number): string {
  const a = year % 19, b = Math.floor(year / 100), c = year % 100
  const d = Math.floor(b / 4), e = b % 4, f = Math.floor((b + 8) / 25)
  const g = Math.floor((b - f + 1) / 3), h = (19 * a + b - d - g + 15) % 30
  const i = Math.floor(c / 4), k = c % 4, l = (32 + 2 * e + 2 * i - h - k) % 7
  const m = Math.floor((a + 11 * h + 22 * l) / 451)
  const month = Math.floor((h + l - 7 * m + 114) / 31)
  const day = ((h + l - 7 * m + 114) % 31) + 1
  return isoDate(new Date(Date.UTC(year, month - 1, day)))
}
const holCache = new Map<number, Set<string>>()
function holidaysOf(year: number): Set<string> {
  let s = holCache.get(year)
  if (!s) {
    const p = (m: number, d: number) => isoDate(new Date(Date.UTC(year, m - 1, d)))
    const e = easterSunday(year)
    s = new Set([p(1, 1), p(5, 1), p(5, 8), p(7, 14), p(8, 15), p(11, 1), p(11, 11), p(12, 25),
      addDays(e, 1), addDays(e, 39), addDays(e, 50)])
    holCache.set(year, s)
  }
  return s
}
export const isHoliday = (day: string) => holidaysOf(Number(day.slice(0, 4))).has(day)

// ---------- Capacité et charge ----------
const inRange = (day: string, start: string, end: string) => start <= day && day <= end

/** Jours réellement disponibles dans la semaine : jours par semaine x (jours ouvrés non fériés et non absents) / 5 */
export function weekCapacity(member: Member, absences: Absence[], monday: string): number {
  const mine = absences.filter(a => a.member_id === member.id)
  const free = weekDays(monday).filter(d => !isHoliday(d) && !mine.some(a => inRange(d, a.start_date, a.end_date))).length
  return (member.days_per_week * free) / 5
}

/** Jours affectés dans la semaine (jours par semaine x jours ouvrés non fériés couverts / 5) */
export function weekAssigned(list: Assignment[], monday: string): number {
  let total = 0
  for (const a of list) {
    const covered = weekDays(monday).filter(d => !isHoliday(d) && inRange(d, a.start_date, a.end_date)).length
    total += (a.days_per_week * covered) / 5
  }
  return total
}

export type LoadLevel = "none" | "ok" | "warn" | "over"
export function loadLevel(assigned: number, capacity: number): LoadLevel {
  if (assigned <= 0.001) return "none"
  if (capacity <= 0.001) return "over"
  const r = assigned / capacity
  if (r > 1.0001) return "over"
  if (r >= 0.9) return "warn"
  return "ok"
}

export const LEVEL_STYLE: Record<LoadLevel, { bg: string; color: string; label: string }> = {
  none: { bg: "transparent",           color: "var(--text-3)", label: "Libre" },
  ok:   { bg: "rgba(54,179,126,0.16)", color: "#1f9d6b",       label: "Charge normale" },
  warn: { bg: "rgba(255,153,31,0.20)", color: "#d97706",       label: "Presque plein (90 % et plus)" },
  over: { bg: "rgba(226,75,74,0.20)",  color: "#dc2626",       label: "Surcharge" },
}

export const fmtDays = (n: number) => n.toLocaleString("fr-FR", { maximumFractionDigits: 1 })

/** Semaines (lundis) entre deux dates incluses */
export function mondaysBetween(start: string, end: string): string[] {
  const out: string[] = []
  for (let m = mondayOf(start); m <= end; m = addDays(m, 7)) out.push(m)
  return out
}

/** Semaines en surcharge si on ajoute (ou modifie) une affectation */
export function overloadIfAssigned(
  member: Member, absences: Absence[], existing: Assignment[],
  candidate: { start_date: string; end_date: string; days_per_week: number },
  ignoreId?: string
) {
  const others = existing.filter(a => a.member_id === member.id && a.id !== ignoreId)
  const cand: Assignment = { id: "new", member_id: member.id, project_id: "", note: null, ...candidate }
  const result: { monday: string; assigned: number; capacity: number }[] = []
  for (const monday of mondaysBetween(candidate.start_date, candidate.end_date)) {
    const assigned = weekAssigned([...others, cand], monday)
    const capacity = weekCapacity(member, absences, monday)
    if (loadLevel(assigned, capacity) === "over") result.push({ monday, assigned, capacity })
  }
  return result
}

/** Palette des courbes (une couleur par personne ou par projet). */
export const LINE_COLORS = ["#5B9BFF", "#1f9d6b", "#d97706", "#a855f7", "#14b8a6", "#ec4899", "#eab308", "#64748b"]

/** Taux d'occupation en % (plafonné à 200 pour le graphique). */
export function occupancyPct(assigned: number, capacity: number): number {
  if (capacity > 0.001) return Math.round(Math.min((assigned / capacity) * 100, 200))
  return assigned > 0.001 ? 200 : 0
}

/** Disponibilité d'une personne sur une période : jours libres par semaine (capacité moins charge affectée). */
export function availability(member: Member, absences: Absence[], assignments: Assignment[], start: string, end: string) {
  const mine = assignments.filter(a => a.member_id === member.id)
  const weeks = mondaysBetween(start, end).map(monday => {
    const cap = weekCapacity(member, absences, monday)
    const used = weekAssigned(mine, monday)
    return { monday, cap, used, free: Math.max(0, cap - used) }
  })
  const minFree = weeks.length ? Math.min(...weeks.map(w => w.free)) : 0
  const avgFree = weeks.length ? weeks.reduce((x, w) => x + w.free, 0) / weeks.length : 0
  return { weeks, minFree, avgFree }
}

/** Semaines en surcharge pour toute l'équipe sur les N prochaines semaines. */
export function upcomingOverloads(members: Member[], absences: Absence[], assignments: Assignment[], weeksAhead = 4) {
  const start = mondayOf(todayIso())
  const out: { name: string; monday: string; assigned: number; capacity: number }[] = []
  for (const m of members) {
    const mine = assignments.filter(a => a.member_id === m.id)
    for (let i = 0; i < weeksAhead; i++) {
      const monday = addDays(start, i * 7)
      const assigned = weekAssigned(mine, monday)
      const capacity = weekCapacity(m, absences, monday)
      if (loadLevel(assigned, capacity) === "over") out.push({ name: m.name, monday, assigned, capacity })
    }
  }
  return out
}
