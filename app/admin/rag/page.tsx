"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

interface RagDoc {
  id: number;
  title: string;
  source_url: string | null;
  created_at: string;
  chunk_count?: number;
}

export default function RagAdminPage() {
  const router = useRouter();
  const [docs, setDocs] = useState<RagDoc[]>([]);
  const [title, setTitle] = useState("");
  const [sourceUrl, setSourceUrl] = useState("");
  const [content, setContent] = useState("");
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [msg, setMsg] = useState<string | null>(null);

  const fetchDocs = async () => {
    const r = await fetch("/api/admin/rag");
    const j = await r.json();
    if (!j.ok) {
      if (r.status === 401) router.push("/admin/login");
      return;
    }
    setDocs(j.docs);
    setLoading(false);
  };

  useEffect(() => {
    fetchDocs();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const add = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setMsg(null);
    try {
      const r = await fetch("/api/admin/rag", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title, source_url: sourceUrl, content }),
      });
      const j = await r.json();
      if (j.ok) {
        setMsg(`✅ "${title}" 추가 완료 (청크 ${j.chunk_count}개)`);
        setTitle("");
        setSourceUrl("");
        setContent("");
        fetchDocs();
      } else {
        setMsg(`❌ ${j.error ?? "추가 실패"}`);
      }
    } finally {
      setSubmitting(false);
    }
  };

  const remove = async (id: number) => {
    if (!confirm("정말 삭제하시겠습니까? 관련 청크도 함께 삭제됩니다.")) return;
    const r = await fetch(`/api/admin/rag/${id}`, { method: "DELETE" });
    const j = await r.json();
    if (j.ok) fetchDocs();
    else alert(j.error ?? "삭제 실패");
  };

  return (
    <div className="min-h-screen bg-gray-50 pt-16">
      <div className="bg-gray-950 text-white py-16 px-6">
        <div className="max-w-5xl mx-auto">
          <Link href="/admin" className="text-gold text-xs font-semibold hover:underline">
            ← 관리자 대시보드
          </Link>
          <h1 className="text-3xl font-bold mt-2">📚 챗봇 지식 관리 (RAG)</h1>
          <p className="text-gray-400 text-sm mt-2">
            챗봇이 참고할 수 있는 공식/보조 자료를 추가합니다. 저장 시 자동으로 청크 단위로 분할·인덱싱됩니다.
          </p>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-6 py-12 space-y-10">
        {/* Add Form */}
        <form onSubmit={add} className="bg-white rounded-3xl border border-gray-100 p-8 space-y-4">
          <h2 className="text-xl font-bold text-gray-900">새 문서 추가</h2>

          {msg && (
            <div className="p-3 rounded-xl bg-blue-50 text-sm text-gray-700">{msg}</div>
          )}

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              문서 제목 <span className="text-red-500">*</span>
            </label>
            <input
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="예: GS건설 홍보영상 나레이션 스크립트"
              className="w-full px-4 py-3 bg-gray-50 rounded-xl border border-gray-200 text-sm"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              출처 URL (선택)
            </label>
            <input
              value={sourceUrl}
              onChange={(e) => setSourceUrl(e.target.value)}
              placeholder="https://..."
              className="w-full px-4 py-3 bg-gray-50 rounded-xl border border-gray-200 text-sm"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              본문 <span className="text-red-500">*</span>
            </label>
            <textarea
              required
              rows={12}
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="문서 본문을 여기에 붙여넣으세요. 마크다운/일반 텍스트 모두 가능."
              className="w-full px-4 py-3 bg-gray-50 rounded-xl border border-gray-200 text-sm font-mono resize-y"
            />
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="px-6 py-3 bg-primary text-white font-bold rounded-xl hover:bg-blue-600 disabled:opacity-50"
          >
            {submitting ? "저장 중…" : "문서 추가"}
          </button>
        </form>

        {/* Doc List */}
        <div className="bg-white rounded-3xl border border-gray-100 p-8">
          <h2 className="text-xl font-bold text-gray-900 mb-5">저장된 문서</h2>
          {loading ? (
            <p className="text-gray-400">불러오는 중…</p>
          ) : docs.length === 0 ? (
            <p className="text-gray-400">등록된 문서가 없습니다.</p>
          ) : (
            <ul className="space-y-3">
              {docs.map((d) => (
                <li key={d.id} className="flex items-start justify-between gap-4 p-4 rounded-2xl bg-gray-50">
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold text-gray-900">{d.title}</p>
                    {d.source_url && (
                      <a
                        href={d.source_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs text-primary underline truncate inline-block max-w-full"
                      >
                        {d.source_url}
                      </a>
                    )}
                    <p className="text-xs text-gray-400 mt-1">
                      청크 {d.chunk_count ?? 0}개 · {new Date(d.created_at).toLocaleDateString("ko-KR")}
                    </p>
                  </div>
                  <button
                    onClick={() => remove(d.id)}
                    className="px-3 py-1.5 text-xs rounded-lg bg-red-50 text-red-600 hover:bg-red-100 transition whitespace-nowrap"
                  >
                    삭제
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
