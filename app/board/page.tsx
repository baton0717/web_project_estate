"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";

interface BoardPost {
  id: number;
  author_name: string;
  category: string;
  title: string;
  content: string;
  status: "open" | "answered" | "closed";
  source: "user" | "chatbot_escalation";
  views: number;
  created_at: string;
  board_answers: {
    id: number;
    admin_username: string;
    content: string;
    created_at: string;
  }[];
}

const categories = ["전체", "단지정보", "사업일정", "시공사", "입지", "특화시설", "분양", "기타"];

interface Me {
  username: string;
  displayName: string | null;
}

export default function BoardPage() {
  const [posts, setPosts] = useState<BoardPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [category, setCategory] = useState("전체");
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);
  const [openId, setOpenId] = useState<number | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [me, setMe] = useState<Me | null>(null);
  const [answerDraft, setAnswerDraft] = useState<{ [key: number]: string }>({});
  const [submitting, setSubmitting] = useState(false);

  const [form, setForm] = useState({
    author_name: "",
    author_contact: "",
    category: "단지정보",
    title: "",
    content: "",
    is_anonymous: false,
  });

  const fetchPosts = async () => {
    setLoading(true);
    const res = await fetch(`/api/board?page=${page}&category=${encodeURIComponent(category)}&limit=10`);
    const j = await res.json();
    if (j.ok) {
      setPosts(j.posts);
      setTotal(j.total);
    }
    setLoading(false);
  };

  const fetchMe = async () => {
    const res = await fetch("/api/admin/me");
    const j = await res.json();
    setMe(j.ok ? j.admin : null);
  };

  useEffect(() => {
    fetchPosts();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [page, category]);

  useEffect(() => {
    fetchMe();
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const params = new URLSearchParams(window.location.search);
    if (params.get("from") === "chatbot") {
      const raw = localStorage.getItem("mg_chatbot_escalation");
      if (raw) {
        try {
          const data = JSON.parse(raw);
          setForm((prev) => ({
            ...prev,
            title: data.title ?? "",
            content: data.content ?? "",
            category: "기타",
          }));
          setShowForm(true);
          // 사용 후 제거
          localStorage.removeItem("mg_chatbot_escalation");
        } catch {
          /* ignore */
        }
      }
    }
  }, []);

  const totalPages = Math.max(1, Math.ceil(total / 10));

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      // chatbot_context 포함할 수 있도록 raw에서 복원
      let chatbot_context: unknown = undefined;
      let source: string | undefined;
      if (typeof window !== "undefined") {
        try {
          const raw = localStorage.getItem("mg_chatbot_escalation_ctx");
          if (raw) {
            const parsed = JSON.parse(raw);
            chatbot_context = parsed;
            source = "chatbot_escalation";
          }
        } catch { /* ignore */ }
      }
      const res = await fetch("/api/board", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, chatbot_context, source }),
      });
      const j = await res.json();
      if (j.ok) {
        setShowForm(false);
        setForm({
          author_name: "",
          author_contact: "",
          category: "단지정보",
          title: "",
          content: "",
          is_anonymous: false,
        });
        setPage(1);
        fetchPosts();
      } else {
        alert(j.error ?? "등록에 실패했습니다.");
      }
    } finally {
      setSubmitting(false);
    }
  };

  const submitAnswer = async (postId: number) => {
    const content = answerDraft[postId]?.trim();
    if (!content) return;
    const res = await fetch(`/api/board/${postId}/answer`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ content }),
    });
    const j = await res.json();
    if (j.ok) {
      setAnswerDraft({ ...answerDraft, [postId]: "" });
      fetchPosts();
    } else {
      alert(j.error ?? "답변 등록 실패");
    }
  };

  const statusBadge = (status: string) => {
    if (status === "answered")
      return (
        <span className="px-2.5 py-0.5 bg-green-100 text-green-700 text-xs font-semibold rounded-full">
          답변완료
        </span>
      );
    if (status === "closed")
      return (
        <span className="px-2.5 py-0.5 bg-gray-100 text-gray-500 text-xs font-semibold rounded-full">
          종료
        </span>
      );
    return (
      <span className="px-2.5 py-0.5 bg-yellow-100 text-yellow-700 text-xs font-semibold rounded-full">
        답변대기
      </span>
    );
  };

  return (
    <div className="min-h-screen bg-white pt-16">
      {/* Header */}
      <div className="bg-gray-950 text-white py-24 px-6">
        <div className="max-w-5xl mx-auto">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-primary text-sm font-semibold tracking-widest uppercase mb-4"
          >
            Board
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-bold"
          >
            문의 게시판
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-gray-400 mt-4 text-lg"
          >
            입주 예정자·관심 고객의 질문과 관리자의 공식 답변을 누구나 볼 수 있습니다
          </motion.p>
          {me && (
            <div className="mt-6 inline-flex items-center gap-3 px-4 py-2 rounded-full bg-gold/20 text-gold text-sm font-semibold">
              🛡️ 관리자 로그인: {me.username}
              <Link href="/admin" className="underline">
                대시보드
              </Link>
            </div>
          )}
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-6 py-12">
        {/* Filter + Write */}
        <div className="flex flex-col md:flex-row gap-3 md:items-center md:justify-between mb-8">
          <div className="flex gap-2 flex-wrap">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => {
                  setPage(1);
                  setCategory(cat);
                }}
                className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                  category === cat
                    ? "bg-primary text-white shadow-md shadow-blue-200"
                    : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
          <button
            onClick={() => setShowForm(!showForm)}
            className="px-5 py-2.5 bg-primary text-white font-semibold rounded-xl hover:bg-blue-600 transition-colors text-sm whitespace-nowrap"
          >
            {showForm ? "작성 취소" : "✏️ 질문 남기기"}
          </button>
        </div>

        {/* Write Form */}
        <AnimatePresence>
          {showForm && (
            <motion.form
              onSubmit={submit}
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="mb-10 overflow-hidden"
            >
              <div className="bg-gray-50 rounded-3xl p-8 space-y-4">
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      이름 <span className="text-red-500">*</span>
                    </label>
                    <input
                      required
                      value={form.author_name}
                      onChange={(e) => setForm({ ...form, author_name: e.target.value })}
                      placeholder="홍길동"
                      className="w-full px-4 py-3 bg-white rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">연락처</label>
                    <input
                      type="tel"
                      value={form.author_contact}
                      onChange={(e) => setForm({ ...form, author_contact: e.target.value })}
                      placeholder="010-0000-0000 (선택)"
                      className="w-full px-4 py-3 bg-white rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    카테고리
                  </label>
                  <select
                    value={form.category}
                    onChange={(e) => setForm({ ...form, category: e.target.value })}
                    className="w-full md:w-60 px-4 py-3 bg-white rounded-xl border border-gray-200 text-sm"
                  >
                    {categories.filter((c) => c !== "전체").map((c) => (
                      <option key={c} value={c}>{c}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    제목 <span className="text-red-500">*</span>
                  </label>
                  <input
                    required
                    value={form.title}
                    onChange={(e) => setForm({ ...form, title: e.target.value })}
                    className="w-full px-4 py-3 bg-white rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    내용 <span className="text-red-500">*</span>
                  </label>
                  <textarea
                    required
                    rows={6}
                    value={form.content}
                    onChange={(e) => setForm({ ...form, content: e.target.value })}
                    className="w-full px-4 py-3 bg-white rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary resize-none"
                  />
                </div>
                <label className="flex items-center gap-2 text-sm text-gray-700">
                  <input
                    type="checkbox"
                    checked={form.is_anonymous}
                    onChange={(e) => setForm({ ...form, is_anonymous: e.target.checked })}
                  />
                  익명으로 작성 (이름 대신 '익명'으로 표시)
                </label>
                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full md:w-auto px-8 py-3 bg-primary text-white font-bold rounded-xl hover:bg-blue-600 transition disabled:opacity-50"
                >
                  {submitting ? "등록 중..." : "등록하기"}
                </button>
              </div>
            </motion.form>
          )}
        </AnimatePresence>

        {/* Post List */}
        {loading ? (
          <div className="text-center py-20 text-gray-400">불러오는 중…</div>
        ) : posts.length === 0 ? (
          <div className="text-center py-20 text-gray-400">등록된 질문이 없습니다.</div>
        ) : (
          <div className="space-y-3">
            {posts.map((p, i) => (
              <motion.div
                key={p.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.03 }}
                className="rounded-2xl border border-gray-100 overflow-hidden"
              >
                <button
                  onClick={() => setOpenId(openId === p.id ? null : p.id)}
                  className="w-full p-5 text-left hover:bg-gray-50 transition-colors"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-2 flex-wrap">
                        <span className="px-2.5 py-0.5 bg-blue-100 text-primary text-xs font-semibold rounded-full">
                          {p.category}
                        </span>
                        {statusBadge(p.status)}
                        {p.source === "chatbot_escalation" && (
                          <span className="px-2.5 py-0.5 bg-purple-100 text-purple-700 text-xs font-semibold rounded-full">
                            🤖 챗봇 이관
                          </span>
                        )}
                      </div>
                      <h3 className="font-semibold text-gray-900 truncate">{p.title}</h3>
                      <p className="text-xs text-gray-400 mt-1">
                        {p.author_name} · {new Date(p.created_at).toLocaleDateString("ko-KR")} · 조회 {p.views}
                      </p>
                    </div>
                    <div className="text-gray-300 text-xs flex-shrink-0 mt-1">
                      {openId === p.id ? "▲" : "▼"}
                    </div>
                  </div>
                </button>

                <AnimatePresence>
                  {openId === p.id && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="overflow-hidden border-t border-gray-100"
                    >
                      <div className="p-6 space-y-5">
                        {/* Question body */}
                        <div>
                          <p className="text-xs font-bold text-primary mb-2">Q</p>
                          <pre className="text-sm text-gray-700 whitespace-pre-wrap font-pretendard leading-relaxed">
                            {p.content}
                          </pre>
                        </div>

                        {/* Answers */}
                        {p.board_answers && p.board_answers.length > 0 && (
                          <div className="space-y-3">
                            {p.board_answers.map((a) => (
                              <div key={a.id} className="p-4 bg-blue-50 rounded-xl">
                                <div className="flex items-center gap-2 mb-2">
                                  <span className="text-xs font-bold text-primary">A</span>
                                  <span className="text-xs text-gray-500">
                                    🛡️ {a.admin_username} · {new Date(a.created_at).toLocaleDateString("ko-KR")}
                                  </span>
                                </div>
                                <pre className="text-sm text-gray-700 whitespace-pre-wrap font-pretendard leading-relaxed">
                                  {a.content}
                                </pre>
                              </div>
                            ))}
                          </div>
                        )}

                        {/* Admin answer form */}
                        {me && (
                          <div className="border-t border-gray-100 pt-4">
                            <p className="text-xs text-gray-500 mb-2">✏️ 관리자 답변 작성</p>
                            <textarea
                              value={answerDraft[p.id] ?? ""}
                              onChange={(e) =>
                                setAnswerDraft({ ...answerDraft, [p.id]: e.target.value })
                              }
                              rows={4}
                              placeholder="답변 내용을 작성하세요"
                              className="w-full px-4 py-3 bg-white rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary resize-none"
                            />
                            <button
                              onClick={() => submitAnswer(p.id)}
                              disabled={!answerDraft[p.id]?.trim()}
                              className="mt-2 px-5 py-2 bg-primary text-white text-sm font-semibold rounded-lg hover:bg-blue-600 disabled:opacity-40"
                            >
                              답변 등록
                            </button>
                          </div>
                        )}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>
        )}

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex items-center justify-center gap-2 mt-10">
            <button
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              disabled={page === 1}
              className="px-4 py-2 rounded-xl text-sm text-gray-500 hover:bg-gray-100 disabled:opacity-30"
            >
              이전
            </button>
            <span className="px-4 py-2 text-sm text-gray-600">
              {page} / {totalPages}
            </span>
            <button
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              disabled={page === totalPages}
              className="px-4 py-2 rounded-xl text-sm text-gray-500 hover:bg-gray-100 disabled:opacity-30"
            >
              다음
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
