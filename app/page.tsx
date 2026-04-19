"use client";

import { motion } from "framer-motion";
import Link from "next/link";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.15, duration: 0.6, ease: "easeOut" },
  }),
};

const stats = [
  { label: "총 세대수", value: "1,248", unit: "세대" },
  { label: "최고 층수", value: "35", unit: "층" },
  { label: "준공", value: "2024", unit: "년" },
  { label: "주차 대수", value: "1,560", unit: "대" },
];

const features = [
  {
    icon: "🏊",
    title: "커뮤니티 시설",
    desc: "수영장, 피트니스센터, 골프연습장, 독서실 등 프리미엄 커뮤니티 시설",
  },
  {
    icon: "🌳",
    title: "조경 & 공원",
    desc: "단지 내 대형 중앙공원과 산책로, 어린이놀이터를 갖춘 풍부한 녹지공간",
  },
  {
    icon: "🚇",
    title: "교통 접근성",
    desc: "마곡나루역 도보 5분, 공항철도·9호선 환승 가능한 탁월한 교통 요충지",
  },
  {
    icon: "🏫",
    title: "학군 & 편의시설",
    desc: "우수 학군 배치와 인근 마곡지구 복합쇼핑몰, 대형마트 등 생활 편의",
  },
  {
    icon: "🔒",
    title: "스마트 보안",
    desc: "AI 기반 무인 경비 시스템, 스마트 도어록, 24시간 관제센터 운영",
  },
  {
    icon: "♻️",
    title: "친환경 설계",
    desc: "에너지 절약 설계와 태양광 발전, 지역난방 연계로 관리비 절감",
  },
];

export default function HomePage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gray-950">
        {/* Background gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-gray-950 via-gray-900 to-blue-950" />
        <div className="absolute inset-0 opacity-20"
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
            서울 강서구 마곡동 프리미엄 아파트
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-5xl md:text-7xl lg:text-8xl font-bold text-white leading-tight mb-6"
          >
            마곡자이
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-gold">
              더 블라썸
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto mb-12 leading-relaxed"
          >
            마곡지구의 중심에서 꽃피우는 삶.<br />
            자연과 도시가 공존하는 프리미엄 주거 공간
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.45 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Link
              href="/notice"
              className="px-8 py-4 bg-primary text-white font-semibold rounded-2xl hover:bg-blue-600 transition-all duration-200 hover:shadow-lg hover:shadow-blue-500/25 hover:-translate-y-0.5"
            >
              공지사항 보기
            </Link>
            <Link
              href="/qna"
              className="px-8 py-4 bg-white/10 text-white font-semibold rounded-2xl border border-white/20 hover:bg-white/20 transition-all duration-200 backdrop-blur-sm"
            >
              입주 문의하기
            </Link>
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
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                custom={i}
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
              입주에 관한 모든 궁금증,<br />함께 해결해 드립니다
            </h2>
            <p className="text-blue-100 text-lg mb-10">
              관리사무소가 신속하고 정확하게 답변드립니다
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/qna"
                className="px-8 py-4 bg-white text-primary font-bold rounded-2xl hover:shadow-xl hover:-translate-y-0.5 transition-all duration-200"
              >
                질문 남기기
              </Link>
              <Link
                href="/notice"
                className="px-8 py-4 bg-white/20 text-white font-semibold rounded-2xl border border-white/30 hover:bg-white/30 transition-all duration-200"
              >
                공지사항 확인
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
