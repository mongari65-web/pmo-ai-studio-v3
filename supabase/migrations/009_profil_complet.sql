-- Profil complété après l'inscription : poste, entreprise, téléphone (tous facultatifs)
ALTER TABLE profiles ADD COLUMN IF NOT EXISTS job_title TEXT;
ALTER TABLE profiles ADD COLUMN IF NOT EXISTS company   TEXT;
ALTER TABLE profiles ADD COLUMN IF NOT EXISTS phone     TEXT;
