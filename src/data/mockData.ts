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
    problem: "Error: error:0308010C:digital envelope 조그routines::unsupported",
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
  },
  {
    id: "python-index-error",
    patterns: ["IndexError:", "list index out of range"],
    keywords: ["python", "list", "index", "배열", "인덱스"],
    category: "Python 에러",
    difficulty: "초급",
    explanation: "리스트(배열)에서 존재하지 않는 위치의 값을 가져오려고 할 때 나는 에러예요. 예를 들어 크기가 3인 리스트에서 4번째 값을 가져오려고 하면 이 에러가 나요.",
    cause: "리스트의 길이보다 큰 인덱스 번호를 사용했거나, 빈 리스트에서 값을 가져오려고 했을 때 발생해요. Python은 0부터 시작하는 점도 주의해야 해요!",
    steps: [
      {
        title: "리스트 길이 확인하기",
        description: "먼저 리스트에 몇 개의 항목이 있는지 확인하세요.",
        code: "my_list = [1, 2, 3]\nprint(len(my_list))  # 3이 출력됨\nprint(my_list[3])    # IndexError! (0,1,2만 존재)",
        warning: "Python은 0부터 시작해요! 길이가 3이면 0, 1, 2번 인덱스만 사용 가능해요."
      },
      {
        title: "인덱스 범위 체크하기",
        description: "값을 가져오기 전에 인덱스가 유효한지 확인하세요.",
        code: "my_list = [1, 2, 3]\nindex = 5\n\nif index < len(my_list):\n    print(my_list[index])\nelse:\n    print(\"인덱스가 범위를 벗어났어요!\")"
      },
      {
        title: "for 문으로 안전하게 순회하기",
        description: "for 문을 사용하면 인덱스 에러 없이 안전하게 순회할 수 있어요.",
        code: "# 안전한 방법 1: 값만 순회\nfor item in my_list:\n    print(item)\n\n# 안전한 방법 2: 인덱스와 값 함께\nfor i, item in enumerate(my_list):\n    print(f\"인덱스 {i}: {item}\")"
      }
    ]
  }
];

// 초보자용 용어 사전
export const glossary: Record<string, string> = {
  // Python 기초 용어
  "리스트": "여러 개의 값을 순서대로 담을 수 있는 상자예요. 예: [1, 2, 3]. 다른 언어에서는 배열이라고도 불러요.",
  "인덱스": "리스트에서 각 항목의 위치 번호예요. Python은 0부터 시작해요! 첫 번째 항목은 0번이에요.",
  "변수": "값을 저장하는 이름표예요. x = 5 라고 쓰면 x라는 이름표에 5를 저장하는 거예요.",
  "들여쓰기": "코드 앞에 스페이스나 탭을 넣는 거예요. Python은 들여쓰기로 코드 블록을 구분해요. 4칸 스페이스를 사용하는 게 표준이에요.",
  "함수": "특정 작업을 수행하는 코드 덩어리예요. print()나 len() 같은 것들이에요. 직접 만들 수도 있어요!",
  "for 문": "같은 작업을 여러 번 반복할 때 사용해요. 예: 리스트의 모든 항목을 하나씩 출력하기.",
  "print": "화면에 글자나 값을 보여주는 함수예요. print('안녕') 하면 안녕이 출력돼요.",
  "len": "리스트나 문자열의 길이(개수)를 알려주는 함수예요. len([1,2,3])은 3을 반환해요.",
  "range": "숫자 범위를 만들어주는 함수예요. range(5)는 0, 1, 2, 3, 4를 만들어요.",
  "문자열": "글자들의 모음이에요. 따옴표로 감싸서 'hello'나 \"world\" 처럼 써요.",

  // 공통 개발 용어
  "터미널": "명령어를 입력해서 컴퓨터와 대화하는 창이에요. Windows에서는 CMD나 PowerShell, Mac에서는 Terminal이라고 불러요.",
  "에러": "프로그램이 실행되다가 문제가 생기면 나타나는 빨간색 메시지예요. 무엇이 잘못됐는지 알려줘요.",
  "실행": "작성한 코드를 컴퓨터가 읽고 동작시키는 거예요. Python은 'python 파일이름.py'로 실행해요.",
  "VS Code": "Visual Studio Code의 줄임말. 코드를 작성하는 프로그램(에디터)이에요. 무료로 쓸 수 있어요.",

  // 웹 개발 관련 (나중에 확장용)
  "npm": "Node Package Manager의 약자. JavaScript 라이브러리(도구)를 다운로드하고 관리하는 프로그램이에요.",
  "package.json": "프로젝트에 필요한 라이브러리 목록과 설정이 담긴 파일이에요.",
  "포트": "프로그램이 네트워크에서 사용하는 '문' 같은 거예요. 포트 번호로 어떤 프로그램인지 구분해요.",
};
