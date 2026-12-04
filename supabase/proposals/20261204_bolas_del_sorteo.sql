-- BOLAS DEL SORTEO: pegar en Supabase > SQL Editor y pulsar Run.
-- Añade lo que necesita la fase D (4 de diciembre de 2026):
--   1. En cada comunidad: cuántas bolas saca el tribunal en el examen de
--      teoría. Castilla-La Mancha, 4 (dato de Silvia, igual en todas sus
--      especialidades). Las demás quedan vacías hasta saberlo.
--   2. En la configuración de cada opositor: su propio número, si quiere
--      otro distinto del de su comunidad.
-- Solo añade columnas y rellena la de Castilla-La Mancha: no cambia ni
-- borra nada de lo que hay. Se puede ejecutar más de una vez.
--
-- Hasta que se ejecute, la app sigue funcionando: usa 4 bolas para todos
-- y Ajustes avisa de que el número todavía no se puede guardar.

begin;

alter table public.autonomous_communities
  add column if not exists exam_balls smallint;

alter table public.user_opposition_profiles
  add column if not exists exam_balls smallint;

comment on column public.autonomous_communities.exam_balls is
  'Bolas que salen del bombo en el examen de teoría. Vacío: no se sabe (la app usa 4).';
comment on column public.user_opposition_profiles.exam_balls is
  'Bolas que el opositor quiere usar. Vacío: las de su comunidad.';

do $checks$
declare
  table_name text;
begin
  -- Entre 1 y 10 bolas, o vacío.
  foreach table_name in array array['autonomous_communities', 'user_opposition_profiles'] loop
    if not exists (
      select 1 from pg_catalog.pg_constraint
      where conname = table_name || '_exam_balls_range'
    ) then
      execute format(
        'alter table public.%I add constraint %I check (exam_balls is null or exam_balls between 1 and 10)',
        table_name, table_name || '_exam_balls_range'
      );
    end if;
  end loop;
end;
$checks$;

update public.autonomous_communities
set exam_balls = 4
where (slug = 'castilla-la-mancha' or name ilike 'castilla%la mancha')
  and exam_balls is distinct from 4;

commit;

-- Que la API vea las columnas nuevas sin esperar.
notify pgrst, 'reload schema';

-- Comprobación: debe salir Castilla-La Mancha con un 4.
select name, exam_balls
from public.autonomous_communities
where exam_balls is not null;
