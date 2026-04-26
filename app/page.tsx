"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.15, duration: 0.6, ease: "easeOut" },
  }),
};

const stats = [
  { label: "총 세대수", value: "1,657", unit: "세대" },
  { label: "동 수", value: "28", unit: "개동" },
  { label: "최고 층수", value: "15", unit: "층" },
  { label: "세대당 주차", value: "1.6", unit: "대" },
];

const features = [
  {
    icon: "🌉",
    title: "스카이워크브릿지",
    desc: "단지 동과 동을 잇는 스카이워크 브릿지로 하늘 위 산책로를 경험",
  },
  {
    icon: "🏙️",
    title: "스카이커뮤니티",
    desc: "최상층에 조성되는 전망 커뮤니티 공간, 도심과 자연을 동시에 누리는 라운지",
  },
  {
    icon: "🚇",
    title: "9호선 신방화역 인접",
    desc: "지하철 9호선 신방화역 인근 입지로 김포공항·여의도·강남까지 원활한 접근",
  },
  {
    icon: "🏫",
    title: "마곡지구 생활권",
    desc: "마곡지구와 가장 가까운 방화뉴타운 입지, 쇼핑·문화·업무 인프라 공유",
  },
  {
    icon: "🌳",
    title: "방화뉴타운 재건축",
    desc: "방화5구역 재건축 사업, 새롭게 정비되는 쾌적한 주거 환경",
  },
  {
    icon: "🏗️",
    title: "GS건설 시공",
    desc: "자이(Xi) 브랜드의 프리미엄 품질, GS건설의 검증된 시공 노하우",
  },
];

export default function HomePage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gray-950">
        {/* Background image (bird view) */}
        <div className="absolute inset-0">
          <Image
            src="/images/bird-view.jpg"
            alt="마곡자이 더 블라썸 조감도"
            fill
            priority
            className="object-cover opacity-25"
            sizes="100vw"
          />
          {/* Darker overlay for better text readability */}
          <div className="absolute inset-0 bg-gradient-to-b from-gray-950/90 via-gray-950/80 to-gray-950" />
          <div className="absolute inset-0 bg-black/30" />
        </div>

        {/* Background gradient overlay */}
        <div className="absolute inset-0 opacity-15"
          style={{
            backgroundImage: "radial-gradient(circle at 30% 50%, #3182f6 0%, transparent 50%), radial-gradient(circle at 70% 50%, #d4af37 0%, transparent 50%)",
          }}
        />

        {/* Grid pattern */}
        <div
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage: "linear-gradient(#ffffff 1px, transparent 1px), linear-gradient(90deg, #ffffff 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />

        <div className="relative z-10 text-center px-6 max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/20 text-gold text-sm font-medium mb-8 backdrop-blur-sm"
          >
            <span className="w-2 h-2 rounded-full bg-gold animate-pulse" />
            방화뉴타운 방화5구역 재건축
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-5xl md:text-7xl lg:text-8xl font-bold text-white leading-tight mb-6"
            style={{ textShadow: "0 4px 24px rgba(0,0,0,0.6)" }}
          >
            마곡자이
            <br />
            <span
              className="text-transparent bg-clip-text bg-gradient-to-r from-sky-300 via-white to-amber-300"
              style={{
                WebkitTextStroke: "0.5px rgba(255,255,255,0.15)",
                filter: "drop-shadow(0 2px 12px rgba(59,130,246,0.4))",
              }}
            >
              더 블라썸
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-gray-200 text-lg md:text-xl max-w-2xl mx-auto mb-12 leading-relaxed"
          >
            서울 강서구 공항동, 방화뉴타운의 중심에서<br />
            꽃피우는 새로운 프리미엄 주거
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.45 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Link
              href="/progress"
              className="px-8 py-4 bg-primary text-white font-semibold rounded-2xl hover:bg-blue-600 transition-all duration-200 hover:shadow-lg hover:shadow-blue-500/25 hover:-translate-y-0.5"
            >
              사업 진행 단계 보기
            </Link>
            <Link
              href="/project"
              className="px-8 py-4 bg-white/10 text-white font-semibold rounded-2xl border border-white/20 hover:bg-white/20 transition-all duration-200 backdrop-blur-sm"
            >
              단지 소개
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.7 }}
            className="mt-10 inline-flex items-center gap-3 px-5 py-2.5 rounded-full bg-black/40 backdrop-blur-sm border border-white/10"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-primary" />
            </span>
            <span className="text-xs md:text-sm text-gray-300">현재 진행 단계</span>
            <span className="text-sm md:text-base font-bold text-white">이주 부분완료</span>
            <span className="text-xs text-gray-400 hidden md:inline">(잔여 4세대 명도소송 진행)</span>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        >
          <span className="text-gray-500 text-xs tracking-widest uppercase">Scroll</span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
            className="w-0.5 h-8 bg-gradient-to-b from-gray-500 to-transparent"
          />
        </motion.div>
      </section>

      {/* Stats Section */}
      <section className="py-24 px-6 bg-white">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            custom={0}
            className="text-center mb-16"
          >
            <p className="text-primary text-sm font-semibold tracking-widest uppercase mb-4">
              Project Overview
            </p>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
              단지 규모
            </h2>
          </motion.div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                custom={i + 1}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
                className="text-center p-8 rounded-3xl bg-gray-50 hover:bg-blue-50 transition-colors duration-300"
              >
                <div className="text-4xl md:text-5xl font-bold text-primary mb-1">
                  {stat.value}
                  <span className="text-xl text-gray-500 font-medium ml-1">{stat.unit}</span>
                </div>
                <div className="text-sm text-gray-500 mt-2 font-medium">{stat.label}</div>
              </motion.div>
            ))}
          </div>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.6 }}
            className="text-center text-gray-500 text-sm mt-10"
          >
            지하 3층 ~ 지상 15층 · 시공 GS건설 · 자이(Xi) 브랜드
          </motion.p>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 px-6 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            custom={0}
            className="text-center mb-16"
          >
            <p className="text-primary text-sm font-semibold tracking-widest uppercase mb-4">
              Why Blossom
            </p>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              삶의 품격을 높이는<br />특별한 가치
            </h2>
            <p className="text-gray-500 text-lg max-w-xl mx-auto">
              마곡자이 더 블라썸은 단순한 주거공간을 넘어<br />
              라이프스타일 전체를 설계합니다
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, i) => (
              <motion.div
                key={feature.title}
                custom={i + 1}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
                className="p-8 bg-white rounded-3xl hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group"
              >
                <div className="text-4xl mb-5">{feature.icon}</div>
                <h3 className="text-lg font-bold text-gray-900 mb-3 group-hover:text-primary transition-colors">
                  {feature.title}
                </h3>
                <p className="text-gray-500 text-sm leading-relaxed">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Schedule Section */}
      <section className="py-24 px-6 bg-white">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            custom={0}
            className="text-center mb-16"
          >
            <p className="text-primary text-sm font-semibold tracking-widest uppercase mb-4">
              Schedule
            </p>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
              사업 일정
            </h2>
          </motion.div>

          <div className="relative">
            <div className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary via-gold to-gray-200 hidden md:block" />
            {[
              { year: "부분완료", title: "이주 단계", desc: "자진 이주 종료 후 잔여 4세대(주유소 1곳 포함) 명도소송 진행" },
              { year: "2026.상반기", title: "부분철거 개시", desc: "해체(철거)계획서 인/허가 및 대안설계·통합심의 병행" },
              { year: "2027.상반기", title: "착공 예정", desc: "사업시행계획(변경)인가 총회 후 착공" },
              { year: "2030.상반기", title: "준공 / 입주", desc: "조합원 동·호수 추첨 및 일반분양은 2027 하반기 예정" },
            ].map((item, i) => (
              <motion.div
                key={item.year}
                custom={i + 1}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
                className={`relative flex flex-col md:flex-row items-start md:items-center gap-4 md:gap-12 mb-10 ${
                  i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                }`}
              >
                <div className="md:w-1/2 md:text-right md:pr-8">
                  <div className={`inline-block p-6 rounded-2xl bg-gray-50 ${i % 2 === 0 ? "md:text-right" : "md:text-left"}`}>
                    <p className="text-primary font-bold text-lg mb-1">{item.year}</p>
                    <h3 className="font-bold text-gray-900 mb-2">{item.title}</h3>
                    <p className="text-sm text-gray-500">{item.desc}</p>
                  </div>
                </div>
                <div className="absolute left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-primary border-4 border-white shadow hidden md:block" />
                <div className="md:w-1/2" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 px-6 bg-gradient-to-br from-primary to-blue-700 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: "radial-gradient(circle at 80% 20%, #ffffff 0%, transparent 60%)",
          }}
        />
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            custom={0}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              분양·사업에 관한 모든 궁금증,<br />함께 해결해 드립니다
            </h2>
            <p className="text-blue-100 text-lg mb-10">
              방화5구역 재건축조합과 GS건설이 정확하고 신속하게 답변드립니다
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/qna"
                className="px-8 py-4 bg-white text-primary font-bold rounded-2xl hover:shadow-xl hover:-translate-y-0.5 transition-all duration-200"
              >
                문의 남기기
              </Link>
              <Link
                href="/notice"
                className="px-8 py-4 bg-white/20 text-white font-semibold rounded-2xl border border-white/30 hover:bg-white/30 transition-all duration-200"
              >
                사업 소식 확인
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
