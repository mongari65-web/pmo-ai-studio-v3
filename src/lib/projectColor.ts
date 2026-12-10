// 8 teintes pour distinguer visuellement chaque projet (bandeau, pastille, barre).
export const PROJECT_COLORS = [
  "#2F6FED", // bleu
  "#0F9D8A", // turquoise
  "#2FB583", // vert
  "#D99A1E", // ambre
  "#E5604F", // corail
  "#D6468B", // rose
  "#8B5CF6", // violet
  "#64748B", // ardoise
]

// Couleur stable : même projet = même couleur, calculée depuis son identifiant.
export function projectColor(project: { id?: string; name?: string } | null | undefined): string {
  const key = (project?.id ?? project?.name ?? "") + ""
  let h = 0
  for (let i = 0; i < key.length; i++) h = (h * 31 + key.charCodeAt(i)) >>> 0
  return PROJECT_COLORS[h % PROJECT_COLORS.length]
}
