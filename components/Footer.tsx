export default function Footer() {
  return (
    <footer className="bg-gray-950 text-gray-400 py-16 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-3 gap-10 mb-12">
          <div>
            <div className="mb-3">
              <span className="text-xs text-gold font-semibold tracking-widest uppercase">마곡자이</span>
              <p className="text-white font-bold text-lg">더 블라썸</p>
            </div>
            <p className="text-sm leading-relaxed text-gray-500">
              서울 강서구 마곡동 위치한<br />
              프리미엄 주거 단지
            </p>
          </div>

          <div>
            <h4 className="text-white text-sm font-semibold mb-4">단지 정보</h4>
            <ul className="space-y-2 text-sm">
              <li>위치: 서울시 강서구 마곡동</li>
              <li>세대수: 총 1,248세대</li>
              <li>규모: 지하 3층 ~ 지상 35층</li>
              <li>준공: 2024년 12월</li>
            </ul>
          </div>

          <div>
            <h4 className="text-white text-sm font-semibold mb-4">입주자 지원</h4>
            <ul className="space-y-2 text-sm">
              <li>관리사무소: 02-1234-5678</li>
              <li>운영시간: 평일 09:00 ~ 18:00</li>
              <li>긴급연락: 02-1234-5679</li>
              <li>이메일: hello@magok-xi.com</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-gray-600">
          <p>© 2024 마곡자이 더 블라썸 입주자대표회의. All rights reserved.</p>
          <p>GS건설 시공 | 한국부동산신탁 관리</p>
        </div>
      </div>
    </footer>
  );
}
