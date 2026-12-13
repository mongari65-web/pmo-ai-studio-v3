-- Avis des utilisateurs (formulaire « Donner mon avis »)
-- À lancer une seule fois dans Supabase > SQL Editor.

CREATE TABLE IF NOT EXISTS feedback (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id     UUID NOT NULL DEFAULT auth.uid() REFERENCES auth.users(id) ON DELETE CASCADE,
  kind        TEXT NOT NULL DEFAULT 'idee' CHECK (kind IN ('idee','bug','question','autre')),
  rating      SMALLINT CHECK (rating BETWEEN 1 AND 5),
  message     TEXT NOT NULL CHECK (char_length(message) BETWEEN 3 AND 4000),
  page        TEXT,
  status      TEXT NOT NULL DEFAULT 'nouveau' CHECK (status IN ('nouveau','lu','traite')),
  created_at  TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_feedback_created ON feedback(created_at DESC);

ALTER TABLE feedback ENABLE ROW LEVEL SECURITY;

-- Chacun peut envoyer un avis et relire les siens
DROP POLICY IF EXISTS "feedback_insert_own" ON feedback;
CREATE POLICY "feedback_insert_own" ON feedback FOR INSERT TO authenticated
  WITH CHECK (user_id = auth.uid());

DROP POLICY IF EXISTS "feedback_select_own" ON feedback;
CREATE POLICY "feedback_select_own" ON feedback FOR SELECT TO authenticated
  USING (user_id = auth.uid());

-- Les administrateurs voient tous les avis et changent leur statut
DROP POLICY IF EXISTS "feedback_admin_select" ON feedback;
CREATE POLICY "feedback_admin_select" ON feedback FOR SELECT TO authenticated
  USING (
    EXISTS (SELECT 1 FROM profiles p WHERE p.id = auth.uid() AND p.is_admin = true)
    OR EXISTS (SELECT 1 FROM admin_users a WHERE a.user_id = auth.uid())
  );

DROP POLICY IF EXISTS "feedback_admin_update" ON feedback;
CREATE POLICY "feedback_admin_update" ON feedback FOR UPDATE TO authenticated
  USING (
    EXISTS (SELECT 1 FROM profiles p WHERE p.id = auth.uid() AND p.is_admin = true)
    OR EXISTS (SELECT 1 FROM admin_users a WHERE a.user_id = auth.uid())
  );
