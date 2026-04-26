# Supabase DB 셋업 가이드

## 1. 스키마 생성 (1번만 실행)

1. Supabase 대시보드 (https://supabase.com/dashboard) 접속
2. 해당 프로젝트 선택
3. 왼쪽 사이드바 **SQL Editor** 클릭
4. 우측 상단 **"+ New query"**
5. `db/schema.sql` 파일 전체 내용을 **복사 → 붙여넣기**
6. 우측 하단 **Run** 클릭 (또는 `Cmd+Enter`)
7. "Success. No rows returned" 확인

## 2. admin 계정 시드

```bash
node scripts/setup-db.mjs
```

`.env.local` 의 `ADMIN_USERNAME` / `ADMIN_PASSWORD` 를 읽어서
bcrypt 해시로 `admins` 테이블에 삽입합니다.

## 3. 확인

Supabase 대시보드 → **Table Editor** 에서
`admins`, `board_posts`, `board_answers`, `rag_documents`, `rag_chunks`, `chatbot_conversations`
테이블이 보이면 성공.
