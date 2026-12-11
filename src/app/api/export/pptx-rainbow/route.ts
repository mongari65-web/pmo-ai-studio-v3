import { requireFeature } from "@/lib/auth/access"
import { requireUser } from "@/lib/auth/require-user"
import { NextRequest, NextResponse } from "next/server"
import sharp from "sharp"

export const runtime = "nodejs"

const t = (v: unknown) => String(v ?? "")
const hex = (c: string) => t(c).replace("#", "")

// Icônes (traits arrondis, style Lucide) converties en PNG pour le PowerPoint
const ICONS: Record<string, string> = {
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/>',
  cloud: '<path d="M12 2v2M4.93 4.93l1.41 1.41M20 12h2M19.07 4.93l-1.41 1.41M15.947 12.65a4 4 0 0 0-5.925-4.128M13 22H7a5 5 0 1 1 4.9-6H13a3 3 0 0 1 0 6Z"/>',
  rain: '<path d="M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242M16 14v6M8 14v6M12 16v6"/>',
  up: '<path d="M16 7h6v6M22 7l-8.5 8.5-5-5L2 17"/>',
  flat: '<path d="M5 12h14M12 5l7 7-7 7"/>',
  down: '<path d="M16 17h6v-6M22 17l-8.5-8.5-5 5L2 7"/>',
}
async function iconPng(name: string, color: string): Promise<string> {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="256" height="256" viewBox="0 0 24 24" fill="none" stroke="${color}" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${ICONS[name]}</svg>`
  const buf = await sharp(Buffer.from(svg)).png().toBuffer()
  return "image/png;base64," + buf.toString("base64")
}
async function svgPng(svg: string): Promise<string> {
  const buf = await sharp(Buffer.from(svg)).png().toBuffer()
  return "image/png;base64," + buf.toString("base64")
}

export async function POST(req: NextRequest) {
  const guard = await requireUser()
  if (!guard.ok) return guard.response
  const feat = await requireFeature("export-pptx")
  if (!feat.ok) return feat.response
  try {
    const d = await req.json()
    const PptxGenJS = (await import("pptxgenjs")).default
    const pptx = new PptxGenJS()
    pptx.layout = "LAYOUT_WIDE" // 13.33 x 7.5
    pptx.author = "PMO AI Studio"
    pptx.title = "RAINBOW - " + t(d.projectName)

    const pcol = hex(d.color || "2F6FED")
    const ragHex = hex(d.ragColor || "ef4444")
    const WHITE = "FFFFFF", BORDER = "E2E8F0", CARD = "F1F5F9", MUTED = "64748B", PALE = "94A3B8", INK = "1E293B"
    const FONT = "Calibri"

    // ───────── Slide 1 : bandeau (dégradé bleu → violet → rouge) ─────────
    // Fond : photo du bandeau (public/rainbow-banner.jpg, sinon public/banner.jpg) avec un simple voile noir pour la lisibilité
    const veil = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="2000" height="1125"><defs><linearGradient id="g" x1="0" x2="1" y1="0" y2="0"><stop offset="0" stop-color="#000" stop-opacity="0.6"/><stop offset="0.55" stop-color="#000" stop-opacity="0.35"/><stop offset="1" stop-color="#000" stop-opacity="0.1"/></linearGradient></defs><rect width="2000" height="1125" fill="url(#g)"/></svg>`)
    let gradBuf: Buffer | null = null
    for (const name of ["/rainbow-banner.jpg", "/banner.jpg"]) {
      try {
        const img = await fetch(new URL(name, req.url))
        if (!img.ok) continue
        const photo = Buffer.from(await img.arrayBuffer())
        gradBuf = await sharp(photo).resize(2000, 1125, { fit: "cover" }).composite([{ input: veil }]).png().toBuffer()
        break
      } catch {}
    }
    if (!gradBuf) gradBuf = await sharp({ create: { width: 2000, height: 1125, channels: 3, background: "#0F172A" } }).composite([{ input: veil }]).png().toBuffer()
    const grad = "image/png;base64," + gradBuf.toString("base64")
    const s1 = pptx.addSlide()
    s1.addImage({ data: grad, x: 0, y: 0, w: 13.33, h: 7.5 })
    // Logo PMO AI Studio
    try {
      const lg = await fetch(new URL("/logo-pmo.svg", req.url))
      if (lg.ok) {
        const png = await sharp(Buffer.from(await lg.arrayBuffer()), { density: 300 }).resize(512, 512, { fit: "contain", background: { r: 0, g: 0, b: 0, alpha: 0 } }).png().toBuffer()
        s1.addImage({ data: "image/png;base64," + png.toString("base64"), x: 0.6, y: 0.45, w: 0.95, h: 0.95 })
      }
    } catch {}
    s1.addText("RAPPORT DE GOUVERNANCE — PMO AI STUDIO", { x: 0.6, y: 1.6, w: 8, h: 0.4, fontSize: 13, color: "E2E8F0", bold: true, charSpacing: 3, fontFace: FONT })
    s1.addText(t(d.projectName), { x: 0.6, y: 2.0, w: 8.2, h: 1.5, fontSize: 38, color: WHITE, bold: true, fontFace: FONT, valign: "top" })
    s1.addText("Rapport du " + t(d.dateLong), { x: 0.6, y: 3.6, w: 8.2, h: 0.5, fontSize: 18, color: WHITE, bold: true, fontFace: FONT })
    const meta: string[] = Array.isArray(d.meta) ? d.meta.map(t) : []
    s1.addText(meta.join("   |   "), { x: 0.6, y: 4.3, w: 8.2, h: 0.8, fontSize: 13, color: "E2E8F0", fontFace: FONT, valign: "top" })

    // Colonne droite : score, alertes, météo, tendance
    const RX = 9.35, RW = 3.5
    s1.addShape(pptx.ShapeType.roundRect, { x: RX, y: 0.35, w: RW, h: 1.75, fill: { color: WHITE }, line: { color: ragHex, pt: 2.5 }, rectRadius: 0.15 })
    s1.addText([{ text: t(d.score), options: { fontSize: 48, bold: true, color: ragHex } }, { text: " / 100", options: { fontSize: 18, color: MUTED } }], { x: RX, y: 0.45, w: RW, h: 0.95, align: "center", fontFace: FONT })
    s1.addText("Score santé", { x: RX, y: 1.35, w: RW, h: 0.3, fontSize: 14, color: "475569", bold: true, align: "center", fontFace: FONT })
    s1.addText(t(d.rag), { x: RX, y: 1.65, w: RW, h: 0.36, fontSize: 18, color: ragHex, bold: true, align: "center", fontFace: FONT })

    const nAl = Number(d.alerts) || 0
    s1.addShape(pptx.ShapeType.roundRect, { x: RX, y: 2.25, w: RW, h: 0.85, fill: { color: nAl > 0 ? "FEE2E2" : "DCFCE7" }, line: { color: nAl > 0 ? "FCA5A5" : "86EFAC", pt: 1 }, rectRadius: 0.1 })
    s1.addText(nAl > 0 ? `${nAl} alerte${nAl > 1 ? "s" : ""}` : "Aucune alerte", { x: RX, y: 2.3, w: RW, h: 0.4, fontSize: 16, bold: true, color: nAl > 0 ? "B91C1C" : "15803D", align: "center", fontFace: FONT })
    if (nAl > 0) s1.addText(`${t(d.raidCrit)} risque(s) critique(s) · ${t(d.jalonsLate)} jalon(s) en retard`, { x: RX, y: 2.68, w: RW, h: 0.3, fontSize: 11, color: "7F1D1D", align: "center", fontFace: FONT })

    const GREY = "FFFFFF"
    const panel = async (y: number, title: string, icons: [string, string][], activeIdx: number, label: string) => {
      s1.addShape(pptx.ShapeType.roundRect, { x: RX, y, w: RW, h: 1.9, fill: { color: pcol }, line: { color: "FFFFFF", pt: 0.75, transparency: 65 }, rectRadius: 0.15 })
      s1.addText(title.toUpperCase(), { x: RX + 0.2, y: y + 0.08, w: RW - 0.4, h: 0.3, fontSize: 11, color: "FFFFFF", charSpacing: 1.5, fontFace: FONT })
      for (let i = 0; i < icons.length; i++) {
        const active = i === activeIdx
        if (active) s1.addShape(pptx.ShapeType.roundRect, { x: RX + 0.15 + i * 1.05, y: y + 0.4, w: 1.05, h: 1.05, fill: { color: "FFFFFF" }, line: { color: "FFFFFF" }, rectRadius: 0.15 })
        const png = await iconPng(icons[i][0], active ? "#" + icons[i][1] : "#" + GREY)
        s1.addImage({ data: png, x: RX + 0.2 + i * 1.05, y: y + 0.45, w: 0.95, h: 0.95, transparency: active ? 0 : 55 })
      }
      s1.addText(label, { x: RX, y: y + 1.48, w: RW, h: 0.35, fontSize: 14, bold: true, color: "FFFFFF", align: "center", fontFace: FONT })
    }
    const mIdx = d.meteoKey === "sun" ? 0 : d.meteoKey === "cloud" ? 1 : 2
    await panel(3.3, "Météo du projet", [["sun", "F59E0B"], ["cloud", "EA580C"], ["rain", "2563EB"]], mIdx, t(d.meteo))
    const tIdx = d.trendKey === "up" ? 0 : d.trendKey === "flat" ? 1 : 2
    await panel(5.35, "Tendance", [["up", "16A34A"], ["flat", "CA8A04"], ["down", "DC2626"]], tIdx, t(d.trend))

    // ───────── Helpers pour les slides suivantes ─────────
    const page = (title: string) => {
      const s = pptx.addSlide()
      s.background = { color: "F8FAFC" }
      s.addText("RAINBOW — " + t(d.projectName) + " · " + t(d.dateLong), { x: 0.4, y: 0.15, w: 12.5, h: 0.35, fontSize: 12, color: MUTED, fontFace: FONT })
      s.addShape(pptx.ShapeType.rect, { x: 0.4, y: 0.52, w: 12.53, h: 0.03, fill: { color: pcol }, line: { color: pcol } })
      s.addText(title, { x: 0.4, y: 0.6, w: 12.5, h: 0.5, fontSize: 22, bold: true, color: INK, fontFace: FONT })
      return s
    }
    const card = (s: any, x: number, y: number, w: number, h: number, title: string) => {
      s.addShape(pptx.ShapeType.roundRect, { x, y, w, h, fill: { color: WHITE }, line: { color: BORDER, pt: 1 }, rectRadius: 0.1 })
      s.addText(title.toUpperCase(), { x: x + 0.2, y: y + 0.1, w: w - 0.4, h: 0.3, fontSize: 11.5, color: MUTED, charSpacing: 1, fontFace: FONT })
    }
    const mini = (s: any, x: number, y: number, w: number, h: number, big: string, small: string, color: string, bigSize = 22) => {
      s.addShape(pptx.ShapeType.roundRect, { x, y, w, h, fill: { color: CARD }, line: { color: CARD, pt: 0.5 }, rectRadius: 0.08 })
      s.addText(big, { x, y: y + 0.08, w, h: h * 0.55, fontSize: bigSize, bold: true, color: hex(color), align: "center", fontFace: FONT })
      s.addText(small, { x, y: y + h * 0.58, w, h: h * 0.35, fontSize: 11, color: PALE, align: "center", fontFace: FONT })
    }

    // ───────── Slide 2 : avancement + budget ─────────
    const s2 = page("Avancement et budget")
    const comp = Number(d.completion) || 0
    card(s2, 0.4, 1.3, 8.2, 3.4, "Avancement du projet")
    s2.addText("Progression globale", { x: 0.6, y: 1.8, w: 5, h: 0.35, fontSize: 14, color: INK, fontFace: FONT })
    s2.addText(comp + " %", { x: 6.8, y: 1.8, w: 1.6, h: 0.35, fontSize: 18, bold: true, color: comp >= 80 ? "22C55E" : comp >= 60 ? "3B82F6" : comp >= 40 ? "F59E0B" : "EF4444", align: "right", fontFace: FONT })
    s2.addShape(pptx.ShapeType.roundRect, { x: 0.6, y: 2.25, w: 7.8, h: 0.28, fill: { color: BORDER }, line: { color: BORDER }, rectRadius: 0.14 })
    if (comp > 0) s2.addShape(pptx.ShapeType.roundRect, { x: 0.6, y: 2.25, w: Math.max(0.3, 7.8 * comp / 100), h: 0.28, fill: { color: ragHex }, line: { color: ragHex }, rectRadius: 0.14 })
    const pg = d.progress ?? {}
    ;[[pg.wbs, "Tâches WBS", "3B82F6"], [pg.done, "Terminées", "22C55E"], [pg.jalonsDone, "Jalons atteints", "22C55E"], [pg.jalonsNext, "Jalons à venir", "3B82F6"]].forEach(([v, l, c], i) => {
      mini(s2, 0.6 + i * 1.98, 3.0, 1.85, 1.4, t(v ?? 0), t(l), t(c), 28)
    })
    card(s2, 8.8, 1.3, 4.13, 4.2, "Budget")
    const pb = Number(d.evm?.pctBudget) || 0
    const arcCol = pb > 90 ? "#ef4444" : pb > 70 ? "#f59e0b" : "#22c55e"
    const donut = await svgPng(`<svg xmlns="http://www.w3.org/2000/svg" width="480" height="480" viewBox="0 0 120 120"><circle cx="60" cy="60" r="50" fill="none" stroke="#e2e8f0" stroke-width="12"/><circle cx="60" cy="60" r="50" fill="none" stroke="${arcCol}" stroke-width="12" stroke-linecap="round" stroke-dasharray="${Math.min(pb, 100) * 3.14} 314" transform="rotate(-90 60 60)"/><text x="60" y="64" fill="#1e293b" font-size="20" font-weight="900" text-anchor="middle" font-family="Arial">${pb}%</text><text x="60" y="80" fill="#64748b" font-size="9" text-anchor="middle" font-family="Arial">consommé</text></svg>`)
    s2.addImage({ data: donut, x: 9.95, y: 1.8, w: 1.9, h: 1.9 })
    ;[["BAC", d.evm?.bac, "475569"], ["AC", d.evm?.ac, "F59E0B"], ["EAC", d.evm?.eac, d.evm?.eacColor || "22C55E"]].forEach(([l, v, c], i) => {
      s2.addText(t(l), { x: 9.0, y: 4.0 + i * 0.6, w: 1.5, h: 0.4, fontSize: 14, color: MUTED, fontFace: FONT })
      s2.addText(t(v), { x: 10.5, y: 4.0 + i * 0.6, w: 2.2, h: 0.4, fontSize: 16, bold: true, color: hex(t(c)), align: "right", fontFace: FONT })
    })

    // ───────── Slide 3 : EVM, courbe S, RAID ─────────
    const s3 = page("Indicateurs EVM — " + t(d.evmMonth))
    const e = d.evm ?? {}
    card(s3, 0.4, 1.3, 12.53, 1.95, "Indicateurs EVM — " + t(d.evmMonth))
    const kp: [string, string, string, string][] = [
      ["BAC", t(e.bac), "Budget total", "475569"], ["EV", t(e.ev), "Valeur acquise", "3B82F6"], ["AC", t(e.ac), "Coût réel", "F59E0B"],
      ["CPI", t(e.cpi), "Perf. coût", t(e.cpiColor)], ["SPI", t(e.spi), "Perf. délai", t(e.spiColor)], ["EAC", t(e.eac), "Estimation finale", t(e.eacColor)], ["CV", t(e.cv), "Écart coût", t(e.cvColor)],
    ]
    kp.forEach(([l, v, sub, c], i) => {
      const x = 0.6 + i * 1.74
      s3.addShape(pptx.ShapeType.roundRect, { x, y: 1.75, w: 1.62, h: 1.3, fill: { color: CARD }, line: { color: hex(c), pt: 0.75, transparency: 70 }, rectRadius: 0.08 })
      s3.addText(l, { x, y: 1.8, w: 1.62, h: 0.28, fontSize: 11, color: PALE, align: "center", fontFace: FONT })
      s3.addText(v, { x, y: 2.1, w: 1.62, h: 0.45, fontSize: 18, bold: true, color: hex(c), align: "center", fontFace: FONT })
      s3.addText(sub, { x, y: 2.65, w: 1.62, h: 0.3, fontSize: 10.5, color: PALE, align: "center", fontFace: FONT })
    })
    // Courbe S
    card(s3, 0.4, 3.45, 6.9, 3.65, "Courbe S EVM")
    const cu = d.curves ?? { pv: [], ev: [], ac: [] }
    const W = 440, H = 160, pL = 10, pR = 10, pT = 10, pB = 24
    const all = [...(cu.pv ?? []), ...(cu.ev ?? []), ...(cu.ac ?? []), 1].map(Number)
    const mV = Math.max(...all)
    const xs = (W - pL - pR) / 11
    const yF = (v: number) => pT + (H - pT - pB) - (v / mV) * (H - pT - pB)
    const pts = (a: number[]) => (a ?? []).map((v, i) => `${pL + i * xs},${yF(Number(v))}`).join(" ")
    const mois = ["Jan", "Fév", "Mar", "Avr", "Mai", "Jun", "Jul", "Aoû", "Sep", "Oct", "Nov", "Déc"]
    const curve = await svgPng(`<svg xmlns="http://www.w3.org/2000/svg" width="1320" height="480" viewBox="0 0 ${W} ${H}" font-family="Arial"><rect width="${W}" height="${H}" fill="#ffffff"/>${[0, 1, 2, 3].map(i => `<line x1="${pL}" x2="${W - pR}" y1="${pT + i * (H - pT - pB) / 3}" y2="${pT + i * (H - pT - pB) / 3}" stroke="#e2e8f0" stroke-width="0.8"/>`).join("")}<polyline points="${pts(cu.pv)}" fill="none" stroke="#3b82f6" stroke-width="2.5" stroke-linejoin="round"/><polyline points="${pts(cu.ev)}" fill="none" stroke="#22c55e" stroke-width="2.5" stroke-linejoin="round"/><polyline points="${pts(cu.ac)}" fill="none" stroke="#f59e0b" stroke-width="2.5" stroke-linejoin="round"/>${mois.map((m, i) => `<text x="${pL + i * xs}" y="${H - 6}" font-size="8" fill="#94a3b8" text-anchor="middle">${m}</text>`).join("")}</svg>`)
    s3.addImage({ data: curve, x: 0.55, y: 3.9, w: 6.6, h: 2.4 })
    ;[["PV", "3B82F6"], ["EV", "22C55E"], ["AC", "F59E0B"]].forEach(([l, c], i) => {
      s3.addShape(pptx.ShapeType.rect, { x: 2.0 + i * 1.3, y: 6.55, w: 0.3, h: 0.07, fill: { color: c }, line: { color: c } })
      s3.addText(l, { x: 2.38 + i * 1.3, y: 6.42, w: 0.8, h: 0.3, fontSize: 11, color: MUTED, fontFace: FONT })
    })
    // RAID
    card(s3, 7.5, 3.45, 5.43, 3.65, "RAID — Résumé")
    const r = d.raid ?? {}
    ;[[r.total, "Total", "475569"], [r.crit, "Critiques", "EF4444"], [r.open, "Ouverts", "F59E0B"], [r.resolved, "Résolus", "22C55E"]].forEach(([v, l, c], i) => {
      mini(s3, 7.7 + i * 1.27, 3.95, 1.18, 1.05, t(v ?? 0), t(l), t(c), 22)
    })
    const top: string[] = Array.isArray(r.top) ? r.top.map(t) : []
    top.forEach((tx, i) => {
      s3.addShape(pptx.ShapeType.roundRect, { x: 7.7, y: 5.2 + i * 0.45, w: 5.03, h: 0.38, fill: { color: "FEF2F2" }, line: { color: "FEF2F2" }, rectRadius: 0.06 })
      s3.addText(tx, { x: 7.8, y: 5.2 + i * 0.45, w: 4.85, h: 0.38, fontSize: 11, color: INK, fontFace: FONT, fit: "shrink" })
    })
    if (!top.length) s3.addText("Aucun risque critique ouvert", { x: 7.7, y: 5.4, w: 5, h: 0.4, fontSize: 12, color: PALE, align: "center", fontFace: FONT })

    // ───────── Slide 4 : jalons, OKR, décisions, équipe ─────────
    const s4 = page("Jalons, OKR, décisions et équipe")
    const j = d.jalons ?? {}
    card(s4, 0.4, 1.3, 6.15, 2.85, "Jalons clés")
    ;[[j.done, "Atteints", "22C55E"], [j.next, "À venir", "3B82F6"], [j.late, "En retard", "EF4444"]].forEach(([v, l, c], i) => {
      mini(s4, 0.6 + i * 1.95, 1.75, 1.8, 0.9, t(v ?? 0), t(l), t(c), 20)
    })
    const jl: { text: string; fill: string; col: string }[] = [
      ...(j.late_list ?? []).map((n: string) => ({ text: t(n) + " — Retard", fill: "FEF2F2", col: "DC2626" })),
      ...(j.next_list ?? []).map((n: any) => ({ text: t(n.name) + " — " + t(n.days) + " j", fill: "EFF6FF", col: "2563EB" })),
    ].slice(0, 4)
    jl.forEach((it, i) => {
      s4.addShape(pptx.ShapeType.roundRect, { x: 0.6, y: 2.8 + i * 0.33, w: 5.75, h: 0.29, fill: { color: it.fill }, line: { color: it.fill }, rectRadius: 0.05 })
      s4.addText(it.text, { x: 0.7, y: 2.8 + i * 0.33, w: 5.55, h: 0.29, fontSize: 10.5, color: it.col, fontFace: FONT, fit: "shrink" })
    })
    if (!jl.length) s4.addText("Aucun jalon défini", { x: 0.6, y: 3.2, w: 5.75, h: 0.4, fontSize: 12, color: PALE, align: "center", fontFace: FONT })

    card(s4, 6.78, 1.3, 6.15, 2.85, "OKR — Progression")
    const ok = d.okr ?? { avg: 0, items: [] }
    if ((ok.items ?? []).length) s4.addText(t(ok.avg) + " % moy.", { x: 10.8, y: 1.38, w: 1.95, h: 0.3, fontSize: 13, bold: true, color: "3B82F6", align: "right", fontFace: FONT })
    ;(ok.items ?? []).forEach((o: any, i: number) => {
      const y = 1.85 + i * 0.57
      const c = o.prog >= 80 ? "22C55E" : o.prog >= 60 ? "3B82F6" : o.prog >= 40 ? "F59E0B" : "EF4444"
      s4.addText(t(o.title), { x: 6.98, y, w: 4.6, h: 0.27, fontSize: 11.5, color: INK, fontFace: FONT, fit: "shrink" })
      s4.addText(t(o.prog) + " %", { x: 11.6, y, w: 1.15, h: 0.27, fontSize: 11.5, bold: true, color: c, align: "right", fontFace: FONT })
      s4.addShape(pptx.ShapeType.roundRect, { x: 6.98, y: y + 0.3, w: 5.77, h: 0.12, fill: { color: BORDER }, line: { color: BORDER }, rectRadius: 0.06 })
      if (o.prog > 0) s4.addShape(pptx.ShapeType.roundRect, { x: 6.98, y: y + 0.3, w: Math.max(0.15, 5.77 * o.prog / 100), h: 0.12, fill: { color: c }, line: { color: c }, rectRadius: 0.06 })
    })
    if (!(ok.items ?? []).length) s4.addText("Aucun OKR défini", { x: 6.98, y: 2.8, w: 5.75, h: 0.4, fontSize: 12, color: PALE, align: "center", fontFace: FONT })

    card(s4, 0.4, 4.35, 6.15, 2.75, "Décisions récentes")
    const dec: any[] = d.decisions ?? []
    dec.slice(0, 4).forEach((x: any, i: number) => {
      const y = 4.8 + i * 0.58
      s4.addShape(pptx.ShapeType.roundRect, { x: 0.6, y, w: 5.75, h: 0.52, fill: { color: "F8FAFC" }, line: { color: BORDER, pt: 0.5 }, rectRadius: 0.06 })
      s4.addText(t(x.title), { x: 0.75, y: y + 0.02, w: 5.5, h: 0.26, fontSize: 11.5, bold: true, color: INK, fontFace: FONT, fit: "shrink" })
      s4.addText(t(x.info), { x: 0.75, y: y + 0.27, w: 5.5, h: 0.22, fontSize: 10, color: PALE, fontFace: FONT, fit: "shrink" })
    })
    if (!dec.length) s4.addText("Aucune décision enregistrée", { x: 0.6, y: 5.4, w: 5.75, h: 0.4, fontSize: 12, color: PALE, align: "center", fontFace: FONT })

    card(s4, 6.78, 4.35, 6.15, 2.75, "Équipe projet")
    const team: string[] = (d.team ?? []).map(t)
    team.slice(0, 6).forEach((m, i) => {
      const y = 4.8 + i * 0.37
      s4.addShape(pptx.ShapeType.ellipse, { x: 6.98, y, w: 0.3, h: 0.3, fill: { color: i === 0 ? "F59E0B" : pcol }, line: { color: WHITE } })
      s4.addText((m[0] ?? "?").toUpperCase(), { x: 6.98, y, w: 0.3, h: 0.3, fontSize: 11, bold: true, color: WHITE, align: "center", fontFace: FONT })
      s4.addText(m, { x: 7.4, y, w: 5.3, h: 0.3, fontSize: 12, color: INK, fontFace: FONT, fit: "shrink" })
    })
    if (!team.length) s4.addText("Aucun membre ajouté", { x: 6.98, y: 5.4, w: 5.75, h: 0.4, fontSize: 12, color: PALE, align: "center", fontFace: FONT })

    const buf = (await pptx.write({ outputType: "nodebuffer" })) as Buffer
    return new NextResponse(new Uint8Array(buf), {
      headers: {
        "Content-Type": "application/vnd.openxmlformats-officedocument.presentationml.presentation",
        "Content-Disposition": 'attachment; filename="rainbow.pptx"',
      },
    })
  } catch (e: any) {
    return NextResponse.json({ error: e.message }, { status: 500 })
  }
}
