# ErrorSolver

코딩 초보자를 위한 AI 기반 에러 분석 도구입니다.

## 프로젝트 개요

에러 메시지를 붙여넣으면 AI가 초보자도 이해할 수 있는 쉬운 설명과 단계별 해결 방법을 제공합니다.

### 주요 기능

- 🤖 **AI 기반 에러 분석** - Perplexity AI (sonar-pro)를 사용한 실시간 에러 분석
- 📝 **초보자 친화적 설명** - 전문용어 없이 일상 언어로 에러를 설명
- ✅ **단계별 해결 가이드** - 복사-붙여넣기만 하면 되는 간단한 해결 방법
- 🔍 **유사 사례 검색** - 로컬 패턴 매칭 및 AI 기반 유사 에러 검색
- 💡 **용어 사전** - 초보자를 위한 개발 용어 툴팁

## 기술 스택

- **Frontend**: React 18, TypeScript
- **Build Tool**: Vite 5
- **Styling**: Tailwind CSS, shadcn/ui
- **AI**: OpenAI API (MindLogic AI)
- **Routing**: React Router v6

## 설치 및 실행

```bash
# 의존성 설치
npm install

# 환경변수 설정
# 로컬 개발용 (.env):
# VITE_OPENAI_API_KEY=your_api_key_here
#
# Vercel 배포용 (Environment Variables):
# MINDLOGIC_API_KEY=your_api_key_here
# 또는 OPENAI_API_KEY=your_api_key_here

# 개발 서버 실행 (localhost:8080)
npm run dev

# 프로덕션 빌드
npm run build
```

## 프로젝트 구조

```
src/
├── components/
│   ├── Navigation.tsx       # 네비게이션 바
│   └── ui/                  # UI 컴포넌트 (button, card, toast 등)
├── pages/
│   ├── Home.tsx             # 랜딩 페이지
│   └── ErrorAnalyzer.tsx    # 에러 분석 페이지
├── lib/
│   ├── ai.ts                # AI API 유틸리티
│   └── utils.ts             # 공통 유틸리티 함수
├── data/
│   └── mockData.ts          # 에러 패턴 DB, 용어 사전
├── services/
│   └── api.ts               # API 레이어 (향후 확장용)
└── hooks/
    └── use-toast.ts         # Toast 알림 훅
```

## 에러 분석 프로세스

1. **로컬 패턴 매칭**: 먼저 `mockData.ts`의 에러 패턴 DB에서 검색
2. **AI 분석**: 로컬에 없으면 AI가 실시간 분석
3. **결과 제공**:
   - 에러 설명 (초보자 친화적)
   - 발생 원인
   - 단계별 해결 방법 (코드 예시 포함)
   - 유사 사례 추천

## 라이선스

MIT License
