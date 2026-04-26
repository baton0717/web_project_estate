-- ======================================================================
-- 마곡자이 더 블라썸 웹사이트 - Supabase 스키마
-- ======================================================================

-- 확장 기능
create extension if not exists "pgcrypto";

-- ======================================================================
-- admins : 관리자 계정
-- ======================================================================
create table if not exists admins (
  id uuid primary key default gen_random_uuid(),
  username text unique not null,
  password_hash text not null,       -- bcrypt hash
  display_name text,
  created_at timestamptz default now(),
  last_login_at timestamptz
);

-- ======================================================================
-- board_posts : 공개 게시판 질문(문의) 글
-- ======================================================================
create table if not exists board_posts (
  id bigserial primary key,
  author_name text not null,
  author_contact text,               -- 선택
  category text not null default '기타',
  title text not null,
  content text not null,
  is_anonymous boolean default false,
  source text default 'user',        -- 'user' or 'chatbot_escalation'
  chatbot_context jsonb,             -- 챗봇에서 넘어온 경우 이전 대화 기록
  status text default 'open',        -- 'open' | 'answered' | 'closed'
  views integer default 0,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);
create index if not exists idx_board_posts_created on board_posts(created_at desc);
create index if not exists idx_board_posts_status on board_posts(status);

-- ======================================================================
-- board_answers : 어드민 답변
-- ======================================================================
create table if not exists board_answers (
  id bigserial primary key,
  post_id bigint not null references board_posts(id) on delete cascade,
  admin_id uuid not null references admins(id),
  admin_username text not null,
  content text not null,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);
create index if not exists idx_board_answers_post on board_answers(post_id);

-- ======================================================================
-- rag_documents : 챗봇이 참고할 지식 문서 (원문)
-- ======================================================================
create table if not exists rag_documents (
  id bigserial primary key,
  title text not null,
  source_url text,
  content text not null,
  content_type text default 'text',  -- 'text' | 'markdown' | 'html'
  created_by uuid references admins(id),
  created_at timestamptz default now()
);

-- ======================================================================
-- rag_chunks : 임베딩이 들어가는 청크 단위
--  * Anthropic에는 전용 임베딩 API가 없으므로 의미 검색 대신
--    keyword/full-text search(tsvector)를 1차 사용하고,
--    추후 외부 임베딩 모델 붙이면 vector 컬럼 추가
-- ======================================================================
create table if not exists rag_chunks (
  id bigserial primary key,
  document_id bigint not null references rag_documents(id) on delete cascade,
  chunk_index integer not null,
  content text not null,
  tsv tsvector generated always as (to_tsvector('simple', coalesce(content, ''))) stored,
  created_at timestamptz default now()
);
create index if not exists idx_rag_chunks_tsv on rag_chunks using gin(tsv);
create index if not exists idx_rag_chunks_doc on rag_chunks(document_id);

-- ======================================================================
-- chatbot_conversations : 챗봇 대화 기록 (옵션, 모니터링용)
-- ======================================================================
create table if not exists chatbot_conversations (
  id bigserial primary key,
  session_id text not null,
  role text not null,        -- 'user' | 'assistant'
  content text not null,
  retrieved_chunk_ids bigint[],
  created_at timestamptz default now()
);
create index if not exists idx_chatbot_session on chatbot_conversations(session_id, created_at);

-- ======================================================================
-- project_milestones : 사업 진행 단계 (정보몽땅 자동 동기화 대상)
--   seed 는 수동 삽입 후, cron 이 변경분만 upsert 함
-- ======================================================================
create table if not exists project_milestones (
  id bigserial primary key,
  stage_order integer not null unique,        -- 1..17
  stage_key text unique not null,              -- 'relocation', 'demolition' 등
  title text not null,                         -- '이주'
  status text not null default 'upcoming',     -- 'done' | 'current' | 'upcoming'
  summary text,
  events jsonb default '[]'::jsonb,            -- [{date, label, note}]
  content_hash text,                           -- 변경 감지용
  source_url text,
  updated_at timestamptz default now(),
  last_synced_at timestamptz
);
create index if not exists idx_milestones_order on project_milestones(stage_order);

alter table project_milestones enable row level security;
drop policy if exists "milestones_read" on project_milestones;
create policy "milestones_read" on project_milestones for select using (true);

-- ======================================================================
-- sync_logs : 정보몽땅 동기화 실행 기록
-- ======================================================================
create table if not exists sync_logs (
  id bigserial primary key,
  source text not null,                  -- 'infomongddang'
  success boolean not null,
  changed boolean default false,
  error text,
  diff jsonb,                            -- 변경된 stage 배열
  duration_ms integer,
  created_at timestamptz default now()
);
create index if not exists idx_sync_logs_created on sync_logs(created_at desc);

alter table sync_logs enable row level security;

-- ======================================================================
-- page_visits : 페이지 방문 로그 (방문자 카운트/조회수)
-- ======================================================================
create table if not exists page_visits (
  id bigserial primary key,
  visitor_id text not null,          -- 클라이언트에서 localStorage로 발급/재사용하는 익명 UUID
  session_id text,                   -- 탭 단위 세션
  path text not null,                -- 방문 경로 (예: '/', '/progress')
  referrer text,
  user_agent text,
  created_at timestamptz default now()
);
create index if not exists idx_page_visits_created on page_visits(created_at desc);
create index if not exists idx_page_visits_visitor on page_visits(visitor_id);
create index if not exists idx_page_visits_path on page_visits(path);

alter table page_visits enable row level security;

-- ======================================================================
-- Row Level Security
-- ======================================================================
-- 기본적으로 anon 역할은 service_role 키로만 접근하도록 해놓기 위해
-- 모든 테이블에 RLS 활성화하되, public 읽기는 허용
alter table board_posts enable row level security;
alter table board_answers enable row level security;
alter table admins enable row level security;
alter table rag_documents enable row level security;
alter table rag_chunks enable row level security;
alter table chatbot_conversations enable row level security;

-- 게시판 / 답변 : 누구나 읽기
drop policy if exists "board_posts_read" on board_posts;
create policy "board_posts_read" on board_posts for select using (true);

drop policy if exists "board_answers_read" on board_answers;
create policy "board_answers_read" on board_answers for select using (true);

-- 쓰기는 API route(service_role)에서 처리

-- ======================================================================
-- updated_at 자동 갱신 트리거
-- ======================================================================
create or replace function set_updated_at() returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

drop trigger if exists trg_board_posts_updated on board_posts;
create trigger trg_board_posts_updated before update on board_posts
  for each row execute function set_updated_at();

drop trigger if exists trg_board_answers_updated on board_answers;
create trigger trg_board_answers_updated before update on board_answers
  for each row execute function set_updated_at();
