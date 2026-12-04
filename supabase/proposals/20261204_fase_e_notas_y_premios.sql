-- NOTAS POR MES Y PREMIO DIARIO: pegar en Supabase > SQL Editor y pulsar Run.
-- Añade lo que necesita la fase E (4 de diciembre de 2026):
--   1. user_month_notes: una nota por mes y opositor, para la vista de
--      varios meses del Calendario y el planning en PDF.
--   2. user_daily_checkins: un día por fila, el día que el opositor abre la
--      app. Con eso se calcula el premio por entrar cada día, los días
--      seguidos, los días libres que protegen esa racha y sus medallas.
-- Solo crea tablas nuevas: no cambia ni borra nada de lo que hay. Se puede
-- ejecutar más de una vez. No usa tablas temporales, así que "Run and
-- enable RLS" no debería fallar.
--
-- Hasta que se ejecute, la app sigue funcionando: el Calendario avisa de que
-- las notas aún no se pueden guardar y no se dan premios por entrar.
--
-- Al borrar una cuenta, sus filas se van con ella (on delete cascade).

begin;

create table if not exists public.user_month_notes (
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  month date not null check (extract(day from month) = 1),
  note text not null check (char_length(note) <= 1000),
  updated_at timestamptz not null default now(),
  primary key (user_id, month)
);

comment on table public.user_month_notes is
  'Nota libre de cada opositor para cada mes (month es el día 1 del mes).';

alter table public.user_month_notes enable row level security;
revoke all on public.user_month_notes from public, anon, authenticated;
grant select, insert, update, delete on public.user_month_notes to authenticated;

drop policy if exists user_month_notes_read on public.user_month_notes;
create policy user_month_notes_read on public.user_month_notes for select to authenticated
  using (user_id = (select auth.uid()));

drop policy if exists user_month_notes_insert on public.user_month_notes;
create policy user_month_notes_insert on public.user_month_notes for insert to authenticated
  with check (user_id = (select auth.uid()));

drop policy if exists user_month_notes_update on public.user_month_notes;
create policy user_month_notes_update on public.user_month_notes for update to authenticated
  using (user_id = (select auth.uid()))
  with check (user_id = (select auth.uid()));

drop policy if exists user_month_notes_delete on public.user_month_notes;
create policy user_month_notes_delete on public.user_month_notes for delete to authenticated
  using (user_id = (select auth.uid()));

create table if not exists public.user_daily_checkins (
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  day date not null,
  created_at timestamptz not null default now(),
  primary key (user_id, day)
);

comment on table public.user_daily_checkins is
  'Días en que el opositor abrió la app (hora de la España peninsular).';

alter table public.user_daily_checkins enable row level security;
revoke all on public.user_daily_checkins from public, anon, authenticated;
-- Se lee y se apunta el día; no se cambia ni se borra desde la app, para que
-- nadie se fabrique una racha.
grant select, insert on public.user_daily_checkins to authenticated;

drop policy if exists user_daily_checkins_read on public.user_daily_checkins;
create policy user_daily_checkins_read on public.user_daily_checkins for select to authenticated
  using (user_id = (select auth.uid()));

-- Solo el día de hoy (o ayer, por si el reloj del servidor va justo en el
-- cambio de día): no se pueden apuntar días pasados ni futuros.
drop policy if exists user_daily_checkins_insert on public.user_daily_checkins;
create policy user_daily_checkins_insert on public.user_daily_checkins for insert to authenticated
  with check (
    user_id = (select auth.uid())
    and day between ((now() at time zone 'Europe/Madrid')::date - 1)
                and (now() at time zone 'Europe/Madrid')::date
  );

commit;

-- Comprobación: deben salir dos filas, las dos con rowsecurity = true.
select relname, relrowsecurity as rowsecurity
from pg_class
where oid in ('public.user_month_notes'::regclass, 'public.user_daily_checkins'::regclass);
