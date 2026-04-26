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
              서울 강서구 공항동 18번지 일원<br />
              방화뉴타운 방화5구역 재건축
            </p>
          </div>

          <div>
            <h4 className="text-white text-sm font-semibold mb-4">단지 정보</h4>
            <ul className="space-y-2 text-sm">
              <li>위치: 서울시 강서구 공항동</li>
              <li>세대수: 1,657세대 · 28개동</li>
              <li>규모: 지하 3층 ~ 지상 15층</li>
              <li>시공사: GS건설 (자이 브랜드)</li>
              <li>주차: 세대당 1.6대</li>
            </ul>
          </div>

          <div>
            <h4 className="text-white text-sm font-semibold mb-4">조합 안내</h4>
            <ul className="space-y-2 text-sm">
              <li>방화5재정비촉진구역 재건축정비사업조합</li>
              <li>주소: 서울 강서구 초원로 72 (방화동)</li>
              <li>조합 문의: <a href="tel:02-2664-2700" className="hover:text-white">02-2664-2700</a></li>
              <li>공식 사이트: <a href="https://cleanup.seoul.go.kr/cafe/mainIndx.do?cafeUrl=banghwa5recons" target="_blank" rel="noopener noreferrer" className="hover:text-white underline">정보몽땅</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-gray-600">
          <p>© 2026 마곡자이 더 블라썸. All rights reserved.</p>
          <p>시공 GS건설 | 방화5구역 재건축정비사업조합</p>
        </div>
      </div>
    </footer>
  );
}
