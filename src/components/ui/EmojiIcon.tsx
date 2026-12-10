"use client"
import React from "react"
import {
  LinkSimple, ChartBar, Target, Warning, Brain, MapTrifold, CalendarCheck, TreeStructure, FrameCorners,
  ShareNetwork, MagnifyingGlass, ArrowsClockwise, Package, Megaphone, PushPin, ClipboardText, CalendarBlank,
  FileText, Coins, UsersThree, Flag, User, CheckCircle, NotePencil, Gear, Trash, PencilSimple, Eye,
  Lightbulb, BookOpen, Cards, Lightning, Prohibit, ChartLineUp, Handshake, Phone, Bank, Newspaper, LockKey, Hourglass, XCircle, Broadcast, Wrench, Microscope, Barbell, Camera, FloppyDisk, Globe, Flask, Tag, ChatCircle, Envelope, Rocket, ShieldCheck,
} from "@phosphor-icons/react"

// Remplace un emoji par une icône duotone (même emoji → même icône). Les pastilles 🟢🟡🔴 ne sont PAS remplacées.
const MAP: Record<string, [any, string]> = {
  "🔗": [LinkSimple, "#5EEAD4"], "📊": [ChartBar, "#5B9BFF"], "🎯": [Target, "#F3C969"], "⚠": [Warning, "#FF8A80"],
  "🧠": [Brain, "#B9A8FF"], "🗺": [MapTrifold, "#5EEAD4"], "🗓": [CalendarCheck, "#5EEAD4"], "🗂": [TreeStructure, "#5B9BFF"],
  "🖼": [FrameCorners, "#5EEAD4"], "🔵": [ShareNetwork, "#5B9BFF"], "🔍": [MagnifyingGlass, "#B9A8FF"], "🔄": [ArrowsClockwise, "#7EE0A8"],
  "📦": [Package, "#5B9BFF"], "📣": [Megaphone, "#5EEAD4"], "📌": [PushPin, "#F3C969"], "📋": [ClipboardText, "#5B9BFF"],
  "📅": [CalendarBlank, "#5B9BFF"], "📄": [FileText, "#B9A8FF"], "💰": [Coins, "#F3C969"], "👥": [UsersThree, "#5EEAD4"], "🏁": [Flag, "#F3C969"],
  "👤": [User, "#5B9BFF"], "✅": [CheckCircle, "#7EE0A8"], "📝": [NotePencil, "#B9A8FF"], "⚙": [Gear, "#9AA8BD"],
  "🗑": [Trash, "#FF8A80"], "✏": [PencilSimple, "#5B9BFF"], "👁": [Eye, "#9AA8BD"], "💡": [Lightbulb, "#F3C969"],
  "📖": [BookOpen, "#B9A8FF"], "🃏": [Cards, "#5B9BFF"], "⚡": [Lightning, "#F3C969"], "⛔": [Prohibit, "#9AA8BD"],
  "📈": [ChartLineUp, "#7EE0A8"], "🤝": [Handshake, "#5EEAD4"], "💬": [ChatCircle, "#5EEAD4"], "📧": [Envelope, "#5B9BFF"],
  "🧪": [Flask, "#7EE0A8"], "🏷": [Tag, "#9AA8BD"],
  "📞": [Phone, "#5EEAD4"], "🏛": [Bank, "#B9A8FF"], "📰": [Newspaper, "#9AA8BD"], "🔐": [LockKey, "#F3C969"],
  "⏳": [Hourglass, "#F3C969"], "❌": [XCircle, "#FF8A80"], "📡": [Broadcast, "#5EEAD4"], "🔧": [Wrench, "#9AA8BD"],
  "🔬": [Microscope, "#B9A8FF"], "💪": [Barbell, "#7EE0A8"], "📸": [Camera, "#5B9BFF"], "💾": [FloppyDisk, "#5B9BFF"], "🌍": [Globe, "#5EEAD4"], "📐": [FrameCorners, "#5EEAD4"],
  "🚀": [Rocket, "#F3C969"], "🛡": [ShieldCheck, "#7EE0A8"],
}
const norm = (e: string) => e.replace(/️/g, "")
const RE = new RegExp("(" + Object.keys(MAP).map(k => k + "\\uFE0F?").join("|") + ")", "g")

export default function EmojiIcon({ emoji, size = 34 }: { emoji: string; size?: number }) {
  const m = MAP[norm(emoji)]
  if (!m) return <span style={{ fontSize: Math.round(size * 0.65) }}>{emoji}</span>
  const Ic = m[0]
  return <Ic size={size} weight="duotone" color={m[1]} style={{ flexShrink: 0 }} />
}

// Petite icône alignée dans une ligne de texte
export function Emo({ e, size = 15 }: { e: string; size?: number }) {
  const m = MAP[norm(e)]
  if (!m) return <>{e}</>
  const Ic = m[0]
  return <Ic size={size} weight="duotone" color={m[1]} style={{ verticalAlign: "-3px", flexShrink: 0 }} />
}

// Affiche un texte en remplaçant les emojis connus par des icônes
export function EText({ children, size = 15 }: { children: React.ReactNode; size?: number }) {
  if (typeof children !== "string") return <>{children}</>
  const parts = children.split(RE)
  return <>{parts.map((p, i) => (MAP[norm(p)] ? <Emo key={i} e={p} size={size} /> : <React.Fragment key={i}>{p}</React.Fragment>))}</>
}
