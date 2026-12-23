-- ============================================================================
-- Kids English Adventure — lược đồ đồng bộ
-- Chạy file này một lần trong Supabase → SQL Editor → New query → Run.
--
-- Mô hình: MỖI GIA ĐÌNH LÀ MỘT TÀI KHOẢN. Bố mẹ đăng ký một email, mọi hồ sơ
-- của các bé nằm dưới tài khoản đó. Row Level Security đảm bảo không gia đình
-- nào đọc được dữ liệu của gia đình khác.
-- ============================================================================

-- Hồ sơ các bé -------------------------------------------------------------
create table if not exists public.kids (
  id          text primary key,                 -- trùng id đang dùng ở máy
  family_id   uuid not null references auth.users (id) on delete cascade,
  name        text not null,
  role        text not null default 'kid',
  avatar      text not null default '🦊',
  pin_hash    text,
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);
create index if not exists kids_family_idx on public.kids (family_id);

-- Tiến độ từng bé ----------------------------------------------------------
create table if not exists public.progress (
  kid_id      text primary key references public.kids (id) on delete cascade,
  family_id   uuid not null references auth.users (id) on delete cascade,
  data        jsonb not null,                   -- nguyên object UserProgress
  updated_at  timestamptz not null default now()
);
create index if not exists progress_family_idx on public.progress (family_id);

-- Nội dung do bố mẹ soạn ---------------------------------------------------
create table if not exists public.content (
  family_id      uuid primary key references auth.users (id) on delete cascade,
  custom_topics  jsonb not null default '[]'::jsonb,
  hidden_ids     jsonb not null default '[]'::jsonb,
  private_exams  jsonb not null default '[]'::jsonb,
  updated_at     timestamptz not null default now()
);

-- Row Level Security -------------------------------------------------------
alter table public.kids     enable row level security;
alter table public.progress enable row level security;
alter table public.content  enable row level security;

drop policy if exists kids_own on public.kids;
create policy kids_own on public.kids
  for all using (family_id = auth.uid()) with check (family_id = auth.uid());

drop policy if exists progress_own on public.progress;
create policy progress_own on public.progress
  for all using (family_id = auth.uid()) with check (family_id = auth.uid());

drop policy if exists content_own on public.content;
create policy content_own on public.content
  for all using (family_id = auth.uid()) with check (family_id = auth.uid());

-- Tự cập nhật updated_at ---------------------------------------------------
create or replace function public.touch_updated_at()
returns trigger language plpgsql as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists kids_touch on public.kids;
create trigger kids_touch before update on public.kids
  for each row execute function public.touch_updated_at();

drop trigger if exists progress_touch on public.progress;
create trigger progress_touch before update on public.progress
  for each row execute function public.touch_updated_at();

drop trigger if exists content_touch on public.content;
create trigger content_touch before update on public.content
  for each row execute function public.touch_updated_at();
