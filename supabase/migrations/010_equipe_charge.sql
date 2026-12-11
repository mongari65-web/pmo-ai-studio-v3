-- Équipe et charge : annuaire d'équipe, absences, affectations aux projets
-- À lancer une seule fois dans Supabase > SQL Editor.

-- 1) Les personnes de l'équipe (commun à tous les projets de l'utilisateur)
CREATE TABLE IF NOT EXISTS team_members (
  id             UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id        UUID NOT NULL DEFAULT auth.uid() REFERENCES auth.users(id) ON DELETE CASCADE,
  name           TEXT NOT NULL,
  role           TEXT,
  skills         TEXT[] NOT NULL DEFAULT '{}',
  days_per_week  NUMERIC(3,1) NOT NULL DEFAULT 5 CHECK (days_per_week > 0 AND days_per_week <= 5),
  daily_rate     NUMERIC(10,2),
  notes          TEXT,
  created_at     TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- 2) Les absences (congés, école, arrêt...)
CREATE TABLE IF NOT EXISTS team_absences (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id     UUID NOT NULL DEFAULT auth.uid() REFERENCES auth.users(id) ON DELETE CASCADE,
  member_id   UUID NOT NULL REFERENCES team_members(id) ON DELETE CASCADE,
  start_date  DATE NOT NULL,
  end_date    DATE NOT NULL,
  kind        TEXT NOT NULL DEFAULT 'conge' CHECK (kind IN ('conge','ecole','maladie','autre')),
  note        TEXT,
  created_at  TIMESTAMPTZ NOT NULL DEFAULT now(),
  CHECK (end_date >= start_date)
);

-- 3) Les affectations d'une personne à un projet (jours par semaine sur une période)
CREATE TABLE IF NOT EXISTS team_assignments (
  id             UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id        UUID NOT NULL DEFAULT auth.uid() REFERENCES auth.users(id) ON DELETE CASCADE,
  member_id      UUID NOT NULL REFERENCES team_members(id) ON DELETE CASCADE,
  project_id     UUID NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
  start_date     DATE NOT NULL,
  end_date       DATE NOT NULL,
  days_per_week  NUMERIC(3,1) NOT NULL CHECK (days_per_week > 0 AND days_per_week <= 5),
  note           TEXT,
  created_at     TIMESTAMPTZ NOT NULL DEFAULT now(),
  CHECK (end_date >= start_date)
);

CREATE INDEX IF NOT EXISTS idx_team_members_user      ON team_members(user_id);
CREATE INDEX IF NOT EXISTS idx_team_absences_member   ON team_absences(member_id);
CREATE INDEX IF NOT EXISTS idx_team_assign_member     ON team_assignments(member_id);
CREATE INDEX IF NOT EXISTS idx_team_assign_project    ON team_assignments(project_id);

-- Sécurité : chacun ne voit et ne modifie que ses propres données
ALTER TABLE team_members     ENABLE ROW LEVEL SECURITY;
ALTER TABLE team_absences    ENABLE ROW LEVEL SECURITY;
ALTER TABLE team_assignments ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "team_members_own" ON team_members;
CREATE POLICY "team_members_own" ON team_members FOR ALL TO authenticated
  USING (user_id = auth.uid())
  WITH CHECK (user_id = auth.uid());

DROP POLICY IF EXISTS "team_absences_own" ON team_absences;
CREATE POLICY "team_absences_own" ON team_absences FOR ALL TO authenticated
  USING (user_id = auth.uid())
  WITH CHECK (
    user_id = auth.uid()
    AND EXISTS (SELECT 1 FROM team_members m WHERE m.id = member_id AND m.user_id = auth.uid())
  );

DROP POLICY IF EXISTS "team_assignments_own" ON team_assignments;
CREATE POLICY "team_assignments_own" ON team_assignments FOR ALL TO authenticated
  USING (user_id = auth.uid())
  WITH CHECK (
    user_id = auth.uid()
    AND EXISTS (SELECT 1 FROM team_members m WHERE m.id = member_id AND m.user_id = auth.uid())
    AND EXISTS (SELECT 1 FROM projects p WHERE p.id = project_id AND p.user_id = auth.uid())
  );
