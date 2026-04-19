# 마곡자이 더 블라썸

서울 강서구 마곡동 프리미엄 아파트 **마곡자이 더 블라썸** 공식 홈페이지입니다.
toss.im 디자인 스타일을 참고한 깔끔하고 미니멀한 Next.js 프로젝트입니다.

## 주요 기능

- **메인 페이지** (`/`) — 히어로, 단지 통계, 주요 특징, CTA 섹션
- **공지사항** (`/notice`) — 카테고리별 필터, 검색, 페이지네이션, 상세 모달
- **질의응답** (`/qna`) — 아코디언 Q&A, 카테고리 필터, 문의 접수 폼

## 기술 스택

- **Next.js 14** (App Router)
- **TypeScript**
- **Tailwind CSS**
- **Framer Motion** (애니메이션)
- **Pretendard** (한글 폰트)

## 개발 환경 실행

```bash
npm install
npm run dev
```

브라우저에서 [http://localhost:3000](http://localhost:3000) 으로 접속합니다.

## 프로덕션 빌드

```bash
npm run build
npm run start
```

## Vercel 배포

이 프로젝트는 Vercel에 바로 배포할 수 있도록 설정되어 있습니다.

### 방법 1: Vercel CLI

```bash
npm i -g vercel
vercel
```

### 방법 2: GitHub 연동

1. 이 저장소를 GitHub에 푸시합니다.
2. [vercel.com](https://vercel.com) 에서 프로젝트를 import 합니다.
3. Framework는 자동으로 Next.js로 감지됩니다.
4. Deploy 버튼을 누르면 끝입니다.

`vercel.json` 에 기본 빌드/설치 설정이 포함되어 있습니다.

## 프로젝트 구조

```
my-web-project/
├── app/
│   ├── layout.tsx          # 공통 레이아웃 (Navbar/Footer)
│   ├── page.tsx            # 메인 페이지
│   ├── globals.css         # 전역 스타일
│   ├── notice/
│   │   └── page.tsx        # 공지사항 페이지
│   └── qna/
│       └── page.tsx        # 질의응답 페이지
├── components/
│   ├── Navbar.tsx          # 상단 네비게이션
│   └── Footer.tsx          # 하단 푸터
├── next.config.ts
├── tailwind.config.ts
├── postcss.config.js
├── tsconfig.json
├── vercel.json             # Vercel 배포 설정
└── package.json
```

## 디자인 토큰

- **Primary**: `#3182f6` (토스 블루)
- **Gold**: `#d4af37` (프리미엄 포인트 컬러)
- **Font**: Pretendard
