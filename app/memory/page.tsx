"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import ConfirmDialog from "@/components/ConfirmDialog";
import {
  deleteMemory as removeMemory,
  getMemories,
  updateMemory,
} from "@/lib/storage";
import { toast } from "@/lib/toast";
import type { MemoryCategory, MemoryRecord } from "@/lib/types";

const CATEGORY_LABEL: Record<MemoryCategory, string> = {
  preference: "偏好",
  fact: "事实",
  date: "重要日期",
  other: "其他",
};

const TEXT_MAX = 200;

export default function MemoryPage() {
  const [records, setRecords] = useState<MemoryRecord[]>([]);
  const [query, setQuery] = useState("");
  const [focusId, setFocusId] = useState<string | null>(null);

  const [editingId, setEditingId] = useState<string | null>(null);
  const [editingText, setEditingText] = useState("");
  const [pendingDelete, setPendingDelete] = useState<MemoryRecord | null>(null);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState(false);

  function load() {
    setLoading(true);
    setLoadError(false);
    getMemories()
      .then(setRecords)
      .catch(() => setLoadError(true))
      .finally(() => setLoading(false));
  }

  useEffect(() => {
    load();
    const params = new URLSearchParams(window.location.search);
    setFocusId(params.get("focus"));
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim();
    if (!q) return records;
    return records.filter((r) => r.text.includes(q));
  }, [records, query]);

  function startEdit(r: MemoryRecord) {
    setEditingId(r.id);
    setEditingText(r.text);
  }

  async function saveEdit(id: string) {
    const text = editingText.trim();
    if (!text) {
      toast("内容不能为空", "error");
      return;
    }
    await updateMemory(id, text);
    setRecords((prev) =>
      prev.map((r) => (r.id === id ? { ...r, text } : r)),
    );
    setEditingId(null);
    toast("已更新,下一轮对话即生效", "success");
  }

  async function confirmDelete() {
    if (!pendingDelete) return;
    const id = pendingDelete.id;
    await removeMemory(id);
    setRecords((prev) => prev.filter((r) => r.id !== id));
    setPendingDelete(null);
    toast("TA 已经忘记这件事", "success");
  }

  return (
    <main className="mx-auto flex w-full max-w-2xl flex-1 flex-col px-5 py-6">
      <header className="mb-4 flex items-center justify-between">
        <div>
          <h1 className="text-xl font-medium text-primary">TA 记住的事</h1>
          <p className="text-sm text-secondary">
            这些都看得见、改得动。你随时掌控。
          </p>
        </div>
        <Link
          href="/chat"
          className="rounded-bubble px-3 py-1.5 text-sm text-secondary transition hover:bg-surface hover:text-primary"
        >
          返回对话
        </Link>
      </header>

      {records.length > 0 && (
        <div className="mb-4 rounded-card border border-hairline bg-surface px-4 py-2.5">
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="搜索记忆…"
            className="w-full bg-transparent text-primary outline-none placeholder:text-secondary/60"
          />
        </div>
      )}

      {/* 加载中 */}
      {loading ? (
        <div className="flex flex-1 items-center justify-center text-sm text-secondary">
          正在读取…
        </div>
      ) : loadError ? (
        /* 错误态 */
        <div className="flex flex-1 flex-col items-center justify-center gap-3 text-center">
          <p className="text-sm text-secondary">记忆加载失败</p>
          <button
            onClick={load}
            className="rounded-bubble bg-accent px-4 py-2 text-sm font-medium text-base hover:bg-accent-hover"
          >
            点击重试
          </button>
        </div>
      ) : records.length === 0 ? (
        <div className="flex flex-1 flex-col items-center justify-center gap-4 text-center">
          <div className="text-4xl">🌱</div>
          <p className="max-w-xs text-sm leading-relaxed text-secondary">
            还没有记住什么。多聊聊,TA 会慢慢记住你重要的事。
          </p>
          <Link
            href="/chat"
            className="rounded-bubble bg-accent px-4 py-2 text-sm font-medium text-base transition hover:bg-accent-hover"
          >
            去聊聊
          </Link>
        </div>
      ) : (
        <ul className="flex flex-col gap-3">
          {filtered.map((r) => {
            const isEditing = editingId === r.id;
            const focused = focusId === r.id;
            return (
              <li
                key={r.id}
                className={`rounded-card border bg-surface p-4 transition ${
                  focused ? "border-accent" : "border-hairline"
                }`}
              >
                {isEditing ? (
                  <div className="space-y-2">
                    <textarea
                      value={editingText}
                      onChange={(e) =>
                        setEditingText(e.target.value.slice(0, TEXT_MAX))
                      }
                      rows={2}
                      className="w-full resize-none rounded-bubble border border-hairline bg-base px-3 py-2 text-primary outline-none"
                    />
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-secondary/70">
                        {editingText.length}/{TEXT_MAX}
                      </span>
                      <div className="flex gap-2">
                        <button
                          onClick={() => setEditingId(null)}
                          className="rounded-bubble px-3 py-1.5 text-sm text-secondary hover:text-primary"
                        >
                          取消
                        </button>
                        <button
                          onClick={() => saveEdit(r.id)}
                          className="rounded-bubble bg-accent px-3 py-1.5 text-sm font-medium text-base hover:bg-accent-hover"
                        >
                          保存
                        </button>
                      </div>
                    </div>
                  </div>
                ) : (
                  <>
                    <p className="text-[15px] leading-relaxed text-primary">
                      {r.text}
                    </p>
                    <div className="mt-2 flex items-center justify-between">
                      <span className="rounded-bubble bg-base px-2 py-0.5 text-xs text-secondary">
                        {CATEGORY_LABEL[r.category]}
                      </span>
                      <div className="flex gap-3 text-sm">
                        <button
                          onClick={() => startEdit(r)}
                          className="text-secondary transition hover:text-primary"
                        >
                          编辑
                        </button>
                        <button
                          onClick={() => setPendingDelete(r)}
                          className="text-secondary transition hover:text-danger"
                        >
                          删除
                        </button>
                      </div>
                    </div>
                  </>
                )}
              </li>
            );
          })}
          {filtered.length === 0 && (
            <li className="py-8 text-center text-sm text-secondary">
              没有匹配的记忆
            </li>
          )}
        </ul>
      )}

      <ConfirmDialog
        open={pendingDelete !== null}
        title="删除这条记忆?"
        description="删除后 TA 会忘记这件事,确定吗?"
        confirmLabel="删除"
        danger
        onConfirm={confirmDelete}
        onCancel={() => setPendingDelete(null)}
      />
    </main>
  );
}
