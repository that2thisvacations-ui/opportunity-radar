-- The competition catalog is maintained as typed, version-controlled data in
-- src/lib/demo-data.ts so it works identically with or without Supabase.
-- This optional row records an anonymous server demo session.
insert into public.demo_sessions (session_key, profile_key, state, status)
values ('build-week-demo', 'photographer', '{"catalog_version":"2026-07-18","mode":"prepared-demo-catalog"}'::jsonb, 'active')
on conflict (session_key) do update set profile_key = excluded.profile_key, state = excluded.state, status = excluded.status, updated_at = now();
