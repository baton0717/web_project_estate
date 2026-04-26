"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import type { StageView } from "@/lib/milestones";

const statusStyle = {
  done: {
    badge: "bg-green-100 text-green-700",
    dot: "bg-green-500",
    ring: "ring-green-200",
    label: "완료",
  },
  partial: {
    badge: "bg-amber-100 text-amber-700",
    dot: "bg-amber-500",
    ring: "ring-amber-300 ring-4",
    label: "부분완료",
  },
  current: {
    badge: "bg-blue-100 text-primary",
    dot: "bg-primary",
    ring: "ring-blue-300 ring-4",
    label: "진행중",
  },
  upcoming: {
    badge: "bg-gray-100 text-gray-500",
    dot: "bg-gray-300",
    ring: "ring-gray-100",
    label: "예정",
  },
} as const;

interface Props {
  stages: StageView[];
  lastSyncedAt: string | null;
}

export default function ProgressView({ stages, lastSyncedAt }: Props) {
  const totalStages = stages.length;
  const doneCount = stages.filter((s) => s.status === "done").length;
  const partialCount = stages.filter((s) => s.status === "partial").length;
  const currentStage =
    stages.find((s) => s.status === "partial") ??
    stages.find((s) => s.status === "current");
  const progressPct = Math.round(((doneCount + partialCount * 0.5 + 0.5) / totalStages) * 100);

  return (
    <div className="min-h-screen bg-white pt-16">
      {/* Header */}
      <div className="bg-gray-950 text-white py-24 px-6 relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              "radial-gradient(circle at 20% 50%, #3182f6 0%, transparent 50%), radial-gradient(circle at 80% 50%, #d4af37 0%, transparent 50%)",
          }}
        />
        <div className="max-w-4xl mx-auto relative z-10">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-primary text-sm font-semibold tracking-widest uppercase mb-4"
          >
            Progress
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-bold"
          >
            사업 진행 단계
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-gray-400 mt-4 text-lg"
          >
            방화5재정비촉진구역 재건축정비사업의 현재 진행 상황을 확인하세요
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="flex flex-wrap items-center gap-3 mt-6 text-sm"
          >
            <a
              href="https://cleanup.seoul.go.kr/cafe/mainIndx.do?cafeUrl=banghwa5recons"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-gold hover:underline"
            >
              공식 출처: 서울시 정비사업 정보몽땅 ↗
            </a>
            {lastSyncedAt && (
              <span className="inline-flex items-center gap-1.5 text-xs text-gray-500 bg-white/5 px-3 py-1 rounded-full border border-white/10">
                <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
                최근 자동 동기화:{" "}
                {new Date(lastSyncedAt).toLocaleString("ko-KR")}
              </span>
            )}
          </motion.div>
        </div>
      </div>

      {/* Status Dashboard */}
      <section className="py-16 px-6 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-white rounded-3xl shadow-xl border border-gray-100 p-8 md:p-10"
          >
            <div className="flex items-center gap-3 mb-3">
              <span className="w-3 h-3 rounded-full bg-primary animate-pulse" />
              <span className="text-sm font-semibold text-primary">현재 진행 단계</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              {currentStage?.title ?? "-"}
              <span className="text-gray-400 text-lg font-medium ml-3">
                (전체 {totalStages}단계 중 {currentStage?.order ?? "-"}단계)
              </span>
            </h2>
            {currentStage?.summary && (
              <p className="text-gray-600 text-base mb-6 leading-relaxed">
                {currentStage.summary}
              </p>
            )}

            {currentStage?.events?.length ? (
              <div className="flex flex-wrap gap-2 mb-8">
                {currentStage.events.map((ev) => (
                  <span
                    key={ev.date + ev.label}
                    className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-50 text-primary text-xs font-medium"
                  >
                    <span className="font-bold">{ev.date}</span>
                    <span className="text-blue-400">|</span>
                    <span>{ev.label}</span>
                  </span>
                ))}
              </div>
            ) : null}

            <div className="mt-8">
              <div className="flex items-center justify-between text-sm mb-3">
                <span className="text-gray-500 font-medium">
                  완료 {doneCount}단계 / 전체 {totalStages}단계
                </span>
                <span className="text-primary font-bold">{progressPct}%</span>
              </div>
              <div className="h-3 rounded-full bg-gray-100 overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: `${progressPct}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.2, ease: "easeOut" }}
                  className="h-full bg-gradient-to-r from-primary via-blue-500 to-gold rounded-full"
                />
              </div>
              <div className="flex items-center justify-between text-xs text-gray-400 mt-3">
                <span>시작</span>
                <span>준공 · 입주</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20 px-6">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-12"
          >
            <p className="text-primary text-sm font-semibold tracking-widest uppercase mb-3">
              Timeline
            </p>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
              단계별 추진 경과
            </h2>
            <p className="text-gray-500 text-sm mt-3">
              각 단계별 주요 인허가, 총회, 계약 이력을 시간순으로 확인하실 수 있습니다.
            </p>
          </motion.div>

          <div className="relative">
            <div className="absolute left-4 md:left-6 top-0 bottom-0 w-0.5 bg-gradient-to-b from-green-400 via-primary to-gray-200" />

            {stages.map((stage, i) => {
              const s = statusStyle[stage.status];
              return (
                <motion.div
                  key={stage.order}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.4, delay: Math.min(i * 0.04, 0.4) }}
                  className="relative pl-14 md:pl-20 pb-8"
                >
                  <div
                    className={`absolute left-0 md:left-2 top-1 w-8 md:w-10 h-8 md:h-10 rounded-full flex items-center justify-center text-xs font-bold text-white shadow-md ring-2 ring-white ${s.dot} ${
                      stage.status === "current" || stage.status === "partial" ? s.ring : ""
                    }`}
                  >
                    {stage.order}
                  </div>

                  <div
                    className={`p-6 rounded-2xl border transition-all ${
                      stage.status === "current"
                        ? "bg-blue-50/60 border-primary/30 shadow-lg"
                        : stage.status === "partial"
                        ? "bg-amber-50/60 border-amber-300/40 shadow-lg"
                        : stage.status === "done"
                        ? "bg-white border-gray-100"
                        : "bg-gray-50/50 border-gray-100"
                    }`}
                  >
                    <div className="flex items-center gap-3 mb-2 flex-wrap">
                      <span className={`px-2.5 py-0.5 rounded-full text-xs font-semibold ${s.badge}`}>
                        {s.label}
                      </span>
                      <h3
                        className={`font-bold text-lg ${
                          stage.status === "upcoming" ? "text-gray-500" : "text-gray-900"
                        }`}
                      >
                        {stage.title}
                      </h3>
                    </div>
                    {stage.summary && (
                      <p
                        className={`text-sm leading-relaxed mb-3 ${
                          stage.status === "upcoming" ? "text-gray-400" : "text-gray-600"
                        }`}
                      >
                        {stage.summary}
                      </p>
                    )}
                    {stage.events?.length ? (
                      <ul className="mt-3 space-y-2 text-sm">
                        {stage.events.map((ev, j) => (
                          <li
                            key={ev.date + ev.label + j}
                            className="flex flex-wrap items-start gap-x-3 gap-y-1"
                          >
                            <span className="font-mono text-xs text-gray-400 w-36 flex-shrink-0 pt-0.5">
                              {ev.date}
                            </span>
                            <span className="text-gray-800 font-medium">{ev.label}</span>
                            {ev.note && (
                              <span className="text-gray-500 text-xs bg-gray-100 px-2 py-0.5 rounded">
                                {ev.note}
                              </span>
                            )}
                          </li>
                        ))}
                      </ul>
                    ) : null}
                  </div>
                </motion.div>
              );
            })}
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="mt-12 p-6 rounded-2xl bg-gray-50 border border-gray-100"
          >
            <p className="text-sm text-gray-600 leading-relaxed">
              <strong className="text-gray-900">※ 안내</strong>
              <br />본 페이지의 추진경과는{" "}
              <a
                href="https://cleanup.seoul.go.kr/cafe/mainIndx.do?cafeUrl=banghwa5recons"
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary underline"
              >
                서울시 정비사업 정보몽땅
              </a>
              에 공개된 공식 자료를 기반으로 정리되었으며, 자동 동기화 시스템이 변경을 감지해 반영합니다. 최신 세부 이력은 공식 사이트에서도 확인해 주시기 바랍니다.
            </p>
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-6 bg-gradient-to-br from-primary to-blue-700">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              추가 문의가 있으신가요?
            </h2>
            <p className="text-blue-100 text-base mb-8">
              조합 공식 연락처 또는 본 사이트의 문의 페이지를 이용해 주세요.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <a
                href="tel:02-2664-2700"
                className="px-8 py-4 bg-white text-primary font-bold rounded-2xl hover:shadow-xl hover:-translate-y-0.5 transition-all duration-200"
              >
                📞 조합 사무실 02-2664-2700
              </a>
              <Link
                href="/qna"
                className="px-8 py-4 bg-white/20 text-white font-semibold rounded-2xl border border-white/30 hover:bg-white/30 transition-all duration-200"
              >
                온라인 문의하기
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
