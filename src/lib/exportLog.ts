import { createClient } from "@/lib/supabase/client"

export type ExportLogInput = {
  format: string
  title: string
  projectId?: string
  projectName?: string
  toolType?: string
}

/** Garde une trace de l'export dans « Mes exports ». Ne doit jamais gêner l'export lui-même. */
export async function logExport(input: ExportLogInput): Promise<void> {
  try {
    const supabase = createClient()
    await supabase.from("export_history").insert({
      format: input.format,
      title: input.title,
      project_id: input.projectId ?? null,
      project_name: input.projectName ?? null,
      tool_type: input.toolType ?? null,
      page: typeof window !== "undefined" ? window.location.pathname : null,
    })
  } catch {
    /* l'historique est un plus : on ignore toute erreur */
  }
}
