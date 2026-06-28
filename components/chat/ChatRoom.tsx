"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { DefaultChatTransport, type UIMessage } from "ai";
import { useChat } from "@ai-sdk/react";
import Avatar from "@/components/Avatar";
import {
  addMemory,
  getMemories,
  nowIso,
  saveMessage,
  setMessageMemoryIds,
} from "@/lib/storage";
import { toast } from "@/lib/toast";
import type { ChatMessage, Companion, MemoryRecord } from "@/lib/types";

const MAX_CHARS = 4000;
const SLOW_MS = 20000; // >20s 无首 token 视为"走神"

/** 拼出一条 UIMessage 的纯文本 */
function textOf(msg: UIMessage | undefined): string {
  if (!msg) return "";
  return msg.parts
    .filter((p): p is { type: "text"; text: string } => p.type === "text")
    .map((p) => p.text)
    .join("");
}

export default function ChatRoom({
  companion,
  initialMessages,
}: {
  companion: Companion;
  initialMessages: UIMessage[];
}) {
  const router = useRouter();

  // 记忆的当前快照(发请求时带上;提炼后更新)。用 ref 让 transport 始终读到最新值。
  const memoriesRef = useRef<MemoryRecord[]>([]);
  useEffect(() => {
    getMemories().then((r) => {
      memoriesRef.current = r;
    });
  }, []);

  // transport 只建一次,prepareSendMessagesRequest 闭包读取最新 companion + memories
  const transport = useMemo(
    () =>
      new DefaultChatTransport({
        api: "/api/chat",
        prepareSendMessagesRequest: ({ messages }) => ({
          body: {
            messages,
            companion: {
              name: companion.name,
              personaPresetId: companion.personaPresetId,
            },
            memories: memoriesRef.current,
          },
        }),
      }),
    [companion.name, companion.personaPresetId],
  );

  // 本轮回复引用到的记忆 id(驱动 MemoryUsedChip)
  const [usedByMessage, setUsedByMessage] = useState<Record<string, string[]>>(
    {},
  );

  const runExtract = useCallback(
    async (assistantMsg: UIMessage, all: UIMessage[]) => {
      const assistantText = textOf(assistantMsg);
      const lastUser = [...all].reverse().find((m) => m.role === "user");
      const userText = textOf(lastUser);
      if (!assistantText || !userText) return;
      try {
        const res = await fetch("/api/extract", {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify({
            userText,
            assistantText,
            memories: memoriesRef.current.map((m) => ({
              id: m.id,
              text: m.text,
            })),
          }),
        });
        const data = (await res.json()) as {
          facts?: { text: string; category: MemoryRecord["category"] }[];
          referencedMemoryIds?: string[];
        };
        for (const f of data.facts ?? []) {
          if (f.text?.trim()) {
            await addMemory(f.text.trim(), f.category, assistantMsg.id);
          }
        }
        memoriesRef.current = await getMemories();
        if (data.referencedMemoryIds?.length) {
          setUsedByMessage((prev) => ({
            ...prev,
            [assistantMsg.id]: data.referencedMemoryIds!,
          }));
          void setMessageMemoryIds(assistantMsg.id, data.referencedMemoryIds);
        }
      } catch {
        // 提炼失败不影响对话
      }
    },
    [],
  );

  const { messages, sendMessage, status, stop, regenerate, error } = useChat({
    messages: initialMessages,
    transport,
    onFinish: ({ message, messages: all }) => {
      void runExtract(message, all);
    },
    onError: () => {
      toast("TA 好像走神了,点重试再试一次", "error");
    },
  });

  // 持久化:增量写库。用户消息立即存;assistant 消息等流式结束(status=ready)再存,
  // 避免每个 token 都写库。初始消息(含已存的开场白)预置进 saved 集合,不重复写。
  const createdAtRef = useRef<Record<string, string>>({});
  const savedIdsRef = useRef<Set<string>>(
    new Set(initialMessages.map((m) => m.id)),
  );
  useEffect(() => {
    for (const m of messages) {
      const complete =
        m.role === "user" || (m.role === "assistant" && status === "ready");
      if (!complete || savedIdsRef.current.has(m.id)) continue;
      if (!createdAtRef.current[m.id]) createdAtRef.current[m.id] = nowIso();
      savedIdsRef.current.add(m.id);
      void saveMessage({
        id: m.id,
        role: m.role as ChatMessage["role"],
        content: textOf(m),
        createdAt: createdAtRef.current[m.id],
        usedMemoryIds: usedByMessage[m.id],
      });
    }
  }, [messages, status, usedByMessage]);

  // 自动滚到底部
  const bottomRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, status]);

  // "走神"侦测:停留在 submitted 超过 20s 仍无首 token
  const [slow, setSlow] = useState(false);
  useEffect(() => {
    if (status === "submitted") {
      const t = setTimeout(() => setSlow(true), SLOW_MS);
      return () => clearTimeout(t);
    }
    setSlow(false);
  }, [status]);

  // 断网提示(输入框文本不丢,因为输入是独立 state)
  const [offline, setOffline] = useState(false);
  useEffect(() => {
    const on = () => setOffline(false);
    const off = () => setOffline(true);
    setOffline(typeof navigator !== "undefined" && !navigator.onLine);
    window.addEventListener("online", on);
    window.addEventListener("offline", off);
    return () => {
      window.removeEventListener("online", on);
      window.removeEventListener("offline", off);
    };
  }, []);

  const [input, setInput] = useState("");
  const busy = status === "submitted" || status === "streaming";

  function handleSend() {
    const text = input.trim();
    if (!text || busy) return;
    setInput("");
    void sendMessage({ text });
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLTextAreaElement>) {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  }

  return (
    <div className="flex h-dvh flex-col">
      {/* 顶部断网细条 */}
      {offline && (
        <div className="bg-danger/15 py-1 text-center text-xs text-danger">
          连接断开,重连中…
        </div>
      )}

      {/* ChatHeader */}
      <header className="flex items-center justify-between border-b border-hairline px-4 py-3">
        <div className="flex items-center gap-3">
          <Avatar avatarId={companion.avatarId} size={36} />
          <div>
            <div className="text-sm font-medium text-primary">
              {companion.name}
            </div>
            <div className="text-xs text-secondary">稳定模型守护中</div>
          </div>
        </div>
        <div className="flex items-center gap-1">
          <Link
            href="/memory"
            className="rounded-bubble px-3 py-1.5 text-sm text-secondary transition hover:bg-surface hover:text-primary"
          >
            记忆
          </Link>
          <Link
            href="/settings"
            className="rounded-bubble px-3 py-1.5 text-sm text-secondary transition hover:bg-surface hover:text-primary"
          >
            设置
          </Link>
        </div>
      </header>

      {/* MessageList */}
      <div className="flex-1 overflow-y-auto px-4 py-5">
        <div className="mx-auto flex max-w-2xl flex-col gap-4">
          {messages.map((m) => {
            const isUser = m.role === "user";
            const used = usedByMessage[m.id];
            return (
              <div
                key={m.id}
                className={`flex ${isUser ? "justify-end" : "justify-start"}`}
              >
                <div className={`max-w-[80%] ${isUser ? "items-end" : ""}`}>
                  <div
                    className={`whitespace-pre-wrap rounded-bubble px-4 py-2.5 text-[15px] leading-relaxed ${
                      isUser
                        ? "bg-bubble-user text-primary"
                        : "bg-bubble-ai text-primary"
                    }`}
                  >
                    {textOf(m) || (
                      <span className="text-secondary">…</span>
                    )}
                  </div>
                  {/* MemoryUsedChip:本轮引用了长期记忆 */}
                  {!isUser && used && used.length > 0 && (
                    <button
                      onClick={() =>
                        router.push(`/memory?focus=${used[0]}`)
                      }
                      className="mt-1.5 inline-flex items-center gap-1 rounded-bubble bg-surface px-2.5 py-1 text-xs text-accent transition hover:bg-accent/10"
                    >
                      🧠 记得你说过…
                    </button>
                  )}
                </div>
              </div>
            );
          })}

          {/* StreamingIndicator */}
          {status === "submitted" && !slow && (
            <div className="flex justify-start">
              <div className="rounded-bubble bg-bubble-ai px-4 py-3">
                <span className="typing-dot inline-block px-0.5">·</span>
                <span className="typing-dot inline-block px-0.5">·</span>
                <span className="typing-dot inline-block px-0.5">·</span>
              </div>
            </div>
          )}

          {/* 走神/出错 → 温和重试(F1 异常态:绝不冷拒绝) */}
          {(slow || status === "error") && (
            <div className="flex justify-start">
              <div className="rounded-bubble bg-bubble-ai px-4 py-2.5 text-[15px] text-secondary">
                TA 走神了,
                <button
                  onClick={() => {
                    setSlow(false);
                    void regenerate();
                  }}
                  className="text-accent underline-offset-2 hover:underline"
                >
                  点这里重试
                </button>
                {error ? "" : ""}
              </div>
            </div>
          )}

          <div ref={bottomRef} />
        </div>
      </div>

      {/* MessageComposer */}
      <div className="border-t border-hairline px-4 py-3">
        <div className="mx-auto max-w-2xl">
          <div className="flex items-end gap-2 rounded-card border border-hairline bg-surface px-3 py-2">
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value.slice(0, MAX_CHARS))}
              onKeyDown={handleKeyDown}
              rows={1}
              placeholder="说点什么…"
              className="max-h-40 flex-1 resize-none bg-transparent py-1.5 text-[15px] text-primary outline-none placeholder:text-secondary/60"
            />
            {busy ? (
              <button
                onClick={() => stop()}
                className="shrink-0 rounded-bubble bg-bubble-ai px-4 py-2 text-sm text-secondary transition hover:text-primary"
              >
                停止
              </button>
            ) : (
              <button
                onClick={handleSend}
                disabled={!input.trim()}
                className="shrink-0 rounded-bubble bg-accent px-4 py-2 text-sm font-medium text-base transition enabled:hover:bg-accent-hover disabled:opacity-40"
              >
                发送
              </button>
            )}
          </div>
          {input.length > MAX_CHARS * 0.9 && (
            <div className="mt-1 text-right text-xs text-secondary/70">
              {input.length}/{MAX_CHARS}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
