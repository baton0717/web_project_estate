"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface Notice {
  id: number;
  category: string;
  title: string;
  date: string;
  views: number;
  content: string;
  important: boolean;
}

const notices: Notice[] = [
  {
    id: 6,
    category: "소식지",
    title: "조합 소식지 제21호 발행 (2026.3.23)",
    date: "2026-03-23",
    views: 0,
    important: true,
    content: `방화5재정비촉진구역 주택재건축정비사업조합 소식지 제21호가 발행되었습니다.

■ 주요 내용
- 조합장 인사말씀 (정관성)
- 2025.08 ~ 2026.03 사업 경과 보고 (이사회 8회, 대의원회 5회)
- 향후 사업 추진 일정
- 철거(해체) 심의 및 안전관리
- 2025년 사업비 예산결산 대비표
- 2025년 재무제표 요약

■ 향후 추진 일정 (제21호 기준)
- 해체(철거)계획서 제출 및 인/허가 : 2026년 상반기
- 대안설계 및 통합심의              : 2026년 상반기
- 부분철거 개시                     : 2026년 상반기
- 사업시행계획(변경)인가 총회       : 2026년 하반기
- 착공                               : 2027년 상반기
- 조합원 동·호수 추첨 및 일반분양   : 2027년 하반기
- 준공 및 입주                       : 2030년 상반기

■ 철거 대상 건축물
- 해체 신고 대상 : 322동
- 해체 허가 대상 : 110동
- 합계            : 총 432동

■ 2025년 재무 요약
- 자산 총계 : 8,538억 원
- 부채 총계 : 2,358억 원 (차입금 2,356억)
- 당기 총사업비 투입 : 273.3억 원

■ 진행 상황 안내
- 2025.06.23 자진 이주 기간 종료
- 이주 단계 진행 중: 잔여 4세대(주유소 1곳 포함)에 대해 명도소송 진행
- 2026.02.05 방화재정비촉진지구 계획 변경(안) 보완 접수
- 2026.02.24 서울메트로9호선 행위신고 관련 미팅
- 2026.03.19 협력업체 선정 입찰 공고
- 2026.03.26 협력업체 선정 입찰 마감

전체 소식지 원문 및 세부 재무제표는 서울시 정비사업 정보몽땅
(cleanup.seoul.go.kr) 또는 조합 사무실(02-2664-2700)에서 확인 가능합니다.

※ 본 일정은 인허가·협의 진행 상황에 따라 변경될 수 있습니다.`,
  },
  {
    id: 5,
    category: "사업일정",
    title: "방화5구역 재건축 사업 일정 안내 (2025 ~ 2026)",
    date: "2025-09-20",
    views: 1243,
    important: true,
    content: `방화뉴타운 방화5구역 재건축정비사업(마곡자이 더 블라썸) 주요 일정을 안내드립니다.

■ 현재까지의 진행
- 재건축정비사업 시행인가 완료
- 시공사: GS건설(자이) 선정
- 관리처분계획 단계 진행

■ 향후 주요 일정 (계획)
- 2025년 12월 : 기존 세입자 이주 마무리 목표
- 2026년 초   : 철거 작업 착수
- 2026년 7월  : 본격 착공 예정
- 추후 공지   : 일반분양 / 입주 시기 별도 안내

※ 본 일정은 사업 진행 경과, 인허가 사항 등에 따라 변경될 수 있습니다.
  변경 시 사업 소식 페이지 및 조합 공지를 통해 안내드립니다.`,
  },
  {
    id: 4,
    category: "단지개요",
    title: "마곡자이 더 블라썸 단지 개요 (동수·세대수·규모)",
    date: "2025-09-15",
    views: 892,
    important: true,
    content: `마곡자이 더 블라썸 단지 기본 제원을 안내드립니다.

■ 사업 개요
- 사업명 : 방화5구역 주택재건축정비사업
- 단지명 : 마곡자이 더 블라썸 (Magok Xi The Blossom)
- 위치   : 서울특별시 강서구 공항동 18번지 일원
- 브랜드 : 자이(Xi)
- 시공사 : GS건설

■ 단지 규모
- 총 세대수 : 1,657세대
- 동    수 : 28개동
- 층    수 : 지하 3층 ~ 지상 15층
- 주  차 : 세대당 1.6대 수준

■ 대표 특화 시설 (예정)
- 스카이워크 브릿지
- 스카이커뮤니티
- 단지 내 상업시설

세부 타입·평면도·단지 배치도는 분양 시점에 별도 공지될 예정입니다.`,
  },
  {
    id: 3,
    category: "주변환경",
    title: "주변 환경 안내 - 방화뉴타운 & 마곡지구 생활권",
    date: "2025-08-25",
    views: 756,
    important: false,
    content: `마곡자이 더 블라썸 주변 입지 환경 안내드립니다.

■ 위치적 특징
- 방화뉴타운 내에서도 마곡지구와 가장 가까운 입지
- 바로 인접한 방화6구역은 '래미안 엘 라비네'(예정)로 재건축
- 두 단지 완공 시 기존 마곡지구 생활권이 자연스럽게 확장

■ 교통
- 도시철도 9호선 신방화역 인근
- 9호선 급행 이용 시 여의도·강남 접근 용이
- 김포공항(국제·국내선) 가까운 거리

■ 생활 인프라
- 마곡지구 내 대형 업무·상업 시설 이용 가능
- 방화·공항동 기존 생활 인프라 공유
- 강서구 행정·문화 시설 접근성 양호

※ 본 안내는 공시자료 및 공개 정보를 기반으로 작성되었으며,
  실제 이용 여건은 입주 시점에 달라질 수 있습니다.`,
  },
  {
    id: 2,
    category: "공지",
    title: "사업 소식 페이지 개설 안내",
    date: "2025-08-10",
    views: 534,
    important: false,
    content: `안녕하세요.

방화5구역 재건축정비사업조합 홍보 담당입니다.

조합원 및 관심 있으신 분들을 위해 사업 소식 페이지를 개설하였습니다.

본 페이지에서는 다음과 같은 소식이 공지될 예정입니다.
- 정비사업 주요 일정
- 단지 설계·제원 업데이트
- 분양·입주 관련 안내
- 기타 중요 공지

정확한 정보 전달을 위해 공식 조합 자료를 기반으로 운영됩니다.
궁금한 점은 문의 페이지를 통해 남겨주시기 바랍니다.`,
  },
  {
    id: 1,
    category: "시공사",
    title: "GS건설 시공사 선정 완료 및 홍보영상 공개",
    date: "2025-07-20",
    views: 1089,
    important: false,
    content: `방화5구역 주택재건축정비사업의 시공사가 GS건설(자이)로 선정되었음을 알려드립니다.

■ 시공사
- GS건설 주식회사
- 주거 브랜드 : 자이(Xi)

■ 적용 브랜드명
- 마곡자이 더 블라썸 (Magok Xi The Blossom)
- 방화뉴타운 내 프리미엄 단지로 조성 예정

■ 홍보영상
- GS건설 공식 홍보영상이 공개되어 있습니다.
- 스카이워크 브릿지, 스카이커뮤니티 등 특화 시설이 소개됩니다.
- YouTube : https://youtu.be/5tT80OHFNHQ

감사합니다.`,
  },
];

const ITEMS_PER_PAGE = 3;

export default function NoticePage() {
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedNotice, setSelectedNotice] = useState<Notice | null>(null);

  const totalPages = Math.ceil(notices.length / ITEMS_PER_PAGE);
  const paginated = notices.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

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
            News
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-bold"
          >
            사업 소식
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-gray-400 mt-4 text-lg"
          >
            방화5구역 재건축 사업 진행 현황과 주요 공지를 전해드립니다
          </motion.p>
        </div>
      </div>

      {/* Notice List */}
      <div className="max-w-4xl mx-auto px-6 py-16">
        <div className="space-y-3">
          {paginated.map((notice, i) => (
            <motion.div
              key={notice.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.08 }}
              onClick={() => setSelectedNotice(notice)}
              className="group p-6 rounded-2xl border border-gray-100 hover:border-primary/30 hover:bg-blue-50/50 transition-all duration-200 cursor-pointer"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-2 flex-wrap">
                    {notice.important && (
                      <span className="px-2.5 py-0.5 bg-red-100 text-red-600 text-xs font-semibold rounded-full">
                        중요
                      </span>
                    )}
                    <span className="px-2.5 py-0.5 bg-blue-100 text-primary text-xs font-semibold rounded-full">
                      {notice.category}
                    </span>
                  </div>
                  <h3 className="font-semibold text-gray-900 group-hover:text-primary transition-colors truncate">
                    {notice.title}
                  </h3>
                </div>
                <div className="text-right flex-shrink-0">
                  <p className="text-sm text-gray-400">{notice.date}</p>
                  <p className="text-xs text-gray-300 mt-1">조회 {notice.views}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Pagination */}
        <div className="flex items-center justify-center gap-2 mt-12">
          <button
            onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
            disabled={currentPage === 1}
            className="px-4 py-2 rounded-xl text-sm font-medium text-gray-500 hover:bg-gray-100 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
          >
            이전
          </button>
          {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
            <button
              key={page}
              onClick={() => setCurrentPage(page)}
              className={`w-10 h-10 rounded-xl text-sm font-medium transition-all duration-200 ${
                page === currentPage
                  ? "bg-primary text-white shadow-md shadow-blue-200"
                  : "text-gray-500 hover:bg-gray-100"
              }`}
            >
              {page}
            </button>
          ))}
          <button
            onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
            disabled={currentPage === totalPages}
            className="px-4 py-2 rounded-xl text-sm font-medium text-gray-500 hover:bg-gray-100 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
          >
            다음
          </button>
        </div>
      </div>

      {/* Modal */}
      <AnimatePresence>
        {selectedNotice && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedNotice(null)}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-3xl shadow-2xl max-w-2xl w-full max-h-[80vh] overflow-hidden"
            >
              <div className="p-8 border-b border-gray-100">
                <div className="flex items-center gap-2 mb-3">
                  {selectedNotice.important && (
                    <span className="px-2.5 py-0.5 bg-red-100 text-red-600 text-xs font-semibold rounded-full">
                      중요
                    </span>
                  )}
                  <span className="px-2.5 py-0.5 bg-blue-100 text-primary text-xs font-semibold rounded-full">
                    {selectedNotice.category}
                  </span>
                </div>
                <h2 className="text-xl font-bold text-gray-900 mb-2">
                  {selectedNotice.title}
                </h2>
                <p className="text-sm text-gray-400">{selectedNotice.date}</p>
              </div>
              <div className="p-8 overflow-y-auto max-h-96">
                <pre className="text-gray-700 text-sm leading-relaxed whitespace-pre-wrap font-pretendard">
                  {selectedNotice.content}
                </pre>
              </div>
              <div className="p-6 border-t border-gray-100">
                <button
                  onClick={() => setSelectedNotice(null)}
                  className="w-full py-3 bg-gray-100 hover:bg-gray-200 text-gray-700 font-semibold rounded-xl transition-colors"
                >
                  닫기
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
