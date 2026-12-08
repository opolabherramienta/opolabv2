-- FASE F: pegar en Supabase > SQL Editor y pulsar Run.
-- Añade lo que necesitan las tres pantallas nuevas (8 de diciembre de 2026):
--   1. Clasificación: leaderboard_profiles (el apodo de cada opositor y si
--      quiere salir) y la función get_weekly_leaderboard, que devuelve la
--      tabla de la semana.
--   2. Temarios: topic_store_interest (quién ha pulsado "Avísame").
--   3. Parte B: user_part_b (la programación didáctica) y
--      user_didactic_units (las unidades didácticas).
-- Solo crea cosas nuevas: no cambia ni borra nada de lo que hay. Se puede
-- ejecutar más de una vez. No usa tablas temporales, así que "Run and
-- enable RLS" no debería fallar.
--
-- Hasta que se ejecute, la app sigue funcionando: las tres pantallas avisan
-- de que todavía no están disponibles y el resto no cambia.
--
-- Al borrar una cuenta, sus filas se van con ella (on delete cascade).

begin;

-- ---------------------------------------------------------------------------
-- 1. CLASIFICACIÓN
-- ---------------------------------------------------------------------------

create table if not exists public.leaderboard_profiles (
  user_id uuid primary key default auth.uid() references auth.users (id) on delete cascade,
  -- De 3 a 20 caracteres: letras, números, espacios, punto, guion y guion
  -- bajo. Sin arroba, para que nadie ponga un correo.
  nickname text not null check (
    char_length(nickname) between 3 and 20
    and nickname !~ '[^[:alnum:] _.-]'
    and nickname = btrim(nickname)
  ),
  is_visible boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

comment on table public.leaderboard_profiles is
  'Apodo con el que cada opositor sale en la clasificación y si quiere salir.';

-- Dos personas no pueden llevar el mismo apodo, tampoco cambiando mayúsculas.
create unique index if not exists leaderboard_profiles_nickname
  on public.leaderboard_profiles (lower(nickname));

alter table public.leaderboard_profiles enable row level security;
revoke all on public.leaderboard_profiles from public, anon, authenticated;
-- Cada uno lee y cambia solo su fila. Los apodos de los demás solo salen
-- por la función de más abajo, que no enseña nada más.
grant select on public.leaderboard_profiles to authenticated;
grant insert (nickname, is_visible) on public.leaderboard_profiles to authenticated;
grant update (nickname, is_visible, updated_at) on public.leaderboard_profiles to authenticated;

drop policy if exists leaderboard_profiles_read on public.leaderboard_profiles;
create policy leaderboard_profiles_read on public.leaderboard_profiles for select to authenticated
  using (user_id = (select auth.uid()));

drop policy if exists leaderboard_profiles_insert on public.leaderboard_profiles;
create policy leaderboard_profiles_insert on public.leaderboard_profiles for insert to authenticated
  with check (user_id = (select auth.uid()));

drop policy if exists leaderboard_profiles_update on public.leaderboard_profiles;
create policy leaderboard_profiles_update on public.leaderboard_profiles for update to authenticated
  using (user_id = (select auth.uid()))
  with check (user_id = (select auth.uid()));

-- Para que la tabla de la semana no tenga que leer todo el historial.
create index if not exists calendar_tasks_completed_at
  on public.calendar_tasks (completed_at)
  where status = 'completed';

-- La tabla de la semana. Los puntos se calculan aquí, a partir de las
-- sesiones completadas y de los días que se abrió la app: nadie puede
-- escribirse una puntuación.
--   - Tema nuevo 20, repaso 10, práctico 15, simulacro 30 (lo mismo que la
--     experiencia de la app, sin el extra por racha).
--   - Como mucho 120 puntos de sesiones al día, para que marcar sesiones sin
--     hacerlas sirva de poco.
--   - 5 puntos por cada día que se abrió la app.
--   - Semana de lunes a domingo, hora de la España peninsular.
-- p_scope: 'specialty' (los de tu especialidad) o 'all' (todos).
-- p_week: 0 (esta semana) o -1 (la pasada).
-- Devuelve solo apodo, especialidad, puntos y días con estudio. Nunca el
-- nombre, el correo ni el identificador de nadie. Quien no quiere salir no
-- sale; cada uno recibe además su propia fila, salga o no.
create or replace function public.get_weekly_leaderboard(
  p_scope text default 'specialty',
  p_week integer default 0,
  p_limit integer default 50
)
returns table (
  pos integer,
  nickname text,
  specialty text,
  points integer,
  active_days integer,
  is_me boolean,
  participants integer
)
language sql
stable
security definer
set search_path = ''
as $$
  with bounds as (
    select (date_trunc('week', now() at time zone 'Europe/Madrid'))::date
           + 7 * greatest(-1, least(0, coalesce(p_week, 0))) as week_start
  ),
  mine as (
    select up.specialty_id
    from public.user_opposition_profiles up
    where up.user_id = (select auth.uid())
    limit 1
  ),
  people as (
    select lp.user_id, lp.nickname, lp.is_visible, up.specialty_id
    from public.leaderboard_profiles lp
    left join public.user_opposition_profiles up on up.user_id = lp.user_id
    where coalesce(p_scope, 'specialty') = 'all'
       or up.specialty_id = (select m.specialty_id from mine m)
       or lp.user_id = (select auth.uid())
  ),
  done as (
    select
      t.user_id,
      coalesce(
        (t.completed_at::timestamptz at time zone 'Europe/Madrid')::date,
        t.task_date::date
      ) as day,
      case
        when t.task_type::text = 'practical' then 15
        when lower(btrim(coalesce(t.title, ''))) like 'repaso%' then 10
        when lower(btrim(coalesce(t.title, ''))) like 'simulacro%' then 30
        else 20
      end as xp
    from public.calendar_tasks t
    where t.status::text = 'completed'
      and coalesce(t.task_type::text, '') <> 'rest'
      and t.user_id in (select p.user_id from people p)
      and (
        t.completed_at is null
        or t.completed_at >= (select b.week_start - 1 from bounds b)
      )
  ),
  by_day as (
    select d.user_id, d.day, least(120, sum(d.xp)) as xp
    from done d
    cross join bounds b
    where d.day between b.week_start and b.week_start + 6
    group by d.user_id, d.day
  ),
  session_points as (
    select bd.user_id, sum(bd.xp)::integer as points, count(*)::integer as days
    from by_day bd
    group by bd.user_id
  ),
  checkin_points as (
    select c.user_id, (5 * count(*))::integer as points
    from public.user_daily_checkins c
    cross join bounds b
    where c.day between b.week_start and b.week_start + 6
      and c.user_id in (select p.user_id from people p)
    group by c.user_id
  ),
  scores as (
    select
      p.user_id,
      p.nickname,
      p.is_visible,
      sp.name::text as specialty,
      (coalesce(s.points, 0) + coalesce(c.points, 0))::integer as points,
      coalesce(s.days, 0)::integer as active_days
    from people p
    left join session_points s on s.user_id = p.user_id
    left join checkin_points c on c.user_id = p.user_id
    left join public.specialties sp on sp.id = p.specialty_id
  ),
  ranked as (
    select
      sc.user_id, sc.nickname, sc.specialty, sc.points, sc.active_days,
      (row_number() over (
        order by sc.points desc, sc.active_days desc, lower(sc.nickname)
      ))::integer as pos,
      (count(*) over ())::integer as participants
    from scores sc
    where sc.is_visible and sc.points > 0
  )
  select
    r.pos, r.nickname, r.specialty, r.points, r.active_days,
    r.user_id = (select auth.uid()) as is_me,
    r.participants
  from ranked r
  where r.pos <= least(greatest(coalesce(p_limit, 50), 1), 100)
     or r.user_id = (select auth.uid())
  union all
  select
    null::integer, sc.nickname, sc.specialty, sc.points, sc.active_days,
    true,
    (select count(*)::integer from ranked)
  from scores sc
  where sc.user_id = (select auth.uid())
    and not exists (select 1 from ranked r where r.user_id = sc.user_id)
  order by pos nulls last;
$$;

comment on function public.get_weekly_leaderboard(text, integer, integer) is
  'Clasificación de la semana: apodo, especialidad, puntos y días. Nada más.';

revoke all on function public.get_weekly_leaderboard(text, integer, integer) from public, anon;
grant execute on function public.get_weekly_leaderboard(text, integer, integer) to authenticated;

-- ---------------------------------------------------------------------------
-- 2. TEMARIOS: quién quiere que le avisemos
-- ---------------------------------------------------------------------------

create table if not exists public.topic_store_interest (
  user_id uuid primary key default auth.uid() references auth.users (id) on delete cascade,
  -- La especialidad que tenía al apuntarse (texto, sin enlazar: es un dato
  -- para contar, y así no se pierde si la especialidad cambia).
  specialty_id text check (specialty_id is null or char_length(specialty_id) <= 100),
  created_at timestamptz not null default now()
);

comment on table public.topic_store_interest is
  'Opositores que han pedido aviso cuando haya temarios desarrollados.';

alter table public.topic_store_interest enable row level security;
revoke all on public.topic_store_interest from public, anon, authenticated;
grant select, delete on public.topic_store_interest to authenticated;
grant insert (specialty_id) on public.topic_store_interest to authenticated;

drop policy if exists topic_store_interest_read on public.topic_store_interest;
create policy topic_store_interest_read on public.topic_store_interest for select to authenticated
  using (user_id = (select auth.uid()) or (select opolab_security.is_admin()));

drop policy if exists topic_store_interest_insert on public.topic_store_interest;
create policy topic_store_interest_insert on public.topic_store_interest for insert to authenticated
  with check (user_id = (select auth.uid()));

drop policy if exists topic_store_interest_delete on public.topic_store_interest;
create policy topic_store_interest_delete on public.topic_store_interest for delete to authenticated
  using (user_id = (select auth.uid()));

-- ---------------------------------------------------------------------------
-- 3. PARTE B: programación didáctica y unidades didácticas
-- ---------------------------------------------------------------------------

create table if not exists public.user_part_b (
  user_id uuid primary key default auth.uid() references auth.users (id) on delete cascade,
  programming_status text not null default 'todo'
    check (programming_status in ('todo', 'doing', 'done')),
  programming_pages integer check (programming_pages is null or programming_pages between 0 and 500),
  programming_max_pages integer not null default 60 check (programming_max_pages between 1 and 500),
  delivery_date date,
  notes text check (notes is null or char_length(notes) <= 2000),
  units_total integer not null default 12 check (units_total between 1 and 30),
  units_drawn integer not null default 3 check (units_drawn between 1 and 10),
  defense_rehearsals integer not null default 0 check (defense_rehearsals >= 0),
  updated_at timestamptz not null default now()
);

comment on table public.user_part_b is
  'Segunda prueba: cómo lleva cada opositor su programación didáctica.';

alter table public.user_part_b enable row level security;
revoke all on public.user_part_b from public, anon, authenticated;
grant select, insert, update, delete on public.user_part_b to authenticated;

drop policy if exists user_part_b_read on public.user_part_b;
create policy user_part_b_read on public.user_part_b for select to authenticated
  using (user_id = (select auth.uid()));

drop policy if exists user_part_b_insert on public.user_part_b;
create policy user_part_b_insert on public.user_part_b for insert to authenticated
  with check (user_id = (select auth.uid()));

drop policy if exists user_part_b_update on public.user_part_b;
create policy user_part_b_update on public.user_part_b for update to authenticated
  using (user_id = (select auth.uid()))
  with check (user_id = (select auth.uid()));

drop policy if exists user_part_b_delete on public.user_part_b;
create policy user_part_b_delete on public.user_part_b for delete to authenticated
  using (user_id = (select auth.uid()));

create table if not exists public.user_didactic_units (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  unit_number integer not null check (unit_number between 1 and 30),
  title text not null default '' check (char_length(title) <= 200),
  status text not null default 'todo' check (status in ('todo', 'doing', 'done')),
  rehearsal_count integer not null default 0 check (rehearsal_count >= 0),
  last_rehearsed_on date,
  updated_at timestamptz not null default now(),
  unique (user_id, unit_number)
);

comment on table public.user_didactic_units is
  'Unidades didácticas de cada opositor para la segunda prueba.';

alter table public.user_didactic_units enable row level security;
revoke all on public.user_didactic_units from public, anon, authenticated;
grant select, insert, update, delete on public.user_didactic_units to authenticated;

drop policy if exists user_didactic_units_read on public.user_didactic_units;
create policy user_didactic_units_read on public.user_didactic_units for select to authenticated
  using (user_id = (select auth.uid()));

drop policy if exists user_didactic_units_insert on public.user_didactic_units;
create policy user_didactic_units_insert on public.user_didactic_units for insert to authenticated
  with check (user_id = (select auth.uid()));

drop policy if exists user_didactic_units_update on public.user_didactic_units;
create policy user_didactic_units_update on public.user_didactic_units for update to authenticated
  using (user_id = (select auth.uid()))
  with check (user_id = (select auth.uid()));

drop policy if exists user_didactic_units_delete on public.user_didactic_units;
create policy user_didactic_units_delete on public.user_didactic_units for delete to authenticated
  using (user_id = (select auth.uid()));

commit;

-- Comprobación: deben salir cuatro filas, las cuatro con rowsecurity = true.
select relname, relrowsecurity as rowsecurity
from pg_class
where oid in (
  'public.leaderboard_profiles'::regclass,
  'public.topic_store_interest'::regclass,
  'public.user_part_b'::regclass,
  'public.user_didactic_units'::regclass
);
