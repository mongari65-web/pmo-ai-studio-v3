"use client"
import { useLayoutEffect } from "react"
import { applyTheme, readTheme } from "@/hooks/useTheme"

// Le thème clair ne s'applique que dans l'application (pas sur la landing ni le login)
export default function AppGroupLayout({ children }: { children: React.ReactNode }) {
  useLayoutEffect(() => {
    applyTheme(readTheme())
    return () => applyTheme("dark")
  }, [])
  return <>{children}</>
}
