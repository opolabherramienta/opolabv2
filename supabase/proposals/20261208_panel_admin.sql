-- PANEL DE ADMINISTRADOR: pegar en Supabase > SQL Editor y pulsar Run.
-- Añade lo que le falta al panel de /admin (8 de diciembre de 2026):
--   1. El contador de visitas: la tabla page_views y la función que suma.
--   2. La función admin_overview, que da al panel los números que hoy no
--      puede leer: cuentas nuevas, cuánta gente estudia, visitas y tamaño
--      de la base de datos.
-- Solo crea cosas nuevas: no cambia ni borra nada de lo que hay. Se puede
-- ejecutar más de una vez. No usa tablas temporales, así que "Run and
-- enable RLS" no debería fallar.
--
-- Hasta que se ejecute, el panel funciona con lo demás (estado, lista de
-- espera, mensajes, interés) y dice que falta este SQL.
--
-- Qué guarda el contador: el día, la página, desde qué web se llegó y un
-- número. Nada más: ni cookies, ni la IP, ni quién era.

begin;

-- 1. Contador de visitas ---------------------------------------------------

create table if not exists public.page_views (
  day date not null,
  path text not null check (char_length(path) <= 120),
  source text not null default '' check (char_length(source) <= 60),
  views integer not null default 0,
  primary key (day, path, source)
);

comment on table public.page_views is
  'Veces que se abre cada página, por día y procedencia. Sin datos personales.';

-- Nadie la lee ni la escribe desde la web: solo las dos funciones de abajo.
alter table public.page_views enable row level security;
revoke all on public.page_views from public, anon, authenticated;

create or replace function public.record_page_view(p_path text, p_source text)
returns void
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_day date := (now() at time zone 'Europe/Madrid')::date;
  v_path text := left(coalesce(p_path, ''), 120);
  v_source text := left(lower(coalesce(p_source, '')), 60);
begin
  if v_path !~ '^/[a-z0-9/_-]*$' then
    return;
  end if;

  if v_source !~ '^[a-z0-9._-]*$' then
    v_source := '';
  end if;

  update public.page_views set views = views + 1
  where day = v_day and path = v_path and source = v_source;

  if found then
    return;
  end if;

  -- Tope de filas nuevas por día, para que nadie llene la tabla llamando a
  -- la función con páginas inventadas.
  if (select count(*) from public.page_views where day = v_day) >= 2000 then
    return;
  end if;

  insert into public.page_views (day, path, source, views)
  values (v_day, v_path, v_source, 1)
  on conflict (day, path, source) do update set views = public.page_views.views + 1;
end;
$$;

revoke all on function public.record_page_view(text, text) from public, anon, authenticated;
grant execute on function public.record_page_view(text, text) to anon, authenticated;

-- 2. Los números del panel -------------------------------------------------

create or replace function public.admin_overview()
returns jsonb
language plpgsql
stable
security definer
set search_path = ''
as $$
declare
  v_today date := (now() at time zone 'Europe/Madrid')::date;
  v_result jsonb;
begin
  if not opolab_security.is_admin() then
    raise exception 'not authorized' using errcode = '42501';
  end if;

  select jsonb_build_object(
    'users', jsonb_build_object(
      'total', (select count(*) from auth.users),
      'new_7d', (select count(*) from auth.users where created_at > now() - interval '7 days'),
      'new_30d', (select count(*) from auth.users where created_at > now() - interval '30 days'),
      'signed_in_7d', (
        select count(*) from auth.users where last_sign_in_at > now() - interval '7 days'
      ),
      'onboarded', (
        select count(*) from public.user_opposition_profiles where onboarding_completed is true
      ),
      'by_day', (
        select coalesce(jsonb_agg(jsonb_build_object('day', d, 'count', c) order by d), '[]'::jsonb)
        from (
          select (created_at at time zone 'Europe/Madrid')::date as d, count(*) as c
          from auth.users
          where created_at > now() - interval '31 days'
          group by 1
        ) as per_day
      ),
      'recent', (
        select coalesce(
          jsonb_agg(
            jsonb_build_object(
              'email', email, 'created_at', created_at, 'last_sign_in_at', last_sign_in_at
            )
            order by created_at desc
          ),
          '[]'::jsonb
        )
        from (
          select email, created_at, last_sign_in_at
          from auth.users
          order by created_at desc
          limit 8
        ) as latest
      )
    ),
    'study', jsonb_build_object(
      'with_plan', (select count(distinct user_id) from public.calendar_tasks),
      'sessions_done_7d', (
        select count(*) from public.calendar_tasks
        where status = 'completed' and completed_at > now() - interval '7 days'
      ),
      'users_studying_7d', (
        select count(distinct user_id) from public.calendar_tasks
        where status = 'completed' and completed_at > now() - interval '7 days'
      )
    ),
    'visits', jsonb_build_object(
      'since', (select min(day) from public.page_views),
      'by_day', (
        select coalesce(jsonb_agg(jsonb_build_object('day', day, 'count', total) order by day), '[]'::jsonb)
        from (
          select day, sum(views) as total
          from public.page_views
          where day > v_today - 30
          group by day
        ) as per_day
      ),
      'top_paths', (
        select coalesce(jsonb_agg(jsonb_build_object('name', path, 'count', total) order by total desc, path), '[]'::jsonb)
        from (
          select path, sum(views) as total
          from public.page_views
          where day > v_today - 30
          group by path
          order by total desc, path
          limit 12
        ) as pages
      ),
      'top_sources', (
        select coalesce(jsonb_agg(jsonb_build_object('name', source, 'count', total) order by total desc, source), '[]'::jsonb)
        from (
          select source, sum(views) as total
          from public.page_views
          where day > v_today - 30 and source <> ''
          group by source
          order by total desc, source
          limit 8
        ) as sources
      )
    ),
    'database_bytes', pg_database_size(current_database())
  ) into v_result;

  return v_result;
end;
$$;

revoke all on function public.admin_overview() from public, anon, authenticated;
grant execute on function public.admin_overview() to authenticated;

commit;

-- Comprobación: debe salir una fila, con rowsecurity = true.
select relname, relrowsecurity as rowsecurity
from pg_class
where oid = 'public.page_views'::regclass;
