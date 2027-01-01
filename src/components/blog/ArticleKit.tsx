"use client"
import { useState } from "react"
import { Play } from "lucide-react"

/**
 * Briques de mise en page des nouveaux articles (un fichier par article dans src/content/articles/).
 * Même rendu pour tous : titres, paragraphes, encadrés, figures (image ou schéma SVG), vidéo.
 */

export function VideoBlock({ youtubeId, title }: { youtubeId: string; title: string }) {
  const [play, setPlay] = useState(false)
  return (
    <div style={{ marginBottom:28 }}>
      <div style={{ position:"relative", width:"100%", aspectRatio:"16 / 9", borderRadius:14, overflow:"hidden", background:"#000", border:"1px solid var(--border)" }}>
        {play ? (
          <iframe src={`https://www.youtube-nocookie.com/embed/${youtubeId}?autoplay=1&rel=0`} title={title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen
            style={{ position:"absolute", inset:0, width:"100%", height:"100%", border:0 }}/>
        ) : (
          <button onClick={() => setPlay(true)} aria-label={`Lire la vidéo : ${title}`}
            style={{ position:"absolute", inset:0, width:"100%", height:"100%", border:"none", padding:0, cursor:"pointer", background:"none" }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={`https://i.ytimg.com/vi/${youtubeId}/maxresdefault.jpg`} alt="" style={{ width:"100%", height:"100%", objectFit:"cover" }}
              onError={e => { (e.target as HTMLImageElement).src = `https://i.ytimg.com/vi/${youtubeId}/hqdefault.jpg` }}/>
            <span style={{ position:"absolute", inset:0, background:"rgba(0,0,0,0.25)" }}/>
            <span style={{ position:"absolute", left:"50%", top:"50%", transform:"translate(-50%,-50%)", width:72, height:72, borderRadius:"50%", background:"#ef4444", display:"flex", alignItems:"center", justifyContent:"center", boxShadow:"0 6px 24px rgba(0,0,0,0.4)" }}>
              <Play size={32} color="#fff" fill="#fff" style={{ marginLeft:4 }}/>
            </span>
          </button>
        )}
      </div>
      <div style={{ fontSize:13, color:"var(--text-3)", marginTop:8, display:"flex", alignItems:"center", gap:6 }}>
        <Play size={12}/> Vidéo de l&apos;article · chaîne « PMO AI Studio »
      </div>
    </div>
  )
}

export function H2({ id, children }: { id?: string; children: React.ReactNode }) {
  return <h2 id={id} style={{ fontSize:24, fontWeight:800, color:"var(--text-1)", margin:"40px 0 14px", lineHeight:1.3, scrollMarginTop:80 }}>{children}</h2>
}

export function H3({ children }: { children: React.ReactNode }) {
  return <h3 style={{ fontSize:18, fontWeight:700, color:"var(--text-1)", margin:"26px 0 10px", lineHeight:1.35 }}>{children}</h3>
}

export function P({ children }: { children: React.ReactNode }) {
  return <p style={{ fontSize:16, lineHeight:1.85, color:"var(--text-2)", margin:"0 0 16px" }}>{children}</p>
}

export function UL({ children, ordered }: { children: React.ReactNode; ordered?: boolean }) {
  const st: React.CSSProperties = { fontSize:16, lineHeight:1.85, color:"var(--text-2)", margin:"0 0 18px", paddingLeft:24 }
  return ordered ? <ol style={st}>{children}</ol> : <ul style={st}>{children}</ul>
}

const TONES = {
  info: { c:"#3b82f6", label:"À retenir" },
  tip:  { c:"#22c55e", label:"Astuce" },
  warn: { c:"#f59e0b", label:"Attention" },
  story:{ c:"#8b5cf6", label:"Histoire de terrain" },
}

export function Callout({ tone = "info", title, children }: { tone?: keyof typeof TONES; title?: string; children: React.ReactNode }) {
  const t = TONES[tone]
  return (
    <div style={{ margin:"22px 0", padding:"16px 18px", borderRadius:12, background:t.c+"14", border:"1px solid "+t.c+"44", borderLeft:"5px solid "+t.c }}>
      <div style={{ fontSize:13, fontWeight:800, color:t.c, marginBottom:6, textTransform:"uppercase", letterSpacing:0.6 }}>{title || t.label}</div>
      <div style={{ fontSize:15.5, lineHeight:1.75, color:"var(--text-1)" }}>{children}</div>
    </div>
  )
}

/** Figure : une image (src, par ex. /blog/<slug>/mon-image.png) OU un schéma (children, SVG) */
export function Figure({ src, alt, caption, children }: { src?: string; alt: string; caption?: string; children?: React.ReactNode }) {
  return (
    <figure style={{ margin:"26px 0" }}>
      <div style={{ borderRadius:14, overflow:"hidden", border:"1px solid var(--border)", background:"var(--bg-card)" }}>
        {src
          // eslint-disable-next-line @next/next/no-img-element
          ? <img src={src} alt={alt} style={{ display:"block", width:"100%", height:"auto" }}/>
          : <div role="img" aria-label={alt} style={{ padding:12 }}>{children}</div>}
      </div>
      {caption && <figcaption style={{ fontSize:13, color:"var(--text-3)", textAlign:"center", marginTop:8, lineHeight:1.5 }}>{caption}</figcaption>}
    </figure>
  )
}

export function KeyPoints({ title = "L'essentiel en 30 secondes", items }: { title?: string; items: string[] }) {
  return (
    <div style={{ margin:"0 0 28px", padding:"18px 20px", borderRadius:14, background:"var(--bg-card)", border:"1px solid var(--border)" }}>
      <div style={{ fontSize:14, fontWeight:800, color:"var(--text-1)", marginBottom:10 }}>{title}</div>
      <ul style={{ margin:0, paddingLeft:20, fontSize:15, lineHeight:1.8, color:"var(--text-2)" }}>
        {items.map((it, i) => <li key={i}>{it}</li>)}
      </ul>
    </div>
  )
}

export function Quote({ children, who }: { children: React.ReactNode; who?: string }) {
  return (
    <blockquote style={{ margin:"26px 0", padding:"6px 0 6px 20px", borderLeft:"4px solid var(--primary)", fontSize:18, lineHeight:1.7, color:"var(--text-1)", fontStyle:"italic" }}>
      {children}
      {who && <footer style={{ fontSize:13, fontStyle:"normal", color:"var(--text-3)", marginTop:6 }}>{who}</footer>}
    </blockquote>
  )
}

/** Bloc « prompt » prêt à copier (pour les articles sur l'IA) */
export function Prompt({ title, children }: { title?: string; children: string }) {
  const [ok, setOk] = useState(false)
  const copy = async () => {
    try { await navigator.clipboard.writeText(children); setOk(true); setTimeout(() => setOk(false), 1800) } catch { /* copie impossible */ }
  }
  return (
    <div style={{ margin:"20px 0", borderRadius:12, border:"1px solid var(--border)", background:"var(--bg-card)", overflow:"hidden" }}>
      <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", padding:"8px 14px", background:"#7B5EFF18", borderBottom:"1px solid var(--border)" }}>
        <span style={{ fontSize:12.5, fontWeight:800, color:"#7B5EFF", textTransform:"uppercase", letterSpacing:0.6 }}>{title || "Prompt à copier"}</span>
        <button onClick={copy} style={{ fontSize:12.5, fontWeight:700, padding:"4px 10px", borderRadius:7, border:"1px solid var(--border)", background:"var(--bg)", color:"var(--text-1)", cursor:"pointer" }}>{ok ? "Copié ✓" : "Copier"}</button>
      </div>
      <pre style={{ margin:0, padding:"14px 16px", whiteSpace:"pre-wrap", fontFamily:"ui-monospace, Menlo, monospace", fontSize:13.5, lineHeight:1.7, color:"var(--text-1)" }}>{children}</pre>
    </div>
  )
}
