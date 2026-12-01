-- PostgreSQL regex bounds are limited to 255. Check URL length separately.
-- Preserves existing rows, ownership policies and optional NULL video links.
alter table public.songs drop constraint songs_video_url_check;
alter table public.songs add constraint songs_video_url_check
  check (video_url is null or (video_url ~ '^https://[^[:space:]]+$' and char_length(video_url) <= 2048));
