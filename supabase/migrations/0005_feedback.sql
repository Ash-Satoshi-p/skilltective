-- "Was this the right skill?" op de website. Ja en nee zijn alleen aantallen. De vraag zelf bewaren we alleen als iemand dat goedvindt,
-- zonder adres, naam of sleutel, hoogstens een half jaar en niet meer dan 500 per dag.
begin;
alter table public.usage_daily drop constraint usage_daily_event_check;
alter table public.usage_daily add constraint usage_daily_event_check check (event in ('connect', 'search', 'suggest', 'open', 'rate', 'right', 'wrong'));

create table public.search_feedback (
  id    bigint generated always as identity primary key,
  day   date not null default (now() at time zone 'utc')::date,
  task  text not null check (char_length(task) between 1 and 300),
  skill text not null check (char_length(skill) between 1 and 200)
);
alter table public.search_feedback enable row level security;
revoke all on public.search_feedback from anon, authenticated;
grant select, insert, delete on public.search_feedback to service_role;

create function public.feedback_clean() returns void language sql set search_path = '' as $$
  delete from public.search_feedback where day < (now() at time zone 'utc')::date - 175;
$$;
create function public.feedback_save(p_task text, p_skill text) returns void language sql set search_path = '' as $$
  insert into public.search_feedback (task, skill) select p_task, p_skill where (select count(*) from public.search_feedback where day = (now() at time zone 'utc')::date) < 500;
$$;
create function public.feedback_list() returns jsonb language sql stable set search_path = '' as $$
  select coalesce(jsonb_agg(to_jsonb(x)), '[]'::jsonb) from (select day, task, skill from public.search_feedback where day >= (now() at time zone 'utc')::date - 180 order by id desc limit 200) x;
$$;
revoke all on function public.feedback_clean(), public.feedback_save(text, text), public.feedback_list() from public, anon, authenticated;
grant execute on function public.feedback_clean(), public.feedback_save(text, text), public.feedback_list() to service_role;
commit;
