"use client"
import { useCallback, useEffect, useState } from "react"
import { createClient } from "@/lib/supabase/client"
import { toast } from "sonner"

type Row = { id: string; user_id: string; kind: string; rating: number | null; message: string; page: string | null; status: string; created_at: string }
const KIND: Record<string, string> = { idee: "Idée", bug: "Problème", question: "Question", autre: "Autre" }
const STATUS = [{ k: "nouveau", l: "Nouveau" }, { k: "lu", l: "Lu" }, { k: "traite", l: "Traité" }]

export default function AdminFeedbackPage() {
  const [supabase] = useState(() => createClient())
  const [rows, setRows] = useState<Row[]>([])
  const [filter, setFilter] = useState("all")
  const [loading, setLoading] = useState(true)

  const load = useCallback(async () => {
    const { data, error } = await supabase.from("feedback").select("*").order("created_at", { ascending: false }).limit(300)
    if (error) toast.error("Chargement impossible : " + error.message)
    setRows((data ?? []) as Row[])
    setLoading(false)
  }, [supabase])

  useEffect(() => { const t = setTimeout(load, 0); return () => clearTimeout(t) }, [load])

  const setStatus = async (id: string, status: string) => {
    const { error } = await supabase.from("feedback").update({ status }).eq("id", id)
    if (error) { toast.error(error.message); return }
    setRows(r => r.map(x => x.id === id ? { ...x, status } : x))
  }

  const shown = rows.filter(r => filter === "all" || r.status === filter)
  const rated = rows.filter(r => r.rating)
  const avg = rated.length ? rated.reduce((s, r) => s + (r.rating ?? 0), 0) / rated.length : 0

  return (
    <div style={{ padding: 24 }}>
      <h1 style={{ fontSize: 22, fontWeight: 800, color: "var(--text-1)", margin: "0 0 4px" }}>Avis des utilisateurs</h1>
      <p style={{ fontSize: 13.5, color: "var(--text-3)", margin: "0 0 14px" }}>
        {rows.length} avis · {rows.filter(r => r.status === "nouveau").length} nouveau(x){rated.length ? ` · note moyenne ${avg.toFixed(1).replace(".", ",")} / 5` : ""}
      </p>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginBottom: 14 }}>
        {[{ k: "all", l: "Tous" }, ...STATUS].map(s => (
          <button key={s.k} onClick={() => setFilter(s.k)} style={{ padding: "5px 14px", borderRadius: 20, fontSize: 13, cursor: "pointer", fontFamily: "inherit",
            border: "1px solid " + (filter === s.k ? "var(--primary)" : "var(--border)"), background: filter === s.k ? "var(--primary-bg)" : "transparent", color: filter === s.k ? "var(--primary-light)" : "var(--text-2)" }}>{s.l}</button>
        ))}
      </div>
      {loading ? <div style={{ color: "var(--text-3)" }}>Chargement…</div> : shown.length === 0 ? <div style={{ color: "var(--text-3)" }}>Aucun avis.</div> : (
        <div style={{ display: "grid", gap: 10 }}>
          {shown.map(r => (
            <div key={r.id} style={{ background: "var(--bg-card)", border: "1px solid var(--border)", borderRadius: 12, padding: 14 }}>
              <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 8, marginBottom: 8, fontSize: 12.5, color: "var(--text-3)" }}>
                <b style={{ color: "var(--primary-light)" }}>{KIND[r.kind] ?? r.kind}</b>
                {r.rating ? <span>{"★".repeat(r.rating)}{"☆".repeat(5 - r.rating)}</span> : null}
                <span>{new Date(r.created_at).toLocaleString("fr-FR", { dateStyle: "short", timeStyle: "short" })}</span>
                {r.page && <span>depuis {r.page}</span>}
                <span style={{ marginLeft: "auto" }}>
                  <select value={r.status} onChange={e => setStatus(r.id, e.target.value)} style={{ padding: "3px 6px", border: "1px solid var(--border)", borderRadius: 6, background: "var(--bg)", color: "var(--text-1)", fontFamily: "inherit" }}>
                    {STATUS.map(s => <option key={s.k} value={s.k}>{s.l}</option>)}
                  </select>
                </span>
              </div>
              <div style={{ fontSize: 14, color: "var(--text-1)", whiteSpace: "pre-wrap", overflowWrap: "anywhere" }}>{r.message}</div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
