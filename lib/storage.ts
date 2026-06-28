// 浏览器本地存储层(无数据库、无登录)。所有读写都在客户端。
// 服务端无状态:每轮对话由前端把人设/记忆/最近若干轮带给 /api。
import type { ChatMessage, Companion, MemoryRecord } from "./types";

const KEYS = {
  companion: "heartisle.companion",
  messages: "heartisle.messages",
  memories: "heartisle.memories",
  upgradeIntent: "heartisle.upgradeIntentCount",
} as const;

/** 短期记忆带入的最大轮数(每轮=一问一答,这里按消息条数粗略控制) */
export const RECENT_MESSAGES_WINDOW = 20; // ≈ 最近 10 轮

const hasWindow = () => typeof window !== "undefined";

function read<T>(key: string, fallback: T): T {
  if (!hasWindow()) return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function write<T>(key: string, value: T): void {
  if (!hasWindow()) return;
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // 配额超限等:静默失败,不阻断对话
  }
}

export function uid(): string {
  if (hasWindow() && window.crypto?.randomUUID) {
    return window.crypto.randomUUID();
  }
  return `id-${Date.now()}-${Math.floor(Math.random() * 1e6)}`;
}

export function nowIso(): string {
  return new Date().toISOString();
}

/* ---------------- 陪伴角色 ---------------- */
export function getCompanion(): Companion | null {
  return read<Companion | null>(KEYS.companion, null);
}
export function setCompanion(c: Companion): void {
  write(KEYS.companion, c);
}

/* ---------------- 对话消息 ---------------- */
export function getMessages(): ChatMessage[] {
  return read<ChatMessage[]>(KEYS.messages, []);
}
export function setMessages(msgs: ChatMessage[]): void {
  write(KEYS.messages, msgs);
}

/* ---------------- 长期记忆 ---------------- */
export function getMemories(): MemoryRecord[] {
  return read<MemoryRecord[]>(KEYS.memories, []);
}
export function setMemories(records: MemoryRecord[]): void {
  write(KEYS.memories, records);
}
export function addMemory(
  text: string,
  category: MemoryRecord["category"],
  sourceMessageId?: string,
): MemoryRecord {
  const record: MemoryRecord = {
    id: uid(),
    text,
    category,
    sourceMessageId,
    createdAt: nowIso(),
    updatedAt: nowIso(),
  };
  setMemories([...getMemories(), record]);
  return record;
}
export function updateMemory(id: string, text: string): void {
  setMemories(
    getMemories().map((m) =>
      m.id === id ? { ...m, text, updatedAt: nowIso() } : m,
    ),
  );
}
export function deleteMemory(id: string): void {
  setMemories(getMemories().filter((m) => m.id !== id));
}
export function clearMemories(): void {
  setMemories([]);
}

/* ---------------- 付费意向埋点(占位,不真实扣费,PRD 2.5) ---------------- */
export function recordUpgradeIntent(): number {
  const next = read<number>(KEYS.upgradeIntent, 0) + 1;
  write(KEYS.upgradeIntent, next);
  return next;
}

/* ---------------- 危险区:全清 ---------------- */
export function deleteEverything(): void {
  if (!hasWindow()) return;
  Object.values(KEYS).forEach((k) => window.localStorage.removeItem(k));
}
