"use client"
import { useState, useEffect } from "react"
import PublicBlogLayout from "@/components/layout/PublicBlogLayout"
import Link from "next/link"
import { Search, Clock, ArrowRight, Star, Zap, Heart, Compass, Award, TrendingUp, Sparkles, BookOpen, Map, Gauge, Layers, RefreshCw, Settings, Link2, Users, Bot } from "lucide-react"
import { ARTICLES, CATEGORIES } from "@/lib/blog-data"
import { useBlogLocal } from "@/lib/blog-local"
import { BlogLeftSidebar, BlogRightSidebar, NewsletterForm } from "@/components/blog/BlogSidebars"

const PARCOURS = [
  { label:"Démarrer un projet", sub:"Cadrage, planning, budget", cat:"cadrage", color:"#3b82f6", Icon:Compass },
  { label:"Me certifier", sub:"PMP, PRINCE2, SAFe", cat:"certification", color:"#f59e0b", Icon:Award },
  { label:"Piloter mieux", sub:"EVM, risques, suivi", cat:"pmo", color:"#22c55e", Icon:TrendingUp },
  { label:"Gagner du temps avec l'IA", sub:"Outils et prompts", cat:"ia", color:"#7B5EFF", Icon:Sparkles },
]

const THEMES = [
  { label:"Fondamentaux", cat:"fondamentaux", color:"#3b82f6", Icon:BookOpen },
  { label:"Cadrage et planification", cat:"cadrage", color:"#22c55e", Icon:Map },
  { label:"Pilotage et suivi", cat:"pmo", color:"#f59e0b", Icon:Gauge },
  { label:"Programmes et portefeuille", cat:"programmes", color:"#8b5cf6", Icon:Layers },
  { label:"Agile", cat:"agile", color:"#22c55e", Icon:RefreshCw },
  { label:"DevOps", cat:"devops", color:"#3b82f6", Icon:Settings },
  { label:"TOC et chaîne critique", cat:"toc", color:"#14b8a6", Icon:Link2 },
  { label:"Leadership et équipe", cat:"leadership", color:"#ef4444", Icon:Users },
  { label:"Certifications", cat:"certification", color:"#f59e0b", Icon:Award },
  { label:"IA et outils", cat:"ia", color:"#f97316", Icon:Bot },
]

export default function BlogPage() {
  const [search, setSearch]   = useState("")
  const [cat, setCat]         = useState("all")
  const { history, favs, toggleFav, clearHistory } = useBlogLocal()

  // Permet d'ouvrir le blog directement sur un thème : /blog?cat=devops
  useEffect(() => {
    const t = setTimeout(() => {
      const c = new URLSearchParams(window.location.search).get("cat")
      if (c && CATEGORIES.some(x => x.id === c)) setCat(c)
    }, 0)
    return () => clearTimeout(t)
  }, [])

  const filtered = ARTICLES.filter(a =>
    (cat === "all" || a.category === cat) &&
    (search === "" || a.title.toLowerCase().includes(search.toLowerCase()) || a.tags.some(t => t.toLowerCase().includes(search.toLowerCase())))
  )

  const goCat = (c: string) => {
    setCat(c); setSearch("")
    setTimeout(() => document.getElementById("articles")?.scrollIntoView({ behavior:"smooth", block:"start" }), 50)
  }

  const featured = ARTICLES.filter(a => a.featured).slice(0, 3)

  return (
    <PublicBlogLayout>
      <div style={{ background:"var(--bg)", minHeight:"100%" }}>

        {/* Hero */}
        <div className="blog-hero" style={{ background:"linear-gradient(135deg,#0F172A 0%,#1e1b4b 50%,#0F172A 100%)", padding:"48px 24px 40px", position:"relative", overflow:"hidden" }}>
          {/* Cercles décoratifs */}
          <div style={{ position:"absolute", top:-80, right:-80, width:300, height:300, borderRadius:"50%", background:"rgba(47,111,237,0.08)", border:"1px solid rgba(47,111,237,0.15)" }}/>
          <div style={{ position:"absolute", bottom:-60, left:-60, width:200, height:200, borderRadius:"50%", background:"rgba(34,197,94,0.06)", border:"1px solid rgba(34,197,94,0.1)" }}/>
          <div style={{ maxWidth:800, margin:"0 auto", textAlign:"center", position:"relative", zIndex:1 }}>
            <div style={{ display:"inline-flex", alignItems:"center", gap:6, padding:"4px 14px", background:"rgba(47,111,237,0.15)", border:"1px solid rgba(47,111,237,0.3)", borderRadius:20, fontSize:13.5, fontWeight:700, color:"var(--primary-light)", marginBottom:16, letterSpacing:"1px" }}>
              <Zap size={11}/> BLOG PMO AI STUDIO
            </div>
            <h1 className="blog-hero-title" style={{ fontSize:36, fontWeight:900, color:"#f1f5f9", margin:"0 0 12px", lineHeight:1.2 }}>
              Maîtrisez la gestion de projet<br/>
              <span style={{ background:"linear-gradient(135deg,var(--primary),#22c55e)", WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent" }}>à l'ère de l'IA</span>
            </h1>
            <p className="blog-hero-sub" style={{ fontSize:15, color:"#94a3b8", margin:"0 0 28px", lineHeight:1.7 }}>
              Pratiques PMO, Agile, DevOps, EVM, PMP — Articles experts avec exemples réels
            </p>
            {/* Barre recherche */}
            <div style={{ position:"relative", maxWidth:480, margin:"0 auto" }}>
              <Search size={16} style={{ position:"absolute", left:14, top:"50%", transform:"translateY(-50%)", color:"#64748b" }}/>
              <input className="blog-hero-input" value={search} onChange={e=>setSearch(e.target.value)}
                placeholder="Rechercher un article, tag, sujet..."
                style={{ width:"100%", padding:"12px 16px 12px 42px", background:"rgba(255,255,255,0.06)", border:"1px solid rgba(255,255,255,0.12)", borderRadius:12, fontSize:14, color:"#f1f5f9", outline:"none", boxSizing:"border-box" }}/>
            </div>
          </div>
        </div>

        <div className="blog-shell">
          <BlogLeftSidebar cat={cat} onCat={goCat} history={history} favs={favs} onClearHistory={clearHistory}/>
          <div style={{ minWidth:0 }}>

          {/* Parcours : le visiteur choisit son objectif */}
          {!search && cat === "all" && (
            <div style={{ marginBottom:40, textAlign:"center" }}>
              <h2 style={{ fontSize:22, fontWeight:800, color:"var(--text-1)", margin:"0 0 6px" }}>Que voulez-vous accomplir ?</h2>
              <p style={{ fontSize:14, color:"var(--text-3)", margin:"0 0 20px" }}>Choisissez votre parcours, on vous guide</p>
              <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(200px,1fr))", gap:14, textAlign:"left" }}>
                {PARCOURS.map(p => (
                  <button key={p.label} onClick={() => goCat(p.cat)}
                    style={{ background:p.color+"18", border:"1px solid "+p.color+"44", borderRadius:14, padding:"18px 16px", cursor:"pointer", textAlign:"left", color:"var(--text-1)" }}>
                    <p.Icon size={26} style={{ color:p.color, marginBottom:10 }}/>
                    <div style={{ fontSize:15, fontWeight:800, marginBottom:3 }}>{p.label}</div>
                    <div style={{ fontSize:13, color:"var(--text-3)" }}>{p.sub}</div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Articles à la une */}
          {!search && cat === "all" && (
            <div style={{ marginBottom:40 }}>
              <div style={{ display:"flex", alignItems:"center", gap:8, marginBottom:20 }}>
                <Star size={16} style={{ color:"var(--c-amber)" }}/>
                <h2 style={{ fontSize:18, fontWeight:800, color:"var(--text-1)", margin:0 }}>À la une</h2>
              </div>
              <div style={{ display:"grid", gridTemplateColumns:"2fr 1fr 1fr", gap:16 }}>
                {featured.map((a, i) => (
                  <Link key={a.slug} href={`/blog/${a.slug}`} style={{ textDecoration:"none", display:"block" }}>
                    <div style={{ background:"var(--bg-card)", border:"1px solid var(--border)", borderRadius:14, overflow:"hidden", height:"100%", transition:"transform 0.15s, border-color 0.15s", cursor:"pointer" }}
                      onMouseEnter={e=>{(e.currentTarget as any).style.transform="translateY(-3px)";(e.currentTarget as any).style.borderColor=a.color}}
                      onMouseLeave={e=>{(e.currentTarget as any).style.transform="translateY(0)";(e.currentTarget as any).style.borderColor="var(--border)"}}>
                      {/* Image placeholder colorée */}
                      <div style={{ height:i===0?180:120, background:`linear-gradient(135deg,${a.color}22,${a.color}44)`, display:"flex", alignItems:"center", justifyContent:"center", position:"relative", overflow:"hidden" }}>
                        <span style={{ fontSize:i===0?56:40 }}>{a.emoji}</span>
                        <div style={{ position:"absolute", bottom:8, left:12 }}>
                          <span style={{ fontSize:13, padding:"2px 8px", borderRadius:20, background:a.color, color:"#fff", fontWeight:700 }}>
                            {CATEGORIES.find(c=>c.id===a.category)?.emoji} {CATEGORIES.find(c=>c.id===a.category)?.label}
                          </span>
                        </div>
                      </div>
                      <div style={{ padding:i===0?"16px 20px":"12px 14px" }}>
                        <h3 style={{ fontSize:i===0?16:13, fontWeight:700, color:"var(--text-1)", margin:"0 0 8px", lineHeight:1.4 }}>{a.title}</h3>
                        {i===0 && <p style={{ fontSize:13, color:"var(--text-3)", margin:"0 0 10px", lineHeight:1.5 }}>{a.excerpt.slice(0,120)}...</p>}
                        <div style={{ display:"flex", alignItems:"center", gap:10, fontSize:13, color:"var(--text-3)" }}>
                          <Clock size={10}/> {a.readTime} min
                          <span>{a.date}</span>
                        </div>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}

          {/* Mosaïque des thématiques */}
          {!search && cat === "all" && (
            <div id="themes" style={{ marginBottom:36, scrollMarginTop:70 }}>
              <h2 style={{ fontSize:18, fontWeight:800, color:"var(--text-1)", margin:"0 0 16px" }}>Les thématiques</h2>
              <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(170px,1fr))", gap:10 }}>
                {THEMES.map(t => (
                  <button key={t.label} onClick={() => goCat(t.cat)}
                    style={{ display:"flex", alignItems:"center", gap:10, background:t.color+"18", border:"1px solid "+t.color+"44", borderRadius:12, padding:"12px 14px", cursor:"pointer", fontSize:13.5, fontWeight:700, color:"var(--text-1)", textAlign:"left" }}>
                    <t.Icon size={18} style={{ color:t.color, flexShrink:0 }}/> {t.label}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Filtres catégories */}
          <div id="articles" style={{ scrollMarginTop:70 }}/>
          <div style={{ display:"flex", gap:8, marginBottom:28, flexWrap:"wrap" }}>
            {CATEGORIES.map(c => (
              <button key={c.id} onClick={() => setCat(c.id)}
                style={{ display:"flex", alignItems:"center", gap:5, padding:"7px 16px", borderRadius:20, fontSize:13, fontWeight:600, cursor:"pointer", border:"1px solid "+(cat===c.id?c.color:"var(--border)"), background:cat===c.id?c.color+"22":"var(--bg-card)", color:cat===c.id?c.color:"var(--text-2)", transition:"all 0.15s" }}>
                <span>{c.emoji}</span> {c.label}
                <span style={{ fontSize:13, background:cat===c.id?c.color+"33":"var(--bg)", padding:"0 5px", borderRadius:8, color:cat===c.id?c.color:"var(--text-3)" }}>
                  {c.id==="all"?ARTICLES.length:ARTICLES.filter(a=>a.category===c.id).length}
                </span>
              </button>
            ))}
          </div>

          {/* Grille articles */}
          <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(250px,1fr))", gap:20 }}>
            {filtered.map(article => (
              <div key={article.slug} style={{ position:"relative" }}>
              <Link href={`/blog/${article.slug}`} style={{ textDecoration:"none", display:"block", height:"100%" }}>
                <article style={{ background:"var(--bg-card)", border:"1px solid var(--border)", borderRadius:14, overflow:"hidden", height:"100%", display:"flex", flexDirection:"column", transition:"all 0.15s", cursor:"pointer" }}
                  onMouseEnter={e=>{(e.currentTarget as any).style.transform="translateY(-4px)";(e.currentTarget as any).style.borderColor=article.color;(e.currentTarget as any).style.boxShadow=`0 8px 32px ${article.color}22`}}
                  onMouseLeave={e=>{(e.currentTarget as any).style.transform="translateY(0)";(e.currentTarget as any).style.borderColor="var(--border)";(e.currentTarget as any).style.boxShadow="none"}}>

                  {/* Header coloré */}
                  <div style={{ height:100, background:`linear-gradient(135deg,${article.color}18,${article.color}35)`, display:"flex", alignItems:"center", justifyContent:"space-between", padding:"16px 20px", position:"relative", overflow:"hidden" }}>
                    <span style={{ fontSize:44, lineHeight:1 }}>{article.emoji}</span>
                    <div style={{ textAlign:"right" }}>
                      <div style={{ fontSize:12, padding:"2px 8px", borderRadius:20, background:article.color, color:"#fff", fontWeight:700, marginBottom:4 }}>
                        {CATEGORIES.find(c=>c.id===article.category)?.label}
                      </div>
                      <div style={{ display:"flex", alignItems:"center", gap:4, fontSize:13, color:article.color, justifyContent:"flex-end" }}>
                        <Clock size={10}/> {article.readTime} min
                      </div>
                    </div>
                    {/* Cercle déco */}
                    <div style={{ position:"absolute", bottom:-20, left:-20, width:80, height:80, borderRadius:"50%", background:article.color, opacity:0.08 }}/>
                  </div>

                  {/* Contenu */}
                  <div style={{ padding:"14px 16px", flex:1, display:"flex", flexDirection:"column" }}>
                    <h3 style={{ fontSize:13, fontWeight:700, color:"var(--text-1)", margin:"0 0 8px", lineHeight:1.4, flex:1 }}>{article.title}</h3>
                    <p style={{ fontSize:13.5, color:"var(--text-3)", margin:"0 0 12px", lineHeight:1.5 }}>{article.excerpt.slice(0,90)}...</p>

                    {/* Tags */}
                    <div style={{ display:"flex", gap:4, flexWrap:"wrap", marginBottom:10 }}>
                      {article.tags.slice(0,3).map(t => (
                        <span key={t} style={{ fontSize:12, padding:"2px 7px", borderRadius:6, background:article.color+"15", color:article.color, fontWeight:600, border:`1px solid ${article.color}30` }}>
                          {t}
                        </span>
                      ))}
                    </div>

                    {/* Footer */}
                    <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", paddingTop:10, borderTop:"1px solid var(--border)" }}>
                      <div>
                        <div style={{ fontSize:13, fontWeight:600, color:"var(--text-2)" }}>{article.author.split(",")[0]}</div>
                        <div style={{ fontSize:12, color:"var(--text-3)" }}>{new Date(article.date).toLocaleDateString("fr-FR",{day:"numeric",month:"short",year:"numeric"})}</div>
                      </div>
                      <div style={{ display:"flex", alignItems:"center", gap:4, fontSize:13.5, fontWeight:600, color:article.color }}>
                        Lire <ArrowRight size={11}/>
                      </div>
                    </div>
                  </div>
                </article>
              </Link>
              <button onClick={() => toggleFav(article.slug)} aria-label={favs.includes(article.slug) ? "Retirer des favoris" : "Ajouter aux favoris"} aria-pressed={favs.includes(article.slug)}
                style={{ position:"absolute", top:6, right:6, width:28, height:28, borderRadius:"50%", border:"none", cursor:"pointer", background:"var(--bg-card)", display:"flex", alignItems:"center", justifyContent:"center", zIndex:2 }}>
                <Heart size={15} style={{ color:"#ef4444" }} fill={favs.includes(article.slug) ? "#ef4444" : "none"}/>
              </button>
              </div>
            ))}
          </div>

          {filtered.length === 0 && (
            <div style={{ textAlign:"center", padding:"60px 20px" }}>
              <div style={{ fontSize:40, marginBottom:12 }}>🔍</div>
              <p style={{ color:"var(--text-2)", fontSize:14 }}>{search ? <>Aucun article trouvé pour &quot;{search}&quot;</> : "Les articles de ce thème arrivent bientôt."}</p>
            </div>
          )}

          {/* CTA Newsletter */}
          <div style={{ marginTop:48, background:"linear-gradient(135deg,rgba(47,111,237,0.1),rgba(34,197,94,0.08))", border:"1px solid rgba(47,111,237,0.2)", borderRadius:16, padding:"32px", textAlign:"center" }}>
            <div style={{ fontSize:32, marginBottom:12 }}>📧</div>
            <h3 style={{ fontSize:20, fontWeight:800, color:"var(--text-1)", margin:"0 0 8px" }}>Restez à jour sur les pratiques PMO</h3>
            <p style={{ fontSize:13, color:"var(--text-3)", margin:"0 0 20px" }}>Nouveaux articles chaque semaine · Formation Gestion de Projet · Tips Agile · Tutoriels IA</p>
            <div style={{ maxWidth:400, margin:"0 auto" }}><NewsletterForm/></div>
          </div>
          </div>
          <BlogRightSidebar/>
        </div>
      </div>
    </PublicBlogLayout>
  )
}
