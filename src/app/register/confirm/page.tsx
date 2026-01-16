import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Mail, ArrowLeft, CheckCircle2 } from "lucide-react";

export default function ConfirmPage() {
  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-indigo-900 via-indigo-800 to-cyan-900">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}
        />
      </div>

      <div className="relative flex min-h-screen items-center justify-center px-4 py-12">
        <div className="w-full max-w-md">
          {/* Back to Home */}
          <Link
            href="/"
            className="mb-8 inline-flex items-center gap-2 text-sm text-white/70 transition-colors hover:text-white"
          >
            <ArrowLeft className="h-4 w-4" />
            홈으로 돌아가기
          </Link>

          <Card className="border-white/10 bg-white/95 backdrop-blur">
            <CardHeader className="text-center">
              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                <Mail className="h-8 w-8 text-primary" />
              </div>
              <CardTitle className="text-2xl">이메일을 확인해주세요</CardTitle>
            </CardHeader>

            <CardContent className="space-y-6 text-center">
              <div className="space-y-2">
                <p className="text-muted-foreground">
                  회원가입을 완료하려면 이메일에서 확인 링크를 클릭해주세요.
                </p>
                <p className="text-sm text-muted-foreground">
                  이메일이 도착하지 않았다면 스팸 폴더를 확인해주세요.
                </p>
              </div>

              <div className="rounded-lg bg-muted/50 p-4">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 flex-shrink-0 text-primary" />
                  <div className="text-left text-sm">
                    <p className="font-medium">이메일 확인 후</p>
                    <p className="text-muted-foreground">
                      확인 링크를 클릭하면 자동으로 로그인되어 K-Nomad 서비스를 바로 이용하실 수 있습니다.
                    </p>
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                <Button asChild variant="outline" className="w-full">
                  <Link href="/login">로그인 페이지로 이동</Link>
                </Button>
                <p className="text-xs text-muted-foreground">
                  이미 이메일을 확인하셨나요?{" "}
                  <Link href="/login" className="text-primary hover:underline">
                    로그인
                  </Link>
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
