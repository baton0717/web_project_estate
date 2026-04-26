import fs from "node:fs";
import path from "node:path";
import { createClient } from "@supabase/supabase-js";

const envPath = path.resolve(process.cwd(), ".env.local");
if (fs.existsSync(envPath)) {
  const text = fs.readFileSync(envPath, "utf8");
  for (const line of text.split("\n")) {
    const m = line.match(/^\s*([A-Z0-9_]+)\s*=\s*"?([^"]*)"?\s*$/);
    if (m) process.env[m[1]] = m[2];
  }
}

const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL;
const SERVICE_ROLE = process.env.SUPABASE_SERVICE_ROLE_KEY;
if (!SUPABASE_URL || !SERVICE_ROLE) {
  console.error("Missing SUPABASE env vars");
  process.exit(1);
}

const supabase = createClient(SUPABASE_URL, SERVICE_ROLE, {
  auth: { autoRefreshToken: false, persistSession: false },
});

const TITLE = "조합 소식지 제21호 (2026.3.23 발행)";
const SOURCE_URL = "https://cleanup.seoul.go.kr/cafe/mainIndx.do?cafeUrl=banghwa5recons";

const CONTENT = `# 방화5재정비촉진구역 주택재건축정비사업조합 소식지 제21호
발행일: 2026.03.23
발행: 방화5재정비촉진구역 주택재건축정비사업조합

---

## 1. 조합장 인사말씀

존경하는 조합원 여러분 안녕하십니까. 방화5재정비촉진구역 주택재건축정비사업조합장 정관성 입니다.

저희 방화5구역은 관리처분계획 인가 이후 본격적인 사업 추진 단계에 진입하였습니다. 철거 개시와 착공을 위한 각종 행정 절차가 진행 중이며, 조합원 여러분들의 재산과 권익을 지키기 위해 최선을 다하고 있습니다.

특히 우리 구역은 지하철 9호선과 인접한 지역이라 철도 관련 협의 사항들도 마무리 단계에 있으며, 2026년 상반기 중 부분철거를 시작으로 본격적인 공사 단계로 이행할 예정입니다.

조합원 여러분의 지속적인 관심과 협조를 부탁드립니다.

---

## 2. 사업 경과 보고 (2025.08 ~ 2026.03)

### 총회 및 회의 개최
- 이사회: 총 8회 개최
- 대의원회: 총 5회 개최

### 주요 행정 절차
- 2026.02.05 방화재정비촉진지구 계획 변경(안) 보완 접수
- 2026.02.24 서울메트로9호선 행위신고 관련 미팅
- 2026.03.19 협력업체 선정 입찰 공고
- 2026.03.26 협력업체 선정 입찰 마감

---

## 3. 향후 사업 추진 일정

| 단계 | 예정 시기 |
|---|---|
| 자진 이주 기간 종료 | 2025.06.23 (완료) |
| 해체(철거)계획서 제출 및 인/허가 | 2026년 상반기 |
| 대안설계 및 통합심의 | 2026년 상반기 |
| 부분철거 개시 | 2026년 상반기 |
| 사업시행계획(변경)인가 총회 | 2026년 하반기 |
| 착공 | 2027년 상반기 |
| 조합원 동·호수 추첨 및 일반분양 | 2027년 하반기 |
| 준공 및 입주 | 2030년 상반기 |

---

## 4. 철거(해체) 심의 및 안전관리

### 해체 대상 건축물
- 해체 신고 대상: 322동
- 해체 허가 대상: 110동
- 합계: 총 432동

### 안전관리 강화 배경
2019년 잠원동 철거 사고, 2021년 광주 학동 붕괴 사고 이후 해체 공사의 안전관리가 대폭 강화되었습니다. 본 사업에서도 다음과 같은 안전대책을 적용합니다.

- 안전펜스 설치 및 유지관리
- 살수장비 상시 가동 (비산먼지 억제)
- 소음·진동 측정 및 관리
- 보행자 안전 강화 (신호수 배치, 안전통로 확보)
- 서울메트로9호선 인접 구간 행위신고 협의 마무리 단계

---

## 5. 2025년 사업비 예산결산 대비표 (요약)

### 전체 규모
- 예산 총계: 약 2,874억 원 (287,446,187,000원)
- 결산 총계: 약 1,164억 원 (116,456,812,970원)
- 미집행 (증감): 약 -1,710억 원

### 주요 집행 항목 (2025년 결산 기준)
- 건축물·토지보상비: 약 663억 원
- 주거이전비 (세입자 보상): 약 62억 원
- 조합원 이주촉진비: 약 34억 원
- 사업비 차입이자: 약 47억 원
- 영업손실보상비: 약 40억 원
- 이주관리용역비: 약 14억 원
- 명도소송비: 약 36억 원
- 철거 준비 (해체계획서·석면): 약 3.6억 원

---

## 6. 2025년 재무제표 요약

### 재무상태표 (2025.12.31 기준)
- 자산 총계: 8,538억 원 (전기 6,628억)
- 부채 총계: 2,358억 원 (전기 446억)
- 자본 총계: 6,179억 원 (전기 6,182억)

### 주요 자산 구성
- 보통예금 (우리은행): 768.6억 원
- 이주비대여금: 71.4억 원
- 건설용지 (종전가액): 6,197억 원
- 미완성공사 (분양): 549억 원
- 건설용지 (당기 매입): 945억 원

### 주요 부채 구성
- 금융기관 차입금: 2,356억 원 (우리은행 등)
- 조합원 공과예수금: 2.4억 원

### 운영계산서
- 수익 총계: 1,563만 원 (이자·잡수익)
- 비용 총계: 2억 7,360만 원 (조합 운영비)
- 당기 운영차액: -2억 5,800만 원

조합은 본래 사업체가 아니므로 운영비는 적자가 정상이며, 최종적으로 분양매출에서 회수됩니다.

---

## 7. 2025년 주요 사업비 집행 내역 (분양원가 명세서)

2025년 당기 총사업비 투입: 273.3억 원 (전기 151.3억)

주요 항목:
- 주거이전비 (세입자 보상): 61.8억 원
- 금융기관 차입금 이자: 47.4억 원
- 영업손실보상비: 40.1억 원
- 조합원 이사비: 33.6억 원
- 명도소송비: 25.2억 원
- 이주관리용역비: 13.8억 원
- 지장물 이설비 (상수도·전기·도시가스): 12억 원
- 건축설계용역비: 9.2억 원
- 감정평가수수료: 6.9억 원
- 범죄예방용역비: 6.1억 원

---

## 8. 2025년 세부 사업비 명세

### 이주 관리
- 이주관리용역비: 13.8억 원 (참마루건설, 제이앤제이컨설팅)

### 철거 준비
- 석면해체용역: 1.5억 원 (현진엔지니어링)
- 해체계획서 작성: 2.1억 원
- 지장물 이설: 12억 원 (상수도·전기·도시가스)

### 소송 관련
- 명도소송비: 약 35.6억 원 (법무법인 센트로·금성·바이보)
- 매도청구소송비: 5천만 원

### 감정평가 및 세무
- 재건축부담금 산정: 1.05억 원
- 법인세 신고용 현물출자자산 감정: 약 5.25억 원
- 관리처분계획 타당성검증: 7.9백만 원

### 자금수지
- 기초 현금: 69.9억 원
- 기말 현금: 768.7억 원
- 증감: +698.7억 원 (은행 차입금 유입)

---

## 9. 조합 공식 연락처

- 조합명: 방화5재정비촉진구역 주택재건축정비사업조합
- 조합장: 정관성
- 주소: 서울특별시 강서구 초원로 72, 3층 조합사무실
- 전화: 02-2664-2700
- 팩스: 02-2664-2706
- 공식 사이트: https://cleanup.seoul.go.kr/cafe/mainIndx.do?cafeUrl=banghwa5recons

---

## 핵심 요약 (한 줄)
2025년은 "본격 이주·철거 준비 원년"으로, 차입금 2,356억으로 자금을 확보해 이주·보상·소송에 약 160억 원을 집행했으며, 2026년 상반기 부분철거 개시를 위한 재무·행정 준비를 마쳤습니다.
`;

function chunkText(text, targetSize = 500) {
  const paragraphs = text.split(/\n{2,}/);
  const chunks = [];
  let buffer = "";
  for (const p of paragraphs) {
    if ((buffer + "\n\n" + p).length > targetSize && buffer) {
      chunks.push(buffer.trim());
      buffer = p;
    } else {
      buffer = buffer ? `${buffer}\n\n${p}` : p;
    }
  }
  if (buffer.trim()) chunks.push(buffer.trim());
  return chunks.filter((c) => c.length > 0);
}

async function main() {
  const { data: existing } = await supabase
    .from("rag_documents")
    .select("id, title")
    .eq("title", TITLE);
  if (existing && existing.length > 0) {
    console.log(`[skip] 이미 등록된 문서: ${TITLE} (id=${existing[0].id})`);
    console.log("기존 문서 삭제 후 재등록하려면 Supabase에서 수동 삭제하세요.");
    return;
  }

  const { data: admin } = await supabase.from("admins").select("id").limit(1).maybeSingle();
  const created_by = admin?.id ?? null;

  const { data: doc, error: docErr } = await supabase
    .from("rag_documents")
    .insert({
      title: TITLE,
      source_url: SOURCE_URL,
      content: CONTENT,
      created_by,
    })
    .select()
    .single();
  if (docErr) throw docErr;
  console.log(`[ok] rag_documents 삽입 완료 (id=${doc.id})`);

  const chunks = chunkText(CONTENT);
  const { error: chErr } = await supabase.from("rag_chunks").insert(
    chunks.map((c, idx) => ({
      document_id: doc.id,
      chunk_index: idx,
      content: c,
    }))
  );
  if (chErr) throw chErr;
  console.log(`[ok] rag_chunks ${chunks.length}개 삽입 완료`);
}

main().catch((e) => {
  console.error("ERR:", e);
  process.exit(1);
});
