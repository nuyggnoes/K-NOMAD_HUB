import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ArrowRight, Sparkles } from "lucide-react";

export function CTASection() {
  return (
    <section className="py-20">
      <div className="container mx-auto max-w-7xl px-4">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-indigo-600 via-indigo-700 to-cyan-700 px-6 py-16 text-center sm:px-12 sm:py-20">
          {/* Background Pattern */}
          <div className="absolute inset-0 opacity-10">
            <div
              className="absolute inset-0"
              style={{
                backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23ffffff' fill-opacity='0.4' fill-rule='evenodd'%3E%3Cpath d='M0 40L40 0H20L0 20M40 40V20L20 40'/%3E%3C/g%3E%3C/svg%3E")`,
              }}
            />
          </div>

          {/* Content */}
          <div className="relative z-10">
            {/* Icon */}
            <div className="mb-6 inline-flex h-16 w-16 items-center justify-center rounded-full bg-white/20 backdrop-blur-sm">
              <Sparkles className="h-8 w-8 text-white" />
            </div>

            {/* Heading */}
            <h2 className="mb-4 text-3xl font-bold text-white sm:text-4xl">
              지금 바로 당신에게 맞는
              <br />
              도시를 찾아보세요!
            </h2>

            {/* Subtitle */}
            <p className="mb-8 text-lg text-white/80">
              무료로 시작하고 모든 정보를 확인하세요.
              <br />
              1,200명 이상의 노마드들과 함께하세요.
            </p>

            {/* Email Form */}
            <div className="mx-auto flex max-w-md flex-col gap-3 sm:flex-row">
              <Input
                type="email"
                placeholder="이메일 주소를 입력하세요"
                className="h-12 border-white/20 bg-white/10 text-white placeholder:text-white/60 focus-visible:ring-white/30"
              />
              <Button
                size="lg"
                className="h-12 whitespace-nowrap bg-white text-indigo-700 hover:bg-white/90"
              >
                무료 시작하기
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </div>

            {/* Trust Badge */}
            <p className="mt-6 text-sm text-white/60">
              ✓ 무료 회원가입 &nbsp; ✓ 신용카드 불필요 &nbsp; ✓ 즉시 시작
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
