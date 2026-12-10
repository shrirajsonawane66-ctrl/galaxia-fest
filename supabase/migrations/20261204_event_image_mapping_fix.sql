-- Correct the off-by-one event card artwork mapping.
-- The /events/17.png - /events/22.png cards were each assigned to the previous
-- event, leaving /events/23.png (Mind Masters) unused. Idempotent: re-running
-- applies the same image URLs.

update public.events as e
set image_url = v.image_url,
    updated_at = now()
from (values
  ('00000000-0000-4000-8000-000000000006'::uuid, '/events/18.png'), -- Face of Galaxia
  ('00000000-0000-4000-8000-000000000009'::uuid, '/events/19.png'), -- Titans of Anantara
  ('00000000-0000-4000-8000-000000000108'::uuid, '/events/17.png'), -- Space Battle (BGMI)
  ('00000000-0000-4000-8000-000000000110'::uuid, '/events/20.png'), -- Bizz-War
  ('00000000-0000-4000-8000-000000000112'::uuid, '/events/21.png'), -- Brand Battle
  ('00000000-0000-4000-8000-000000000113'::uuid, '/events/22.png'), -- Sale Star
  ('00000000-0000-4000-8000-000000000114'::uuid, '/events/23.png')  -- Mind Masters
) as v(event_id, image_url)
where e.id = v.event_id;
