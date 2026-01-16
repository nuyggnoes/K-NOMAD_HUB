import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "K-Nomad | 한국 디지털 노마드 도시 평가 플랫폼",
  description:
    "한국에서 디지털 노마드로 살기 좋은 도시를 찾아보세요. 생활비, 인터넷 속도, 코워킹 스페이스 등 30+ 도시 정보를 한눈에 비교하세요.",
  keywords: [
    "디지털 노마드",
    "한국",
    "원격근무",
    "워케이션",
    "제주",
    "강릉",
    "부산",
    "코워킹",
  ],
  authors: [{ name: "K-Nomad" }],
  openGraph: {
    title: "K-Nomad | 한국 디지털 노마드 도시 평가 플랫폼",
    description:
      "한국에서 디지털 노마드로 살기 좋은 도시를 찾아보세요. 생활비, 인터넷 속도, 코워킹 스페이스 등 30+ 도시 정보를 한눈에 비교하세요.",
    type: "website",
    locale: "ko_KR",
    siteName: "K-Nomad",
  },
  twitter: {
    card: "summary_large_image",
    title: "K-Nomad | 한국 디지털 노마드 도시 평가 플랫폼",
    description:
      "한국에서 디지털 노마드로 살기 좋은 도시를 찾아보세요. 생활비, 인터넷 속도, 코워킹 스페이스 등 30+ 도시 정보를 한눈에 비교하세요.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <head>
        <link
          rel="stylesheet"
          as="style"
          crossOrigin="anonymous"
          href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable.min.css"
        />
      </head>
      <body
        className="min-h-screen font-sans antialiased"
        style={{
          fontFamily:
            '"Pretendard Variable", Pretendard, -apple-system, BlinkMacSystemFont, system-ui, Roboto, "Helvetica Neue", "Segoe UI", "Apple SD Gothic Neo", "Noto Sans KR", "Malgun Gothic", "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", sans-serif',
        }}
      >
        {children}
      </body>
    </html>
  );
}
