-- Event card artwork refresh for Galaxia i-Fest 2026.
-- Idempotent: re-running applies the same image URLs.

update public.events as e
set image_url = v.image_url,
    updated_at = now()
from (values
  ('00000000-0000-4000-8000-000000000001'::uuid, '/events/2.png'),
  ('00000000-0000-4000-8000-000000000002'::uuid, '/events/3.png'),
  ('00000000-0000-4000-8000-000000000003'::uuid, '/events/4.png'),
  ('00000000-0000-4000-8000-000000000006'::uuid, '/events/17.png'),
  ('00000000-0000-4000-8000-000000000008'::uuid, '/events/6.png'),
  ('00000000-0000-4000-8000-000000000009'::uuid, '/events/18.png'),
  ('00000000-0000-4000-8000-000000000010'::uuid, '/events/10.png'),
  ('00000000-0000-4000-8000-000000000011'::uuid, '/events/11.png'),
  ('00000000-0000-4000-8000-000000000101'::uuid, '/events/12.png'),
  ('00000000-0000-4000-8000-000000000102'::uuid, '/events/13.png'),
  ('00000000-0000-4000-8000-000000000103'::uuid, '/events/14.png'),
  ('00000000-0000-4000-8000-000000000104'::uuid, '/events/1.png'),
  ('00000000-0000-4000-8000-000000000109'::uuid, '/events/9.png'),
  ('00000000-0000-4000-8000-000000000110'::uuid, '/events/19.png'),
  ('00000000-0000-4000-8000-000000000111'::uuid, '/events/8.png'),
  ('00000000-0000-4000-8000-000000000112'::uuid, '/events/20.png'),
  ('00000000-0000-4000-8000-000000000113'::uuid, '/events/21.png'),
  ('00000000-0000-4000-8000-000000000114'::uuid, '/events/22.png')
) as v(event_id, image_url)
where e.id = v.event_id;
