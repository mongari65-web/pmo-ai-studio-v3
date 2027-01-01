import type { ComponentType } from "react"
import { Content as CcpmContent, toc as ccpmToc } from "./chaine-critique-ccpm"
import { Content as PppContent, toc as pppToc } from "./projet-programme-portefeuille-pmo"
import { Content as IaContent, toc as iaToc } from "./ia-chef-de-projet-5-usages"

/**
 * Registre des nouveaux articles (un fichier .tsx par article dans ce dossier).
 *
 * Pour publier un article :
 *  1. créer src/content/articles/<slug>.tsx qui exporte `Content` (le texte) et `toc` (le sommaire) ;
 *  2. déclarer ici : "<slug>": { Content, toc }  (import en haut du fichier) ;
 *  3. ajouter la fiche de l'article dans src/lib/blog-data.ts (titre, thème, date, youtubeId si vidéo) ;
 *  4. mettre les images dans public/blog/<slug>/.
 */
export const ARTICLE_CONTENT: Record<string, { Content: ComponentType; toc: string[] }> = {
  "chaine-critique-ccpm": { Content: CcpmContent, toc: ccpmToc },
  "projet-programme-portefeuille-pmo": { Content: PppContent, toc: pppToc },
  "ia-chef-de-projet-5-usages": { Content: IaContent, toc: iaToc },
}
