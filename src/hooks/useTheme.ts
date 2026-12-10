"use client"
import { useCallback, useEffect, useState } from "react"

export type Theme = "dark" | "light"
const KEY = "pmo-theme"

export function applyTheme(t: Theme) {
  if (t === "light") document.documentElement.setAttribute("data-theme", "light")
  else document.documentElement.removeAttribute("data-theme")
}

export function readTheme(): Theme {
  try { return localStorage.getItem(KEY) === "light" ? "light" : "dark" } catch { return "dark" }
}

// Thème clair/sombre mémorisé dans le navigateur (par appareil)
export function useTheme() {
  const [theme, setTheme] = useState<Theme>("dark")
  useEffect(() => {
    setTheme(readTheme())
    const on = () => setTheme(readTheme())
    window.addEventListener("pmo-theme-change", on)
    return () => window.removeEventListener("pmo-theme-change", on)
  }, [])
  const toggle = useCallback(() => {
    const next: Theme = readTheme() === "light" ? "dark" : "light"
    try { localStorage.setItem(KEY, next) } catch {}
    applyTheme(next)
    window.dispatchEvent(new Event("pmo-theme-change"))
  }, [])
  return { theme, toggle }
}
