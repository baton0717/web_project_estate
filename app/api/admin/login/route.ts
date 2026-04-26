import { NextRequest, NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { getServiceSupabase } from "@/lib/supabase";
import { signSession, setSessionCookie } from "@/lib/auth";

export const runtime = "nodejs";

export async function POST(req: NextRequest) {
  try {
    const { username, password } = (await req.json()) as {
      username?: string;
      password?: string;
    };

    if (!username || !password) {
      return NextResponse.json(
        { ok: false, error: "아이디와 비밀번호를 입력해 주세요." },
        { status: 400 }
      );
    }

    const supabase = getServiceSupabase();
    const { data: admin, error } = await supabase
      .from("admins")
      .select("id, username, password_hash, display_name")
      .eq("username", username)
      .maybeSingle();

    if (error) {
      console.error("admin lookup error:", error);
      return NextResponse.json(
        { ok: false, error: "로그인 처리 중 오류가 발생했습니다." },
        { status: 500 }
      );
    }

    if (!admin) {
      // timing 공격 방지용 더미 해시 비교
      await bcrypt.compare(password, "$2a$12$CwTycUXWue0Thq9StjUM0uJ8K5.0XJrAh6hKmT/L6YxJ9e2Xj0xXy");
      return NextResponse.json(
        { ok: false, error: "아이디 또는 비밀번호가 올바르지 않습니다." },
        { status: 401 }
      );
    }

    const ok = await bcrypt.compare(password, admin.password_hash);
    if (!ok) {
      return NextResponse.json(
        { ok: false, error: "아이디 또는 비밀번호가 올바르지 않습니다." },
        { status: 401 }
      );
    }

    await supabase
      .from("admins")
      .update({ last_login_at: new Date().toISOString() })
      .eq("id", admin.id);

    const token = await signSession({
      adminId: admin.id,
      username: admin.username,
      displayName: admin.display_name,
    });
    await setSessionCookie(token);

    return NextResponse.json({
      ok: true,
      admin: {
        username: admin.username,
        displayName: admin.display_name,
      },
    });
  } catch (e) {
    console.error("login error:", e);
    return NextResponse.json(
      { ok: false, error: "알 수 없는 오류가 발생했습니다." },
      { status: 500 }
    );
  }
}
