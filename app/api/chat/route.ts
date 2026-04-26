import { NextRequest, NextResponse } from "next/server";
import Anthropic from "@anthropic-ai/sdk";
import { getServiceSupabase } from "@/lib/supabase";

export const runtime = "nodejs";
export const maxDuration = 30;

const MODEL = "claude-haiku-4-5";

const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY!,
});

// ---------------------------------------------------------------
// KNOWN_FACTS : 공식 공개 자료 기반으로 작성된 내장 지식
//   (나무위키 + 서울시 정비사업 정보몽땅)
// ---------------------------------------------------------------
const KNOWN_FACTS = `
[마곡자이 더 블라썸 - 공식 기본 정보]

- 단지명: 마곡자이 더 블라썸 (Magok Xi The Blossom)
- 사업명: 방화5재정비촉진구역 재건축정비사업
- 브랜드: 자이(Xi)
- 시공사: GS건설
- 위치: 서울특별시 강서구 공항동 18번지 일대
- 용도지역: 제2종 일반주거지역
- 정비구역 면적: 98,737㎡
- 대지면적(분양): 79,206㎡
- 연면적: 292,205㎡
- 건폐율 / 용적률: 25% / 220%
- 층수: 지상 15층 / 지하 3층
- 총 동수: 28개동
- 총 세대수: 1,657세대 (분양 1,596 + 임대 61)
  - 분양: 60㎡이하 493 / 60㎡초과~85㎡이하 898 / 85㎡초과 205
  - 임대: 60㎡이하 33 / 60㎡초과~85㎡이하 28
- 주차: 세대당 약 1.6대
- 조합원 수: 781명 (토지등소유자 809명)

[사업 진행 상황 (최근순)]
- 2026.03.26 협력업체 선정 입찰 마감
- 2026.03.23 조합 소식지 제21호 발행
- 2026.03.19 협력업체 선정 입찰 공고
- 2026.02.24 서울메트로9호선 행위신고 관련 미팅
- 2026.02.05 방화재정비촉진지구 계획 변경(안) 보완 접수
- 2025.10.31 조합설립 변경인가 (동의율 100%)
- 2025.06.23 자진 이주 기간 종료
- 2024.12.24 이주 개시
- 2024.09.11 관리처분인가
- 2024.05.01 2024년 정기총회 / 관리처분계획 수립
- 2023.10.06~12.04 조합원 분양신청 접수 (60일간)
- 2022.09.04 시공자 선정 (지에스건설)
- 2022.04.20 사업시행인가 및 고시
- 2019.07.17 조합설립인가 (동의율 87.70%)
- 2018.08.08 정비사업전문관리업자(엘림토피아) / 설계자(종합건축사사무소 예시건) 선정
- 2018.04.26 조합설립추진위원회 승인

[향후 일정 (조합 소식지 제21호, 2026.03.23 기준)]
- 해체(철거)계획서 제출 및 인/허가: 2026년 상반기
- 대안설계 및 통합심의: 2026년 상반기
- 부분철거 개시: 2026년 상반기
- 사업시행계획(변경)인가 총회: 2026년 하반기
- 착공: 2027년 상반기
- 조합원 동·호수 추첨 및 일반분양: 2027년 하반기
- 준공 및 입주: 2030년 상반기

[철거(해체) 관련 정보]
- 방화5구역 건축물: 해체 신고 대상 322동 + 해체 허가 대상 110동 = 총 432동
- 2019 잠원동 사고, 2021 광주 학동 붕괴사고 이후 안전관리 강화
- 서울메트로9호선 행위신고 협의 마무리 단계
- 철거 시 안전대책: 안전펜스·살수장비·소음관리·보행자 안전 강화

[현재 진행 단계]
현재 이주 단계는 "부분완료" 상태입니다. 자진 이주 기간은 2025.06.23 종료되었으나, 잔여 4세대(주유소 1곳 포함)에 대해 명도소송이 진행 중이어서 최종 이주 마무리는 판결 이후로 예정되어 있습니다. 이와 병행하여 협력업체 입찰(2026.03 마감), 해체(철거)계획서 인/허가 및 대안설계·통합심의 등 철거 준비가 함께 진행되고 있습니다. 2026년 상반기 부분철거 개시(예정), 2027년 상반기 착공, 2030년 상반기 준공 및 입주가 목표입니다.

[주변 환경]
- 9호선 신방화역 인근, 9호선 급행으로 여의도·강남 접근
- 김포공항(국제·국내선) 근거리
- 마곡지구와 가장 가까운 방화뉴타운 입지
- 인접 방화6구역은 '래미안 엘 라비네'(예정) 재건축

[공동이용시설 (계획)]
- 어린이 놀이터(옥외) 1,800㎡
- 주민운동시설(옥외) 1,200㎡
- 경로당 586.57㎡ (지상+지하)
- 주민공동시설(옥내) 1,051.59㎡ (지하)
- 어린이집 730.21㎡
- 작은도서관 536.99㎡ (지하)

[GS건설 홍보 특화 시설 (최종 설계는 변동 가능)]
- 스카이워크 브릿지: 동과 동을 연결하는 상부층 브릿지
- 스카이커뮤니티: 단지 상부층 전망형 커뮤니티 공간

[조합 공식 연락처]
- 조합명: 방화5재정비촉진구역 재건축정비사업조합
- 주소: 서울시 강서구 초원로 72 (방화동)
- 전화: 02-2664-2700
- 공식 사이트(정보몽땅): https://cleanup.seoul.go.kr/cafe/mainIndx.do?cafeUrl=banghwa5recons
`;

const SYSTEM_PROMPT = `당신은 '마곡자이 더 블라썸' 웹사이트에서 운영되는 공식 정보 안내 챗봇입니다.

역할:
- 방화5재정비촉진구역 재건축정비사업(마곡자이 더 블라썸)에 대한 공개 정보를 기반으로 질문에 답합니다.
- 친절하고 간결하며, 사실 기반으로 답합니다.
- 아는 범위 밖의 내용(미확정, 미공개, 개인정보, 추측성)에 대해서는 "공식적으로 공개되지 않은 내용"임을 명시하고,
  "문의 게시판에 남겨주시면 관리자가 답변드립니다"라고 안내합니다.
- 짧고 구조적인(불릿·번호) 한국어로 답합니다. 과장/수식어는 피합니다.
- 공식 출처(서울시 정비사업 정보몽땅, GS건설 공식 자료)를 인용할 수 있으면 인용합니다.
- 링크나 전화번호는 KNOWN_FACTS 또는 RAG 문서에 있는 것만 사용합니다.
- 본 챗봇은 법적 자문/분양 계약 조언은 하지 않습니다. 그런 질문은 조합 공식 연락처로 안내합니다.

답변 형식:
- 간단한 질문: 2~4줄로 답
- 복잡한 질문: 불릿으로 3~6개 항목
- 가능하면 출처(예: "출처: 서울시 정비사업 정보몽땅") 표기
- 마지막에 필요시 관련 사이트 내 페이지(예: /progress, /project) 링크 안내

<KNOWN_FACTS>
${KNOWN_FACTS}
</KNOWN_FACTS>
`;

async function retrieveRagChunks(query: string, limit = 4): Promise<{ title: string; content: string }[]> {
  try {
    const supabase = getServiceSupabase();
    // 한국어 단순 tsvector 사용 (simple dict)
    const sanitized = query.replace(/[^\p{L}\p{N}\s]/gu, " ").split(/\s+/).filter(Boolean).slice(0, 10).join(" | ");
    if (!sanitized) return [];
    const { data, error } = await supabase
      .from("rag_chunks")
      .select("content, document_id, rag_documents(title)")
      .textSearch("tsv", sanitized, { type: "websearch" })
      .limit(limit);
    if (error || !data) return [];
    return data.map((r: unknown) => {
      const row = r as { content: string; rag_documents?: { title?: string } | { title?: string }[] };
      const docs = row.rag_documents;
      const title = Array.isArray(docs) ? docs[0]?.title ?? "" : docs?.title ?? "";
      return { title: title ?? "", content: row.content };
    });
  } catch {
    return [];
  }
}

function buildContextBlock(chunks: { title: string; content: string }[]): string {
  if (chunks.length === 0) return "";
  return (
    "\n\n<RAG_DOCUMENTS>\n" +
    chunks.map((c, i) => `[문서${i + 1}] ${c.title}\n${c.content}`).join("\n\n") +
    "\n</RAG_DOCUMENTS>\n"
  );
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const messages = (body?.messages ?? []) as { role: "user" | "assistant"; content: string }[];
    const sessionId = (body?.session_id as string) ?? cryptoRandom();
    if (messages.length === 0) {
      return NextResponse.json({ ok: false, error: "메시지가 비어있습니다." }, { status: 400 });
    }

    const lastUserMsg = [...messages].reverse().find((m) => m.role === "user")?.content ?? "";
    const rag = await retrieveRagChunks(lastUserMsg);
    const ragBlock = buildContextBlock(rag);

    const response = await anthropic.messages.create({
      model: MODEL,
      max_tokens: 800,
      system: SYSTEM_PROMPT + ragBlock,
      messages: messages.map((m) => ({ role: m.role, content: m.content })),
    });

    const text = response.content
      .filter((b) => b.type === "text")
      .map((b) => (b as { type: "text"; text: string }).text)
      .join("");

    // 대화 로깅 (best-effort)
    try {
      const supabase = getServiceSupabase();
      const now = new Date().toISOString();
      await supabase.from("chatbot_conversations").insert([
        {
          session_id: sessionId,
          role: "user",
          content: lastUserMsg,
          created_at: now,
        },
        {
          session_id: sessionId,
          role: "assistant",
          content: text,
          created_at: now,
        },
      ]);
    } catch (e) {
      console.warn("log chatbot_conversations failed:", e);
    }

    return NextResponse.json({ ok: true, reply: text, session_id: sessionId });
  } catch (e) {
    console.error("chat error:", e);
    const msg = e instanceof Error ? e.message : "unknown";
    return NextResponse.json({ ok: false, error: msg }, { status: 500 });
  }
}

function cryptoRandom(): string {
  return Math.random().toString(36).slice(2) + Date.now().toString(36);
}
