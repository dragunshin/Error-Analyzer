// 간단한 가이드 데이터 (유사 사례 검색용)
export const mockGuides = [
  {
    id: "1",
    title: "Vite 환경변수 에러 (process is not defined)",
    description: "브라우저에서 process.env를 사용할 때 발생하는 에러",
    problem: "Uncaught ReferenceError: process is not defined",
    tags: ["React", "Vite", "환경변수"],
    verified: true,
  },
  {
    id: "2",
    title: "Node.js 18 OpenSSL 에러",
    description: "Node.js 18과 구버전 Webpack의 호환성 문제",
    problem: "Error: error:0308010C:digital envelope routines::unsupported",
    tags: ["Node.js", "Webpack"],
    verified: true,
  },
  {
    id: "3",
    title: "Python collections.Iterable deprecated",
    description: "Python 3.10에서 collections.Iterable이 제거됨",
    problem: "AttributeError: module 'collections' has no attribute 'Iterable'",
    tags: ["Python", "import"],
    verified: false,
  },
  {
    id: "4",
    title: "Vite __dirname is not defined",
    description: "ES 모듈에서 __dirname 사용 시 발생하는 에러",
    problem: "ReferenceError: __dirname is not defined in ES module scope",
    tags: ["Vite", "ESM", "Node.js"],
    verified: true,
  },
  {
    id: "5",
    title: "React 18 ReactDOM.render deprecated",
    description: "React 18에서 ReactDOM.render가 더 이상 지원되지 않음",
    problem: "Warning: ReactDOM.render is no longer supported in React 18",
    tags: ["React", "React18"],
    verified: true,
  },
  {
    id: "6",
    title: "npm peer dependency 충돌",
    description: "패키지 간 버전 호환성 문제",
    problem: "npm ERR! Could not resolve dependency: peer react",
    tags: ["npm", "dependency"],
    verified: false,
  }
];

// 에러 패턴 데이터베이스
export interface ErrorPattern {
  id: string;
  patterns: string[];
  keywords: string[];
  category: string;
  difficulty: string;
  explanation: string;
  cause: string;
  steps: Array<{
    title: string;
    description: string;
    code?: string;
    warning?: string;
  }>;
}

export const errorPatterns: ErrorPattern[] = [
  {
    id: "process-not-defined",
    patterns: ["process is not defined", "ReferenceError: process"],
    keywords: ["process", "vite", "환경변수", "import.meta.env"],
    category: "환경변수",
    difficulty: "초급",
    explanation: '"process"는 Node.js에서 환경을 다루는 도구예요. 브라우저(크롬, 사파리 등)에서는 이걸 쓸 수 없어서 에러가 나요.',
    cause: "Vite나 최신 빌드 도구는 브라우저에서 실행되는 코드를 만들어요. 브라우저는 Node.js가 아니라서 process.env를 이해하지 못해요.",
    steps: [
      {
        title: "프로젝트 폴더에서 .env 파일 찾기",
        description: "VS Code 왼쪽 파일 목록에서 .env 파일을 찾아보세요. 없으면 새로 만들어야 해요.",
        code: "# .env 파일 예시\nVITE_API_KEY=your_api_key_here\nVITE_APP_TITLE=My App"
      },
      {
        title: "환경변수 이름을 VITE_로 시작하도록 변경",
        description: "REACT_APP_ 대신 VITE_ 로 시작해야 Vite가 인식해요.",
        code: "// 이전 (CRA)\nconst apiKey = process.env.REACT_APP_API_KEY;\n\n// 변경 후 (Vite)\nconst apiKey = import.meta.env.VITE_API_KEY;",
        warning: "VITE_가 아니라 VITE (언더스코어 포함)예요. 철자 주의!"
      },
      {
        title: "개발 서버 재시작",
        description: "터미널에서 Ctrl+C 눌러서 서버 종료 후 다시 npm run dev 실행",
        code: "npm run dev"
      }
    ]
  },
  {
    id: "module-not-found",
    patterns: ["Cannot find module", "Module not found", "Error: Cannot resolve"],
    keywords: ["module", "npm", "install", "package"],
    category: "패키지 설치",
    difficulty: "초급",
    explanation: "필요한 라이브러리(도구)가 설치되지 않았거나, 이름을 잘못 입력했을 때 나타나요.",
    cause: "npm install을 안 했거나, package.json에 없는 패키지를 import 하려고 할 때 발생해요.",
    steps: [
      {
        title: "에러 메시지에서 패키지 이름 확인",
        description: "에러 메시지에 나온 'Cannot find module \"react-router-dom\"' 같은 부분에서 패키지 이름을 찾으세요.",
      },
      {
        title: "터미널에서 패키지 설치",
        description: "npm install 명령어 뒤에 패키지 이름을 입력하고 Enter",
        code: "npm install react-router-dom",
        warning: "철자를 정확히 입력하세요! 대소문자도 구분돼요."
      },
      {
        title: "설치 완료 확인",
        description: "터미널에 'added 1 package' 같은 메시지가 나오면 성공이에요.",
      }
    ]
  },
  {
    id: "port-in-use",
    patterns: ["EADDRINUSE", "port already in use", "address already in use"],
    keywords: ["port", "3000", "5173", "8080"],
    category: "서버 실행",
    difficulty: "초급",
    explanation: "같은 포트 번호를 두 개의 프로그램이 동시에 쓰려고 해서 충돌이 나요. 포트는 프로그램이 사용하는 '문' 같은 거예요.",
    cause: "이미 개발 서버가 실행 중이거나, 다른 프로그램이 같은 포트를 사용하고 있어요.",
    steps: [
      {
        title: "실행 중인 서버 찾기",
        description: "터미널을 확인해서 이미 'npm run dev'나 'npm start'가 실행 중인지 보세요.",
      },
      {
        title: "기존 서버 종료하기",
        description: "터미널에서 Ctrl+C (맥에서는 Command+C)를 눌러서 서버를 종료하세요.",
        warning: "여러 터미널 창이 열려있다면 모두 확인하세요!"
      },
      {
        title: "다시 서버 시작",
        description: "이제 다시 npm run dev 명령어를 실행하세요.",
        code: "npm run dev"
      }
    ]
  },
  {
    id: "npm-peer-dependency",
    patterns: ["npm ERR! peer", "ERESOLVE", "conflicting peer dependency"],
    keywords: ["npm", "peer", "dependency", "version"],
    category: "패키지 호환성",
    difficulty: "중급",
    explanation: "설치하려는 패키지가 요구하는 다른 패키지의 버전이 현재 설치된 버전과 맞지 않아요.",
    cause: "npm 7 이상 버전에서는 패키지 간의 버전 호환성을 엄격하게 확인해요.",
    steps: [
      {
        title: "legacy 모드로 설치 시도",
        description: "일단 경고를 무시하고 설치해보세요. 대부분의 경우 잘 작동해요.",
        code: "npm install --legacy-peer-deps",
      },
      {
        title: "안 되면 node_modules 삭제 후 재설치",
        description: "기존 패키지를 모두 지우고 처음부터 다시 설치해요.",
        code: "rm -rf node_modules package-lock.json\nnpm install --legacy-peer-deps",
        warning: "시간이 좀 걸릴 수 있어요 (1~5분)"
      }
    ]
  }
];

// 초보자용 용어 사전
export const glossary: Record<string, string> = {
  "npm": "Node Package Manager의 약자. JavaScript 라이브러리(도구)를 다운로드하고 관리하는 프로그램이에요. 앱스토어 같은 거라고 생각하면 돼요.",
  "Node.js": "브라우저 밖에서도 JavaScript를 실행할 수 있게 해주는 프로그램이에요. 서버나 개발 도구를 만들 때 사용해요.",
  "package.json": "프로젝트에 필요한 라이브러리 목록과 설정이 담긴 파일이에요. 레시피 같은 거예요.",
  "dependencies": "프로젝트가 작동하는데 꼭 필요한 라이브러리들의 목록이에요. 재료 목록이라고 생각하면 돼요.",
  "환경변수": "API 키나 데이터베이스 주소처럼 코드에 직접 쓰면 안 되는 비밀 정보를 저장하는 곳이에요.",
  "터미널": "명령어를 입력해서 컴퓨터와 대화하는 창이에요. Windows에서는 CMD나 PowerShell, Mac에서는 Terminal이라고 불러요.",
  "import": "다른 파일이나 라이브러리의 코드를 가져와서 사용하는 명령어예요.",
  "localhost": "내 컴퓨터를 가리키는 주소예요. 개발 중일 때는 localhost:3000 같은 주소로 접속해요.",
  "포트": "프로그램이 네트워크에서 사용하는 '문' 같은 거예요. 포트 번호로 어떤 프로그램인지 구분해요.",
  "빌드": "작성한 코드를 실제로 배포할 수 있는 형태로 변환하는 과정이에요. 요리로 치면 재료를 손질하는 것과 비슷해요.",
};
