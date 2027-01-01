"use client"
import { useCallback, useEffect, useState } from "react"

// Historique de lecture et favoris du blog, mémorisés dans le navigateur (par appareil, sans compte)
const H = "pmo-blog-history"
const F = "pmo-blog-favs"
const EVT = "pmo-blog-local"

function read(k: string): string[] {
  try {
    const v = JSON.parse(localStorage.getItem(k) || "[]")
    return Array.isArray(v) ? v.filter((x): x is string => typeof x === "string") : []
  } catch { return [] }
}
function write(k: string, v: string[]) {
  try { localStorage.setItem(k, JSON.stringify(v)) } catch {}
  window.dispatchEvent(new Event(EVT))
}

export function recordRead(slug: string) {
  write(H, [slug, ...read(H).filter(s => s !== slug)].slice(0, 8))
}

export function useBlogLocal() {
  const [history, setHistory] = useState<string[]>([])
  const [favs, setFavs] = useState<string[]>([])
  useEffect(() => {
    const sync = () => { setHistory(read(H)); setFavs(read(F)) }
    const t = setTimeout(sync, 0)
    window.addEventListener(EVT, sync)
    return () => { clearTimeout(t); window.removeEventListener(EVT, sync) }
  }, [])
  const toggleFav = useCallback((slug: string) => {
    const f = read(F)
    write(F, f.includes(slug) ? f.filter(s => s !== slug) : [slug, ...f])
  }, [])
  const clearHistory = useCallback(() => write(H, []), [])
  return { history, favs, toggleFav, clearHistory }
}
