"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { getCompanion } from "@/lib/storage";

export default function Home() {
  const router = useRouter();

  useEffect(() => {
    // 无登录:有角色去对话,没角色去创建(PRD 入口的最小化实现)
    router.replace(getCompanion() ? "/chat" : "/onboarding");
  }, [router]);

  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-3 px-6 text-center">
      <div className="text-2xl font-medium tracking-wide text-primary">心屿</div>
      <div className="text-sm text-secondary">Heart Isle · 正在为你打开…</div>
    </main>
  );
}
