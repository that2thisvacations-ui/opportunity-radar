create extension if not exists pgcrypto;

create type public.scan_status as enum ('queued','profiling','searching','normalizing','scoring','ranking','complete','failed');
create type public.source_kind as enum ('live','demo','inference','pattern');

create table public.profiles (
  id uuid primary key default gen_random_uuid(), user_id uuid not null references auth.users(id) on delete cascade,
  full_name text not null, city text not null, region text not null, country text not null,
  profession text not null, industry text not null, business_type text not null,
  skills text[] not null default '{}', certifications text[] not null default '{}', years_experience int not null default 0,
  current_income_range text, target_income numeric, weekly_hours int, investment_range text,
  preferred_categories text[] not null default '{}', work_location text, time_focus text, risk_tolerance text,
  experience_level text, resources text[] not null default '{}', excluded_industries text[] not null default '{}',
  synthesis text, created_at timestamptz not null default now(), updated_at timestamptz not null default now()
);
create index profiles_user_id_idx on public.profiles(user_id);

create table public.radar_scans (
  id uuid primary key default gen_random_uuid(), user_id uuid not null references auth.users(id) on delete cascade,
  profile_id uuid not null references public.profiles(id) on delete cascade, status public.scan_status not null default 'queued',
  stage text, progress int not null default 0 check (progress between 0 and 100), reviewed_count int not null default 0,
  rejected_count int not null default 0, viable_count int not null default 0, priority_count int not null default 0,
  error_message text, started_at timestamptz, completed_at timestamptz, created_at timestamptz not null default now(), updated_at timestamptz not null default now()
);
create index radar_scans_user_created_idx on public.radar_scans(user_id, created_at desc);
create index radar_scans_status_idx on public.radar_scans(status) where status <> 'complete';

create table public.scan_sources (
  id uuid primary key default gen_random_uuid(), user_id uuid not null references auth.users(id) on delete cascade,
  scan_id uuid not null references public.radar_scans(id) on delete cascade, adapter_id text not null, source_kind public.source_kind not null,
  category text not null, status text not null, result_count int not null default 0, confidence numeric,
  started_at timestamptz, completed_at timestamptz, created_at timestamptz not null default now(), updated_at timestamptz not null default now()
);
create index scan_sources_scan_id_idx on public.scan_sources(scan_id);

create table public.raw_opportunities (
  id uuid primary key default gen_random_uuid(), user_id uuid not null references auth.users(id) on delete cascade,
  scan_id uuid not null references public.radar_scans(id) on delete cascade, scan_source_id uuid references public.scan_sources(id) on delete set null,
  external_id text, source_url text, payload jsonb not null, content_hash text not null, fetched_at timestamptz not null,
  created_at timestamptz not null default now(), updated_at timestamptz not null default now(), unique(scan_id, content_hash)
);
create index raw_opportunities_scan_id_idx on public.raw_opportunities(scan_id);

create table public.opportunities (
  id uuid primary key default gen_random_uuid(), user_id uuid not null references auth.users(id) on delete cascade,
  scan_id uuid not null references public.radar_scans(id) on delete cascade, raw_opportunity_id uuid references public.raw_opportunities(id) on delete set null,
  title text not null, organization text not null, category text not null, description text not null,
  source_name text not null, source_url text not null, source_kind public.source_kind not null,
  published_date date, deadline text, location text, remote_eligible boolean not null default false,
  eligibility jsonb not null default '[]', required_skills text[] not null default '{}', required_materials text[] not null default '{}',
  estimated_value text, estimated_time_commitment text, application_difficulty text, competition_level text,
  source_confidence numeric, expiration_status text, ai_summary text, why_it_matches jsonb not null default '[]',
  why_it_may_not_match jsonb not null default '[]', recommended_next_step text, evidence jsonb not null default '[]',
  verified_at timestamptz, discovered_at timestamptz not null default now(), status text not null default 'viable',
  created_at timestamptz not null default now(), updated_at timestamptz not null default now()
);
create index opportunities_user_status_idx on public.opportunities(user_id, status);
create index opportunities_scan_score_idx on public.opportunities(scan_id, discovered_at desc);

create table public.opportunity_scores (
  id uuid primary key default gen_random_uuid(), user_id uuid not null references auth.users(id) on delete cascade,
  opportunity_id uuid not null references public.opportunities(id) on delete cascade, overall int check (overall between 0 and 100),
  urgency int, revenue_potential int, effort int, confidence int, strategic_value int, risk int, geographic_match int,
  profile_match int, time_fit int, skill_fit int, explanations jsonb not null default '{}', model text, prompt_version text,
  created_at timestamptz not null default now(), updated_at timestamptz not null default now()
);
create index opportunity_scores_opportunity_idx on public.opportunity_scores(opportunity_id, created_at desc);

create table public.strategic_inferences (
  id uuid primary key default gen_random_uuid(), user_id uuid not null references auth.users(id) on delete cascade,
  scan_id uuid not null references public.radar_scans(id) on delete cascade, opportunity_id uuid references public.opportunities(id) on delete set null,
  title text not null, supporting_evidence jsonb not null, assumptions jsonb not null, confidence numeric not null,
  validation_step text not null, outreach_target text not null, status text not null default 'active',
  created_at timestamptz not null default now(), updated_at timestamptz not null default now()
);
create index strategic_inferences_scan_idx on public.strategic_inferences(scan_id);

create table public.action_plans (
  id uuid primary key default gen_random_uuid(), user_id uuid not null references auth.users(id) on delete cascade,
  opportunity_id uuid not null references public.opportunities(id) on delete cascade, content jsonb not null, model text,
  prompt_version text, status text not null default 'draft', created_at timestamptz not null default now(), updated_at timestamptz not null default now()
);
create index action_plans_opportunity_idx on public.action_plans(opportunity_id, created_at desc);

create table public.saved_opportunities (
  id uuid primary key default gen_random_uuid(), user_id uuid not null references auth.users(id) on delete cascade,
  opportunity_id uuid not null references public.opportunities(id) on delete cascade, created_at timestamptz not null default now(), updated_at timestamptz not null default now(),
  unique(user_id, opportunity_id)
);
create index saved_opportunities_user_idx on public.saved_opportunities(user_id, created_at desc);

create table public.rejected_opportunities (
  id uuid primary key default gen_random_uuid(), user_id uuid not null references auth.users(id) on delete cascade,
  scan_id uuid not null references public.radar_scans(id) on delete cascade, raw_opportunity_id uuid references public.raw_opportunities(id) on delete set null,
  title text not null, organization text, reason_code text not null, explanation text not null, score int,
  created_at timestamptz not null default now(), updated_at timestamptz not null default now()
);
create index rejected_opportunities_scan_idx on public.rejected_opportunities(scan_id);

create table public.demo_sessions (
  id uuid primary key default gen_random_uuid(), user_id uuid references auth.users(id) on delete cascade,
  session_key text not null unique, profile_key text not null default 'photographer', state jsonb not null default '{}',
  status text not null default 'active', expires_at timestamptz not null default now() + interval '24 hours',
  created_at timestamptz not null default now(), updated_at timestamptz not null default now()
);
create index demo_sessions_expiry_idx on public.demo_sessions(expires_at);

create table public.ai_usage_logs (
  id uuid primary key default gen_random_uuid(), user_id uuid references auth.users(id) on delete set null,
  scan_id uuid references public.radar_scans(id) on delete set null, feature text not null, model text not null, prompt_version text not null,
  input_tokens int, output_tokens int, duration_ms int, status text not null, error_code text,
  created_at timestamptz not null default now(), updated_at timestamptz not null default now()
);
create index ai_usage_logs_user_created_idx on public.ai_usage_logs(user_id, created_at desc);

create or replace function public.set_updated_at() returns trigger language plpgsql as $$ begin new.updated_at = now(); return new; end $$;
do $$ declare t text; begin foreach t in array array['profiles','radar_scans','scan_sources','raw_opportunities','opportunities','opportunity_scores','strategic_inferences','action_plans','saved_opportunities','rejected_opportunities','demo_sessions','ai_usage_logs'] loop execute format('create trigger %I_updated_at before update on public.%I for each row execute function public.set_updated_at()', t, t); end loop; end $$;

alter table public.profiles enable row level security;
alter table public.radar_scans enable row level security;
alter table public.scan_sources enable row level security;
alter table public.raw_opportunities enable row level security;
alter table public.opportunities enable row level security;
alter table public.opportunity_scores enable row level security;
alter table public.strategic_inferences enable row level security;
alter table public.action_plans enable row level security;
alter table public.saved_opportunities enable row level security;
alter table public.rejected_opportunities enable row level security;
alter table public.demo_sessions enable row level security;
alter table public.ai_usage_logs enable row level security;

do $$ declare t text; begin foreach t in array array['profiles','radar_scans','scan_sources','raw_opportunities','opportunities','opportunity_scores','strategic_inferences','action_plans','saved_opportunities','rejected_opportunities','ai_usage_logs'] loop execute format('create policy %I_owner_all on public.%I for all using (auth.uid() = user_id) with check (auth.uid() = user_id)', t, t); end loop; end $$;
create policy demo_sessions_owner_read on public.demo_sessions for select using (auth.uid() = user_id or user_id is null);
create policy demo_sessions_owner_write on public.demo_sessions for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
