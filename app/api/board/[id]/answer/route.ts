import { NextRequest, NextResponse } from "next/server";
import { getServiceSupabase } from "@/lib/supabase";
import { getCurrentAdmin } from "@/lib/auth";

export const runtime = "nodejs";

export async function POST(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const admin = await getCurrentAdmin();
  if (!admin) {
    return NextResponse.json({ ok: false, error: "관리자 로그인이 필요합니다." }, { status: 401 });
  }

  const { id } = await params;
  const { content } = (await req.json()) as { content?: string };
  if (!content || content.trim().length < 2) {
    return NextResponse.json({ ok: false, error: "답변 내용이 너무 짧습니다." }, { status: 400 });
  }

  const supabase = getServiceSupabase();
  const { data: answer, error } = await supabase
    .from("board_answers")
    .insert({
      post_id: parseInt(id, 10),
      admin_id: admin.adminId,
      admin_username: admin.username,
      content,
    })
    .select()
    .single();

  if (error) return NextResponse.json({ ok: false, error: error.message }, { status: 500 });

  await supabase.from("board_posts").update({ status: "answered" }).eq("id", id);
  return NextResponse.json({ ok: true, answer });
}
