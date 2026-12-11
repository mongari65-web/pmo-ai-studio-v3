-- Photo de profil : colonne + espace de stockage public "avatars"
ALTER TABLE profiles ADD COLUMN IF NOT EXISTS avatar_url TEXT;

-- Espace de stockage (lecture publique, 2 Mo max, images uniquement)
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES ('avatars', 'avatars', true, 2097152, ARRAY['image/jpeg','image/png','image/webp'])
ON CONFLICT (id) DO NOTHING;

-- Chacun ne peut écrire que dans son propre dossier : avatars/<id utilisateur>/...
DROP POLICY IF EXISTS "avatars lecture" ON storage.objects;
CREATE POLICY "avatars lecture" ON storage.objects FOR SELECT
  USING (bucket_id = 'avatars');

DROP POLICY IF EXISTS "avatars ajout" ON storage.objects;
CREATE POLICY "avatars ajout" ON storage.objects FOR INSERT TO authenticated
  WITH CHECK (bucket_id = 'avatars' AND (storage.foldername(name))[1] = auth.uid()::text);

DROP POLICY IF EXISTS "avatars modification" ON storage.objects;
CREATE POLICY "avatars modification" ON storage.objects FOR UPDATE TO authenticated
  USING (bucket_id = 'avatars' AND (storage.foldername(name))[1] = auth.uid()::text);

DROP POLICY IF EXISTS "avatars suppression" ON storage.objects;
CREATE POLICY "avatars suppression" ON storage.objects FOR DELETE TO authenticated
  USING (bucket_id = 'avatars' AND (storage.foldername(name))[1] = auth.uid()::text);
