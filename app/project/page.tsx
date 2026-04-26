"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.08, duration: 0.5, ease: "easeOut" },
  }),
};

const overview = [
  { label: "정비구역명", value: "방화5재정비촉진구역 재건축정비사업" },
  { label: "단지명", value: "마곡자이 더 블라썸 (Magok Xi The Blossom)" },
  { label: "위치", value: "서울특별시 강서구 공항동 18번지 일대" },
  { label: "용도지역", value: "제2종 일반주거지역" },
  { label: "시공사", value: "GS건설 (자이 브랜드)" },
  { label: "정비구역 면적", value: "98,737㎡" },
  { label: "대지면적 (분양)", value: "79,206㎡" },
  { label: "연면적", value: "292,205㎡" },
  { label: "건폐율 / 용적률", value: "25% / 220%" },
  { label: "층수", value: "지상 15층 / 지하 3층" },
  { label: "총 동수", value: "28개동" },
  { label: "조합원 수", value: "781명 (토지등소유자 809명)" },
];

const households = [
  { type: "분양", area60: 493, area85: 898, areaOver: 205, total: 1596 },
  { type: "임대", area60: 33, area85: 28, areaOver: 0, total: 61 },
];

const amenities = [
  {
    title: "어린이 놀이터 (옥외)",
    area: "1,800㎡",
  },
  {
    title: "주민운동시설 (옥외)",
    area: "1,200㎡",
  },
  {
    title: "경로당",
    area: "586.57㎡ (지상+지하)",
  },
  {
    title: "주민공동시설 (옥내)",
    area: "1,051.59㎡ (지하)",
  },
  {
    title: "어린이집",
    area: "730.21㎡",
  },
  {
    title: "작은도서관",
    area: "536.99㎡ (지하)",
  },
];

const location = [
  {
    icon: "🚇",
    title: "지하철",
    lines: ["9호선 신방화역 인근", "9호선 급행 → 여의도·강남"],
  },
  {
    icon: "✈️",
    title: "공항",
    lines: ["김포공항(국제·국내선) 근거리", "공항대로·올림픽대로 이용"],
  },
  {
    icon: "🏙️",
    title: "생활권",
    lines: ["마곡지구 업무·상업·문화 인프라", "강서구 행정·문화·체육 시설"],
  },
  {
    icon: "🏘️",
    title: "주변 개발",
    lines: ["인접 방화6구역 '래미안 엘 라비네'", "마곡지구 생활권 확장 효과"],
  },
];

export default function ProjectPage() {
  return (
    <div className="min-h-screen bg-white pt-16">
      {/* Header */}
      <div className="bg-gray-950 text-white py-24 px-6 relative overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="/images/bird-view.jpg"
            alt="조감도"
            fill
            priority
            className="object-cover opacity-30"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-gray-950/70 via-gray-950/60 to-gray-950" />
        </div>
        <div className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: "radial-gradient(circle at 20% 50%, #3182f6 0%, transparent 50%), radial-gradient(circle at 80% 50%, #d4af37 0%, transparent 50%)",
          }}
        />
        <div className="max-w-4xl mx-auto relative z-10">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-primary text-sm font-semibold tracking-widest uppercase mb-4"
          >
            Project
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-bold"
          >
            단지 소개
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-gray-400 mt-4 text-lg"
          >
            방화5재정비촉진구역 재건축정비사업 · GS건설 자이(Xi) 시공
          </motion.p>
        </div>
      </div>

      {/* Overview */}
      <section className="py-20 px-6">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            custom={0}
            className="mb-12"
          >
            <p className="text-primary text-sm font-semibold tracking-widest uppercase mb-3">
              Overview
            </p>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
              사업 개요
            </h2>
            <p className="text-gray-500 text-sm mt-3">
              서울시 정비사업 정보몽땅 공식 공개자료 기준
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-x-12 gap-y-5">
            {overview.map((row, i) => (
              <motion.div
                key={row.label}
                custom={i + 1}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
                className="flex items-start gap-4 py-3 border-b border-gray-100"
              >
                <div className="w-32 flex-shrink-0 text-sm text-gray-500 font-medium pt-0.5">
                  {row.label}
                </div>
                <div className="text-gray-900 font-semibold flex-1">{row.value}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Households */}
      <section className="py-20 px-6 bg-gray-50">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            custom={0}
            className="mb-10"
          >
            <p className="text-primary text-sm font-semibold tracking-widest uppercase mb-3">
              Households
            </p>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
              주택공급계획
            </h2>
            <p className="text-gray-500 text-sm mt-3">
              분양 1,596세대 + 임대 61세대 = <span className="font-bold text-gray-900">총 1,657세대</span>
            </p>
          </motion.div>

          <div className="overflow-hidden rounded-2xl bg-white border border-gray-200">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-gray-100 text-gray-700">
                  <th className="px-4 py-4 text-left font-semibold">구분</th>
                  <th className="px-4 py-4 text-center font-semibold">전용 60㎡ 이하</th>
                  <th className="px-4 py-4 text-center font-semibold">전용 60㎡ 초과~85㎡</th>
                  <th className="px-4 py-4 text-center font-semibold">전용 85㎡ 초과</th>
                  <th className="px-4 py-4 text-center font-semibold bg-blue-50 text-primary">소계</th>
                </tr>
              </thead>
              <tbody>
                {households.map((h, i) => (
                  <motion.tr
                    key={h.type}
                    custom={i + 1}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    variants={fadeUp}
                    className="border-t border-gray-100"
                  >
                    <td className="px-4 py-4 font-semibold text-gray-900">{h.type}</td>
                    <td className="px-4 py-4 text-center text-gray-700">{h.area60}세대</td>
                    <td className="px-4 py-4 text-center text-gray-700">{h.type === "임대" ? `${h.area85}세대` : `${h.area85}세대`}</td>
                    <td className="px-4 py-4 text-center text-gray-700">{h.areaOver > 0 ? `${h.areaOver}세대` : "-"}</td>
                    <td className="px-4 py-4 text-center font-bold text-primary bg-blue-50/50">{h.total.toLocaleString()}세대</td>
                  </motion.tr>
                ))}
                <tr className="bg-gray-950 text-white">
                  <td className="px-4 py-4 font-bold">총계</td>
                  <td colSpan={3} className="px-4 py-4 text-center text-gray-400">분양 1,596 + 임대 61</td>
                  <td className="px-4 py-4 text-center font-bold text-gold text-lg">1,657세대</td>
                </tr>
              </tbody>
            </table>
          </div>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-xs text-gray-500 mt-6"
          >
            ※ 임대 주택은 60㎡ 이하 33세대, 60㎡ 초과~85㎡ 이하 28세대로 구성됩니다. 최종 공급 물량은 인허가 및 관리처분 변경에 따라 달라질 수 있습니다.
          </motion.p>
        </div>
      </section>

      {/* Amenities */}
      <section className="py-20 px-6">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            custom={0}
            className="text-center mb-14"
          >
            <p className="text-primary text-sm font-semibold tracking-widest uppercase mb-3">
              Community
            </p>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              공동이용 시설 계획
            </h2>
            <p className="text-gray-500 text-base max-w-2xl mx-auto">
              정비사업 계획에 반영된 공동이용시설입니다.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {amenities.map((a, i) => (
              <motion.div
                key={a.title}
                custom={i + 1}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
                className="p-6 bg-gray-50 rounded-2xl hover:bg-blue-50 transition-colors duration-300"
              >
                <h3 className="font-bold text-gray-900 mb-2">{a.title}</h3>
                <p className="text-primary font-semibold text-sm">{a.area}</p>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-10 p-6 rounded-2xl bg-blue-50 border border-blue-100"
          >
            <p className="text-primary font-semibold mb-2">GS건설 특화 시설 (홍보)</p>
            <p className="text-gray-700 text-sm leading-relaxed">
              시공사 GS건설이 홍보영상을 통해 공개한 단지 특화 포인트로는 <strong>스카이워크 브릿지</strong>와 <strong>스카이커뮤니티</strong>가 있습니다.
              해당 특화 시설은 최종 설계 확정 시점에 구체적인 도면·위치가 확정됩니다.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Location */}
      <section className="py-20 px-6 bg-gray-50">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            custom={0}
            className="mb-12 text-center"
          >
            <p className="text-primary text-sm font-semibold tracking-widest uppercase mb-3">
              Location
            </p>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              주변 환경
            </h2>
            <p className="text-gray-500 text-base max-w-2xl mx-auto">
              마곡지구와 가장 가까운 방화뉴타운 입지
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
            {location.map((l, i) => (
              <motion.div
                key={l.title}
                custom={i + 1}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
                className="p-6 rounded-2xl bg-white hover:shadow-lg transition-shadow duration-300"
              >
                <div className="text-3xl mb-3">{l.icon}</div>
                <h3 className="font-bold text-gray-900 mb-3">{l.title}</h3>
                <ul className="space-y-1 text-sm text-gray-600">
                  {l.lines.map((line) => (
                    <li key={line}>· {line}</li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Visual Gallery */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            custom={0}
            className="text-center mb-12"
          >
            <p className="text-primary text-sm font-semibold tracking-widest uppercase mb-3">
              Visual
            </p>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              도면 · 이미지 자료
            </h2>
            <p className="text-gray-500 text-base max-w-2xl mx-auto">
              조감도, 배치도, 위치도를 확인하세요. 각 이미지를 클릭하면 고해상도 원본이 새 창에서 열립니다.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-5">
            {[
              { src: "/images/bird-view.jpg", full: "/images/bird-view-hd.jpg", title: "조감도", desc: "단지 전체 조감" },
              { src: "/images/site-plan.jpg", full: "/images/site-plan-hd.jpg", title: "배치도", desc: "동 배치 · 주요 시설" },
              { src: "/images/location.png", full: "/images/location-hd.png", title: "위치도", desc: "주변 가로·교통" },
            ].map((img, i) => (
              <motion.a
                key={img.title}
                href={img.full}
                target="_blank"
                rel="noopener noreferrer"
                custom={i + 1}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
                className="group rounded-2xl overflow-hidden bg-gray-100 relative aspect-[4/3] block"
              >
                <Image
                  src={img.src}
                  alt={img.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4">
                  <p className="text-white font-bold">{img.title}</p>
                  <p className="text-white/70 text-xs">{img.desc} · 새 창으로 원본 보기 ↗</p>
                </div>
              </motion.a>
            ))}
          </div>

          <div className="text-center mt-10">
            <Link
              href="/gallery"
              className="inline-flex items-center gap-2 px-6 py-3 bg-gray-900 text-white rounded-xl hover:bg-gray-800 transition-colors text-sm font-semibold"
            >
              전체 갤러리로 가기 →
            </Link>
          </div>
        </div>
      </section>

      {/* Video */}
      <section className="py-20 px-6 bg-gray-950 text-white">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            custom={0}
            className="text-center mb-10"
          >
            <p className="text-gold text-sm font-semibold tracking-widest uppercase mb-3">
              Promotion Video
            </p>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              GS건설 공식 홍보영상
            </h2>
            <p className="text-gray-400 text-base max-w-2xl mx-auto">
              시공사 GS건설이 공개한 '마곡자이 더 블라썸' 공식 홍보영상
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative aspect-video rounded-2xl overflow-hidden shadow-2xl"
          >
            <iframe
              className="absolute inset-0 w-full h-full"
              src="https://www.youtube.com/embed/5tT80OHFNHQ"
              title="마곡자이 더 블라썸"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-6 bg-gradient-to-br from-primary to-blue-700">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
              사업 진행 단계가 궁금하신가요?
            </h2>
            <p className="text-blue-100 text-base mb-10">
              현재 '이주' 단계가 진행 중입니다. 상세 타임라인을 확인해 보세요.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/progress"
                className="px-8 py-4 bg-white text-primary font-bold rounded-2xl hover:shadow-xl hover:-translate-y-0.5 transition-all duration-200"
              >
                사업 진행 단계 보기
              </Link>
              <Link
                href="/qna"
                className="px-8 py-4 bg-white/20 text-white font-semibold rounded-2xl border border-white/30 hover:bg-white/30 transition-all duration-200"
              >
                Q&amp;A
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
