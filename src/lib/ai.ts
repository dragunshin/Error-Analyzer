// MindLogic AI API 유틸리티

const API_KEY = import.meta.env.VITE_OPENAI_API_KEY;
const BASE_URL = "/api/ai";

interface ChatMessage {
  role: "system" | "user" | "assistant";
  content: string;
}

async function callAI(
  messages: ChatMessage[],
  model: string = "gpt-5.2",
  maxTokens: number = 2000
): Promise<string> {
  try {
    const headers: Record<string, string> = {
      "Content-Type": "application/json"
    };

    if (API_KEY) {
      headers["Authorization"] = `Bearer ${API_KEY}`;
    }

    const response = await fetch(BASE_URL, {
      method: "POST",
      headers,
      body: JSON.stringify({
        model,
        messages,
        max_completion_tokens: maxTokens
      })
    });

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`AI API 에러 (${response.status}): ${errorText}`);
    }

    const data = await response.json();
    return data.choices[0]?.message?.content || "";
  } catch (error) {
    console.error("AI API 호출 에러:", error);
    throw error;
  }
}

function extractJson(text: string): string {
  const cleaned = text
    .trim()
    .replace(/^```json\s*/i, "")
    .replace(/^```\s*/i, "")
    .replace(/```\s*$/i, "");

  const firstBrace = cleaned.indexOf("{");
  const lastBrace = cleaned.lastIndexOf("}");
  if (firstBrace !== -1 && lastBrace !== -1 && lastBrace > firstBrace) {
    return cleaned.slice(firstBrace, lastBrace + 1);
  }

  return cleaned;
}

// 에러 메시지를 초보자가 이해하기 쉽게 설명
export async function explainError(errorMessage: string): Promise<{
  explanation: string;
  cause: string;
  category: string;
  difficulty: string;
}> {
  const systemPrompt = `당신은 코딩 초보자를 위한 친절한 선생님입니다.
에러 메시지를 받으면 다음 형식으로 JSON을 반환하세요:

{
  "explanation": "에러를 초등학생도 이해할 수 있게 일상 언어로 설명 (전문용어 금지, 비유 사용)",
  "cause": "왜 이 에러가 발생했는지 원인 설명",
  "category": "에러 카테고리 (환경변수, 패키지 설치, 서버 실행, 문법 에러 등)",
  "difficulty": "초급 또는 중급 또는 고급"
}

예시:
- "npm은 앱스토어 같은 거예요"
- "포트는 프로그램이 사용하는 문 같은 거예요"
- "import는 다른 파일의 코드를 가져오는 거예요"

반드시 유효한 JSON만 반환하세요.`;

  const userPrompt = `이 에러를 설명해주세요:\n\n${errorMessage}`;

  const response = await callAI([
    { role: "system", content: systemPrompt },
    { role: "user", content: userPrompt }
  ]);

  try {
    return JSON.parse(extractJson(response));
  } catch (e) {
    // JSON 파싱 실패 시 기본값 반환
    return {
      explanation: response,
      cause: "AI가 원인을 분석 중입니다.",
      category: "기타",
      difficulty: "초급"
    };
  }
}

// 에러 해결 단계 생성
export async function generateSolutionSteps(
  errorMessage: string,
  errorContext?: string
): Promise<Array<{
  title: string;
  description: string;
  code?: string;
  warning?: string;
}>> {
  const systemPrompt = `당신은 코딩 초보자를 위한 멘토입니다.
에러를 해결하는 단계별 가이드를 JSON 형식으로 반환하세요.

형식:
{
  "steps": [
    {
      "title": "단계 제목 (동사로 시작, 15자 이내)",
      "description": "초보자가 정확히 뭘 해야 하는지 설명 (클릭 위치, 파일 위치 포함)",
      "code": "실행할 코드 (있으면 포함, 없으면 생략)",
      "warning": "주의사항 (있으면 포함, 없으면 생략)"
    }
  ]
}

예시:
- "VS Code 왼쪽 파일 목록에서..."
- "터미널에서 Ctrl+C 눌러서..."
- "package.json 파일을 열어서..." (어디 있는지 설명)

반드시 유효한 JSON만 반환하세요.`;

  const userPrompt = `이 에러의 해결 단계를 알려주세요:\n\n${errorMessage}\n\n${errorContext ? `추가 정보: ${errorContext}` : ""}`;

  const response = await callAI([
    { role: "system", content: systemPrompt },
    { role: "user", content: userPrompt }
  ], "gpt-5.2", 2000);

  try {
    const parsed = JSON.parse(extractJson(response));
    return parsed.steps || [];
  } catch (e) {
    console.error("JSON 파싱 실패:", response);
    // 파싱 실패 시 기본 단계 반환
    return [
      {
        title: "에러 분석 중",
        description: "AI가 해결 방법을 생성하지 못했습니다. 에러 메시지를 다시 확인해주세요.",
        warning: "문제가 계속되면 전체 가이드 목록에서 관련 사례를 찾아보세요."
      }
    ];
  }
}

// RAG: 유사한 에러 검색 (임베딩 기반)
export async function findSimilarErrors(
  errorMessage: string,
  allGuides: any[]
): Promise<any[]> {
  // 간단한 키워드 매칭으로 구현
  // 나중에 임베딩 기반으로 업그레이드 가능

  const keywords = errorMessage
    .toLowerCase()
    .match(/\b\w+\b/g) || [];

  const scored = allGuides.map(guide => {
    let score = 0;
    const searchText = `${guide.title} ${guide.problem} ${guide.tags.join(" ")}`.toLowerCase();

    keywords.forEach(keyword => {
      if (searchText.includes(keyword)) {
        score++;
      }
    });

    return { guide, score };
  });

  return scored
    .filter(item => item.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 5)
    .map(item => item.guide);
}

// 에러 패턴 자동 학습 (나중에 구현)
export async function learnFromError(
  errorMessage: string,
  solution: string,
  wasHelpful: boolean
) {

  console.log("학습 데이터:", { errorMessage, solution, wasHelpful });
}
