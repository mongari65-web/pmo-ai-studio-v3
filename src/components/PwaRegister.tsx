"use client"
import { useEffect } from "react"

/** Enregistre le service worker (production uniquement) pour rendre l'application installable. */
export default function PwaRegister() {
  useEffect(() => {
    if (process.env.NODE_ENV !== "production") return
    if (!("serviceWorker" in navigator)) return
    navigator.serviceWorker.register("/sw.js").catch(() => {})
  }, [])
  return null
}
