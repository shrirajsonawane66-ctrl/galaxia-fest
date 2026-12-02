-- Galaxia i-Fest — add the brochure schedule fields to public.events.
-- Run in the Supabase SQL editor or via `supabase db push`.
--
-- The existing `date` and `start_time` columns are intentionally reused as the
-- plain IST schedule values. They are never round-tripped through UTC, so the
-- displayed time cannot shift. `starts_at` remains for older callers but is not
-- used by the public schedule.

alter table public.events
  add column if not exists subtitle text,
  add column if not exists time_note text,
  add column if not exists coordinators jsonb not null default '[]'::jsonb;

-- Keep coordinators a JSON array. Existing rows get an empty array so a missing
-- in-charge can be detected and the general festival contact shown instead.
update public.events
   set coordinators = '[]'::jsonb
 where coordinators is null
    or jsonb_typeof(coordinators) <> 'array';

create index if not exists events_day_time_title_idx
  on public.events (day, start_time, event_name);
