import { ImageResponse } from "next/og"
import { ARTICLES } from "@/lib/blog-data"

export const alt = "Article du blog PMO AI Studio"
export const size = { width: 1200, height: 630 }
export const contentType = "image/png"

// Image de partage générée pour chaque article (titre sur fond crème, marque PMO AI Studio)
export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const article = ARTICLES.find(a => a.slug === slug)
  const title = article?.title ?? "PMO AI Studio"
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "#F5F3EE", padding: "64px 72px", borderLeft: "22px solid #0E265C" }}>
        <div style={{ display: "flex", alignItems: "center" }}>
          <div style={{ width: 56, height: 56, borderRadius: 14, background: "#F4BC34", color: "#0E265C", fontSize: 38, fontWeight: 800, display: "flex", alignItems: "center", justifyContent: "center" }}>P</div>
          <div style={{ marginLeft: 20, fontSize: 36, fontWeight: 700, color: "#0E265C" }}>PMO AI Studio</div>
        </div>
        <div style={{ display: "flex", fontSize: title.length > 70 ? 56 : 66, fontWeight: 800, color: "#0E265C", lineHeight: 1.15 }}>{title}</div>
        <div style={{ display: "flex", fontSize: 30, color: "#50597A" }}>Blog · pmoai.studio</div>
      </div>
    ),
    { ...size }
  )
}
