import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Alert, AlertDescription } from "@/components/ui/alert";
import {
  Search,
  Lightbulb,
  CheckCircle2,
  AlertCircle,
  HelpCircle,
  Copy,
  Check,
  Loader2,
  ThumbsUp,
  ThumbsDown
} from "lucide-react";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { mockGuides, errorPatterns, glossary } from "@/data/mockData";
import { explainError, generateSolutionSteps, findSimilarErrors } from "@/lib/ai";

const ErrorAnalyzer = () => {
  const navigate = useNavigate();
  const [errorMessage, setErrorMessage] = useState("");
  const [analyzedError, setAnalyzedError] = useState<any>(null);
  const [similarCases, setSimilarCases] = useState<typeof mockGuides>([]);
  const [copiedSteps, setCopiedSteps] = useState<Set<number>>(new Set());
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [aiSteps, setAiSteps] = useState<any[]>([]);
  const [feedback, setFeedback] = useState<"helpful" | "not-helpful" | null>(null);

  // 샘플 에러 예시들 (파이썬 초보자용)
  const sampleErrors = [
    {
      label: "IndexError (리스트)",
      message: "IndexError: list index out of range\n  File \"main.py\", line 5, in <module>\n    print(my_list[3])"
    },
    {
      label: "NameError (변수)",
      message: "NameError: name 'x' is not defined\n  File \"main.py\", line 10, in <module>\n    print(x)"
    },
    {
      label: "IndentationError (들여쓰기)",
      message: "IndentationError: expected an indented block\n  File \"main.py\", line 7\n    print('hello')\n    ^"
    }
  ];

  // 샘플 에러 입력
  const loadSampleError = (message: string) => {
    setErrorMessage(message);
    setAnalyzedError(null);
    setAiSteps([]);
    setSimilarCases([]);
    setFeedback(null);
  };

  // 피드백 처리
  const handleFeedback = async (isHelpful: boolean) => {
    setFeedback(isHelpful ? "helpful" : "not-helpful");

    console.log("피드백 저장:", {
      errorMessage,
      analyzedError,
      isHelpful,
      timestamp: new Date().toISOString()
    });

    const message = isHelpful
      ? "도움이 됐다니 다행이에요! 🎉"
      : "피드백 감사합니다. 더 나은 답변을 위해 노력할게요.";

    alert(message);
  };

  
  // 에러 분석 (AI 통합)
  const analyzeError = async () => {
    if (!errorMessage.trim()) return;

    setIsAnalyzing(true);
    setAnalyzedError(null);
    setAiSteps([]);
    setSimilarCases([]);

    try {
      // 1. 먼저 로컬 패턴 매칭 시도
      const pattern = errorPatterns.find(p =>
        p.patterns.some(pat => errorMessage.toLowerCase().includes(pat.toLowerCase()))
      );

      if (pattern) {
        // 로컬 패턴 발견
        setAnalyzedError(pattern);
        setAiSteps(pattern.steps);

        // 유사 사례 검색
        const keywords = pattern.keywords;
        const similar = mockGuides.filter(guide =>
          keywords.some(keyword =>
            guide.title.toLowerCase().includes(keyword.toLowerCase()) ||
            guide.tags.some(tag => tag.toLowerCase().includes(keyword.toLowerCase())) ||
            guide.problem.toLowerCase().includes(keyword.toLowerCase())
          )
        ).slice(0, 3);

        setSimilarCases(similar);
      } else {
        // 2. 로컬에 없으면 AI 분석
        console.log("AI 분석 시작...");

        const [explanation, steps, similar] = await Promise.all([
          explainError(errorMessage),
          generateSolutionSteps(errorMessage),
          findSimilarErrors(errorMessage, mockGuides)
        ]);

        setAnalyzedError(explanation);
        setAiSteps(steps);
        setSimilarCases(similar);
      }
    } catch (error) {
      console.error("분석 에러:", error);
      setAnalyzedError({
        explanation: "에러 분석 중 문제가 발생했습니다. 다시 시도해주세요.",
        cause: "AI API 연결 오류일 수 있습니다.",
        category: "시스템 오류",
        difficulty: "알 수 없음"
      });
    } finally {
      setIsAnalyzing(false);
    }
  };

  // 코드 복사 (Feature 3)
  const copyCode = (code: string, index: number) => {
    navigator.clipboard.writeText(code);
    setCopiedSteps(prev => new Set(prev).add(index));
    setTimeout(() => {
      setCopiedSteps(prev => {
        const newSet = new Set(prev);
        newSet.delete(index);
        return newSet;
      });
    }, 2000);
  };

  // 용어 툴팁 컴포넌트 (Feature 4)
  const GlossaryTerm = ({ term, children }: { term: string; children: React.ReactNode }) => {
    const definition = glossary[term];
    if (!definition) return <>{children}</>;

    return (
      <TooltipProvider>
        <Tooltip delayDuration={200}>
          <TooltipTrigger asChild>
            <span className="underline decoration-dotted cursor-help text-primary">
              {children}
            </span>
          </TooltipTrigger>
          <TooltipContent className="max-w-xs">
            <p className="font-semibold mb-1">{term}</p>
            <p className="text-sm">{definition}</p>
          </TooltipContent>
        </Tooltip>
      </TooltipProvider>
    );
  };

  return (
    <div className="min-h-screen" style={{ backgroundColor: '#FEF9ED' }}>
      <div className="container mx-auto px-4 pt-24 pb-8 max-w-5xl">
        {/* 헤더 */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold mb-3" style={{ color: '#5D524B' }}>에러 해결 도우미</h1>
          <p style={{ color: '#5D524B', opacity: 0.7 }}>
            에러 메시지를 붙여넣으면, 초보자도 이해할 수 있게 설명해드려요
          </p>
        </div>

        {/* 초보자 가이드 */}
        <Alert className="mb-6 bg-blue-50 border-blue-200">
          <HelpCircle className="h-4 w-4 text-blue-600" />
          <AlertDescription className="text-sm">
            <strong>처음이신가요?</strong>
            <span className="ml-2">VS Code나 터미널에 빨간색으로 나온 에러 메시지를 복사(Ctrl+C)해서 위 박스에 붙여넣기(Ctrl+V) 하세요!</span>
          </AlertDescription>
        </Alert>

        <div className="grid gap-6 lg:grid-cols-3">
          {/* 메인 영역 */}
          <div className="lg:col-span-2 space-y-6">
            {/* 에러 입력 */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <Search className="h-5 w-5" />
                  에러 메시지를 여기에 붙여넣으세요
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <Textarea
                  placeholder="예: Uncaught ReferenceError: process is not defined&#10;     at main.tsx:5:13"
                  value={errorMessage}
                  onChange={(e) => setErrorMessage(e.target.value)}
                  className="min-h-[120px] font-mono text-sm"
                />

                {/* 샘플 에러 버튼들 */}
                {!errorMessage && (
                  <div className="space-y-2">
                    <p className="text-sm text-muted-foreground">처음이신가요? 샘플 에러로 체험해보세요:</p>
                    <div className="flex flex-wrap gap-2">
                      {sampleErrors.map((sample, index) => (
                        <Button
                          key={index}
                          variant="outline"
                          size="sm"
                          onClick={() => loadSampleError(sample.message)}
                          className="text-xs"
                        >
                          {sample.label}
                        </Button>
                      ))}
                    </div>
                  </div>
                )}

                <Button
                  onClick={analyzeError}
                  className="w-full"
                  size="lg"
                  disabled={!errorMessage.trim() || isAnalyzing}
                >
                  {isAnalyzing ? (
                    <>
                      <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                      AI가 분석 중...
                    </>
                  ) : (
                    <>
                      <Search className="h-4 w-4 mr-2" />
                      분석하기
                    </>
                  )}
                </Button>
              </CardContent>
            </Card>

            {/* 분석 결과 */}
            {analyzedError && (
              <>
                {/* 에러 설명 */}
                <Card className="border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900/50">
                  <CardHeader>
                    <CardTitle className="text-lg flex items-center gap-2">
                      <Lightbulb className="h-5 w-5 text-slate-600 dark:text-slate-400" strokeWidth={2} />
                      이런 에러예요
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <h3 className="font-semibold mb-2">무슨 뜻인가요?</h3>
                      <p className="text-muted-foreground leading-relaxed">
                        {analyzedError.explanation}
                      </p>
                    </div>

                    <div>
                      <h3 className="font-semibold mb-2">왜 발생하나요?</h3>
                      <p className="text-muted-foreground leading-relaxed">
                        {analyzedError.cause}
                      </p>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      <Badge variant="secondary">{analyzedError.category}</Badge>
                      <Badge variant="outline">{analyzedError.difficulty}</Badge>
                    </div>
                  </CardContent>
                </Card>

                {/* 해결 단계 (Feature 3: 체크포인트 시스템) */}
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg flex items-center gap-2">
                      <CheckCircle2 className="h-5 w-5 text-slate-600 dark:text-slate-400" strokeWidth={2} />
                      해결 방법 (단계별로 따라하세요)
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {aiSteps.map((step, index) => (
                      <div key={index} className="border rounded-lg p-4 space-y-3">
                        <div className="flex items-start gap-3">
                          <div className="flex items-center justify-center w-7 h-7 rounded-full bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-200 font-semibold text-sm flex-shrink-0">
                            {index + 1}
                          </div>
                          <div className="flex-1 space-y-2">
                            <h4 className="font-semibold">{step.title}</h4>
                            <p className="text-sm text-muted-foreground">{step.description}</p>

                            {step.code && (
                              <div className="relative">
                                <pre className="bg-muted p-3 rounded text-xs overflow-x-auto">
                                  <code>{step.code}</code>
                                </pre>
                                <Button
                                  variant="ghost"
                                  size="sm"
                                  className="absolute top-2 right-2"
                                  onClick={() => copyCode(step.code!, index)}
                                >
                                  {copiedSteps.has(index) ? (
                                    <Check className="h-4 w-4 text-green-600" />
                                  ) : (
                                    <Copy className="h-4 w-4" />
                                  )}
                                </Button>
                              </div>
                            )}

                            {step.warning && (
                              <Alert>
                                <AlertCircle className="h-4 w-4" />
                                <AlertDescription className="text-sm">
                                  {step.warning}
                                </AlertDescription>
                              </Alert>
                            )}
                          </div>
                        </div>
                      </div>
                    ))}
                  </CardContent>
                </Card>

                {/* 피드백 */}
                <Card className="border-dashed">
                  <CardContent className="pt-6">
                    <div className="text-center space-y-3">
                      <p className="text-sm font-medium">이 해결 방법이 도움이 되었나요?</p>
                      <div className="flex gap-3 justify-center">
                        <Button
                          variant={feedback === "helpful" ? "default" : "outline"}
                          size="lg"
                          onClick={() => handleFeedback(true)}
                          disabled={feedback !== null}
                          className="gap-2"
                        >
                          <ThumbsUp className="h-4 w-4" />
                          도움됐어요
                        </Button>
                        <Button
                          variant={feedback === "not-helpful" ? "destructive" : "outline"}
                          size="lg"
                          onClick={() => handleFeedback(false)}
                          disabled={feedback !== null}
                          className="gap-2"
                        >
                          <ThumbsDown className="h-4 w-4" />
                          아직 안됐어요
                        </Button>
                      </div>
                      {feedback && (
                        <p className="text-xs text-muted-foreground">
                          피드백 감사합니다! 더 나은 답변을 제공하는데 도움이 돼요.
                        </p>
                      )}
                    </div>
                  </CardContent>
                </Card>

                {/* 유사 사례 */}
                {similarCases.length > 0 && (
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg">비슷한 해결 사례</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      {similarCases.map((guide) => (
                        <div
                          key={guide.id}
                          className="border rounded-lg p-4 hover:bg-accent cursor-pointer transition-colors"
                          onClick={() => navigate(`/guides/${guide.id}`)}
                        >
                          <div className="flex items-start justify-between gap-3">
                            <div className="flex-1">
                              <h4 className="font-semibold mb-1">{guide.title}</h4>
                              <p className="text-sm text-muted-foreground line-clamp-2 mb-2">
                                {guide.description}
                              </p>
                              <div className="flex flex-wrap gap-1">
                                {guide.tags.map(tag => (
                                  <Badge key={tag} variant="secondary" className="text-xs">
                                    {tag}
                                  </Badge>
                                ))}
                              </div>
                            </div>
                            {guide.verified && (
                              <CheckCircle2 className="h-5 w-5 text-green-600 flex-shrink-0" />
                            )}
                          </div>
                        </div>
                      ))}
                    </CardContent>
                  </Card>
                )}
              </>
            )}

            {/* 에러 찾지 못함 */}
            {errorMessage && !isAnalyzing && analyzedError === null && (
              <Card className="border-yellow-500/20 bg-yellow-500/5">
                <CardContent className="pt-6">
                  <div className="flex items-start gap-3">
                    <AlertCircle className="h-5 w-5 text-yellow-600 flex-shrink-0 mt-0.5" />
                    <div>
                      <h3 className="font-semibold mb-2">이 에러는 아직 데이터베이스에 없어요</h3>
                      <p className="text-sm text-muted-foreground mb-3">
                        하지만 걱정하지 마세요! 다음 방법을 시도해보세요:
                      </p>
                      <ul className="text-sm text-muted-foreground space-y-2 list-disc list-inside">
                        <li>에러 메시지의 핵심 부분만 복사해서 다시 검색</li>
                        <li>에러 메시지 첫 줄만 붙여넣기</li>
                        <li>전체 가이드 목록에서 관련 태그 검색</li>
                      </ul>
                      <Button
                        variant="outline"
                        className="mt-4"
                        onClick={() => navigate("/guides")}
                      >
                        전체 가이드 보기
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>

          {/* 사이드바 */}
          <div className="space-y-4">
            {/* AI 분석 정보 */}
            <Card>
              <CardHeader>
                <CardTitle className="text-sm flex items-center gap-2">
                  <Lightbulb className="h-4 w-4 text-slate-600 dark:text-slate-400" strokeWidth={2} />
                  AI 분석 특징
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-2 text-sm text-muted-foreground">
                <p>✨ 초보자를 위한 쉬운 설명</p>
                <p>🔍 유사한 해결 사례 자동 검색</p>
                <p>📝 단계별 상세 가이드</p>
                <p>⚡ Perplexity AI (sonar-pro) 사용</p>
              </CardContent>
            </Card>

            {/* 용어 설명 (Feature 4) */}
            <Card>
              <CardHeader>
                <CardTitle className="text-sm flex items-center gap-2">
                  <HelpCircle className="h-4 w-4" />
                  초보자 용어 사전
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-2 text-sm">
                <p className="text-muted-foreground mb-3">
                  밑줄 그어진 <GlossaryTerm term="리스트">용어</GlossaryTerm>에
                  마우스를 올리면 설명이 나와요
                </p>
                <div className="space-y-1">
                  <GlossaryTerm term="리스트">• 리스트</GlossaryTerm>
                  <br />
                  <GlossaryTerm term="인덱스">• 인덱스</GlossaryTerm>
                  <br />
                  <GlossaryTerm term="변수">• 변수</GlossaryTerm>
                  <br />
                  <GlossaryTerm term="들여쓰기">• 들여쓰기</GlossaryTerm>
                  <br />
                  <GlossaryTerm term="터미널">• 터미널</GlossaryTerm>
                </div>
              </CardContent>
            </Card>

            {/* 도움말 */}
            <Card>
              <CardHeader>
                <CardTitle className="text-sm">처음 사용하시나요?</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2 text-sm text-muted-foreground">
                <p>1. 터미널/콘솔에 나온 에러 전체를 복사</p>
                <p>2. 위 텍스트 박스에 붙여넣기</p>
                <p>3. "분석하기" 버튼 클릭</p>
                <p>4. 나온 단계를 순서대로 따라하기</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ErrorAnalyzer;
