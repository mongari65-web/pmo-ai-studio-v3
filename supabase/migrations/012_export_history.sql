-- Historique des exports (page « Mes exports »)
-- À lancer une seule fois dans Supabase > SQL Editor.
-- On garde la trace de chaque export (quoi, quand, quel format), pas le fichier lui-même.

CREATE TABLE IF NOT EXISTS export_history (
  id           UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id      UUID NOT NULL DEFAULT auth.uid() REFERENCES auth.users(id) ON DELETE CASCADE,
  project_id   TEXT,
  project_name TEXT,
  tool_type    TEXT,
  title        TEXT NOT NULL CHECK (char_length(title) BETWEEN 1 AND 300),
  format       TEXT NOT NULL CHECK (char_length(format) BETWEEN 1 AND 30),
  page         TEXT,
  created_at   TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_export_history_user ON export_history(user_id, created_at DESC);

ALTER TABLE export_history ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "export_history_insert_own" ON export_history;
CREATE POLICY "export_history_insert_own" ON export_history FOR INSERT TO authenticated
  WITH CHECK (user_id = auth.uid());

DROP POLICY IF EXISTS "export_history_select_own" ON export_history;
CREATE POLICY "export_history_select_own" ON export_history FOR SELECT TO authenticated
  USING (user_id = auth.uid());

DROP POLICY IF EXISTS "export_history_delete_own" ON export_history;
CREATE POLICY "export_history_delete_own" ON export_history FOR DELETE TO authenticated
  USING (user_id = auth.uid());
