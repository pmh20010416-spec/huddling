-- S2. 모임 그룹과 그룹 운영자 (decisions D2·D3·D4)

create table public.groups (
  id uuid primary key default gen_random_uuid(),
  name text not null check (length(btrim(name)) > 0),
  -- 출석 링크(/a/<link_code>)용 무작위 코드. 추측하기 어렵고 겹치지 않는다.
  link_code text not null unique default replace(gen_random_uuid()::text, '-', ''),
  created_at timestamptz not null default now()
);

create table public.group_operators (
  group_id uuid not null references public.groups (id) on delete cascade,
  user_id uuid not null references auth.users (id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (group_id, user_id)
);

-- 공통 권한 규칙: "이 그룹의 운영자인가?"
-- security definer: group_operators 자기 자신을 검사할 때 권한 규칙이 끝없이 되풀이되지 않게 한다.
create function public.is_group_operator(gid uuid)
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1 from public.group_operators
    where group_id = gid and user_id = (select auth.uid())
  );
$$;

alter table public.groups enable row level security;
alter table public.group_operators enable row level security;

create policy "운영자는 자기 그룹을 본다" on public.groups
  for select to authenticated using (public.is_group_operator(id));

create policy "운영자는 자기 그룹의 운영자 목록을 본다" on public.group_operators
  for select to authenticated using (public.is_group_operator(group_id));

-- 그룹 만들기: 그룹과 "만든 사람 = 운영자"를 한 번에 저장한다. 표에 직접 넣는 권한은 주지 않는다.
create function public.create_group(group_name text)
returns uuid
language plpgsql
security definer
set search_path = ''
as $$
declare
  new_id uuid;
begin
  if (select auth.uid()) is null then
    raise exception 'login required';
  end if;
  insert into public.groups (name) values (btrim(group_name)) returning id into new_id;
  insert into public.group_operators (group_id, user_id) values (new_id, (select auth.uid()));
  return new_id;
end;
$$;

revoke execute on function public.create_group(text) from public, anon;
grant execute on function public.create_group(text) to authenticated;
revoke execute on function public.is_group_operator(uuid) from public, anon;
grant execute on function public.is_group_operator(uuid) to authenticated;
