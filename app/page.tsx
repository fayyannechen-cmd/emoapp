"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { getCompanion } from "@/lib/storage";
import { isSupabaseConfigured } from "@/lib/supabase";

export default function Home() {
  const router = useRouter();
  const [err, setErr] = useState<string | null>(null);

  useEffect(() => {
    if (!isSupabaseConfigured) {
      setErr("尚未配置 Supabase,请在 .env.local 填入 NEXT_PUBLIC_SUPABASE_URL 与 NEXT_PUBLIC_SUPABASE_ANON_KEY 后重启。");
      return;
    }
    // 无显式登录:匿名会话 + 是否已有角色 → 重定向
    getCompanion()
      .then((c) => router.replace(c ? "/chat" : "/onboarding"))
      .catch(() => setErr("连接数据库失败,请检查 Supabase 配置与网络。"));
  }, [router]);

  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-3 px-6 text-center">
      <div className="text-2xl font-medium tracking-wide text-primary">心屿</div>
      {err ? (
        <div className="max-w-sm text-sm leading-relaxed text-danger">{err}</div>
      ) : (
        <div className="text-sm text-secondary">Heart Isle · 正在为你打开…</div>
      )}
    </main>
  );
}
