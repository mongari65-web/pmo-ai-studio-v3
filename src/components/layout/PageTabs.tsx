"use client"
import Link from "next/link"
import { usePathname } from "next/navigation"

/** Onglets en haut de page : relie des pages voisines regroupées sous une seule entrée du menu. */
export default function PageTabs({ tabs }: { tabs: { href: string; label: string }[] }) {
  const pathname = usePathname()
  return (
    <div className="no-print" style={{ display:"flex", gap:6, padding:"14px 28px 0", background:"var(--bg)" }}>
      {tabs.map(t => {
        const active = pathname === t.href || pathname.startsWith(t.href + "/")
        return (
          <Link key={t.href} href={t.href}
            style={{ padding:"7px 16px", borderRadius:8, fontSize:13, fontWeight:active?600:500, textDecoration:"none",
              background:active?"var(--primary-bg)":"transparent", color:active?"var(--primary-light)":"var(--text-2)",
              border:active?"1px solid var(--primary-light)":"1px solid var(--border)" }}>
            {t.label}
          </Link>
        )
      })}
    </div>
  )
}
