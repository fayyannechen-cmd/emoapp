// 心屿 / Heart Isle — 全局数据类型(对齐 docs/04-PRD.md 第 2 节)

export type Role = "user" | "assistant";

/** 模型档位:仅后端/埋点使用,前端不向用户暴露(PRD 2.3 StabilityBadge) */
export type ModelTier = "cheap" | "premium";

/** 一条对话消息 */
export interface ChatMessage {
  id: string;
  role: Role;
  content: string;
  createdAt: string;
  /** 本轮回复引用到的长期记忆 id,驱动 MemoryUsedChip(PRD 2.3 / F2) */
  usedMemoryIds?: string[];
  /** 仅埋点用,前端不展示 */
  modelTier?: ModelTier;
}

/** 长期记忆条目(PRD 2.4 / F2 / F3) */
export type MemoryCategory = "preference" | "fact" | "date" | "other";

export interface MemoryRecord {
  id: string;
  text: string; // 被记住的事实,人类可读,≤200 字
  category: MemoryCategory;
  sourceMessageId?: string;
  createdAt: string;
  updatedAt: string;
}

/** 固定人设预设(PRD 2.2:不做自由人设输入,防滥用/越狱) */
export interface PersonaPreset {
  id: string;
  label: string;
  description: string;
  /** 该人设的系统提示词主体(由 prompt.ts 再包裹稳定/安全约束) */
  systemPrompt: string;
  /** 新角色首聊的主动开场白(PRD 2.3 空状态) */
  opener: string;
}

/** 预设头像(PRD 2.2:6–8 张预设,不做上传) */
export interface AvatarPreset {
  id: string;
  emoji: string;
  /** 头像底色(取自设计令牌族) */
  color: string;
}

/** 用户创建的陪伴角色(V1 仅 1 个) */
export interface Companion {
  id: string;
  name: string;
  personaPresetId: string;
  avatarId: string;
  createdAt: string;
}
