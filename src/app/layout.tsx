import { Analytics } from '@vercel/analytics/react'
import type { Metadata, Viewport } from "next"
import "./globals.css"
import { Toaster } from "sonner"
import PwaRegister from "@/components/PwaRegister"
export const metadata: Metadata = {
  metadataBase: new URL("https://pmoai.studio"),
  title: "PMO AI Studio — Le copilote IA des Chefs de Projet",
  description: "15 outils PMO générés par Claude AI en 30 secondes. Gantt, RAID, Budget EVM, OKR, Sprint Review. Aligné standards de gestion de projet. Préparation certification intégrée.",
  keywords: ["PMO","Chef de Projet","PMP","PMBOK","Agile","Scrum","EVM","RAID","Gantt","IA","Claude AI"],
  authors: [{ name: "PMO AI Studio" }],
  creator: "PMO AI Studio",
  openGraph: {
    title: "PMO AI Studio — Le copilote IA des Chefs de Projet",
    description: "15 outils PMO générés par Claude AI en 30 secondes. standards de gestion de projet aligné.",
    url: "https://pmoai.studio",
    siteName: "PMO AI Studio",
    locale: "fr_FR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "PMO AI Studio",
    description: "Le copilote IA des Chefs de Projet certifiés PMP",
  },
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
    apple: "/icons/apple-touch-icon.png",
  },
  manifest: "/manifest.json",
}
export const viewport: Viewport = { themeColor: "#7B5EFF", viewportFit: "cover" }
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" className="dark" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: `(function(){try{if(localStorage.getItem("pmo-theme")!=="light")return;var f=location.pathname.split("/")[1];if(["beta", "blog", "clients", "configuration", "conseils-management", "dashboard", "disc", "documents-pmi", "guide", "members", "notifications", "nouveau-pm", "okr-global", "onboarding", "pmp-conseils", "pmp-simulator", "portfolio", "projects", "propale", "quiz-certif", "quiz-pmi", "ressources", "roadmap", "scrum-guide", "settings", "share", "simulateur-certif", "templates", "timeline"].indexOf(f)>-1)document.documentElement.setAttribute("data-theme","light")}catch(e){}})()` }} />
        <link rel="icon" type="image/svg+xml" href="/favicon.svg"/>
        <link rel="shortcut icon" href="/favicon.svg"/>
        <link rel="apple-touch-icon" href="/icons/apple-touch-icon.png"/>
      </head>
      <body>
        {children}
        <Toaster richColors position="top-right" />
        <PwaRegister />
            <Analytics />
      </body>
    </html>
  )
}
