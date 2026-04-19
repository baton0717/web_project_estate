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
    id: 5,
    category: "입주안내",
    title: "2024년 12월 입주 일정 및 입주지정일 안내",
    date: "2024-11-15",
    views: 1243,
    important: true,
    content: `안녕하세요, 마곡자이 더 블라썸 관리사무소입니다.

입주 예정 세대주 분들께 아래와 같이 입주 일정을 안내드립니다.

■ 입주 지정 기간
- 1차: 2024년 12월 2일(월) ~ 12월 6일(금)
- 2차: 2024년 12월 9일(월) ~ 12월 13일(금)
- 3차: 2024년 12월 16일(월) ~ 12월 20일(금)

■ 입주 시간
- 평일: 오전 9시 ~ 오후 6시
- 주말 및 공휴일: 입주 불가

■ 준비 서류
- 분양계약서 원본
- 잔금납부 영수증
- 신분증
- 도장 (인감도장 권장)

■ 이삿짐 반입 안내
- 사전 예약 필수 (관리사무소 02-1234-5678)
- 엘리베이터 보양재 설치 후 이용 가능
- 엘리베이터 1회 예약 시간: 2시간

궁금한 사항은 관리사무소로 문의해 주시기 바랍니다.`,
  },
  {
    id: 4,
    category: "관리비",
    title: "2024년 12월 관리비 부과 기준 및 납부 안내",
    date: "2024-11-20",
    views: 892,
    important: false,
    content: `마곡자이 더 블라썸 관리사무소에서 관리비 납부에 관해 안내드립니다.

■ 관리비 납부 기간
- 매월 1일 ~ 25일

■ 납부 방법
- 자동이체 (권장)
- 인터넷 뱅킹
- 관리사무소 방문 납부

■ 관리비 구성 항목
- 일반관리비
- 청소비
- 경비비
- 소독비
- 승강기 유지비
- 난방비 (동절기)
- 급탕비
- 수선유지비

■ 관리비 조회
- 아파트 전용 앱 '마곡자이 블라썸' 에서 확인 가능

미납 시 연체료가 부과될 수 있으니 기간 내 납부해 주시기 바랍니다.`,
  },
  {
    id: 3,
    category: "시설",
    title: "커뮤니티 시설 운영 안내 (수영장, 피트니스, 골프)",
    date: "2024-11-25",
    views: 756,
    important: false,
    content: `커뮤니티 시설 이용 안내드립니다.

■ 수영장
- 운영시간: 06:00 ~ 22:00
- 이용요금: 입주민 무료 (월 1회 신청)
- 휴관일: 매주 월요일, 법정공휴일

■ 피트니스센터
- 운영시간: 05:30 ~ 23:00
- 이용요금: 입주민 무료
- GX 프로그램: 별도 일정 문의

■ 스크린 골프연습장
- 운영시간: 07:00 ~ 22:00
- 이용요금: 1시간 5,000원 (입주민 할인 적용)
- 사전 예약 필수

■ 독서실
- 운영시간: 06:00 ~ 24:00
- 이용요금: 무료 (좌석 사전 예약)

시설 이용 관련 문의: 02-1234-5679`,
  },
  {
    id: 2,
    category: "안전",
    title: "지하주차장 이용 규칙 및 불법주차 단속 안내",
    date: "2024-12-01",
    views: 534,
    important: false,
    content: `지하주차장 이용 관련 안내 사항입니다.

■ 주차 가능 구역
- 각 세대 배정 주차구역
- 미배정 방문자 주차구역 (방문차량 등록 필수)

■ 방문차량 등록 방법
- 동 출입구 무인 방문차량 등록기 이용
- 관리사무소 전화 등록 (02-1234-5678)
- 아파트 앱 사전 등록

■ 불법주차 단속
- 2회 경고 후 견인 조치
- 소화전 앞, 장애인 구역, 이중주차 즉시 견인

■ 전기차 충전소
- B3층 전용 구역 15면 운영
- 충전 요금: kWh당 200원

안전하고 쾌적한 주차 환경을 위해 협조 부탁드립니다.`,
  },
  {
    id: 1,
    category: "행사",
    title: "입주민 환영 행사 및 단지 내 커뮤니티 소개",
    date: "2024-12-05",
    views: 1089,
    important: false,
    content: `입주민 여러분을 환영합니다!

■ 입주민 환영 행사
- 일시: 2024년 12월 15일(일) 오후 2시
- 장소: 커뮤니티센터 1층 이벤트홀
- 프로그램: 단지 소개, 시설 투어, 다과 제공

■ 입주자대표회의 구성
- 입주민 대표 선출: 12월 20일 예정
- 참여 의향 있으신 분은 관리사무소로 문의

■ 단지 앱 안내
- '마곡자이 블라썸' 앱 설치 (앱스토어/플레이스토어 검색)
- 기능: 관리비 조회, 시설 예약, 공지 확인, 1:1 문의

많은 참여 부탁드립니다. 앞으로 행복한 보금자리가 되길 바랍니다!`,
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
            Notice
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-bold"
          >
            공지사항
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-gray-400 mt-4 text-lg"
          >
            입주민 여러분께 중요한 소식을 전달합니다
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
