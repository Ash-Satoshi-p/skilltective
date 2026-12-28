-- Beoordelingen: één stem per persoon per skill. Alleen de server (service role) kan erbij.
create table public.skill_ratings (
  user_hash  text not null check (char_length(user_hash) = 64),
  skill_id   text not null check (char_length(skill_id) <= 200),
  stars      smallint not null check (stars between 1 and 5),
  updated_at timestamptz not null default now(),
  primary key (user_hash, skill_id)
);
create index skill_ratings_skill on public.skill_ratings (skill_id);
alter table public.skill_ratings enable row level security;
revoke all on public.skill_ratings from anon, authenticated;

create view public.skill_rating_totals with (security_invoker = true) as
  select skill_id, count(*)::int as n, sum(stars)::int as sum from public.skill_ratings group by skill_id;
revoke all on public.skill_rating_totals from anon, authenticated;
grant select, insert, update on public.skill_ratings to service_role;
grant select on public.skill_rating_totals to service_role;
