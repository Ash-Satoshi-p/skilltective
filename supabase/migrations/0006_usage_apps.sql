-- Gebruik per app: Grok, de website en tests krijgen een eigen regel. Tests en robots tellen niet mee bij de skills.
begin;
alter table public.usage_daily drop constraint if exists usage_daily_app_check;
alter table public.usage_daily add constraint usage_daily_app_check check (app in ('claude', 'chatgpt', 'grok', 'copilot', 'site', 'other', 'test'));
create or replace function public.usage_report(p_days int default 30) returns jsonb language sql stable set search_path = '' as $$
  with r as (select * from public.usage_daily where day > (now() at time zone 'utc')::date - least(greatest(p_days, 1), 366))
  select jsonb_build_object(
    'days', coalesce((select jsonb_agg(to_jsonb(d) order by d.day, d.event, d.app) from (select day, event, app, sum(n)::bigint as n from r group by day, event, app) d), '[]'::jsonb),
    'skills', coalesce((select jsonb_agg(to_jsonb(s) order by s.suggested desc, s.skill) from (select skill, coalesce(sum(n) filter (where event = 'suggest'), 0)::bigint as suggested, coalesce(sum(n) filter (where event = 'open'), 0)::bigint as opened from r where skill <> '' and app <> 'test' group by skill order by 2 desc, 1 limit 20) s), '[]'::jsonb));
$$;
revoke all on function public.usage_report(int) from public, anon, authenticated;
grant execute on function public.usage_report(int) to service_role;
commit;
