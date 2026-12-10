"use client"
import {
  LinkSimple, ChartBar, Target, Warning, Brain, MapTrifold, CalendarCheck, TreeStructure, FrameCorners,
  ShareNetwork, MagnifyingGlass, ArrowsClockwise, Package, Megaphone, PushPin, ClipboardText, CalendarBlank,
  FileText, Coins, UsersThree, Flag,
} from "@phosphor-icons/react"

// Remplace l'emoji d'un titre d'outil par une icône duotone (même emoji → même icône)
const MAP: Record<string, [any, string]> = {
  "🔗": [LinkSimple, "#5EEAD4"], "📊": [ChartBar, "#5B9BFF"], "🎯": [Target, "#F3C969"], "⚠️": [Warning, "#FF8A80"],
  "🧠": [Brain, "#B9A8FF"], "🗺️": [MapTrifold, "#5EEAD4"], "🗓️": [CalendarCheck, "#5EEAD4"], "🗂️": [TreeStructure, "#5B9BFF"],
  "🖼️": [FrameCorners, "#5EEAD4"], "🔵": [ShareNetwork, "#5B9BFF"], "🔍": [MagnifyingGlass, "#B9A8FF"], "🔄": [ArrowsClockwise, "#7EE0A8"],
  "📦": [Package, "#5B9BFF"], "📣": [Megaphone, "#5EEAD4"], "📌": [PushPin, "#F3C969"], "📋": [ClipboardText, "#5B9BFF"],
  "📅": [CalendarBlank, "#5B9BFF"], "📄": [FileText, "#B9A8FF"], "💰": [Coins, "#F3C969"], "👥": [UsersThree, "#5EEAD4"], "🏁": [Flag, "#F3C969"],
}

export default function EmojiIcon({ emoji, size = 34 }: { emoji: string; size?: number }) {
  const m = MAP[emoji]
  if (!m) return <span style={{ fontSize: Math.round(size * 0.65) }}>{emoji}</span>
  const Ic = m[0]
  return <Ic size={size} weight="duotone" color={m[1]} style={{ flexShrink: 0 }} />
}
