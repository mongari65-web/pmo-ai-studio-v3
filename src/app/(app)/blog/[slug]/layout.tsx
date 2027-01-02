import type { Metadata } from "next"
import { ARTICLES } from "@/lib/blog-data"
import { SITE_URL } from "@/lib/site"

// Métadonnées propres à chaque article : c'est ce que lisent LinkedIn, X, WhatsApp…
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const article = ARTICLES.find(a => a.slug === slug)
  if (!article) return {}
  const url = `${SITE_URL}/blog/${slug}`
  return {
    title: `${article.title} | PMO AI Studio`,
    description: article.excerpt,
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      url,
      title: article.title,
      description: article.excerpt,
      siteName: "PMO AI Studio",
      locale: "fr_FR",
      publishedTime: article.date,
      authors: [article.author],
      tags: article.tags,
    },
    twitter: { card: "summary_large_image", title: article.title, description: article.excerpt },
  }
}

export default function ArticleLayout({ children }: { children: React.ReactNode }) {
  return children
}
