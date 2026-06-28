"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { AVATAR_PRESETS, PERSONA_PRESETS } from "@/lib/personas";
import { createCompanion, getCompanion } from "@/lib/storage";
import { toast } from "@/lib/toast";

const NAME_MAX = 20;

export default function OnboardingPage() {
  const router = useRouter();
  const [ready, setReady] = useState(false);
  const [name, setName] = useState("");
  const [personaId, setPersonaId] = useState<string | null>(null);
  const [avatarId, setAvatarId] = useState<string>(AVATAR_PRESETS[0].id);
  const [creating, setCreating] = useState(false);

  // 已创建过角色 → 直接去对话(PRD 2.2 边界:V1 不支持重建/多角色)
  useEffect(() => {
    getCompanion().then((c) => {
      if (c) router.replace("/chat");
      else setReady(true);
    });
  }, [router]);

  if (!ready) return null;

  const canCreate = name.trim().length > 0 && personaId !== null && !creating;

  async function handleCreate() {
    if (name.trim().length === 0 || personaId === null || creating) return;
    setCreating(true);
    const c = await createCompanion({
      name: name.trim(),
      personaPresetId: personaId,
      avatarId,
    });
    if (!c) {
      setCreating(false);
      toast("创建失败,请稍后重试", "error");
      return;
    }
    router.replace("/chat");
  }

  return (
    <main className="mx-auto flex w-full max-w-lg flex-1 flex-col gap-8 px-5 py-10">
      <header className="space-y-1">
        <h1 className="text-xl font-medium text-primary">创建你的陪伴</h1>
        <p className="text-sm text-secondary">
          慢慢来。给 TA 一个名字、一种性格,你们的故事从这里开始。
        </p>
      </header>

      {/* 名字 */}
      <section className="space-y-2">
        <label className="text-sm text-secondary">名字</label>
        <div className="rounded-card border border-hairline bg-surface px-4 py-3">
          <input
            value={name}
            onChange={(e) => setName(e.target.value.slice(0, NAME_MAX))}
            placeholder="给 TA 起个名字"
            className="w-full bg-transparent text-primary outline-none placeholder:text-secondary/60"
          />
        </div>
        <div className="text-right text-xs text-secondary/70">
          {name.length}/{NAME_MAX}
        </div>
      </section>

      {/* 人设预设(固定,不做自由输入) */}
      <section className="space-y-3">
        <label className="text-sm text-secondary">性格</label>
        <div className="grid gap-3">
          {PERSONA_PRESETS.map((p) => {
            const active = personaId === p.id;
            return (
              <button
                key={p.id}
                onClick={() => setPersonaId(p.id)}
                className={`rounded-card border px-4 py-3 text-left transition ${
                  active
                    ? "border-accent bg-accent/10"
                    : "border-hairline bg-surface hover:border-secondary/40"
                }`}
              >
                <div className="text-primary">{p.label}</div>
                <div className="mt-0.5 text-sm text-secondary">
                  {p.description}
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* 头像(预设) */}
      <section className="space-y-3">
        <label className="text-sm text-secondary">头像</label>
        <div className="flex flex-wrap gap-3">
          {AVATAR_PRESETS.map((a) => {
            const active = avatarId === a.id;
            return (
              <button
                key={a.id}
                onClick={() => setAvatarId(a.id)}
                className={`flex h-14 w-14 items-center justify-center rounded-full text-2xl transition ${
                  active ? "ring-2 ring-accent ring-offset-2 ring-offset-base" : "opacity-80 hover:opacity-100"
                }`}
                style={{ background: a.color }}
                aria-label={`头像 ${a.id}`}
              >
                {a.emoji}
              </button>
            );
          })}
        </div>
      </section>

      {/* 稳定承诺卡(差异化显性化,PRD 2.2 StabilityPledgeCard) */}
      <section className="rounded-card border border-hairline bg-surface p-4">
        <div className="text-sm text-accent">我们的承诺</div>
        <p className="mt-1 text-sm leading-relaxed text-secondary">
          我们不会偷偷给 TA 换个「脑子」,不会让 TA 突然变冷淡。
          TA 记住你的事,你随时都能看见、也能亲手修改。
        </p>
      </section>

      {/* 创建 */}
      <div className="space-y-2">
        <button
          onClick={handleCreate}
          disabled={!canCreate}
          className="w-full rounded-bubble bg-accent px-4 py-3 font-medium text-base transition enabled:hover:bg-accent-hover disabled:cursor-not-allowed disabled:opacity-40"
          title={canCreate ? undefined : "先起名字、选个性格"}
        >
          {creating ? "创建中…" : "开始和 TA 聊天"}
        </button>
        {!canCreate && (
          <p className="text-center text-xs text-secondary/70">
            先起名字、选个性格
          </p>
        )}
      </div>
    </main>
  );
}
