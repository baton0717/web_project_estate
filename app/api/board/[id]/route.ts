import { NextRequest, NextResponse } from "next/server";
import { getServiceSupabase } from "@/lib/supabase";

export const runtime = "nodejs";

export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const supabase = getServiceSupabase();

  // 조회수 증가 (빠르게)
  await supabase.rpc("noop").then(
    () => {},
    () => {}
  );
  await supabase
    .from("board_posts")
    .update({ views: (await getViews(id)) + 1 })
    .eq("id", id);

  const { data, error } = await supabase
    .from("board_posts")
    .select(
      "id, author_name, category, title, content, is_anonymous, source, chatbot_context, status, views, created_at, board_answers(id, admin_username, content, created_at)"
    )
    .eq("id", id)
    .maybeSingle();

  if (error) return NextResponse.json({ ok: false, error: error.message }, { status: 500 });
  if (!data) return NextResponse.json({ ok: false, error: "게시글을 찾을 수 없습니다." }, { status: 404 });
  return NextResponse.json({ ok: true, post: data });
}

async function getViews(id: string): Promise<number> {
  const supabase = getServiceSupabase();
  const { data } = await supabase.from("board_posts").select("views").eq("id", id).maybeSingle();
  return (data?.views as number) ?? 0;
}
