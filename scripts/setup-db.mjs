/**
 * Supabase 스키마 셋업 & admin 시드
 *
 * 사용:
 *   node scripts/setup-db.mjs
 *
 * 필요 환경변수 (.env.local):
 *   NEXT_PUBLIC_SUPABASE_URL
 *   SUPABASE_SERVICE_ROLE_KEY
 *   ADMIN_USERNAME
 *   ADMIN_PASSWORD
 */

import fs from "node:fs";
import path from "node:path";
import url from "node:url";
import bcrypt from "bcryptjs";

// .env.local 수동 로딩 (dotenv 없이)
const envPath = path.resolve(process.cwd(), ".env.local");
if (fs.existsSync(envPath)) {
  const text = fs.readFileSync(envPath, "utf8");
  for (const line of text.split("\n")) {
    const m = line.match(/^\s*([A-Z0-9_]+)\s*=\s*"?([^"]*)"?\s*$/);
    if (m) process.env[m[1]] = m[2];
  }
}

const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL;
const SERVICE_ROLE = process.env.SUPABASE_SERVICE_ROLE_KEY;
const ADMIN_USERNAME = process.env.ADMIN_USERNAME ?? "admin";
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD;

if (!SUPABASE_URL || !SERVICE_ROLE) {
  console.error("❌ Missing NEXT_PUBLIC_SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY in .env.local");
  process.exit(1);
}
if (!ADMIN_PASSWORD) {
  console.error("❌ Missing ADMIN_PASSWORD in .env.local");
  process.exit(1);
}

// Supabase PostgREST는 DDL을 실행해주지 않기 때문에
// pg-meta 혹은 rpc로 직접 쿼리를 돌리려면 추가 세팅이 필요합니다.
// 대안: Supabase의 SQL 실행 REST 엔드포인트 pg_meta 는 기본 노출되지 않음.
// 가장 범용적인 방법은 dashboard SQL Editor 수동 실행이나
// connection-string 이용 psql 접속.
//
// 여기선 @supabase/supabase-js 만 쓰므로, 스키마 실행은
// Supabase SQL Editor에 수동 paste 를 안내하고,
// 이 스크립트에서는 "admin 시드"만 수행합니다.

import { createClient } from "@supabase/supabase-js";

const supabase = createClient(SUPABASE_URL, SERVICE_ROLE, {
  auth: { persistSession: false },
});

async function ensureAdmin() {
  const { data: existing, error: selErr } = await supabase
    .from("admins")
    .select("id, username")
    .eq("username", ADMIN_USERNAME)
    .maybeSingle();

  if (selErr) {
    if (selErr.code === "42P01") {
      console.error("\n❌ 테이블 `admins` 가 없습니다.");
      console.error("   먼저 Supabase 대시보드 → SQL Editor 에서 db/schema.sql 을 실행해 주세요.");
      console.error(`   파일 경로: ${path.resolve("db/schema.sql")}\n`);
      process.exit(2);
    }
    throw selErr;
  }

  const hash = await bcrypt.hash(ADMIN_PASSWORD, 12);

  if (existing) {
    console.log(`ℹ️  admin '${ADMIN_USERNAME}' already exists (id=${existing.id}). Updating password...`);
    const { error } = await supabase
      .from("admins")
      .update({ password_hash: hash })
      .eq("id", existing.id);
    if (error) throw error;
    console.log("✅ admin password updated.");
  } else {
    const { data, error } = await supabase
      .from("admins")
      .insert({
        username: ADMIN_USERNAME,
        password_hash: hash,
        display_name: "관리자",
      })
      .select()
      .single();
    if (error) throw error;
    console.log(`✅ admin created: ${data.username} (id=${data.id})`);
  }
}

(async () => {
  try {
    await ensureAdmin();
    console.log("\n🎉 Setup complete.\n");
  } catch (e) {
    console.error("❌ setup failed:", e);
    process.exit(1);
  }
})();
