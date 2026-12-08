-- FASE G: pegar en Supabase > SQL Editor y pulsar Run.
-- Añade lo que necesita la pantalla "OpoLab Pro, próximamente" (8 de
-- diciembre de 2026): la tabla pro_interest, con quién ha pulsado "Avísame"
-- y, si lo dijo, qué precio al mes le parece razonable.
-- Solo crea cosas nuevas: no cambia ni borra nada de lo que hay. Se puede
-- ejecutar más de una vez. No usa tablas temporales, así que "Run and
-- enable RLS" no debería fallar.
--
-- Hasta que se ejecute, la app sigue funcionando: la pantalla dice que muy
-- pronto se podrá apuntar y el resto no cambia.
--
-- Al borrar una cuenta, su fila se va con ella (on delete cascade).

begin;

create table if not exists public.pro_interest (
  user_id uuid primary key default auth.uid() references auth.users (id) on delete cascade,
  -- La especialidad que tenía al apuntarse (texto, sin enlazar: es un dato
  -- para contar, y así no se pierde si la especialidad cambia).
  specialty_id text check (specialty_id is null or char_length(specialty_id) <= 100),
  -- Lo que eligió en "¿Cuánto te parecería razonable?"; vacío si no lo dijo.
  monthly_price text check (
    monthly_price is null or monthly_price in ('under_10', '10_15', '15_25', 'over_25')
  ),
  created_at timestamptz not null default now()
);

comment on table public.pro_interest is
  'Opositores que han pedido aviso cuando llegue OpoLab Pro (el plan de pago).';

alter table public.pro_interest enable row level security;
revoke all on public.pro_interest from public, anon, authenticated;
grant select, delete on public.pro_interest to authenticated;
grant insert (specialty_id, monthly_price) on public.pro_interest to authenticated;

drop policy if exists pro_interest_read on public.pro_interest;
create policy pro_interest_read on public.pro_interest for select to authenticated
  using (user_id = (select auth.uid()) or (select opolab_security.is_admin()));

drop policy if exists pro_interest_insert on public.pro_interest;
create policy pro_interest_insert on public.pro_interest for insert to authenticated
  with check (user_id = (select auth.uid()));

drop policy if exists pro_interest_delete on public.pro_interest;
create policy pro_interest_delete on public.pro_interest for delete to authenticated
  using (user_id = (select auth.uid()));

commit;

-- Comprobación: debe salir una fila, con rowsecurity = true.
select relname, relrowsecurity as rowsecurity
from pg_class
where oid = 'public.pro_interest'::regclass;
