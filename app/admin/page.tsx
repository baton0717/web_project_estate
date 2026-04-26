"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import SyncStatusCard from "@/components/admin/SyncStatusCard";

interface Me {
  username: string;
  displayName: string | null;
}

interface Stats {
  total: number;
  open: number;
  answered: number;
}

export default function AdminDashboard() {
  const router = useRouter();
  const [me, setMe] = useState<Me | null>(null);
  const [stats, setStats] = useState<Stats>({ total: 0, open: 0, answered: 0 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      const r = await fetch("/api/admin/me");
      const j = await r.json();
      if (!j.ok) {
        router.push("/admin/login");
        return;
      }
      setMe(j.admin);

      const [allRes, openRes, answRes] = await Promise.all([
        fetch("/api/board?page=1&limit=1"),
        fetch("/api/board?page=1&limit=1&status=open"),
        fetch("/api/board?page=1&limit=1&status=answered"),
      ]);
      const [all, open, ans] = await Promise.all([allRes.json(), openRes.json(), answRes.json()]);
      setStats({
        total: all.total ?? 0,
        open: open.total ?? 0,
        answered: ans.total ?? 0,
      });
      setLoading(false);
    })();
  }, [router]);

  const logout = async () => {
    await fetch("/api/admin/logout", { method: "POST" });
    router.push("/admin/login");
  };

  if (loading || !me) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center pt-16">
        <p className="text-gray-500">불러오는 중…</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 pt-16">
      <div className="bg-gray-950 text-white py-16 px-6">
        <div className="max-w-5xl mx-auto flex items-center justify-between gap-4 flex-wrap">
          <div>
            <p className="text-gold text-xs font-semibold tracking-widest uppercase mb-2">
              Admin Dashboard
            </p>
            <h1 className="text-3xl font-bold">
              🛡️ {me.displayName ?? me.username} 관리자
            </h1>
            <p className="text-gray-400 text-sm mt-2">
              마곡자이 더 블라썸 공식 사이트 관리 패널
            </p>
          </div>
          <button
            onClick={logout}
            className="px-5 py-2.5 bg-white/10 border border-white/20 rounded-xl hover:bg-white/20 transition text-sm"
          >
            로그아웃
          </button>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-6 py-12">
        {/* Stats */}
        <div className="grid md:grid-cols-3 gap-4 mb-10">
          {[
            { label: "전체 문의", value: stats.total, color: "text-gray-900" },
            { label: "답변 대기", value: stats.open, color: "text-yellow-600" },
            { label: "답변 완료", value: stats.answered, color: "text-green-600" },
          ].map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className="p-6 bg-white rounded-2xl border border-gray-100"
            >
              <p className="text-sm text-gray-500">{s.label}</p>
              <p className={`text-3xl font-bold mt-1 ${s.color}`}>{s.value}</p>
            </motion.div>
          ))}
        </div>

        {/* Quick Links */}
        <div className="grid md:grid-cols-3 gap-4">
          <Link
            href="/board"
            className="p-6 bg-white rounded-2xl border border-gray-100 hover:border-primary/30 hover:shadow-lg transition"
          >
            <p className="text-3xl mb-3">📋</p>
            <h3 className="font-bold text-gray-900 mb-2">문의 게시판</h3>
            <p className="text-sm text-gray-500">
              새 문의를 확인하고 답변을 등록합니다. 답변을 달면 상태가 자동으로 "답변완료"로 바뀝니다.
            </p>
          </Link>

          <Link
            href="/admin/analytics"
            className="p-6 bg-white rounded-2xl border border-gray-100 hover:border-primary/30 hover:shadow-lg transition"
          >
            <p className="text-3xl mb-3">📊</p>
            <h3 className="font-bold text-gray-900 mb-2">방문자 & 챗봇 통계</h3>
            <p className="text-sm text-gray-500">
              방문자 수, 인기 페이지, 챗봇 질문 로그를 세션별로 열람합니다.
            </p>
          </Link>

          <Link
            href="/admin/rag"
            className="p-6 bg-white rounded-2xl border border-gray-100 hover:border-primary/30 hover:shadow-lg transition"
          >
            <p className="text-3xl mb-3">📚</p>
            <h3 className="font-bold text-gray-900 mb-2">챗봇 지식 관리</h3>
            <p className="text-sm text-gray-500">
              챗봇이 참고할 지식 문서를 추가/관리합니다. (RAG 자료실)
            </p>
          </Link>
        </div>

        <p className="text-xs text-gray-400 mt-10">
          본 패널은 관리자 전용이며, 모든 작업은 감사 로그로 기록됩니다.
        </p>
      </div>
    </div>
  );
}
