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
    category: "단지정보",
    question: "마곡자이 더 블라썸은 어떤 단지인가요?",
    answer: `'마곡자이 더 블라썸'은 서울특별시 강서구 공항동 18번지 일원의 방화뉴타운 방화5구역 재건축정비사업으로 지어지는 신축 아파트입니다.

■ 기본 정보
- 단지명 : 마곡자이 더 블라썸 (Magok Xi The Blossom)
- 브랜드 : 자이(Xi)
- 시공사 : GS건설
- 위치   : 서울특별시 강서구 공항동 18번지 일원

■ 단지 규모
- 총 세대수 : 1,657세대
- 동    수 : 28개동
- 층    수 : 지하 3층 ~ 지상 15층
- 주  차 : 세대당 1.6대 수준

중저층 위주의 매스 구성으로 마곡·방화 지역의 스카이라인과 조화를 이루는 것이 특징입니다.`,
    date: "2025-09-01",
    answered: true,
  },
  {
    id: 2,
    category: "사업일정",
    question: "착공과 입주는 언제쯤으로 예정되어 있나요?",
    answer: `본 사업은 현재 '이주' 단계가 진행 중이며(자진 이주 종료 후 잔여 4세대 명도소송 진행), 착공·입주 일정은 다음과 같이 안내드립니다.

■ 현재 공개된 계획 (변경 가능)
- 2025.06.23 : 자진 이주 기간 종료
- 진행중      : 잔여 4세대(주유소 1곳 포함) 명도소송
- 2026년 상반기 : 부분철거 개시(예정), 해체계획서 인/허가 및 대안설계·통합심의
- 2026년 하반기 : 사업시행계획(변경)인가 총회
- 2027년 상반기 : 착공
- 2027년 하반기 : 조합원 동·호수 추첨 및 일반분양
- 2030년 상반기 : 준공 및 입주

※ 일반분양 및 입주 시기는 정비사업 진행 경과, 인허가 일정, 착공 이후의 공정 등에 따라 변동될 수 있습니다.
  공식 일정은 조합 공지 및 본 사이트 '사업 소식' 페이지를 통해 안내드립니다.`,
    date: "2025-09-05",
    answered: true,
  },
  {
    id: 3,
    category: "시공사",
    question: "시공사와 브랜드는 어디인가요? 다른 자이 단지와의 차이는 무엇인가요?",
    answer: `■ 시공사 · 브랜드
- 시공사 : GS건설 주식회사
- 브랜드 : 자이(Xi)

■ 단지 특화 포인트
- 단지 내 스카이워크 브릿지 설치 예정
- 스카이커뮤니티 등 상부층 특화 공간 계획
- 방화뉴타운 중에서도 마곡지구와 가장 가까운 입지

일반 자이 브랜드의 품질 기준에 더해, '더 블라썸'이라는 서브브랜드명에 걸맞은 상품 특화가 적용될 예정입니다.
세부 마감·특화 사양은 최종 설계 및 분양 시점에 구체화됩니다.`,
    date: "2025-09-10",
    answered: true,
  },
  {
    id: 4,
    category: "입지",
    question: "교통·생활 인프라는 어떤가요?",
    answer: `■ 교통
- 도시철도 9호선 신방화역 인근
- 9호선 급행으로 여의도·강남 방향 접근 용이
- 김포공항(국제·국내선)까지 가까운 거리
- 올림픽대로·공항대로 등 간선도로 이용 편리

■ 생활권
- 방화뉴타운 내부 신축 인프라 공유
- 마곡지구(업무·상업·문화) 생활권 확장 효과
- 강서구청, 강서구 내 문화·체육 시설 접근 양호

■ 주변 개발 호재
- 바로 인접한 방화6구역 '래미안 엘 라비네' 재건축
- 두 단지 완공 시 기존 마곡지구 생활권이 확장되는 효과가 기대됨

※ 본 답변은 공개된 지역·사업 정보를 바탕으로 작성되었으며,
  교통·인프라 여건은 입주 시점에 변동될 수 있습니다.`,
    date: "2025-09-12",
    answered: true,
  },
  {
    id: 5,
    category: "특화시설",
    question: "스카이워크 브릿지와 스카이커뮤니티는 어떤 공간인가요?",
    answer: `'마곡자이 더 블라썸'의 대표적인 특화 시설로 언급되는 두 가지입니다.

■ 스카이워크 브릿지
- 동과 동 사이 상부층을 잇는 연결 브릿지
- 단지 내부를 내려다보며 이동할 수 있는 하늘길 개념
- 기상 영향 없이 입주민 커뮤니티 시설 접근성 향상

■ 스카이커뮤니티
- 단지 상부층에 조성되는 전망형 커뮤니티 공간
- 라운지·휴게·모임 공간 등 고층 뷰를 활용한 시설
- 입주민 전용 프리미엄 공용 공간으로 계획

세부 도면, 배치, 운영 방식 등은 최종 설계 및 준공 시점에 확정 안내될 예정입니다.`,
    date: "2025-09-15",
    answered: true,
  },
  {
    id: 6,
    category: "분양",
    question: "일반분양이나 조합원 모집 관련해서 문의하려면 어디로 연락해야 하나요?",
    answer: `일반분양 공고 및 조합원 관련 사항은 공식 조합(방화5구역 주택재건축정비사업조합)에서 주관합니다.

■ 안내 원칙
- 일반분양 시기·물량·평형은 조합과 시공사가 별도 공지
- 조합원 총회 및 관리처분 관련 내용은 조합 내부 공지 우선
- 허위 분양 정보·중개 문자에 주의 필요

■ 본 사이트 이용 방법
1) 사업 소식 페이지에서 최신 공지 확인
2) 아래 문의 폼을 통해 질문 남기기
3) 조합 공식 창구 안내가 정리되는 대로 연락처를 업데이트합니다.

궁금하신 사항은 아래 문의 폼에 상세히 남겨주시면, 확인 후 답변드리겠습니다.`,
    date: "2025-09-18",
    answered: true,
  },
];

const categories = ["전체", "단지정보", "사업일정", "시공사", "입지", "특화시설", "분양"];

interface FormData {
  name: string;
  relation: string;
  category: string;
  question: string;
  contact: string;
}

export default function QnaPage() {
  const [openId, setOpenId] = useState<number | null>(null);
  const [activeCategory, setActiveCategory] = useState("전체");
  const [form, setForm] = useState<FormData>({
    name: "",
    relation: "관심고객",
    category: "단지정보",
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
      setForm({ name: "", relation: "관심고객", category: "단지정보", question: "", contact: "" });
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
            자주 묻는 질문 · 문의
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-gray-400 mt-4 text-lg"
          >
            마곡자이 더 블라썸과 방화5구역 재건축 사업에 대해 궁금한 점을 모았습니다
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
            원하시는 답변을 찾지 못하셨다면 아래 폼을 통해 문의를 남겨주세요. 확인 후 답변드리겠습니다.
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
                  확인 후 빠르게 답변드리겠습니다. 감사합니다.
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
                      문의자 구분 <span className="text-red-500">*</span>
                    </label>
                    <select
                      value={form.relation}
                      onChange={(e) => setForm({ ...form, relation: e.target.value })}
                      className="w-full px-4 py-3 bg-white rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all"
                    >
                      {["관심고객", "조합원", "지역주민", "언론·매체", "기타"].map((c) => (
                        <option key={c} value={c}>{c}</option>
                      ))}
                    </select>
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
                      {["단지정보", "사업일정", "시공사", "입지", "특화시설", "분양", "기타"].map((c) => (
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
