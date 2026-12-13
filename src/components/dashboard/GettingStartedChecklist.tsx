"use client"
import { useEffect, useMemo, useState } from "react"
import Link from "next/link"
import { CheckCircle2, Circle, X, ChevronDown, ChevronUp } from "lucide-react"
import { createClient } from "@/lib/supabase/client"

// Checklist « Bien démarrer » du Dashboard : 5 étapes cochées automatiquement d'après les données du compte.
// Se masque d'elle-même quand tout est fait ; l'utilisateur peut aussi la fermer (mémorisé sur cet appareil).
const KEY_HIDDEN = "pmo-checklist-hidden"
const KEY_MIN = "pmo-checklist-min"

type Step = { key: string; label: string; hint: string; href: string; done: boolean }

const read = (k: string) => { try { return localStorage.getItem(k) } catch { return null } }
const write = (k: string, v: string) => { try { localStorage.setItem(k, v) } catch { /* stockage indisponible */ } }

export default function GettingStartedChecklist() {
  const supabase = useMemo(() => createClient(), [])
  const [ready, setReady] = useState(false)
  const [hidden, setHidden] = useState(true)
  const [forced, setForced] = useState(false)
  const [min, setMin] = useState(false)
  const [firstProject, setFirstProject] = useState<string | null>(null)
  const [done, setDone] = useState({ project: false, tool: false, team: false, assign: false, profile: false })

  useEffect(() => {
    const t = setTimeout(async () => {
      // ?checklist=1 dans l'adresse : force l'affichage (test, ou pour la revoir)
      const force = new URLSearchParams(window.location.search).get("checklist") === "1"
      setForced(force)
      setHidden(force ? false : read(KEY_HIDDEN) === "1")
      setMin(read(KEY_MIN) === "1")
      const { data: auth } = await supabase.auth.getUser()
      const uid = auth.user?.id
      const count = async (table: string) => {
        const r = await supabase.from(table).select("id", { count: "exact", head: true })
        return r.error ? 0 : (r.count ?? 0)
      }
      const [projs, tools, members, assigns, prof] = await Promise.all([
        supabase.from("projects").select("id").order("created_at", { ascending: true }).limit(1),
        supabase.from("project_tools").select("project_id", { count: "exact", head: true }),
        count("team_members"),
        count("team_assignments"),
        uid ? supabase.from("profiles").select("job_title,company").eq("id", uid).maybeSingle() : Promise.resolve({ data: null }),
      ])
      const pid = (projs.data ?? [])[0]?.id ?? null
      setFirstProject(pid)
      const p = prof.data as { job_title?: string | null; company?: string | null } | null
      setDone({
        project: !!pid,
        tool: (tools.count ?? 0) > 0,
        team: members > 0,
        assign: assigns > 0,
        profile: !!auth.user?.user_metadata?.full_name && !!(p?.job_title || p?.company),
      })
      setReady(true)
    }, 0)
    return () => clearTimeout(t)
  }, [supabase])

  const projBase = firstProject ? `/projects/${firstProject}` : "/guide"
  const steps: Step[] = [
    { key: "project", label: "Créer ton premier projet", hint: "Le Guide CP te pose quelques questions et prépare le projet.", href: "/guide", done: done.project },
    { key: "tool", label: "Remplir un outil du projet", hint: "Ouvre le projet et lance un outil (WBS, risques, jalons…).", href: projBase, done: done.tool },
    { key: "team", label: "Ajouter ton équipe", hint: "Renseigne les personnes, leur rôle et leurs jours par semaine.", href: firstProject ? `${projBase}/equipe-charge` : "/guide", done: done.team },
    { key: "assign", label: "Affecter quelqu'un à un projet", hint: "Pour voir la charge et les surcharges apparaître.", href: firstProject ? `${projBase}/equipe-charge` : "/guide", done: done.assign },
    { key: "profile", label: "Compléter ton profil", hint: "Nom, poste et entreprise.", href: "/settings", done: done.profile },
  ]
  const nb = steps.filter(s => s.done).length
  const total = steps.length
  const next = steps.find(s => !s.done)

  if (!ready || hidden || (nb === total && !forced)) return null
  const close = () => { write(KEY_HIDDEN, "1"); setHidden(true) }
  const toggle = () => { write(KEY_MIN, min ? "0" : "1"); setMin(!min) }

  return (
    <div style={{ background: "var(--bg-card)", border: "1px solid var(--border)", borderRadius: 14, padding: "12px 16px" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap" }}>
        <div style={{ flex: "1 1 200px", minWidth: 0 }}>
          <div style={{ fontSize: 14.5, fontWeight: 700, color: "var(--text-1)" }}>Bien démarrer · {nb}/{total}</div>
          <div style={{ height: 6, background: "var(--bg)", borderRadius: 4, overflow: "hidden", marginTop: 6 }}>
            <div style={{ width: `${(nb / total) * 100}%`, height: "100%", background: "var(--primary)", borderRadius: 4 }} />
          </div>
        </div>
        {min && next && (
          <Link href={next.href} style={{ fontSize: 13, fontWeight: 600, color: "var(--primary-light)", textDecoration: "none" }}>Prochaine étape : {next.label}</Link>
        )}
        <button onClick={toggle} aria-label={min ? "Déplier la checklist" : "Replier la checklist"} style={{ background: "transparent", border: "1px solid var(--border)", borderRadius: 7, padding: "5px 8px", cursor: "pointer", color: "var(--text-3)", display: "inline-flex" }}>
          {min ? <ChevronDown size={14} /> : <ChevronUp size={14} />}
        </button>
        <button onClick={close} aria-label="Masquer la checklist" style={{ background: "transparent", border: "1px solid var(--border)", borderRadius: 7, padding: "5px 8px", cursor: "pointer", color: "var(--text-3)", display: "inline-flex" }}>
          <X size={14} />
        </button>
      </div>
      {!min && (
        <div style={{ display: "grid", gap: 6, marginTop: 10 }}>
          {steps.map(s => (
            <Link key={s.key} href={s.href} style={{ display: "flex", alignItems: "flex-start", gap: 10, padding: "8px 10px", borderRadius: 9, textDecoration: "none", background: s.done ? "transparent" : "var(--bg)", opacity: s.done ? 0.65 : 1 }}>
              {s.done ? <CheckCircle2 size={18} color="#1f9d6b" style={{ flexShrink: 0, marginTop: 1 }} /> : <Circle size={18} color="var(--text-3)" style={{ flexShrink: 0, marginTop: 1 }} />}
              <span style={{ minWidth: 0 }}>
                <span style={{ display: "block", fontSize: 13.5, fontWeight: 600, color: "var(--text-1)", textDecoration: s.done ? "line-through" : "none" }}>{s.label}</span>
                {!s.done && <span style={{ display: "block", fontSize: 12.5, color: "var(--text-3)" }}>{s.hint}</span>}
              </span>
            </Link>
          ))}
        </div>
      )}
    </div>
  )
}
