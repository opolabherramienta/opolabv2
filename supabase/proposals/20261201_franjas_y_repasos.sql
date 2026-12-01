-- FRANJAS HORARIAS Y REPASOS: pegar en Supabase > SQL Editor y pulsar Run.
-- Añade lo que necesita la fase B del plan (1 de diciembre de 2026):
--   1. En la configuración de cada opositor: sus franjas de estudio por día
--      ("lunes de 16:00 a 19:00") y cada cuántos días repasa un tema en cada
--      etapa (lejos del examen, últimos tres meses, último mes).
--   2. En cada sesión del calendario: la hora a la que empieza.
-- Solo añade columnas vacías: no cambia ni borra nada de lo que hay.
-- Se puede ejecutar más de una vez.
--
-- Hasta que se ejecute, la app sigue funcionando como antes: guarda las
-- horas por semana y los días (calculados de las franjas), el plan sale sin
-- horas y Ajustes avisa de que falta este paso.

begin;

alter table public.user_opposition_profiles
  add column if not exists study_slots jsonb,
  add column if not exists review_days_far smallint,
  add column if not exists review_days_mid smallint,
  add column if not exists review_days_last smallint;

comment on column public.user_opposition_profiles.study_slots is
  'Franjas de estudio por día: {"monday":[{"start":"16:00","end":"19:00"}], ...}. Vacío: se usan weekly_available_hours y available_days.';
comment on column public.user_opposition_profiles.review_days_far is
  'Días entre dos repasos de un tema con más de tres meses para el examen. Vacío: tantos días como temas lleva.';
comment on column public.user_opposition_profiles.review_days_mid is
  'Días entre repasos en los últimos tres meses. Vacío: la mitad.';
comment on column public.user_opposition_profiles.review_days_last is
  'Días entre repasos en el último mes. Vacío: la cuarta parte.';

do $checks$
declare
  column_name text;
begin
  -- Entre 1 y 365 días, o vacío.
  foreach column_name in array array['review_days_far', 'review_days_mid', 'review_days_last'] loop
    if not exists (
      select 1 from pg_catalog.pg_constraint
      where conname = 'user_opposition_profiles_' || column_name || '_range'
    ) then
      execute format(
        'alter table public.user_opposition_profiles add constraint %I check (%I is null or %I between 1 and 365)',
        'user_opposition_profiles_' || column_name || '_range', column_name, column_name
      );
    end if;
  end loop;

  -- Las franjas son un objeto pequeño, no un cajón para guardar cualquier cosa.
  if not exists (
    select 1 from pg_catalog.pg_constraint
    where conname = 'user_opposition_profiles_study_slots_shape'
  ) then
    alter table public.user_opposition_profiles
      add constraint user_opposition_profiles_study_slots_shape
      check (
        study_slots is null
        or (jsonb_typeof(study_slots) = 'object' and pg_column_size(study_slots) < 4000)
      );
  end if;
end;
$checks$;

alter table public.calendar_tasks
  add column if not exists start_time time;

comment on column public.calendar_tasks.start_time is
  'Hora a la que empieza la sesión (hora de España). Vacío: sin hora.';

commit;

-- Que la API vea las columnas nuevas sin esperar.
notify pgrst, 'reload schema';

-- Comprobación: deben salir cinco filas.
select table_name, column_name, data_type
from information_schema.columns
where table_schema = 'public'
  and (
    (table_name = 'user_opposition_profiles'
      and column_name in ('study_slots', 'review_days_far', 'review_days_mid', 'review_days_last'))
    or (table_name = 'calendar_tasks' and column_name = 'start_time')
  )
order by table_name, column_name;
