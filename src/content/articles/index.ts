import type { ComponentType } from "react"
import { Content as CcpmContent, toc as ccpmToc } from "./chaine-critique-ccpm"
import { Content as PppContent, toc as pppToc } from "./projet-programme-portefeuille-pmo"
import { Content as IaContent, toc as iaToc } from "./ia-chef-de-projet-5-usages"
import { Content as CadContent, toc as cadToc } from "./cadrer-projet-en-une-page"
import { Content as MtContent, toc as mtToc } from "./multitache-tue-vos-projets"
import { Content as PrioContent, toc as prioToc } from "./prioriser-portefeuille-projets"
import { Content as ChoixContent, toc as choixToc } from "./scrum-kanban-safe-choisir"
import { Content as EvmContent, toc as evmToc } from "./evm-5-minutes-cpi-spi-eac-tcpi"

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
  "cadrer-projet-en-une-page": { Content: CadContent, toc: cadToc },
  "multitache-tue-vos-projets": { Content: MtContent, toc: mtToc },
  "prioriser-portefeuille-projets": { Content: PrioContent, toc: prioToc },
  "scrum-kanban-safe-choisir": { Content: ChoixContent, toc: choixToc },
  "evm-5-minutes-cpi-spi-eac-tcpi": { Content: EvmContent, toc: evmToc },
}
