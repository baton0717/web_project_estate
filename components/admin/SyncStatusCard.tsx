"use client";

import { useCallback, useEffect, useState } from "react";

interface LogEntry {
  success: boolean;
  changed: boolean;
  error: string | null;
  diff: unknown;
  duration_ms: number | null;
  created_at: string;
}

interface CurrentStage {
  stage_order: number;
  title: string;
  status: string;
  last_synced_at: string | null;
}

export default function SyncStatusCard() {
  const [logs, setLogs] = useState<LogEntry[]>([]);
  const [current, setCurrent] = useState<CurrentStage | null>(null);
  const [loading, setLoading] = useState(true);
  const [syncing, setSyncing] = useState(false);
  const [lastResult, setLastResult] = useState<string | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const r = await fetch("/api/admin/sync-status");
      const j = await r.json();
      if (j.ok) {
        setLogs(j.logs ?? []);
        setCurrent(j.current ?? null);
      }
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const runSync = async () => {
    setSyncing(true);
    setLastResult(null);
    try {
      const r = await fetch("/api/cron/sync-infomongddang", { method: "POST" });
      const j = await r.json();
      if (j.ok) {
        if (j.changed) {
          setLastResult(`✅ 변경 감지됨 (${(j.changes ?? []).length}건 반영)`);
        } else {
          setLastResult("✅ 변경 없음 — 최신 상태 유지");
        }
      } else {
        setLastResult(`⚠️ 실패: ${j.error ?? "알 수 없음"}`);
      }
    } catch (e) {
      setLastResult(`⚠️ 오류: ${e instanceof Error ? e.message : "unknown"}`);
    } finally {
      setSyncing(false);
      load();
    }
  };

  const latest = logs[0];

  return (
    <div className="p-6 bg-white rounded-2xl border border-gray-100">
      <div className="flex items-start justify-between gap-3 mb-4 flex-wrap">
        <div>
          <p className="text-3xl mb-1">🔄</p>
          <h3 className="font-bold text-gray-900">정보몽땅 자동 동기화</h3>
          <p className="text-sm text-gray-500 mt-1">
            매시 17분 Vercel Cron 이 실행. 변경 감지 시 Progress 페이지 자동 반영 + Discord 알림.
          </p>
        </div>
        <button
          onClick={runSync}
          disabled={syncing}
          className="px-4 py-2 bg-primary text-white rounded-xl text-sm font-semibold disabled:opacity-40 hover:bg-blue-600 transition whitespace-nowrap"
        >
          {syncing ? "동기화 중…" : "지금 동기화"}
        </button>
      </div>

      {lastResult && (
        <p className="text-xs bg-gray-50 border border-gray-100 rounded-xl px-3 py-2 mb-3">
          {lastResult}
        </p>
      )}

      <div className="grid sm:grid-cols-2 gap-3 text-sm">
        <div className="p-3 rounded-xl bg-gray-50 border border-gray-100">
          <p className="text-xs text-gray-500">현재 진행 단계</p>
          <p className="font-bold text-gray-900 mt-1">
            {current
              ? `${current.stage_order}. ${current.title}`
              : loading
              ? "불러오는 중…"
              : "데이터 없음 (동기화 필요)"}
          </p>
        </div>
        <div className="p-3 rounded-xl bg-gray-50 border border-gray-100">
          <p className="text-xs text-gray-500">최근 실행</p>
          <p className="font-bold text-gray-900 mt-1">
            {latest
              ? `${new Date(latest.created_at).toLocaleString("ko-KR")} · ${
                  latest.success ? "성공" : "실패"
                }${latest.changed ? " · 변경감지" : ""}`
              : loading
              ? "불러오는 중…"
              : "기록 없음"}
          </p>
        </div>
      </div>

      {logs.length > 0 && (
        <details className="mt-4">
          <summary className="text-xs text-gray-500 cursor-pointer hover:text-gray-700">
            최근 동기화 로그 {logs.length}건 펼치기
          </summary>
          <div className="mt-3 space-y-1 text-xs max-h-60 overflow-y-auto">
            {logs.map((l, i) => (
              <div
                key={i}
                className={`px-3 py-2 rounded-lg border ${
                  l.success
                    ? l.changed
                      ? "bg-blue-50 border-blue-100 text-blue-900"
                      : "bg-gray-50 border-gray-100 text-gray-700"
                    : "bg-red-50 border-red-100 text-red-700"
                }`}
              >
                <div className="flex justify-between">
                  <span>{new Date(l.created_at).toLocaleString("ko-KR")}</span>
                  <span>
                    {l.success ? (l.changed ? "변경감지" : "no-op") : "실패"}{" "}
                    · {l.duration_ms ?? 0}ms
                  </span>
                </div>
                {l.error && <p className="mt-1 font-mono text-[10px]">{l.error}</p>}
              </div>
            ))}
          </div>
        </details>
      )}
    </div>
  );
}
