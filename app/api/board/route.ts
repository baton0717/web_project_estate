import { NextRequest, NextResponse } from "next/server";
import { getServiceSupabase } from "@/lib/supabase";

export const runtime = "nodejs";

// GET /api/board?page=1&category=전체&status=all
export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const page = Math.max(1, parseInt(searchParams.get("page") ?? "1", 10));
  const limit = Math.min(50, parseInt(searchParams.get("limit") ?? "10", 10));
  const category = searchParams.get("category") ?? "전체";
  const status = searchParams.get("status") ?? "all";

  const supabase = getServiceSupabase();
  let query = supabase
    .from("board_posts")
    .select(
      "id, author_name, category, title, content, is_anonymous, source, status, views, created_at, board_answers(id, admin_username, content, created_at)",
      { count: "exact" }
    )
    .order("created_at", { ascending: false })
    .range((page - 1) * limit, page * limit - 1);

  if (category !== "전체") query = query.eq("category", category);
  if (status !== "all") query = query.eq("status", status);

  const { data, count, error } = await query;
  if (error) {
    console.error("board list error:", error);
    return NextResponse.json({ ok: false, error: error.message }, { status: 500 });
  }

  return NextResponse.json({
    ok: true,
    posts: data,
    total: count ?? 0,
    page,
    limit,
  });
}

// POST /api/board  {author_name, category, title, content, contact, anonymous, source, chatbot_context}
export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const {
      author_name,
      author_contact,
      category,
      title,
      content,
      is_anonymous,
      source,
      chatbot_context,
    } = body ?? {};

    if (!author_name || !title || !content) {
      return NextResponse.json(
        { ok: false, error: "이름/제목/내용은 필수입니다." },
        { status: 400 }
      );
    }

    const supabase = getServiceSupabase();
    const { data, error } = await supabase
      .from("board_posts")
      .insert({
        author_name: is_anonymous ? "익명" : author_name,
        author_contact: author_contact ?? null,
        category: category ?? "기타",
        title,
        content,
        is_anonymous: !!is_anonymous,
        source: source ?? "user",
        chatbot_context: chatbot_context ?? null,
      })
      .select()
      .single();

    if (error) {
      console.error("board create error:", error);
      return NextResponse.json({ ok: false, error: error.message }, { status: 500 });
    }

    return NextResponse.json({ ok: true, post: data });
  } catch (e) {
    const msg = e instanceof Error ? e.message : "unknown";
    return NextResponse.json({ ok: false, error: msg }, { status: 500 });
  }
}
