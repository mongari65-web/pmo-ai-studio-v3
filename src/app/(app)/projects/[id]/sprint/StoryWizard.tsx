"use client"
import { useMemo, useState } from "react"
import { createPortal } from "react-dom"

// Carte du backlog (Epic ou User Story) : superset compatible avec UserStory de la page sprint.
export interface WizardStory {
  id: string; epic: string; title: string; description: string
  points: number; status: "À faire" | "En cours" | "Terminé" | "Bloqué"
  assignee: string; priority: "Critique" | "Haute" | "Moyenne" | "Faible"
  sprintId: string; acceptanceCriteria: string; testType: "BDD" | "TDD" | "Manuel" | ""
  type?: "Epic" | "US"; domain?: string
  persona?: string; want?: string; benefit?: string
  criteria?: { given: string; when: string; then: string }[]
  extraCriteria?: string
  smart?: boolean[]
}

interface Props {
  initial: WizardStory | null            // null = création
  defaultSprintId: string                // "backlog" ou id de sprint
  sprints: { id: string; num: number; goal: string }[]
  knownEpics: string[]
  knownDomains: string[]
  onCancel: () => void
  onSave: (story: WizardStory) => void
}

const FIB = [1, 2, 3, 5, 8, 13, 21]
const STEPS = ["Nature", "Besoin", "Critères", "Estimation", "Tests"]
const SMART_Q = [
  "Spécifique : le besoin est précis, sans ambiguïté ?",
  "Mesurable : on peut vérifier objectivement qu'elle est terminée ?",
  "Atteignable : l'équipe peut la réaliser dans un sprint ?",
  "Réaliste : elle apporte une valeur claire au métier ?",
  "Temporelle : un sprint cible ou une échéance est défini ?",
]

const box: React.CSSProperties = { border: "1px solid var(--border)", borderRadius: 8, padding: "8px 10px", background: "var(--bg)", color: "var(--text-1)", fontSize: 13, width: "100%", boxSizing: "border-box" }
const label: React.CSSProperties = { fontSize: 12, fontWeight: 700, color: "var(--text-1)", marginBottom: 4, display: "block" }
const hint: React.CSSProperties = { fontSize: 12.5, color: "var(--text-3)", marginBottom: 6 }

const Field = ({ q, h, children }: { q: string; h?: string; children: React.ReactNode }) => (
  <div style={{ marginBottom: 12 }}>
    <span style={label}>{q}</span>
    {h && <div style={hint}>{h}</div>}
    {children}
  </div>
)
const Choice = ({ on, onClick, title: t, sub }: { on: boolean; onClick: () => void; title: string; sub: string }) => (
  <button type="button" onClick={onClick}
    style={{ textAlign: "left", flex: 1, minWidth: 150, padding: "10px 12px", borderRadius: 10, cursor: "pointer", background: on ? "rgba(47,111,237,0.12)" : "var(--bg)", border: on ? "2px solid var(--primary)" : "1px solid var(--border)", color: "var(--text-1)" }}>
    <div style={{ fontSize: 13, fontWeight: 700 }}>{t}</div>
    <div style={{ fontSize: 12.5, color: "var(--text-3)", marginTop: 3 }}>{sub}</div>
  </button>
)


export default function StoryWizard({ initial, defaultSprintId, sprints, knownEpics, knownDomains, onCancel, onSave }: Props) {
  const [step, setStep] = useState(0)
  const [type, setType] = useState<"Epic" | "US">(initial?.type ?? "US")
  const [domain, setDomain] = useState(initial?.domain ?? "")
  const [epic, setEpic] = useState(initial?.epic ?? "")
  const [persona, setPersona] = useState(initial?.persona ?? "")
  const [want, setWant] = useState(initial?.want ?? "")
  const [benefit, setBenefit] = useState(initial?.benefit ?? "")
  const [titleManual, setTitleManual] = useState<string | null>(initial ? (initial.persona || initial.want ? null : initial.title) : null)
  const [description, setDescription] = useState(initial?.description ?? "")
  const [criteria, setCriteria] = useState<{ given: string; when: string; then: string }[]>(
    initial?.criteria?.length ? initial.criteria : [{ given: "", when: "", then: "" }])
  const [extraCriteria, setExtraCriteria] = useState(initial?.extraCriteria ?? (initial && !initial.criteria?.length ? initial.acceptanceCriteria : ""))
  const [points, setPoints] = useState<number>(initial?.points ?? 3)
  const [priority, setPriority] = useState<WizardStory["priority"]>(initial?.priority ?? "Moyenne")
  const [smart, setSmart] = useState<boolean[]>(initial?.smart?.length === 5 ? initial.smart : [false, false, false, false, false])
  const [testType, setTestType] = useState<WizardStory["testType"]>(initial?.testType ?? "")
  const [assignee, setAssignee] = useState(initial?.assignee ?? "")
  const [sprintId, setSprintId] = useState(initial?.sprintId ?? defaultSprintId)
  const [status, setStatus] = useState<WizardStory["status"]>(initial?.status ?? "À faire")
  const [error, setError] = useState("")

  const isEpic = type === "Epic"
  const autoTitle = useMemo(() => {
    if (isEpic) return want.trim()
    const p = persona.trim(), w = want.trim(), b = benefit.trim()
    if (!p && !w) return ""
    return `En tant que ${p || "…"}, je veux ${w || "…"}${b ? " afin de " + b : ""}`
  }, [isEpic, persona, want, benefit])
  const title = titleManual ?? (autoTitle || initial?.title || "")
  const smartScore = smart.filter(Boolean).length

  const criteriaText = () => {
    const rows = criteria.filter(c => c.given.trim() || c.when.trim() || c.then.trim())
      .map((c, i) => `Scénario ${i + 1} : Étant donné ${c.given.trim() || "…"}, quand ${c.when.trim() || "…"}, alors ${c.then.trim() || "…"}`)
    return [...rows, extraCriteria.trim()].filter(Boolean).join("\n")
  }

  const save = () => {
    if (!title.trim()) { setError(isEpic ? "Indiquez l'objectif de l'epic (étape Besoin)." : "Renseignez au moins « Que doit-il pouvoir faire ? » (étape Besoin)."); setStep(1); return }
    setError("")
    onSave({
      id: initial?.id ?? "US" + Date.now(),
      type, domain: domain.trim(), epic: epic.trim(),
      persona: persona.trim(), want: want.trim(), benefit: benefit.trim(),
      title: title.trim(), description: description.trim(),
      criteria, extraCriteria: extraCriteria.trim(), acceptanceCriteria: criteriaText(),
      points: isEpic ? 0 : points, priority, smart, testType, assignee: assignee.trim(),
      sprintId, status,
    })
  }

  return createPortal(
    <div onClick={onCancel} style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.55)", zIndex: 9999, display: "flex", alignItems: "center", justifyContent: "center", padding: 12 }}>
      <div onClick={e => e.stopPropagation()} role="dialog" aria-label="Assistant de création"
        style={{ width: "min(760px, 96vw)", maxHeight: "92vh", overflowY: "auto", background: "var(--bg-card)", border: "1px solid var(--border)", borderRadius: 14, padding: 20 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
          <div style={{ fontSize: 15, fontWeight: 800, color: "var(--text-1)" }}>{initial ? "Modifier la carte" : "Nouvelle carte"} : {isEpic ? "Epic" : "User Story"}</div>
          <button type="button" onClick={onCancel} aria-label="Fermer" style={{ background: "transparent", border: "none", color: "var(--text-3)", fontSize: 18, cursor: "pointer" }}>✕</button>
        </div>
        <div style={{ display: "flex", gap: 4, marginBottom: 16 }}>
          {STEPS.map((s, i) => (
            <button key={s} type="button" onClick={() => setStep(i)}
              style={{ flex: 1, padding: "6px 4px", fontSize: 12.5, fontWeight: 700, cursor: "pointer", borderRadius: 6, border: "none", background: i === step ? "var(--primary)" : i < step ? "rgba(34,197,94,0.18)" : "var(--bg)", color: i === step ? "#fff" : "var(--text-2, var(--text-3))" }}>
              {i + 1}. {s}
            </button>
          ))}
        </div>

        {step === 0 && (
          <div>
            <Field q="Quelle est la nature de la carte ?" h="Une epic regroupe plusieurs user stories. Une user story est un besoin livrable en un sprint.">
              <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                <Choice on={type === "US"} onClick={() => setType("US")} title="User Story" sub="Un besoin précis, estimable, testable" />
                <Choice on={type === "Epic"} onClick={() => setType("Epic")} title="Epic" sub="Un grand objectif à découper en stories" />
              </div>
            </Field>
            <Field q="À quel domaine métier appartient-elle ?" h="Exemples : Facturation, Reporting, Sécurité. Choisissez dans la liste ou tapez un nouveau domaine.">
              <input list="sw-domains" value={domain} onChange={e => setDomain(e.target.value)} placeholder="Domaine" style={box} />
              <datalist id="sw-domains">{knownDomains.map(d => <option key={d} value={d} />)}</datalist>
            </Field>
            {!isEpic && (
              <Field q="À quelle epic se rattache-t-elle ?" h="Choisissez une epic existante ou tapez-en une nouvelle. Laissez vide si elle n'en a pas.">
                <input list="sw-epics" value={epic} onChange={e => setEpic(e.target.value)} placeholder="Epic" style={box} />
                <datalist id="sw-epics">{knownEpics.map(d => <option key={d} value={d} />)}</datalist>
              </Field>
            )}
          </div>
        )}

        {step === 1 && (
          <div>
            {isEpic ? (
              <>
                <Field q="Quel est l'objectif métier de l'epic ?" h="Une phrase simple, par exemple « Dématérialiser la facturation fournisseurs »."><input value={want} onChange={e => setWant(e.target.value)} style={box} placeholder="Objectif" /></Field>
                <Field q="Quelle valeur apporte-t-elle ?" h="Gain attendu : temps, coût, qualité, conformité."><input value={benefit} onChange={e => setBenefit(e.target.value)} style={box} placeholder="Valeur attendue" /></Field>
              </>
            ) : (
              <>
                <Field q="Qui a ce besoin ?" h="Le rôle de l'utilisateur, par exemple « un chef de projet »."><input value={persona} onChange={e => setPersona(e.target.value)} style={box} placeholder="un chef de projet" /></Field>
                <Field q="Que doit-il pouvoir faire ?" h="L'action, par exemple « exporter le planning en PDF »."><input value={want} onChange={e => setWant(e.target.value)} style={box} placeholder="exporter le planning en PDF" /></Field>
                <Field q="Pour quelle raison, quelle valeur ?" h="Le bénéfice, par exemple « partager l'avancement avec le comité »."><input value={benefit} onChange={e => setBenefit(e.target.value)} style={box} placeholder="partager l'avancement avec le comité" /></Field>
              </>
            )}
            <Field q="Titre de la carte" h={isEpic ? "Repris de l'objectif ; modifiable." : "Composé automatiquement à partir de vos réponses ; modifiable."}>
              <textarea rows={2} value={title} onChange={e => setTitleManual(e.target.value)} style={{ ...box, resize: "vertical" }} />
            </Field>
            <Field q="Précisions et contexte (facultatif)" h={isEpic ? "Périmètre inclus, exclu, hypothèses." : "Règles de gestion, contraintes, dépendances."}>
              <textarea rows={3} value={description} onChange={e => setDescription(e.target.value)} style={{ ...box, resize: "vertical" }} />
            </Field>
            {error && <div style={{ color: "var(--c-red)", fontSize: 12 }}>{error}</div>}
          </div>
        )}

        {step === 2 && (
          <div>
            {isEpic ? (
              <Field q="Comment saura-t-on que l'epic est réussie ?" h="Listez les résultats attendus, un par ligne.">
                <textarea rows={5} value={extraCriteria} onChange={e => setExtraCriteria(e.target.value)} style={{ ...box, resize: "vertical" }} />
              </Field>
            ) : (
              <>
                <div style={hint}>Un critère d'acceptation décrit une situation qui prouve que la story est terminée : étant donné un contexte, quand une action, alors un résultat.</div>
                {criteria.map((c, i) => (
                  <div key={i} style={{ border: "1px solid var(--border)", borderRadius: 10, padding: 10, marginBottom: 8 }}>
                    <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
                      <span style={{ fontSize: 12, fontWeight: 700, color: "var(--text-1)" }}>Scénario {i + 1}</span>
                      {criteria.length > 1 && <button type="button" onClick={() => setCriteria(criteria.filter((_, j) => j !== i))} style={{ background: "transparent", border: "none", color: "var(--c-red)", cursor: "pointer", fontSize: 12.5 }}>Retirer</button>}
                    </div>
                    {(["given", "when", "then"] as const).map(k => (
                      <div key={k} style={{ marginBottom: 6 }}>
                        <span style={{ fontSize: 12.5, color: "var(--text-3)" }}>{k === "given" ? "Étant donné (le contexte de départ)" : k === "when" ? "Quand (l'action de l'utilisateur)" : "Alors (le résultat attendu)"}</span>
                        <input value={c[k]} onChange={e => setCriteria(criteria.map((r, j) => j === i ? { ...r, [k]: e.target.value } : r))} style={box} />
                      </div>
                    ))}
                  </div>
                ))}
                <button type="button" onClick={() => setCriteria([...criteria, { given: "", when: "", then: "" }])}
                  style={{ padding: "6px 12px", fontSize: 12, fontWeight: 600, borderRadius: 7, border: "1px dashed var(--border)", background: "transparent", color: "var(--text-1)", cursor: "pointer", marginBottom: 12 }}>
                  + Ajouter un scénario
                </button>
                <Field q="Autres critères (facultatif)" h="Contraintes non fonctionnelles : performance, sécurité, accessibilité.">
                  <textarea rows={3} value={extraCriteria} onChange={e => setExtraCriteria(e.target.value)} style={{ ...box, resize: "vertical" }} />
                </Field>
              </>
            )}
          </div>
        )}

        {step === 3 && (
          <div>
            {!isEpic && (
              <Field q="Quelle est la taille de la story, en story points ?" h="Estimation relative, en suite de Fibonacci. Au-dessus de 8, la story est probablement trop grosse.">
                <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                  {FIB.map(n => (
                    <button key={n} type="button" onClick={() => setPoints(n)}
                      style={{ width: 44, height: 40, borderRadius: 8, fontWeight: 800, cursor: "pointer", border: points === n ? "2px solid var(--primary)" : "1px solid var(--border)", background: points === n ? "rgba(47,111,237,0.15)" : "var(--bg)", color: "var(--text-1)" }}>{n}</button>
                  ))}
                </div>
                {points >= 13 && <div style={{ fontSize: 12.5, color: "var(--c-amber)", marginTop: 6 }}>Cette story est grosse : envisagez de la découper en plusieurs stories plus petites.</div>}
              </Field>
            )}
            <Field q="Contrôle SMART : cochez ce qui est vrai" h="Plus il y a de cases cochées, plus la carte est prête à être planifiée.">
              {SMART_Q.map((q, i) => (
                <label key={i} style={{ display: "flex", gap: 8, alignItems: "flex-start", fontSize: 12, color: "var(--text-1)", marginBottom: 6, cursor: "pointer" }}>
                  <input type="checkbox" checked={smart[i]} onChange={e => setSmart(smart.map((v, j) => j === i ? e.target.checked : v))} style={{ marginTop: 2 }} />
                  {q}
                </label>
              ))}
              <div style={{ fontSize: 12, fontWeight: 700, color: smartScore >= 4 ? "var(--c-green)" : smartScore >= 2 ? "var(--c-amber)" : "var(--c-red)" }}>Score SMART : {smartScore} sur 5</div>
            </Field>
            <Field q="Quelle est la priorité ?">
              <select value={priority} onChange={e => setPriority(e.target.value as WizardStory["priority"])} style={box}>
                {["Critique", "Haute", "Moyenne", "Faible"].map(p => <option key={p}>{p}</option>)}
              </select>
            </Field>
          </div>
        )}

        {step === 4 && (
          <div>
            <Field q="Comment sera-t-elle testée ?" h="Choisissez le type de test qui correspond le mieux.">
              <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                <Choice on={testType === "BDD"} onClick={() => setTestType("BDD")} title="BDD" sub="Scénarios métier lisibles par le client (Étant donné, quand, alors)" />
                <Choice on={testType === "TDD"} onClick={() => setTestType("TDD")} title="TDD" sub="Logique technique ou calcul, testés en code par les développeurs" />
                <Choice on={testType === "Manuel"} onClick={() => setTestType("Manuel")} title="Manuel" sub="Parcours ou affichage vérifiés à la main lors de la recette" />
              </div>
              {!testType && <div style={{ fontSize: 12.5, color: "var(--text-3)", marginTop: 6 }}>Conseil : si vous avez écrit des scénarios à l'étape Critères, BDD est le choix naturel.</div>}
            </Field>
            <Field q="Où la placer ?" h="Dans le backlog produit, ou directement dans un sprint.">
              <select value={sprintId} onChange={e => setSprintId(e.target.value)} style={box}>
                <option value="backlog">Backlog produit</option>
                {sprints.map(sp => <option key={sp.id} value={sp.id}>Sprint {sp.num}{sp.goal ? " : " + sp.goal : ""}</option>)}
              </select>
            </Field>
            <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
              <div style={{ flex: 1, minWidth: 180 }}>
                <Field q="Qui s'en occupe ? (facultatif)"><input value={assignee} onChange={e => setAssignee(e.target.value)} style={box} /></Field>
              </div>
              <div style={{ flex: 1, minWidth: 180 }}>
                <Field q="Statut">
                  <select value={status} onChange={e => setStatus(e.target.value as WizardStory["status"])} style={box}>
                    {["À faire", "En cours", "Terminé", "Bloqué"].map(v => <option key={v}>{v}</option>)}
                  </select>
                </Field>
              </div>
            </div>
          </div>
        )}

        <div style={{ display: "flex", justifyContent: "space-between", gap: 8, marginTop: 16, flexWrap: "wrap" }}>
          <button type="button" onClick={onCancel} style={{ padding: "8px 14px", borderRadius: 8, border: "1px solid var(--border)", background: "transparent", color: "var(--text-1)", cursor: "pointer", fontSize: 12 }}>Annuler</button>
          <div style={{ display: "flex", gap: 8 }}>
            {step > 0 && <button type="button" onClick={() => setStep(step - 1)} style={{ padding: "8px 14px", borderRadius: 8, border: "1px solid var(--border)", background: "transparent", color: "var(--text-1)", cursor: "pointer", fontSize: 12 }}>Précédent</button>}
            {step < STEPS.length - 1 && <button type="button" onClick={() => setStep(step + 1)} style={{ padding: "8px 14px", borderRadius: 8, border: "none", background: "var(--primary)", color: "#fff", cursor: "pointer", fontSize: 12, fontWeight: 700 }}>Suivant</button>}
            <button type="button" onClick={save} style={{ padding: "8px 14px", borderRadius: 8, border: "none", background: "#22c55e", color: "#fff", cursor: "pointer", fontSize: 12, fontWeight: 700 }}>Enregistrer</button>
          </div>
        </div>
      </div>
    </div>
  , document.body)
}
