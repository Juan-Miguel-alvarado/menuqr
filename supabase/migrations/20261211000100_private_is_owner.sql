-- Saca is_owner() de la API pública (las políticas siguen funcionando).
create schema if not exists private;
grant usage on schema private to anon, authenticated;
alter function public.is_owner(uuid) set schema private;
