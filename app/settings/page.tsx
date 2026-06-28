"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import ConfirmDialog from "@/components/ConfirmDialog";
import {
  clearMemories,
  deleteEverything,
  recordUpgradeIntent,
} from "@/lib/storage";
import { toast } from "@/lib/toast";

export default function SettingsPage() {
  const router = useRouter();
  const [confirm, setConfirm] = useState<null | "clear" | "delete">(null);

  function handleUpgradeIntent() {
    recordUpgradeIntent();
    toast("Plus 即将推出,已记下你的兴趣 🙏", "info");
  }

  async function handleConfirm() {
    if (confirm === "clear") {
      await clearMemories();
      toast("已清空全部记忆", "success");
      setConfirm(null);
    } else if (confirm === "delete") {
      await deleteEverything();
      router.replace("/onboarding");
    } else {
      setConfirm(null);
    }
  }

  return (
    <main className="mx-auto flex w-full max-w-lg flex-1 flex-col gap-6 px-5 py-6">
      <header className="flex items-center justify-between">
        <h1 className="text-xl font-medium text-primary">设置</h1>
        <Link
          href="/chat"
          className="rounded-bubble px-3 py-1.5 text-sm text-secondary transition hover:bg-surface hover:text-primary"
        >
          返回对话
        </Link>
      </header>

      {/* 账号 */}
      <section className="rounded-card border border-hairline bg-surface p-4">
        <div className="text-sm text-secondary">账号</div>
        <p className="mt-1 text-[15px] text-primary">本地账号</p>
        <p className="mt-1 text-xs leading-relaxed text-secondary">
          你的角色、对话与记忆都保存在这台设备的浏览器里,不上传、不需要注册。
          清除浏览器数据会一并清除它们。
        </p>
      </section>

      {/* 稳定承诺 */}
      <section className="rounded-card border border-hairline bg-surface p-4">
        <div className="text-sm text-accent">稳定承诺</div>
        <p className="mt-1 text-sm leading-relaxed text-secondary">
          我们不会偷偷给 TA 换「脑子」、不会让 TA 突然变冷淡。
          TA 记住的每件事你都能在「记忆」里看到、修改或删除。
        </p>
      </section>

      {/* 付费占位(不真实扣费,仅记录意向) */}
      <section className="rounded-card border border-hairline bg-surface p-4">
        <div className="flex items-center justify-between">
          <div>
            <div className="text-[15px] text-primary">心屿 Plus</div>
            <p className="mt-0.5 text-xs text-secondary">更长记忆、更细腻的陪伴</p>
          </div>
          <button
            onClick={handleUpgradeIntent}
            className="rounded-bubble border border-accent/50 px-4 py-2 text-sm text-accent transition hover:bg-accent/10"
          >
            了解 Plus
          </button>
        </div>
      </section>

      {/* 危险区 */}
      <section className="rounded-card border border-danger/30 p-4">
        <div className="text-sm text-danger">危险区</div>
        <div className="mt-3 flex flex-col gap-3">
          <button
            onClick={() => setConfirm("clear")}
            className="rounded-bubble bg-danger/10 px-4 py-2.5 text-sm text-danger transition hover:bg-danger/20"
          >
            清空全部记忆
          </button>
          <button
            onClick={() => setConfirm("delete")}
            className="rounded-bubble bg-danger/10 px-4 py-2.5 text-sm text-danger transition hover:bg-danger/20"
          >
            删除角色与全部数据
          </button>
        </div>
      </section>

      <ConfirmDialog
        open={confirm !== null}
        title={confirm === "delete" ? "删除全部数据?" : "清空全部记忆?"}
        description={
          confirm === "delete"
            ? "这将删除你的角色、对话和记忆,且无法恢复。这是你的数据自主权。"
            : "TA 将忘记目前记住的所有事,对话仍会保留。此操作无法恢复。"
        }
        confirmLabel={confirm === "delete" ? "全部删除" : "清空记忆"}
        danger
        onConfirm={handleConfirm}
        onCancel={() => setConfirm(null)}
      />
    </main>
  );
}
