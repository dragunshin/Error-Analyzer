import { useNavigate } from "react-router-dom";
import { useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Search, FileSearch, BookOpen, MessageSquare } from "lucide-react";

const Home = () => {
  const navigate = useNavigate();
  const observerRef = useRef<IntersectionObserver | null>(null);

  useEffect(() => {
    observerRef.current = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate-on-scroll');
            entry.target.classList.remove('opacity-0');
          }
        });
      },
      { threshold: 0.1 }
    );

    const elements = document.querySelectorAll('.scroll-animate');
    elements.forEach((el) => observerRef.current?.observe(el));

    return () => observerRef.current?.disconnect();
  }, []);

  const features = [
    {
      icon: FileSearch,
      title: "AI 기반 분석",
      description: "AI가 에러를 분석해서 초보자도 이해할 수 있게 설명해드려요"
    },
    {
      icon: BookOpen,
      title: "단계별 가이드",
      description: "복사-붙여넣기만 하면 되는 간단한 해결 방법을 알려드려요"
    },
    {
      icon: MessageSquare,
      title: "쉬운 설명",
      description: "전문용어 없이 일상 언어로 설명해서 코딩 뉴비도 이해할 수 있어요"
    }
  ];

  const steps = [
    { title: "에러 복사", description: "터미널이나 브라우저 콘솔에 나온 에러 메시지를 복사하세요" },
    { title: "붙여넣기", description: "에러 분석 페이지에서 복사한 에러를 붙여넣으세요" },
    { title: "ErrorSolver 분석", description: "ErrorSolver가 에러를 분석해서 쉬운 설명과 해결 방법을 알려드려요" },
    { title: "문제 해결", description: "단계별 가이드를 따라하면 에러가 해결돼요!" }
  ];

  return (
    <div className="h-screen overflow-y-scroll snap-y snap-mandatory" style={{ backgroundColor: '#FEF9ED' }}>
      {/* Hero Section */}
      <section className="h-screen snap-start flex items-center justify-center">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center space-y-8">
            <h1 className="scroll-animate opacity-0 text-5xl md:text-6xl font-bold" style={{ color: '#5D524B' }}>
              에러를 붙여넣으면<br />Error Solver가 해결해드려요
            </h1>
            <p className="scroll-animate opacity-0 text-xl" style={{ color: '#5D524B', opacity: 0.7 }}>
              코딩 뉴비도 이해할 수 있는 쉬운 설명 + 단계별 해결 가이드
            </p>
            <div className="scroll-animate opacity-0">
              <Button
                onClick={() => navigate("/analyze")}
                size="lg"
                className="h-14 px-10 text-lg"
                style={{ backgroundColor: '#5D524B', color: '#FEF9ED' }}
              >
                <Search className="h-5 w-5 mr-2" />
                시작하기
              </Button>
            </div>
            <p className="scroll-animate opacity-0 text-sm" style={{ color: '#5D524B', opacity: 0.6 }}>
              💡 로그인 필요 없음 ! 완전 무료 ! AI 자동 분석
            </p>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="h-screen snap-start flex items-center justify-center pt-20">
        <div className="container mx-auto px-4 max-w-5xl">
          <h2 className="scroll-animate opacity-0 text-3xl font-bold text-center mb-12" style={{ color: '#5D524B' }}>
            왜 ErrorSolver를 써야 할까요?
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            {features.map(({ icon: Icon, title, description }) => (
              <Card key={title} className="scroll-animate opacity-0" style={{ backgroundColor: '#F5EFE0', borderColor: '#D4C4B0' }}>
                <CardContent className="pt-6 text-center space-y-3">
                  <div className="inline-flex items-center justify-center w-12 h-12 rounded-lg" style={{ backgroundColor: '#E8D5BC' }}>
                    <Icon className="h-6 w-6" style={{ color: '#5D524B' }} />
                  </div>
                  <h3 className="text-lg font-semibold" style={{ color: '#5D524B' }}>{title}</h3>
                  <p className="text-sm" style={{ color: '#5D524B', opacity: 0.7 }}>{description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="h-screen snap-start flex items-center justify-center">
        <div className="container mx-auto px-4 max-w-3xl">
          <h2 className="scroll-animate opacity-0 text-3xl font-bold text-center mb-12" style={{ color: '#5D524B' }}>
            사용 방법
          </h2>
          <div className="space-y-4">
            {steps.map((step, index) => (
              <div key={index} className="scroll-animate opacity-0 flex gap-4 items-start p-4 rounded-lg" style={{ backgroundColor: '#F5EFE0' }}>
                <div className="flex items-center justify-center w-8 h-8 rounded-full font-semibold flex-shrink-0" style={{ backgroundColor: '#E8D5BC', color: '#5D524B' }}>
                  {index + 1}
                </div>
                <div>
                  <h3 className="font-semibold mb-1" style={{ color: '#5D524B' }}>{step.title}</h3>
                  <p className="text-sm" style={{ color: '#5D524B', opacity: 0.7 }}>{step.description}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="scroll-animate opacity-0 text-center mt-8">
            <Button
              onClick={() => navigate("/analyze")}
              size="lg"
              style={{ backgroundColor: '#5D524B', color: '#FEF9ED' }}
            >
              <Search className="h-5 w-5 mr-2" />
              지금 시작하기
            </Button>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="h-screen snap-start flex items-center justify-center">
        <div className="container mx-auto px-4 max-w-3xl">
          <Card className="scroll-animate opacity-0" style={{ backgroundColor: '#F5EFE0', borderColor: '#D4C4B0' }}>
            <CardContent className="py-12 text-center space-y-4">
              <h2 className="text-3xl font-bold" style={{ color: '#5D524B' }}>
                에러 때문에 막혔나요?
              </h2>
              <p className="text-lg" style={{ color: '#5D524B', opacity: 0.7 }}>
                ErrorSolver만의 데이터와 AI 기술로 빠르게 해결하세요!
              </p>
              <Button
                onClick={() => navigate("/analyze")}
                size="lg"
                className="mt-4"
                style={{ backgroundColor: '#5D524B', color: '#FEF9ED' }}
              >
                <Search className="h-5 w-5 mr-2" />
                무료로 시작하기
              </Button>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
};

export default Home;
