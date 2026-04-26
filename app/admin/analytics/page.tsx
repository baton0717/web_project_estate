"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

interface Analytics {
  ok: boolean;
  visits: {
    total: number;
    today: number;
    unique: number;
    unique_today: number;
    byDay: { date: string; visits: number; uniques: number }[];
    topPaths: { path: string; count: number }[];
  };
  chatbot: {
    totalMessages: number;
    totalSessions: number;
    todaySessions: number;
    recentQuestions: { content: string; created_at: string; session_id: string }[];
  };
  range: { days: number; since: string };
}

interface SessionMsg {
  role: "user" | "assistant";
  content: string;
  created_at: string;
}

export default function AdminAnalyticsPage() {
  const router = useRouter();
  const [data, setData] = useState<Analytics | null>(null);
  const [loading, setLoading] = useState(true);
  const [days, setDays] = useState(30);
  const [selectedSession, setSelectedSession] = useState<string | null>(null);
  const [sessionMsgs, setSessionMsgs] = useState<SessionMsg[] | null>(null);
  const [sessionLoading, setSessionLoading] = useState(false);

  useEffect(() => {
    (async () => {
      const me = await fetch("/api/admin/me").then((r) => r.json());
      if (!me.ok) {
        router.push("/admin/login");
        return;
      }
      setLoading(true);
      const r = await fetch(`/api/admin/analytics?days=${days}`);
      const j = await r.json();
      if (j.ok) setData(j);
      setLoading(false);
    })();
  }, [router, days]);

  const openSession = async (sid: string) => {
    setSelectedSession(sid);
    setSessionMsgs(null);
    setSessionLoading(true);
    const r = await fetch(`/api/admin/chatbot-session?session_id=${encodeURIComponent(sid)}`);
    const j = await r.json();
    if (j.ok) setSessionMsgs(j.messages);
    setSessionLoading(false);
  };

  if (loading || !data) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center pt-16">
        <p className="text-gray-500">불러오는 중…</p>
      </div>
    );
  }

  const v = data.visits;
  const c = data.chatbot;
  const maxDay = Math.max(1, ...v.byDay.map((d) => d.visits));

  return (
    <div className="min-h-screen bg-gray-50 pt-16">
      <div className="bg-gray-950 text-white py-12 px-6">
        <div className="max-w-6xl mx-auto flex items-center justify-between gap-4 flex-wrap">
          <div>
            <p className="text-gold text-xs font-semibold tracking-widest uppercase mb-2">
              Analytics
            </p>
            <h1 className="text-2xl font-bold">📊 방문자 & 챗봇 통계</h1>
            <p className="text-gray-400 text-sm mt-1">최근 {days}일 기준</p>
          </div>
          <div className="flex items-center gap-2">
            <select
              value={days}
              onChange={(e) => setDays(Number(e.target.value))}
              className="bg-white/10 border border-white/20 rounded-xl px-3 py-2 text-sm"
            >
              <option value={7}>최근 7일</option>
              <option value={30}>최근 30일</option>
              <option value={90}>최근 90일</option>
            </select>
            <Link
              href="/admin"
              className="px-4 py-2 bg-white/10 border border-white/20 rounded-xl hover:bg-white/20 transition text-sm"
            >
              ← 대시보드
            </Link>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6 py-10 space-y-10">
        {/* Visits summary */}
        <section>
          <h2 className="text-lg font-bold text-gray-900 mb-4">📈 방문자 현황</h2>
          <div className="grid md:grid-cols-4 gap-4">
            {[
              { label: "전체 방문수", value: v.total, color: "text-gray-900" },
              { label: "오늘 방문수", value: v.today, color: "text-primary" },
              { label: `고유 방문자 (${days}일)`, value: v.unique, color: "text-green-600" },
              { label: "오늘 고유 방문자", value: v.unique_today, color: "text-blue-600" },
            ].map((s) => (
              <div key={s.label} className="p-5 bg-white rounded-2xl border border-gray-100">
                <p className="text-xs text-gray-500">{s.label}</p>
                <p className={`text-2xl font-bold mt-1 ${s.color}`}>
                  {s.value.toLocaleString()}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* By-day chart */}
        <section>
          <h2 className="text-lg font-bold text-gray-900 mb-4">일자별 방문</h2>
          <div className="bg-white rounded-2xl border border-gray-100 p-5 overflow-x-auto">
            {v.byDay.length === 0 ? (
              <p className="text-sm text-gray-400">아직 방문 데이터가 없어요.</p>
            ) : (
              <div className="flex items-end gap-1 min-w-full h-48">
                {v.byDay.map((d) => {
                  const h = Math.max(6, (d.visits / maxDay) * 100);
                  return (
                    <div
                      key={d.date}
                      className="flex-1 min-w-[18px] flex flex-col items-center gap-1"
                      title={`${d.date} — 방문 ${d.visits} / 고유 ${d.uniques}`}
                    >
                      <div className="text-[10px] text-gray-400">{d.visits}</div>
                      <div
                        className="w-full rounded-t bg-gradient-to-t from-primary to-blue-400"
                        style={{ height: `${h}%` }}
                      />
                      <div className="text-[9px] text-gray-400 whitespace-nowrap">
                        {d.date.slice(5)}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </section>

        {/* Top paths */}
        <section>
          <h2 className="text-lg font-bold text-gray-900 mb-4">인기 페이지 Top 10</h2>
          <div className="bg-white rounded-2xl border border-gray-100 divide-y divide-gray-100">
            {v.topPaths.length === 0 ? (
              <p className="p-5 text-sm text-gray-400">데이터 없음</p>
            ) : (
              v.topPaths.map((p, i) => (
                <div key={p.path} className="flex items-center justify-between px-5 py-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="text-xs text-gray-400 w-6">{i + 1}</span>
                    <span className="font-mono text-sm text-gray-800 truncate">
                      {p.path}
                    </span>
                  </div>
                  <span className="text-sm font-semibold text-gray-900">
                    {p.count.toLocaleString()}
                  </span>
                </div>
              ))
            )}
          </div>
        </section>

        {/* Chatbot */}
        <section>
          <h2 className="text-lg font-bold text-gray-900 mb-4">🤖 챗봇 질문 로그</h2>
          <div className="grid md:grid-cols-3 gap-4 mb-4">
            {[
              { label: "누적 메시지", value: c.totalMessages },
              { label: `세션 수 (${days}일)`, value: c.totalSessions },
              { label: "오늘 세션", value: c.todaySessions },
            ].map((s) => (
              <div key={s.label} className="p-5 bg-white rounded-2xl border border-gray-100">
                <p className="text-xs text-gray-500">{s.label}</p>
                <p className="text-2xl font-bold mt-1 text-gray-900">
                  {s.value.toLocaleString()}
                </p>
              </div>
            ))}
          </div>

          <div className="bg-white rounded-2xl border border-gray-100">
            <div className="px-5 py-3 border-b border-gray-100 flex items-center justify-between">
              <h3 className="text-sm font-semibold text-gray-800">최근 사용자 질문</h3>
              <span className="text-xs text-gray-400">
                클릭 시 전체 대화 열람
              </span>
            </div>
            <div className="divide-y divide-gray-100 max-h-[500px] overflow-y-auto">
              {c.recentQuestions.length === 0 ? (
                <p className="p-5 text-sm text-gray-400">아직 질문이 없어요.</p>
              ) : (
                c.recentQuestions.map((q, i) => (
                  <button
                    key={`${q.session_id}-${i}`}
                    onClick={() => openSession(q.session_id)}
                    className="w-full text-left px-5 py-3 hover:bg-gray-50 transition flex items-start justify-between gap-4"
                  >
                    <div className="min-w-0">
                      <p className="text-sm text-gray-800 line-clamp-2">{q.content}</p>
                      <p className="text-[11px] text-gray-400 mt-1">
                        {new Date(q.created_at).toLocaleString("ko-KR")} · 세션{" "}
                        {q.session_id.slice(0, 8)}…
                      </p>
                    </div>
                    <span className="text-xs text-primary whitespace-nowrap">열기 →</span>
                  </button>
                ))
              )}
            </div>
          </div>
        </section>
      </div>

      {/* Session modal */}
      {selectedSession && (
        <div
          className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setSelectedSession(null)}
        >
          <div
            className="bg-white rounded-3xl shadow-2xl w-full max-w-2xl max-h-[85vh] flex flex-col overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-5 py-4 border-b border-gray-100 flex items-center justify-between">
              <div>
                <p className="text-xs text-gray-500">세션 ID</p>
                <p className="font-mono text-sm text-gray-900">{selectedSession}</p>
              </div>
              <button
                onClick={() => setSelectedSession(null)}
                className="w-9 h-9 rounded-full hover:bg-gray-100 text-gray-500 text-xl"
              >
                ×
              </button>
            </div>
            <div className="flex-1 overflow-y-auto p-5 space-y-3 bg-gray-50">
              {sessionLoading ? (
                <p className="text-sm text-gray-400">불러오는 중…</p>
              ) : sessionMsgs && sessionMsgs.length > 0 ? (
                sessionMsgs.map((m, i) => (
                  <div
                    key={i}
                    className={`flex ${
                      m.role === "user" ? "justify-end" : "justify-start"
                    }`}
                  >
                    <div
                      className={`max-w-[85%] px-4 py-2.5 rounded-2xl text-sm leading-relaxed whitespace-pre-wrap ${
                        m.role === "user"
                          ? "bg-primary text-white rounded-br-sm"
                          : "bg-white text-gray-800 border border-gray-100 rounded-bl-sm"
                      }`}
                    >
                      <p className="text-[10px] opacity-70 mb-1">
                        {new Date(m.created_at).toLocaleString("ko-KR")}
                      </p>
                      {m.content}
                    </div>
                  </div>
                ))
              ) : (
                <p className="text-sm text-gray-400">대화 기록이 없어요.</p>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
