"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface QnA {
  id: number;
  category: string;
  question: string;
  answer: string;
  date: string;
  answered: boolean;
}

const qnaData: QnA[] = [
  {
    id: 1,
    category: "주차",
    question: "세대당 주차 대수가 몇 대인가요? 두 대 이상 등록이 가능한가요?",
    answer: `세대당 기본 1대의 주차 공간이 배정됩니다. 2대 이상의 경우 여유 주차 공간 현황에 따라 추가 배정이 가능합니다.

■ 추가 주차 신청 방법
- 관리사무소 방문 신청
- 추가 주차비: 월 50,000원

■ 방문차량 주차
- 방문차량은 사전 등록 후 최대 24시간 무료 주차 가능
- 아파트 앱 또는 동 출입구 등록기 이용

자세한 내용은 관리사무소(02-1234-5678)로 문의해 주세요.`,
    date: "2024-11-10",
    answered: true,
  },
  {
    id: 2,
    category: "관리비",
    question: "관리비 평균 금액이 어느 정도인지 궁금합니다. 84타입 기준으로 알려주세요.",
    answer: `84타입(전용면적 84㎡) 기준 평균 관리비 안내드립니다.

■ 관리비 구성 (겨울철 기준)
- 일반관리비: 약 120,000원
- 청소비: 약 25,000원
- 경비비: 약 45,000원
- 승강기 유지비: 약 15,000원
- 난방비: 약 80,000~150,000원 (사용량에 따라 상이)
- 급탕비: 약 30,000~60,000원
- 수선유지비: 약 20,000원

■ 예상 총액
- 여름철: 약 28만~35만원
- 겨울철: 약 38만~55만원

실제 관리비는 세대별 사용량에 따라 다를 수 있습니다.`,
    date: "2024-11-15",
    answered: true,
  },
  {
    id: 3,
    category: "입주",
    question: "이삿짐 반입 시 엘리베이터 예약은 어떻게 하나요? 주말에도 가능한가요?",
    answer: `이삿짐 반입을 위한 엘리베이터 예약 안내드립니다.

■ 예약 방법
- 관리사무소 전화 예약: 02-1234-5678
- 아파트 앱 '마곡자이 블라썸'에서 온라인 예약 가능

■ 예약 가능 시간
- 평일: 오전 9시 ~ 오후 6시 (마지막 예약 오후 4시)
- 주말/공휴일: 예약 불가 (입주지정 기간 내에만 가능)

■ 이용 규칙
- 1회 예약 시간: 최대 2시간
- 엘리베이터 보양재 설치 후 이용 가능 (관리사무소 제공)
- 대형 가구/가전은 반드시 전문 이사업체 이용 권장

예약 문의: 02-1234-5678 (평일 9시~18시)`,
    date: "2024-11-20",
    answered: true,
  },
  {
    id: 4,
    category: "시설",
    question: "수영장과 피트니스센터 이용 시 별도 비용이 발생하나요?",
    answer: `커뮤니티 시설 이용 요금 안내드립니다.

■ 수영장
- 입주민: 무료 (월 정기권 발급, 관리사무소 신청)
- 비입주민: 이용 불가

■ 피트니스센터
- 입주민: 완전 무료
- 24시간 이용 가능 (키패드 등록 후)

■ 유료 시설
- 스크린 골프: 1시간 5,000원
- 사우나: 1회 3,000원
- 게스트하우스: 1박 50,000원

수영장 이용권 신청은 관리사무소에 방문하셔서 신분증과 입주민 확인서류 지참 후 발급받으실 수 있습니다.`,
    date: "2024-11-28",
    answered: true,
  },
  {
    id: 5,
    category: "생활",
    question: "반려동물을 키우고 있는데 단지 내 규정이 있나요?",
    answer: `반려동물 관련 단지 규정 안내드립니다.

■ 등록 절차
- 관리사무소에 반려동물 등록 필수
- 지자체 동물등록증 사본 제출

■ 이용 규칙
- 공용 공간(엘리베이터, 복도) 이동 시 반드시 목줄/이동장 사용
- 전용 애견 놀이터 이용 (B1층 별도 공간 마련)
- 배변봉투 단지 내 비치 (무료 제공)
- 엘리베이터 내 반려동물 전용 층(B1) 이용 권장

■ 금지 사항
- 공용 녹지 내 배변 행위
- 목줄 없이 방치
- 과도한 소음 발생

더 자세한 사항은 입주민 생활 규칙집을 참고해 주세요.`,
    date: "2024-12-02",
    answered: true,
  },
];

const categories = ["전체", "주차", "관리비", "입주", "시설", "생활"];

interface FormData {
  name: string;
  unit: string;
  category: string;
  question: string;
  contact: string;
}

export default function QnaPage() {
  const [openId, setOpenId] = useState<number | null>(null);
  const [activeCategory, setActiveCategory] = useState("전체");
  const [form, setForm] = useState<FormData>({
    name: "",
    unit: "",
    category: "주차",
    question: "",
    contact: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const filtered = qnaData.filter(
    (q) => activeCategory === "전체" || q.category === activeCategory
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setForm({ name: "", unit: "", category: "주차", question: "", contact: "" });
    }, 3000);
  };

  return (
    <div className="min-h-screen bg-white pt-16">
      {/* Header */}
      <div className="bg-gray-950 text-white py-24 px-6">
        <div className="max-w-4xl mx-auto">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-primary text-sm font-semibold tracking-widest uppercase mb-4"
          >
            Q&A
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-bold"
          >
            질의응답
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-gray-400 mt-4 text-lg"
          >
            입주민 여러분의 궁금증을 해결해 드립니다
          </motion.p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-6 py-16">
        {/* Category Filter */}
        <div className="flex gap-2 flex-wrap mb-10">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 ${
                activeCategory === cat
                  ? "bg-primary text-white shadow-md shadow-blue-200"
                  : "bg-gray-100 text-gray-600 hover:bg-gray-200"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Accordion */}
        <div className="space-y-3 mb-24">
          {filtered.map((item, i) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.06 }}
              className="rounded-2xl border border-gray-100 overflow-hidden"
            >
              <button
                onClick={() => setOpenId(openId === item.id ? null : item.id)}
                className="w-full p-6 text-left flex items-start justify-between gap-4 hover:bg-gray-50 transition-colors"
              >
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-primary font-bold text-sm">Q</span>
                    <span className="px-2.5 py-0.5 bg-blue-100 text-primary text-xs font-semibold rounded-full">
                      {item.category}
                    </span>
                    {item.answered && (
                      <span className="px-2.5 py-0.5 bg-green-100 text-green-600 text-xs font-semibold rounded-full">
                        답변완료
                      </span>
                    )}
                  </div>
                  <p className="font-semibold text-gray-900 leading-relaxed">
                    {item.question}
                  </p>
                  <p className="text-xs text-gray-400 mt-2">{item.date}</p>
                </div>
                <motion.span
                  animate={{ rotate: openId === item.id ? 180 : 0 }}
                  transition={{ duration: 0.2 }}
                  className="text-gray-400 flex-shrink-0 mt-1"
                >
                  ▼
                </motion.span>
              </button>

              <AnimatePresence>
                {openId === item.id && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.25, ease: "easeOut" }}
                    className="overflow-hidden"
                  >
                    <div className="px-6 pb-6 border-t border-gray-100">
                      <div className="pt-5 flex gap-3">
                        <span className="text-primary font-bold text-sm flex-shrink-0">A</span>
                        <pre className="text-gray-700 text-sm leading-relaxed whitespace-pre-wrap font-pretendard flex-1">
                          {item.answer}
                        </pre>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>

        {/* Question Form */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-gray-50 rounded-3xl p-8 md:p-10"
        >
          <h2 className="text-2xl font-bold text-gray-900 mb-2">직접 문의하기</h2>
          <p className="text-gray-500 text-sm mb-8">
            원하시는 답변을 찾지 못하셨나요? 직접 질문을 남겨주시면 담당자가 답변드립니다.
          </p>

          <AnimatePresence mode="wait">
            {submitted ? (
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                className="text-center py-16"
              >
                <div className="text-5xl mb-4">✅</div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">문의가 접수되었습니다</h3>
                <p className="text-gray-500 text-sm">
                  영업일 기준 2일 이내로 답변드리겠습니다.
                </p>
              </motion.div>
            ) : (
              <motion.form
                key="form"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                onSubmit={handleSubmit}
                className="space-y-4"
              >
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      이름 <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="홍길동"
                      className="w-full px-4 py-3 bg-white rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      동/호수 <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      value={form.unit}
                      onChange={(e) => setForm({ ...form, unit: e.target.value })}
                      placeholder="101동 1001호"
                      className="w-full px-4 py-3 bg-white rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all"
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      문의 유형
                    </label>
                    <select
                      value={form.category}
                      onChange={(e) => setForm({ ...form, category: e.target.value })}
                      className="w-full px-4 py-3 bg-white rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all"
                    >
                      {["주차", "관리비", "입주", "시설", "생활", "기타"].map((c) => (
                        <option key={c} value={c}>{c}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      연락처
                    </label>
                    <input
                      type="tel"
                      value={form.contact}
                      onChange={(e) => setForm({ ...form, contact: e.target.value })}
                      placeholder="010-0000-0000"
                      className="w-full px-4 py-3 bg-white rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    문의 내용 <span className="text-red-500">*</span>
                  </label>
                  <textarea
                    required
                    rows={5}
                    value={form.question}
                    onChange={(e) => setForm({ ...form, question: e.target.value })}
                    placeholder="문의하실 내용을 자세히 입력해 주세요."
                    className="w-full px-4 py-3 bg-white rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-4 bg-primary text-white font-bold rounded-xl hover:bg-blue-600 transition-all duration-200 hover:shadow-lg hover:shadow-blue-200 hover:-translate-y-0.5"
                >
                  문의 제출하기
                </button>
              </motion.form>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </div>
  );
}
