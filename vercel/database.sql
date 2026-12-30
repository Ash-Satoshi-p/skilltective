-- Skilltective: beoordelingen, gebruikscijfers en toegevoegde skills. Plak dit één keer in Supabase > SQL Editor en klik op Run.
begin;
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

-- Skills die mensen zelf toevoegen, via een openbare GitHub-repo of door een SKILL.md in te sturen.
-- Alleen de server (service role) kan erbij. Van een gekoppeld GitHub-account bewaren we alleen de gebruikersnaam, nooit een sleutel.
create table public.community_repos (
  repo_key    text primary key check (char_length(repo_key) <= 160 and repo_key = lower(repo_key)),
  repo        text not null,
  sha         text not null default '',
  stars       int,
  verified_by text,
  hidden      boolean not null default false,
  added_at    timestamptz not null default now(),
  synced_at   timestamptz not null default now()
);
create table public.community_skills (
  id           text primary key check (char_length(id) <= 200),
  repo_key     text references public.community_repos (repo_key) on delete cascade,
  name         text not null check (char_length(name) between 2 and 90),
  description  text not null check (char_length(description) between 25 and 1100),
  limits       text not null default '' check (char_length(limits) <= 400),
  path         text not null default '',
  needs        smallint not null check (needs between 1 and 3),
  files        int not null default 0,
  scripts      int not null default 0,
  risk         text[] not null default '{}',
  body         text check (char_length(body) <= 60000),
  status       text not null check (status in ('live', 'pending', 'removed', 'blocked')),
  receipt_hash text,
  created_at   timestamptz not null default now(),
  changed_at   timestamptz not null default now(),
  check ((repo_key is null) = (body is not null))
);
create index community_skills_repo on public.community_skills (repo_key);
create index community_skills_pending on public.community_skills (created_at) where status = 'pending';
alter table public.community_repos enable row level security;
alter table public.community_skills enable row level security;
revoke all on public.community_repos, public.community_skills from anon, authenticated;
grant select, insert, update, delete on public.community_repos, public.community_skills to service_role;

-- Verandert er iets, dan verandert dit. Zo hoeft de server niet steeds alles op te halen.
create function public.community_version() returns text language sql stable set search_path = '' as $$
  select (select count(*) || '/' || coalesce(extract(epoch from max(changed_at)), 0) from public.community_skills) || '/' || (select count(*) filter (where hidden) || '/' || coalesce(extract(epoch from max(synced_at)), 0) from public.community_repos);
$$;
create function public.community_list(p_after text default '') returns jsonb language sql stable set search_path = '' as $$
  select coalesce(jsonb_agg(to_jsonb(x) order by x.id), '[]'::jsonb) from (
    select s.id, s.name, s.description, s.limits, s.path, s.needs, s.files, s.scripts, s.risk, s.body, s.changed_at, r.repo, r.sha, r.stars, r.verified_by is not null as verified
    from public.community_skills s left join public.community_repos r using (repo_key)
    where s.status = 'live' and not coalesce(r.hidden, false) and s.id > p_after order by s.id limit 500) x;
$$;
create function public.community_hidden() returns jsonb language sql stable set search_path = '' as $$
  select coalesce(jsonb_agg(repo_key), '[]'::jsonb) from public.community_repos where hidden;
$$;

-- p: {repo, sha, stars, verified_by, skills: [...]}. Geeft 'ok', 'hidden' (maker wil niet) of 'full' (dagmaximum).
create function public.community_save_repo(p jsonb) returns text language plpgsql set search_path = '' as $$
declare k text := lower(p->>'repo'); old public.community_repos;
begin
  perform pg_advisory_xact_lock(hashtextextended(k, 0));
  select * into old from public.community_repos where repo_key = k;
  if old.hidden and p->>'verified_by' is null then return 'hidden'; end if;
  if old.repo_key is null and p->>'verified_by' is null and (select count(*) from public.community_repos where added_at > now() - interval '1 day') >= 500 then return 'full'; end if;
  insert into public.community_repos as r (repo_key, repo, sha, stars, verified_by) values (k, p->>'repo', coalesce(p->>'sha', ''), (p->>'stars')::int, p->>'verified_by')
  on conflict (repo_key) do update set repo = excluded.repo, sha = excluded.sha, stars = coalesce(excluded.stars, r.stars), verified_by = coalesce(excluded.verified_by, r.verified_by), hidden = false, synced_at = now();
  insert into public.community_skills as s (id, repo_key, name, description, limits, path, needs, files, scripts, risk, status)
  select x->>'id', k, x->>'name', x->>'description', coalesce(x->>'limits', ''), x->>'path', (x->>'needs')::smallint, (x->>'files')::int, (x->>'scripts')::int, array(select jsonb_array_elements_text(x->'risk')), x->>'status'
  from jsonb_array_elements(p->'skills') x
  on conflict (id) do update set name = excluded.name, description = excluded.description, limits = excluded.limits, path = excluded.path, needs = excluded.needs, files = excluded.files, scripts = excluded.scripts, risk = excluded.risk, changed_at = now(),
    -- Wat al goedgekeurd was blijft staan, wat wij blokkeerden blijft weg.
    status = case when s.status = 'blocked' then 'blocked' when s.status = 'live' and s.risk = excluded.risk then 'live' else excluded.status end
  where s.repo_key = k;
  update public.community_skills set status = 'removed', changed_at = now() where repo_key = k and status in ('live', 'pending') and id not in (select x->>'id' from jsonb_array_elements(p->'skills') x);
  return 'ok';
end $$;

create function public.community_save_text(p jsonb) returns text language plpgsql set search_path = '' as $$
begin
  if (select count(*) from public.community_skills where repo_key is null and status = 'pending') >= 1000 then return 'full'; end if;
  insert into public.community_skills (id, name, description, limits, needs, risk, body, status, receipt_hash)
  values (p->>'id', p->>'name', p->>'description', coalesce(p->>'limits', ''), (p->>'needs')::smallint, array(select jsonb_array_elements_text(p->'risk')), p->>'body', 'pending', p->>'receipt_hash')
  on conflict (id) do nothing;
  return case when found then 'ok' else 'taken' end;
end $$;
create function public.community_hide(p_repo text, p_login text, p_hidden boolean) returns void language sql set search_path = '' as $$
  insert into public.community_repos (repo_key, repo, verified_by, hidden) values (lower(p_repo), p_repo, p_login, p_hidden)
  on conflict (repo_key) do update set verified_by = p_login, hidden = p_hidden, synced_at = now();
$$;
create function public.community_review(p_id text, p_ok boolean) returns void language sql set search_path = '' as $$
  update public.community_skills set status = case when p_ok then 'live' else 'blocked' end, changed_at = now() where id = p_id and status in ('pending', 'live');
$$;
create function public.community_pending() returns jsonb language sql stable set search_path = '' as $$
  select coalesce(jsonb_agg(to_jsonb(x)), '[]'::jsonb) from (select s.id, s.name, s.description, s.risk, s.body, s.path, s.created_at, r.repo, r.sha from public.community_skills s left join public.community_repos r using (repo_key) where s.status = 'pending' order by s.created_at limit 50) x;
$$;
create function public.community_withdraw(p_id text, p_receipt text) returns boolean language plpgsql set search_path = '' as $$
begin
  delete from public.community_skills where id = p_id and receipt_hash = p_receipt; return found;
end $$;
create function public.community_mine(p_login text) returns jsonb language sql stable set search_path = '' as $$
  select coalesce(jsonb_agg(to_jsonb(x)), '[]'::jsonb) from (select r.repo, r.hidden, (select count(*) from public.community_skills s where s.repo_key = r.repo_key and s.status = 'live') as skills from public.community_repos r where split_part(r.repo_key, '/', 1) = lower(p_login)) x;
$$;
create function public.community_stale(p_limit int) returns jsonb language sql stable set search_path = '' as $$
  select coalesce(jsonb_agg(to_jsonb(x)), '[]'::jsonb) from (select repo, sha from public.community_repos where not hidden and synced_at < now() - interval '20 hours' order by synced_at limit least(p_limit, 200)) x;
$$;
create function public.community_seen(p_repo text) returns void language sql set search_path = '' as $$ update public.community_repos set synced_at = now() where repo_key = lower(p_repo); $$;

do $$ declare f text; begin
  for f in select p.oid::regprocedure::text from pg_proc p join pg_namespace n on n.oid = p.pronamespace where n.nspname = 'public' and p.proname like 'community\_%' loop
    execute 'revoke all on function ' || f || ' from public, anon, authenticated'; execute 'grant execute on function ' || f || ' to service_role';
  end loop;
end $$;

commit;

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
