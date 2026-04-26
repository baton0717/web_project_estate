"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";

interface Message {
  role: "user" | "assistant";
  content: string;
}

const SUGGESTED: string[] = [
  "단지 세대수랑 규모가 어떻게 되나요?",
  "현재 사업 진행 단계는요?",
  "시공사와 브랜드가 뭔가요?",
  "이주는 언제부터 시작됐나요?",
];

const INTRO: Message = {
  role: "assistant",
  content:
    "안녕하세요! 👋 마곡자이 더 블라썸 공식 안내 챗봇이에요.\n단지·사업·일정 등 궁금한 점을 물어보세요.\n\n⚠️ 공식 자료에 없는 내용은 답변드릴 수 없으며, 그 경우 문의 게시판으로 안내해 드립니다.",
};

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([INTRO]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [sessionId] = useState(
    () => Math.random().toString(36).slice(2) + Date.now().toString(36)
  );
  const bodyRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (open && bodyRef.current) {
      bodyRef.current.scrollTop = bodyRef.current.scrollHeight;
    }
  }, [messages, open]);

  const send = async (text?: string) => {
    const userText = (text ?? input).trim();
    if (!userText || loading) return;
    const next: Message[] = [...messages, { role: "user", content: userText }];
    setMessages(next);
    setInput("");
    setLoading(true);
    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: next, session_id: sessionId }),
      });
      const j = await res.json();
      if (j.ok) {
        setMessages([...next, { role: "assistant", content: j.reply }]);
      } else {
        setMessages([
          ...next,
          {
            role: "assistant",
            content:
              "⚠️ 잠시 응답이 어려웠어요. 잠시 후 다시 시도해 주시거나, 문의 게시판에 질문을 남겨 주세요.",
          },
        ]);
      }
    } catch {
      setMessages([
        ...next,
        {
          role: "assistant",
          content: "⚠️ 네트워크 오류가 발생했어요. 잠시 후 다시 시도해 주세요.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const escalate = () => {
    // 현재 대화를 문의 게시판 작성 form의 초기값으로 넘기기 위해
    // localStorage에 저장 + /board?new=1 로 이동
    if (typeof window === "undefined") return;
    const transcript = messages
      .map((m) => (m.role === "user" ? `Q: ${m.content}` : `A: ${m.content}`))
      .join("\n\n");
    const lastQ = [...messages].reverse().find((m) => m.role === "user")?.content ?? "";
    localStorage.setItem(
      "mg_chatbot_escalation",
      JSON.stringify({
        title: lastQ.slice(0, 60) || "챗봇에서 해결되지 못한 질문",
        content:
          `(챗봇 대화에서 해결되지 못한 질문입니다.)\n\n[마지막 질문]\n${lastQ}\n\n[챗봇과의 대화 기록]\n${transcript}`,
        chatbot_context: messages,
      })
    );
    setOpen(false);
    window.location.href = "/board?from=chatbot";
  };

  return (
    <>
      {/* Floating button */}
      <button
        onClick={() => setOpen(!open)}
        aria-label="챗봇 열기"
        className="fixed bottom-6 right-6 z-40 w-14 h-14 rounded-full bg-gradient-to-br from-primary to-blue-600 text-white shadow-xl shadow-blue-500/40 hover:shadow-2xl hover:-translate-y-0.5 transition-all flex items-center justify-center"
      >
        <span className="text-2xl">{open ? "×" : "💬"}</span>
        {!open && (
          <span className="absolute -top-1 -right-1 w-3 h-3 bg-gold rounded-full animate-pulse" />
        )}
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 30, scale: 0.95 }}
            transition={{ type: "spring", damping: 22, stiffness: 260 }}
            className="fixed bottom-24 right-6 z-40 w-[min(340px,calc(100vw-2rem))] h-[min(480px,calc(100vh-8rem))] bg-white rounded-3xl shadow-2xl border border-gray-100 flex flex-col overflow-hidden"
          >
            {/* Header */}
            <div className="bg-gradient-to-r from-primary to-blue-600 text-white px-5 py-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center text-lg">
                  🤖
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-bold text-sm">마곡자이 더 블라썸 안내 챗봇</p>
                  <p className="text-xs text-blue-100 flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-green-400" />
                    공식 자료 기반 (Claude)
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="챗봇 닫기"
                  className="w-9 h-9 rounded-full bg-white/15 hover:bg-white/30 active:bg-white/40 transition-colors flex items-center justify-center flex-shrink-0"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="w-4 h-4"
                  >
                    <line x1="18" y1="6" x2="6" y2="18" />
                    <line x1="6" y1="6" x2="18" y2="18" />
                  </svg>
                </button>
              </div>
            </div>

            {/* Body */}
            <div
              ref={bodyRef}
              className="flex-1 overflow-y-auto px-4 py-4 space-y-3 bg-gray-50"
            >
              {messages.map((m, i) => (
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
                    {m.content}
                  </div>
                </div>
              ))}
              {loading && (
                <div className="flex justify-start">
                  <div className="bg-white border border-gray-100 rounded-2xl rounded-bl-sm px-4 py-3">
                    <div className="flex gap-1">
                      {[0, 0.2, 0.4].map((d) => (
                        <motion.span
                          key={d}
                          animate={{ y: [0, -4, 0] }}
                          transition={{ repeat: Infinity, duration: 0.8, delay: d }}
                          className="w-1.5 h-1.5 rounded-full bg-gray-400"
                        />
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* Suggested when intro */}
              {messages.length === 1 && (
                <div className="flex flex-wrap gap-2 pt-2">
                  {SUGGESTED.map((s) => (
                    <button
                      key={s}
                      onClick={() => send(s)}
                      className="px-3 py-1.5 text-xs bg-white border border-gray-200 rounded-full text-gray-700 hover:bg-gray-100 transition"
                    >
                      {s}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Quick action bar - 항상 노출 */}
            <div className="px-3 py-2 bg-gray-50 border-t border-gray-100 flex items-center justify-between gap-2">
              <span className="text-[11px] text-gray-500 pl-1">
                {messages.length >= 4 ? "더 자세한 문의가 필요하세요?" : "바로 사람이 답변해드릴까요?"}
              </span>
              <div className="flex gap-1.5">
                {messages.length >= 4 && (
                  <button
                    onClick={escalate}
                    className="px-2.5 py-1 bg-yellow-500 hover:bg-yellow-600 text-white rounded-full text-[11px] font-semibold transition whitespace-nowrap"
                    title="현재 대화 내용을 게시판에 자동 이관"
                  >
                    대화 이관 →
                  </button>
                )}
                <Link
                  href="/board"
                  onClick={() => setOpen(false)}
                  className="px-2.5 py-1 bg-primary hover:bg-blue-600 text-white rounded-full text-[11px] font-semibold transition whitespace-nowrap flex items-center gap-1"
                  title="문의 게시판으로 이동"
                >
                  📋 문의게시판
                </Link>
              </div>
            </div>

            {/* Input */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                send();
              }}
              className="border-t border-gray-100 px-3 py-3 bg-white"
            >
              <div className="flex items-end gap-2">
                <textarea
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" && !e.shiftKey) {
                      e.preventDefault();
                      send();
                    }
                  }}
                  rows={1}
                  placeholder="궁금한 점을 입력하세요…"
                  className="flex-1 resize-none px-3 py-2 bg-gray-50 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary"
                />
                <button
                  type="submit"
                  disabled={loading || !input.trim()}
                  className="w-10 h-10 rounded-xl bg-primary text-white disabled:opacity-30 hover:bg-blue-600 transition flex items-center justify-center"
                  aria-label="보내기"
                >
                  ➤
                </button>
              </div>
              <p className="text-[10px] text-gray-400 mt-2 text-center">
                공식 공개 정보 기반 · 답을 못 찾으면{" "}
                <Link href="/board" onClick={() => setOpen(false)} className="underline">게시판</Link>에서 직접 문의
              </p>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
