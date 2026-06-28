// 数据层:云端 Supabase(匿名登录 + RLS 隔离)。所有读写都在客户端发起。
// 服务端无状态:每轮对话由前端把人设/记忆/最近若干轮带给 /api。
import { ensureSession, getSupabase } from "./supabase";
import type {
  ChatMessage,
  Companion,
  MemoryCategory,
  MemoryRecord,
} from "./types";

/** 短期记忆带入的最大消息条数(≈ 最近 10 轮) */
export const RECENT_MESSAGES_WINDOW = 20;

export function uid(): string {
  if (typeof window !== "undefined" && window.crypto?.randomUUID) {
    return window.crypto.randomUUID();
  }
  return `id-${Date.now()}-${Math.floor(Math.random() * 1e6)}`;
}

export function nowIso(): string {
  return new Date().toISOString();
}

async function currentUserId(): Promise<string | null> {
  return ensureSession();
}

/* ---------------- 行 ↔ 类型 映射 ---------------- */
type CompanionRow = {
  id: string;
  name: string;
  persona_preset_id: string;
  avatar_id: string;
  created_at: string;
};
function toCompanion(r: CompanionRow): Companion {
  return {
    id: r.id,
    name: r.name,
    personaPresetId: r.persona_preset_id,
    avatarId: r.avatar_id,
    createdAt: r.created_at,
  };
}

type MessageRow = {
  id: string;
  role: "user" | "assistant";
  content: string;
  used_memory_ids: string[] | null;
  created_at: string;
};
function toMessage(r: MessageRow): ChatMessage {
  return {
    id: r.id,
    role: r.role,
    content: r.content,
    createdAt: r.created_at,
    usedMemoryIds: r.used_memory_ids ?? undefined,
  };
}

type MemoryRow = {
  id: string;
  text: string;
  category: MemoryCategory;
  source_message_id: string | null;
  created_at: string;
  updated_at: string;
};
function toMemory(r: MemoryRow): MemoryRecord {
  return {
    id: r.id,
    text: r.text,
    category: r.category,
    sourceMessageId: r.source_message_id ?? undefined,
    createdAt: r.created_at,
    updatedAt: r.updated_at,
  };
}

/* ---------------- 陪伴角色 ---------------- */
export async function getCompanion(): Promise<Companion | null> {
  await ensureSession();
  const { data, error } = await getSupabase()
    .from("companions")
    .select("*")
    .limit(1)
    .maybeSingle();
  if (error) {
    console.error("[storage] getCompanion:", error.message);
    return null;
  }
  return data ? toCompanion(data as CompanionRow) : null;
}

export async function createCompanion(input: {
  name: string;
  personaPresetId: string;
  avatarId: string;
}): Promise<Companion | null> {
  await ensureSession();
  const { data, error } = await getSupabase()
    .from("companions")
    .insert({
      name: input.name,
      persona_preset_id: input.personaPresetId,
      avatar_id: input.avatarId,
    })
    .select("*")
    .single();
  if (error) {
    console.error("[storage] createCompanion:", error.message);
    return null;
  }
  return toCompanion(data as CompanionRow);
}

/* ---------------- 对话消息 ---------------- */
export async function getMessages(): Promise<ChatMessage[]> {
  await ensureSession();
  const { data, error } = await getSupabase()
    .from("messages")
    .select("*")
    .order("created_at", { ascending: true });
  if (error) {
    console.error("[storage] getMessages:", error.message);
    return [];
  }
  return (data as MessageRow[]).map(toMessage);
}

/** upsert 单条消息(按 id 去重),用于增量保存 */
export async function saveMessage(m: ChatMessage): Promise<void> {
  await ensureSession();
  const { error } = await getSupabase().from("messages").upsert(
    {
      id: m.id,
      role: m.role,
      content: m.content,
      used_memory_ids: m.usedMemoryIds ?? null,
      created_at: m.createdAt,
    },
    { onConflict: "id" },
  );
  if (error) console.error("[storage] saveMessage:", error.message);
}

export async function setMessageMemoryIds(
  id: string,
  ids: string[],
): Promise<void> {
  await ensureSession();
  const { error } = await getSupabase()
    .from("messages")
    .update({ used_memory_ids: ids })
    .eq("id", id);
  if (error) console.error("[storage] setMessageMemoryIds:", error.message);
}

/* ---------------- 长期记忆 ---------------- */
export async function getMemories(): Promise<MemoryRecord[]> {
  await ensureSession();
  const { data, error } = await getSupabase()
    .from("memories")
    .select("*")
    .order("created_at", { ascending: true });
  if (error) {
    console.error("[storage] getMemories:", error.message);
    return [];
  }
  return (data as MemoryRow[]).map(toMemory);
}

export async function addMemory(
  text: string,
  category: MemoryCategory,
  sourceMessageId?: string,
): Promise<MemoryRecord | null> {
  await ensureSession();
  const { data, error } = await getSupabase()
    .from("memories")
    .insert({ text, category, source_message_id: sourceMessageId ?? null })
    .select("*")
    .single();
  if (error) {
    console.error("[storage] addMemory:", error.message);
    return null;
  }
  return toMemory(data as MemoryRow);
}

export async function updateMemory(id: string, text: string): Promise<void> {
  await ensureSession();
  const { error } = await getSupabase()
    .from("memories")
    .update({ text, updated_at: nowIso() })
    .eq("id", id);
  if (error) console.error("[storage] updateMemory:", error.message);
}

export async function deleteMemory(id: string): Promise<void> {
  await ensureSession();
  const { error } = await getSupabase().from("memories").delete().eq("id", id);
  if (error) console.error("[storage] deleteMemory:", error.message);
}

export async function clearMemories(): Promise<void> {
  const userId = await currentUserId();
  if (!userId) return;
  const { error } = await getSupabase()
    .from("memories")
    .delete()
    .eq("user_id", userId);
  if (error) console.error("[storage] clearMemories:", error.message);
}

/* ---------------- 危险区:全删 ---------------- */
export async function deleteEverything(): Promise<void> {
  const userId = await currentUserId();
  if (!userId) return;
  const supabase = getSupabase();
  // RLS 已限制为本人数据,这里再带上 user_id 满足删除需有过滤条件的要求
  await supabase.from("memories").delete().eq("user_id", userId);
  await supabase.from("messages").delete().eq("user_id", userId);
  await supabase.from("companions").delete().eq("user_id", userId);
}

/* ---------------- 付费意向埋点(本地计数,非关键) ---------------- */
export function recordUpgradeIntent(): void {
  if (typeof window === "undefined") return;
  try {
    const k = "heartisle.upgradeIntentCount";
    const n = Number(window.localStorage.getItem(k) ?? "0") + 1;
    window.localStorage.setItem(k, String(n));
  } catch {
    // ignore
  }
}
