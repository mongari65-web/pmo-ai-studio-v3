"use client"
import { useCallback, useEffect, useMemo, useState } from "react"
import Link from "next/link"
import AppLayout from "@/components/layout/AppLayout"
import BackButton from "@/components/ui/BackButton"
import { createClient } from "@/lib/supabase/client"
import { toast } from "sonner"
import { Download, Trash2, ExternalLink, FileText } from "lucide-react"

type Row = {
  id: string
  title: string
  format: string
  project_name: string | null
  page: string | null
  created_at: string
}

const fmtDate = (iso: string) =>
  new Date(iso).toLocaleString("fr-FR", { day: "2-digit", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" })

export default function ExportsPage() {
  const [supabase] = useState(() => createClient())
  const [rows, setRows] = useState<Row[]>([])
  const [loading, setLoading] = useState(true)
  const [missing, setMissing] = useState(false)
  const [filter, setFilter] = useState("Tous")

  const load = useCallback(async () => {
    const { data, error } = await supabase
      .from("export_history")
      .select("id, title, format, project_name, page, created_at")
      .order("created_at", { ascending: false })
      .limit(200)
    if (error) {
      if (error.code === "42P01" || /does not exist|schema cache/i.test(error.message)) setMissing(true)
      else toast.error("Chargement impossible : " + error.message)
    } else setRows((data ?? []) as Row[])
    setLoading(false)
  }, [supabase])

  useEffect(() => { const t = setTimeout(load, 0); return () => clearTimeout(t) }, [load])

  const formats = useMemo(() => ["Tous", ...Array.from(new Set(rows.map(r => r.format)))], [rows])
  const shown = filter === "Tous" ? rows : rows.filter(r => r.format === filter)

  const remove = async (id: string) => {
    const { error } = await supabase.from("export_history").delete().eq("id", id)
    if (error) { toast.error("Suppression impossible"); return }
    setRows(r => r.filter(x => x.id !== id))
  }

  return (
    <AppLayout>
      <div style={{ padding: "20px 24px", maxWidth: 860 }}>
        <BackButton href="/dashboard" />
        <h1 style={{ fontSize: 22, fontWeight: 800, color: "var(--text-1)", margin: "14px 0 4px" }}>Mes exports</h1>
        <p style={{ fontSize: 14, color: "var(--text-3)", margin: "0 0 18px" }}>
          L&apos;historique de tes exports (Excel, PDF, PowerPoint, e-mail…). Les fichiers ne sont pas stockés : pour en obtenir un à jour, rouvre l&apos;outil et exporte à nouveau.
        </p>

        {missing && (
          <div style={{ background: "var(--bg-card)", border: "1px solid var(--border)", borderRadius: 12, padding: 16, fontSize: 14, color: "var(--text-2)" }}>
            L&apos;historique n&apos;est pas encore activé.
          </div>
        )}

        {!missing && (
          <>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginBottom: 14 }}>
              {formats.map(f => (
                <button key={f} onClick={() => setFilter(f)} style={{ padding: "6px 14px", borderRadius: 20, fontSize: 13, cursor: "pointer", fontFamily: "inherit",
                  border: "1px solid " + (filter === f ? "var(--primary)" : "var(--border)"), background: filter === f ? "var(--primary-bg)" : "transparent", color: filter === f ? "var(--primary-light)" : "var(--text-2)" }}>{f}</button>
              ))}
            </div>

            {loading ? (
              <div style={{ color: "var(--text-3)", fontSize: 14 }}>Chargement…</div>
            ) : shown.length === 0 ? (
              <div style={{ background: "var(--bg-card)", border: "1px dashed var(--border)", borderRadius: 14, padding: 28, textAlign: "center", color: "var(--text-3)", fontSize: 14 }}>
                <Download size={26} style={{ marginBottom: 8 }} />
                <div>Aucun export pour l&apos;instant.</div>
                <div style={{ marginTop: 4 }}>Utilise le bouton « Exporter » dans un outil : il apparaîtra ici.</div>
              </div>
            ) : (
              <div style={{ display: "grid", gap: 8 }}>
                {shown.map(r => (
                  <div key={r.id} style={{ background: "var(--bg-card)", border: "1px solid var(--border)", borderRadius: 12, padding: "12px 14px", display: "flex", alignItems: "center", gap: 12, flexWrap: "wrap" }}>
                    <FileText size={18} color="var(--primary-light)" style={{ flexShrink: 0 }} />
                    <div style={{ flex: 1, minWidth: 180 }}>
                      <div style={{ fontSize: 14, fontWeight: 700, color: "var(--text-1)" }}>{r.title}</div>
                      <div style={{ fontSize: 12.5, color: "var(--text-3)" }}>{r.project_name ? r.project_name + " · " : ""}{fmtDate(r.created_at)}</div>
                    </div>
                    <span style={{ fontSize: 12.5, padding: "3px 10px", borderRadius: 20, border: "1px solid var(--border)", color: "var(--text-2)" }}>{r.format}</span>
                    {r.page && (
                      <Link href={r.page} style={{ display: "inline-flex", alignItems: "center", gap: 5, fontSize: 13, color: "var(--primary-light)", textDecoration: "none" }}>
                        <ExternalLink size={13} /> Rouvrir l&apos;outil
                      </Link>
                    )}
                    <button onClick={() => remove(r.id)} aria-label="Retirer de l'historique" title="Retirer de l'historique" style={{ background: "transparent", border: "none", cursor: "pointer", color: "var(--text-3)", padding: 4 }}>
                      <Trash2 size={15} />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </>
        )}
      </div>
    </AppLayout>
  )
}
