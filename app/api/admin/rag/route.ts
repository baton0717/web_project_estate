import { NextRequest, NextResponse } from "next/server";
import { getServiceSupabase } from "@/lib/supabase";
import { getCurrentAdmin } from "@/lib/auth";

export const runtime = "nodejs";

// 간단한 청크 분할기 (대략 500자 단위, 단락 경계 우선)
function chunkText(text: string, targetSize = 500): string[] {
  const paragraphs = text.split(/\n{2,}/);
  const chunks: string[] = [];
  let buffer = "";
  for (const p of paragraphs) {
    if ((buffer + "\n\n" + p).length > targetSize && buffer) {
      chunks.push(buffer.trim());
      buffer = p;
    } else {
      buffer = buffer ? `${buffer}\n\n${p}` : p;
    }
  }
  if (buffer.trim()) chunks.push(buffer.trim());
  return chunks.filter((c) => c.length > 0);
}

export async function GET() {
  const admin = await getCurrentAdmin();
  if (!admin) return NextResponse.json({ ok: false }, { status: 401 });

  const supabase = getServiceSupabase();
  const { data: docs, error } = await supabase
    .from("rag_documents")
    .select("id, title, source_url, created_at")
    .order("created_at", { ascending: false });

  if (error) return NextResponse.json({ ok: false, error: error.message }, { status: 500 });

  // 청크 개수 집계
  const result = await Promise.all(
    (docs ?? []).map(async (d) => {
      const { count } = await supabase
        .from("rag_chunks")
        .select("id", { head: true, count: "exact" })
        .eq("document_id", d.id);
      return { ...d, chunk_count: count ?? 0 };
    })
  );

  return NextResponse.json({ ok: true, docs: result });
}

export async function POST(req: NextRequest) {
  const admin = await getCurrentAdmin();
  if (!admin) return NextResponse.json({ ok: false, error: "unauthorized" }, { status: 401 });

  const { title, source_url, content } = await req.json();
  if (!title || !content) {
    return NextResponse.json({ ok: false, error: "title/content required" }, { status: 400 });
  }

  const supabase = getServiceSupabase();

  const { data: doc, error: docErr } = await supabase
    .from("rag_documents")
    .insert({
      title,
      source_url: source_url || null,
      content,
      created_by: admin.adminId,
    })
    .select()
    .single();
  if (docErr) return NextResponse.json({ ok: false, error: docErr.message }, { status: 500 });

  const chunks = chunkText(content);
  if (chunks.length > 0) {
    const { error: chErr } = await supabase
      .from("rag_chunks")
      .insert(chunks.map((c, idx) => ({
        document_id: doc.id,
        chunk_index: idx,
        content: c,
      })));
    if (chErr) console.error("chunk insert error:", chErr);
  }

  return NextResponse.json({ ok: true, doc, chunk_count: chunks.length });
}
