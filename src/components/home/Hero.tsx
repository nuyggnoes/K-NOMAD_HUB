import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ArrowRight, Users, TrendingUp } from "lucide-react";
import { mockStats } from "@/data/mock-cities";

export function Hero() {
  return (
    <section className="relative min-h-[600px] w-full overflow-hidden bg-gradient-to-br from-indigo-900 via-indigo-800 to-cyan-900">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}
        />
      </div>

      {/* Content */}
      <div className="container relative mx-auto flex min-h-[600px] max-w-7xl flex-col items-center justify-center px-4 py-20 text-center">
        {/* Badge */}
        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-sm text-white backdrop-blur-sm">
          <span className="animate-pulse">🔥</span>
          <span>한국 노마드들이 가장 신뢰하는 플랫폼</span>
        </div>

        {/* Main Heading */}
        <h1 className="mb-6 max-w-4xl text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl md:text-6xl">
          한국에서 디지털 노마드로
          <br />
          <span className="bg-gradient-to-r from-cyan-300 to-cyan-100 bg-clip-text text-transparent">
            살기 좋은 도시
          </span>
          를 찾아보세요
        </h1>

        {/* Subtitle */}
        <p className="mb-10 max-w-2xl text-lg text-white/80 sm:text-xl">
          당신에게 딱 맞는 도시가 기다리고 있습니다.
          <br className="hidden sm:block" />
          생활비, 인터넷 속도, 코워킹 등 모든 정보를 한눈에 비교하세요.
        </p>

        {/* Email CTA */}
        <div className="mb-8 flex w-full max-w-md flex-col gap-3 sm:flex-row">
          <Input
            type="email"
            placeholder="이메일 주소를 입력하세요"
            className="h-12 border-white/20 bg-white/10 text-white placeholder:text-white/60 focus-visible:ring-white/30"
          />
          <Button
            size="lg"
            className="h-12 bg-white text-indigo-900 hover:bg-white/90"
          >
            시작하기
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </div>

        {/* Social Proof */}
        <div className="flex flex-wrap items-center justify-center gap-6 text-sm text-white/70">
          <div className="flex items-center gap-2">
            <Users className="h-4 w-4" />
            <span>
              <strong className="text-white">
                {mockStats.totalMembers.toLocaleString()}명
              </strong>
              이 함께하고 있어요
            </span>
          </div>
          <div className="h-4 w-px bg-white/20" />
          <div className="flex items-center gap-2">
            <TrendingUp className="h-4 w-4" />
            <span>
              이번 달{" "}
              <strong className="text-white">
                +{mockStats.newMembersThisMonth}명
              </strong>{" "}
              가입
            </span>
          </div>
        </div>
      </div>

      {/* Bottom Wave */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg
          viewBox="0 0 1440 120"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full"
        >
          <path
            d="M0 120L60 110C120 100 240 80 360 70C480 60 600 60 720 65C840 70 960 80 1080 85C1200 90 1320 90 1380 90L1440 90V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0V120Z"
            fill="white"
          />
        </svg>
      </div>
    </section>
  );
}
