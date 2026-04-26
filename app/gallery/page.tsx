"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import plansIndex from "@/public/images/plans/index.json";

type Category = "조감도" | "배치도" | "위치도" | "평면도";

interface GalleryItem {
  id: string;
  title: string;
  category: Category;
  thumb: string;
  full: string;
  description: string;
  source: string;
}

interface PlanImage {
  subtype: string;
  path: string;
  thumb: string;
  size_kb: number;
}

interface PlanGroup {
  area: number;
  label: string;
  subtypes: string[];
  imgs: { subtype: string; path: string; size_kb: number }[];
  local_imgs: PlanImage[];
}

const plans = plansIndex as unknown as PlanGroup[];

const basicItems: GalleryItem[] = [
  {
    id: "bird-view",
    title: "조감도 (Bird's Eye View)",
    category: "조감도",
    thumb: "/images/bird-view.jpg",
    full: "/images/bird-view-hd.jpg",
    description:
      "방화5재정비촉진구역 재건축정비사업 단지 조감도. 28개동·지상 15층·지하 3층 구성을 한눈에 확인할 수 있습니다.",
    source: "서울시 정비사업 정보몽땅 공식 공개자료",
  },
  {
    id: "site-plan",
    title: "배치도 (Site Plan)",
    category: "배치도",
    thumb: "/images/site-plan.jpg",
    full: "/images/site-plan-hd.jpg",
    description:
      "단지 내 동 배치와 주요 시설 위치를 나타낸 배치도. 어린이놀이터, 주민운동시설, 경로당, 어린이집, 작은도서관 등 공동이용시설 위치를 확인할 수 있습니다.",
    source: "서울시 정비사업 정보몽땅 공식 공개자료",
  },
  {
    id: "location",
    title: "위치도 (Location Map)",
    category: "위치도",
    thumb: "/images/location.png",
    full: "/images/location-hd.png",
    description:
      "서울특별시 강서구 공항동 18번지 일대에 자리잡은 방화5재정비촉진구역 위치도. 인근 신방화역, 방화6구역, 마곡지구와의 관계를 확인할 수 있습니다.",
    source: "서울시 정비사업 정보몽땅 공식 공개자료",
  },
];

const categories: Category[] = ["조감도", "배치도", "위치도", "평면도"];

// 타입 상세 정보 (서브타입별 용도 구분)
function describeSubtype(area: number, subtype: string): string {
  if (subtype.startsWith("T")) return "타워형 (Tower)";
  if (subtype.startsWith("P")) return "판상형 펜트하우스 (Penthouse)";
  if (subtype.match(/^A/)) return "판상형 A타입";
  if (subtype.match(/^B/)) return "판상형 B타입";
  if (subtype.match(/^C/)) return "판상형 C타입";
  if (subtype.match(/^D/)) return "판상형 D타입";
  if (subtype.match(/^E/)) return "판상형 E타입";
  if (subtype.match(/^F/)) return "판상형 F타입";
  if (subtype.match(/^G/)) return "판상형 G타입";
  return "일반형";
}

function categorizeArea(area: number): "소형" | "중소형" | "중형" | "중대형" | "대형" {
  if (area < 60) return "소형";
  if (area < 75) return "중소형";
  if (area < 90) return "중형";
  if (area < 110) return "중대형";
  return "대형";
}

function areaBadgeColor(cat: string): string {
  switch (cat) {
    case "소형":
      return "bg-sky-100 text-sky-700";
    case "중소형":
      return "bg-emerald-100 text-emerald-700";
    case "중형":
      return "bg-primary/10 text-primary";
    case "중대형":
      return "bg-amber-100 text-amber-700";
    case "대형":
      return "bg-rose-100 text-rose-700";
    default:
      return "bg-gray-100 text-gray-700";
  }
}

export default function GalleryPage() {
  const [activeCategory, setActiveCategory] = useState<Category>("조감도");
  const [selectedArea, setSelectedArea] = useState<number | null>(null);
  const [modalImg, setModalImg] = useState<{ src: string; label: string; area: number } | null>(null);

  // ESC to close modal
  useEffect(() => {
    if (!modalImg) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setModalImg(null);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [modalImg]);

  const filteredBasic = basicItems.filter((i) => i.category === activeCategory);

  return (
    <div className="min-h-screen bg-white pt-16">
      {/* Header */}
      <div className="bg-gray-950 text-white py-20 px-6 relative overflow-hidden">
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
            Gallery
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-bold"
          >
            도면 · 이미지 자료
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-gray-300 mt-4 text-lg"
          >
            방화5재정비촉진구역 공식 공개 자료. 전용면적별 평면도 12종(총 {plans.reduce((s, p) => s + p.local_imgs.length, 0)}개 세부 타입) 수록
          </motion.p>
        </div>
      </div>

      {/* Category Tabs */}
      <section className="py-6 px-6 bg-white sticky top-16 z-30 border-b border-gray-100">
        <div className="max-w-5xl mx-auto">
          <div className="flex gap-2 flex-wrap justify-center">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => {
                  setActiveCategory(cat);
                  setSelectedArea(null);
                }}
                className={`px-5 py-2.5 rounded-xl text-sm font-semibold transition-all duration-200 ${
                  activeCategory === cat
                    ? "bg-primary text-white shadow-md shadow-blue-200"
                    : "bg-gray-50 text-gray-600 hover:bg-gray-100 border border-gray-200"
                }`}
              >
                {cat}
                {cat === "평면도" && (
                  <span className="ml-1.5 text-xs opacity-70">
                    {plans.reduce((s, p) => s + p.local_imgs.length, 0)}
                  </span>
                )}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Basic Gallery: 조감도/배치도/위치도 */}
      {activeCategory !== "평면도" && (
        <section className="py-14 px-6">
          <div className="max-w-5xl mx-auto">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeCategory}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25 }}
              >
                {filteredBasic.map((item) => (
                  <div key={item.id} className="grid lg:grid-cols-[2fr_1fr] gap-8 items-start">
                    <a
                      href={item.full}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group block rounded-2xl overflow-hidden bg-gray-50 border border-gray-100 hover:border-primary/30 hover:shadow-xl transition-all"
                    >
                      <div className="relative aspect-[4/3] bg-white">
                        <Image
                          src={item.thumb}
                          alt={item.title}
                          fill
                          sizes="(max-width: 1024px) 100vw, 66vw"
                          className="object-contain p-4 group-hover:scale-[1.02] transition-transform duration-500"
                          priority
                        />
                        <div className="absolute top-4 left-4">
                          <span className="px-3 py-1.5 bg-primary text-white text-xs font-semibold rounded-full">
                            {item.category}
                          </span>
                        </div>
                      </div>
                    </a>
                    <div className="lg:sticky lg:top-36">
                      <h2 className="text-2xl font-bold text-gray-900 mb-3">{item.title}</h2>
                      <p className="text-gray-600 leading-relaxed mb-5">{item.description}</p>
                      <p className="text-xs text-gray-400 mb-6">{item.source}</p>
                      <a
                        href={item.full}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-5 py-2.5 bg-primary text-white text-sm font-semibold rounded-xl hover:bg-blue-600 transition-colors"
                      >
                        원본 보기 ↗
                      </a>
                    </div>
                  </div>
                ))}
              </motion.div>
            </AnimatePresence>
          </div>
        </section>
      )}

      {/* 평면도 전용 섹션 */}
      {activeCategory === "평면도" && (
        <section className="py-14 px-6">
          <div className="max-w-6xl mx-auto">
            {/* 전용면적 선택 */}
            <div className="mb-8">
              <p className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-3">
                STEP 1 · 전용면적 선택
              </p>
              <div className="grid grid-cols-3 md:grid-cols-6 gap-2">
                <button
                  onClick={() => setSelectedArea(null)}
                  className={`px-4 py-3 rounded-xl text-sm font-semibold transition-all ${
                    selectedArea === null
                      ? "bg-gray-900 text-white"
                      : "bg-white text-gray-600 border border-gray-200 hover:border-gray-300"
                  }`}
                >
                  전체
                </button>
                {plans.map((p) => {
                  const cat = categorizeArea(p.area);
                  return (
                    <button
                      key={p.area}
                      onClick={() => setSelectedArea(p.area)}
                      className={`px-3 py-3 rounded-xl text-sm font-semibold transition-all ${
                        selectedArea === p.area
                          ? "bg-primary text-white shadow-md shadow-blue-200"
                          : "bg-white text-gray-700 border border-gray-200 hover:border-primary/30"
                      }`}
                    >
                      <div>{p.area}㎡</div>
                      <div className="text-[10px] font-normal opacity-75 mt-0.5">
                        {cat}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 필터된 평면도 갤러리 */}
            <div className="mb-6">
              <p className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-1">
                STEP 2 · 타입별 평면도
              </p>
              <p className="text-xs text-gray-400">
                카드를 클릭하면 확대 보기 창이 열립니다.
              </p>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={selectedArea ?? "all"}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.25 }}
                className="space-y-10"
              >
                {plans
                  .filter((p) => selectedArea === null || p.area === selectedArea)
                  .map((plan) => {
                    const cat = categorizeArea(plan.area);
                    return (
                      <div key={plan.area}>
                        <div className="flex items-end justify-between mb-4 pb-3 border-b border-gray-100">
                          <div>
                            <div className="flex items-center gap-2 mb-1">
                              <span className={`px-2.5 py-0.5 text-xs font-semibold rounded-full ${areaBadgeColor(cat)}`}>
                                {cat}
                              </span>
                              <span className="text-xs text-gray-400">
                                {plan.local_imgs.length}개 타입
                              </span>
                            </div>
                            <h3 className="text-2xl font-bold text-gray-900">
                              전용 <span className="text-primary">{plan.area}㎡</span> 단위세대 평면도
                            </h3>
                          </div>
                        </div>

                        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                          {plan.local_imgs.map((img, i) => (
                            <motion.button
                              key={img.path}
                              onClick={() =>
                                setModalImg({
                                  src: img.path,
                                  label: `${plan.area}㎡ ${img.subtype}형`,
                                  area: plan.area,
                                })
                              }
                              initial={{ opacity: 0, y: 10 }}
                              animate={{ opacity: 1, y: 0 }}
                              transition={{ delay: i * 0.03 }}
                              className="group text-left rounded-2xl overflow-hidden bg-white border border-gray-100 hover:border-primary/30 hover:shadow-lg transition-all"
                            >
                              <div className="relative aspect-[3/4] bg-gray-50 overflow-hidden">
                                <Image
                                  src={img.thumb}
                                  alt={`${plan.area}㎡ ${img.subtype}형 평면도`}
                                  fill
                                  sizes="(max-width: 768px) 50vw, 25vw"
                                  className="object-contain p-2 group-hover:scale-105 transition-transform duration-500"
                                />
                                <div className="absolute top-2 right-2">
                                  <span className="px-2 py-0.5 bg-white/95 backdrop-blur text-gray-700 text-[10px] font-semibold rounded-full">
                                    🔍 확대
                                  </span>
                                </div>
                              </div>
                              <div className="p-3">
                                <div className="flex items-baseline justify-between">
                                  <p className="font-bold text-gray-900 text-sm">
                                    {img.subtype}형
                                  </p>
                                  <p className="text-xs text-gray-400">{plan.area}㎡</p>
                                </div>
                                <p className="text-xs text-gray-500 mt-1">
                                  {describeSubtype(plan.area, img.subtype)}
                                </p>
                              </div>
                            </motion.button>
                          ))}
                        </div>
                      </div>
                    );
                  })}
              </motion.div>
            </AnimatePresence>
          </div>
        </section>
      )}

      {/* Modal */}
      <AnimatePresence>
        {modalImg && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setModalImg(null)}
            className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4 md:p-10"
          >
            <button
              onClick={() => setModalImg(null)}
              className="absolute top-4 right-4 w-11 h-11 rounded-full bg-white/10 backdrop-blur text-white hover:bg-white/20 transition flex items-center justify-center text-2xl"
              aria-label="닫기"
            >
              ×
            </button>
            <motion.div
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.9 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-5xl max-h-full flex flex-col"
            >
              <div className="relative bg-white rounded-2xl overflow-hidden flex-1">
                <div className="relative w-full h-[70vh]">
                  <Image
                    src={modalImg.src}
                    alt={modalImg.label}
                    fill
                    sizes="(max-width: 1280px) 100vw, 1024px"
                    className="object-contain"
                    priority
                  />
                </div>
              </div>
              <div className="mt-4 flex items-center justify-between gap-3 px-2">
                <div className="text-white">
                  <p className="text-xl font-bold">{modalImg.label}</p>
                  <p className="text-sm text-gray-400">
                    전용 {modalImg.area}㎡ · 서울시 정비사업 정보몽땅 공식 공개자료
                  </p>
                </div>
                <a
                  href={modalImg.src}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 bg-white text-gray-900 rounded-xl text-sm font-semibold hover:bg-gray-100 transition whitespace-nowrap"
                >
                  새 창에서 열기 ↗
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Footer Note */}
      <section className="py-16 px-6 bg-gray-50">
        <div className="max-w-4xl mx-auto">
          <div className="p-6 rounded-2xl bg-white border border-gray-100">
            <h3 className="font-bold text-gray-900 mb-3">자료 출처 및 안내</h3>
            <ul className="space-y-2 text-sm text-gray-600">
              <li>
                · 모든 도면은{" "}
                <a
                  href="https://cleanup.seoul.go.kr/cafe/mainIndx.do?cafeUrl=banghwa5recons"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary underline hover:no-underline"
                >
                  서울시 정비사업 정보몽땅 공식 사이트
                </a>
                에 공개된 자료입니다.
              </li>
              <li>
                · 평면도는 총 <b>12개 전용면적 × 75개 세부 타입</b>을 포함합니다.
              </li>
              <li>
                · 설계 변경·시공 과정에서 일부 세부사항은 달라질 수 있습니다.
              </li>
              <li>· 썸네일을 클릭하면 확대 보기 창이 열립니다.</li>
            </ul>
          </div>

          <div className="mt-8 text-center">
            <Link
              href="/project"
              className="inline-flex items-center gap-2 px-6 py-3 bg-gray-900 text-white rounded-xl hover:bg-gray-800 transition-colors text-sm font-semibold"
            >
              ← 단지 소개로 돌아가기
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
