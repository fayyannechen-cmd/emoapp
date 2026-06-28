-- 心屿 / Heart Isle — Supabase 建表脚本
-- 用法:Supabase 控制台 → SQL Editor → New query → 粘贴本文件 → Run
-- 匿名登录需在 Authentication → Sign In / Providers → 打开 "Anonymous sign-ins"

-- ============ 陪伴角色(V1:每用户一个) ============
create table if not exists public.companions (
  id               uuid primary key default gen_random_uuid(),
  user_id          uuid not null default auth.uid() references auth.users(id) on delete cascade,
  name             text not null,
  persona_preset_id text not null,
  avatar_id        text not null,
  created_at       timestamptz not null default now()
);

-- ============ 对话消息 ============
create table if not exists public.messages (
  id              text primary key,                -- 由前端生成的全局唯一 id
  user_id         uuid not null default auth.uid() references auth.users(id) on delete cascade,
  role            text not null check (role in ('user','assistant')),
  content         text not null,
  used_memory_ids text[],                          -- 本轮引用的记忆 id(驱动 🧠 chip)
  created_at      timestamptz not null default now()
);

-- ============ 长期记忆 ============
create table if not exists public.memories (
  id                uuid primary key default gen_random_uuid(),
  user_id           uuid not null default auth.uid() references auth.users(id) on delete cascade,
  text              text not null,
  category          text not null check (category in ('preference','fact','date','other')),
  source_message_id text,
  created_at        timestamptz not null default now(),
  updated_at        timestamptz not null default now()
);

-- ============ 行级安全(RLS):每个用户只能读写自己的数据 ============
alter table public.companions enable row level security;
alter table public.messages   enable row level security;
alter table public.memories   enable row level security;

drop policy if exists "own companions" on public.companions;
create policy "own companions" on public.companions
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

drop policy if exists "own messages" on public.messages;
create policy "own messages" on public.messages
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

drop policy if exists "own memories" on public.memories;
create policy "own memories" on public.memories
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

-- ============ 索引 ============
create index if not exists idx_messages_user_time on public.messages(user_id, created_at);
create index if not exists idx_memories_user_time on public.memories(user_id, created_at);
