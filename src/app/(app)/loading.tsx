// Écran de chargement affiché pendant le changement de page (au lieu d'un écran vide)
export default function Loading() {
  return (
    <div style={{ minHeight: "100dvh", background: "var(--bg)", display: "flex", alignItems: "center", justifyContent: "center", flexDirection: "column", gap: 14 }}>
      <div style={{ width: 34, height: 34, borderRadius: "50%", border: "3px solid var(--border)", borderTopColor: "#7B5EFF", animation: "pmo-spin 0.8s linear infinite" }} />
      <span style={{ fontSize: 13, color: "var(--text-3)" }}>Chargement…</span>
      <style>{"@keyframes pmo-spin{to{transform:rotate(360deg)}}"}</style>
    </div>
  )
}
