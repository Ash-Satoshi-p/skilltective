-- Gebruik: alleen aantallen per dag, app en skill. Geen adressen, sleutels, vragen of andere gegevens over personen.
create table public.usage_daily (
  day   date not null default (now() at time zone 'utc')::date,
  event text not null check (event in ('connect', 'search', 'suggest', 'open', 'rate')),
  app   text not null check (app in ('claude', 'chatgpt', 'copilot', 'other')),
  skill text not null default '' check (char_length(skill) <= 200),
  n     bigint not null default 0,
  primary key (day, event, app, skill)
);
alter table public.usage_daily enable row level security;
revoke all on public.usage_daily from anon, authenticated;
grant select, insert, update on public.usage_daily to service_role;

create function public.count_usage(p_event text, p_app text, p_skill text default '') returns void language sql set search_path = '' as $$
  insert into public.usage_daily as u (event, app, skill, n) values (p_event, p_app, p_skill, 1)
  on conflict (day, event, app, skill) do update set n = u.n + 1;
$$;
create function public.usage_report(p_days int default 30) returns jsonb language sql stable set search_path = '' as $$
  with r as (select * from public.usage_daily where day > (now() at time zone 'utc')::date - least(greatest(p_days, 1), 366))
  select jsonb_build_object(
    'days', coalesce((select jsonb_agg(to_jsonb(d) order by d.day, d.event, d.app) from (select day, event, app, sum(n)::bigint as n from r group by day, event, app) d), '[]'::jsonb),
    'skills', coalesce((select jsonb_agg(to_jsonb(s) order by s.suggested desc, s.skill) from (select skill, coalesce(sum(n) filter (where event = 'suggest'), 0)::bigint as suggested, coalesce(sum(n) filter (where event = 'open'), 0)::bigint as opened from r where skill <> '' group by skill order by 2 desc, 1 limit 20) s), '[]'::jsonb));
$$;
revoke all on function public.count_usage(text, text, text) from public, anon, authenticated;
revoke all on function public.usage_report(int) from public, anon, authenticated;
grant execute on function public.count_usage(text, text, text), public.usage_report(int) to service_role;
