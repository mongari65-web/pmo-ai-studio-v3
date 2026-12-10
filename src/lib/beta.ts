/**
 * Configuration centrale de la bêta (gratuite et bridée).
 * - BETA_MODE désactivable avec NEXT_PUBLIC_BETA_MODE=false (puis redéploiement).
 * - Pour ouvrir ou fermer une fonctionnalité : modifier BETA_FEATURES (status) ou CLOSED_ROUTE_RULES.
 * Les admins et les plans payants gardent toujours l'accès complet.
 */
export const BETA_MODE = process.env.NEXT_PUBLIC_BETA_MODE !== "false"
export const BETA_AI_CALLS = 15
/** Simulateur PMP : lots accessibles pendant la bêta (les 3 lots actuels ; les futurs lots seront fermés par défaut). */
export const BETA_PMP_FREE_LOTS = [1, 2, 3]
export const PAID_PLANS = ["starter", "pro", "premium"]

export type FeatureStatus = "open" | "limited" | "closed"

export const BETA_FEATURES: Record<string, { label: string; status: FeatureStatus }> = {
  // Ouvert ou limité pendant la bêta
  "templates":          { label: "Templates Excel", status: "open" },
  "pmp-simulator":      { label: "Simulateur PMP", status: "limited" },
  "ai":                 { label: "Outils IA (quota réduit)", status: "limited" },
  // Fermé pendant la bêta
  "disc":               { label: "Analyse DISC", status: "closed" },
  "ressources":         { label: "Ressources et plan de charge", status: "closed" },
  "portfolio":          { label: "Portfolio RAG", status: "closed" },
  "propale":            { label: "Propale / Contrat", status: "closed" },
  "rainbow":            { label: "Rapport de gouvernance RAINBOW", status: "closed" },
  "rapports":           { label: "Rapports et présentation CODIR", status: "closed" },
  "integrations":       { label: "Intégrations et widget", status: "closed" },
  "si-rationalisation": { label: "Rationalisation SI", status: "closed" },
  "export-pdf":         { label: "Export PDF", status: "closed" },
  "export-pptx":        { label: "Export PowerPoint", status: "closed" },
  "export-mail":        { label: "Envoi d'exports par e-mail", status: "closed" },
  "export-integrations":{ label: "Export Drive et Notion", status: "closed" },
}

const CLOSED_ROUTE_RULES: [RegExp, string][] = [
  [/^\/disc(\/|$)/, "disc"],
  [/^\/ressources(\/|$)/, "ressources"],
  [/^\/portfolio(\/|$)/, "portfolio"],
  [/^\/propale(\/|$)/, "propale"],
  [/^\/projects\/[^/]+\/rainbow(\/|$)/, "rainbow"],
  [/^\/projects\/[^/]+\/(report|codir)(\/|$)/, "rapports"],
  [/^\/projects\/[^/]+\/(integrations|widget)(\/|$)/, "integrations"],
  [/^\/projects\/[^/]+\/(cartographie-si|backlog-wsjf|matrice-time|dependances-si|impact-retrait|roadmap-nnl|fiche-mission)(\/|$)/, "si-rationalisation"],
]

/** Clé de la fonctionnalité fermée correspondant à une route, ou null. */
export function closedFeatureForPath(path: string): string | null {
  for (const [re, feature] of CLOSED_ROUTE_RULES) {
    if (re.test(path) && BETA_FEATURES[feature]?.status === "closed") return feature
  }
  return null
}

export const isOpenInBeta = (feature: string) => {
  const f = BETA_FEATURES[feature]
  return !!f && f.status !== "closed"
}
export const isClosedInBeta = (feature: string) => BETA_FEATURES[feature]?.status === "closed"
