import type { Metadata } from "next";
import "./globals.css";
import { Navigation } from "@/components/layout/Navigation";
import { TopBar } from "@/components/layout/TopBar";
import { BackgroundEffects } from "@/components/layout/BackgroundEffects";

export const metadata: Metadata = {
  title: "ARCHIVE TERMINAL // 机密档案数据库",
  description: "世界观机密档案检索系统 - WORLD ARCHIVE DATABASE SYSTEM",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN" className="h-full">
      <body className="min-h-full flex flex-col bg-background text-text-primary">
        <BackgroundEffects />
        <TopBar />
        <div className="flex flex-1 relative z-10">
          <Navigation />
          <main className="flex-1 min-h-0 overflow-auto">
            {children}
          </main>
        </div>
      </body>
    </html>
  );
}
