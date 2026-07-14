import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Techdam - 건설 인력 매칭 플랫폼",
  description: "검증된 기술자와 발주자를 연결하는 건설 인력 매칭 플랫폼",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko" className="h-full">
      <head>
        <link
          rel="stylesheet"
          as="style"
          crossOrigin="anonymous"
          href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/static/pretendard.min.css"
        />
      </head>
      <body className="min-h-full flex flex-col antialiased">{children}</body>
    </html>
  );
}
