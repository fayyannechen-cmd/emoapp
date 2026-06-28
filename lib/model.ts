// 模型层:厂商与档位集中在此,便于以后整体替换(换厂商只改这一个文件)。
// 当前通过 OpenRouter(OpenAI 兼容网关)调用 Claude 模型。
import { createOpenAICompatible } from "@ai-sdk/openai-compatible";
import type { LanguageModel } from "ai";
import type { ModelTier } from "./types";

/** OpenRouter 客户端(OpenAI 兼容协议)。密钥读 OPENROUTER_API_KEY。 */
const openrouter = createOpenAICompatible({
  name: "openrouter",
  baseURL: "https://openrouter.ai/api/v1",
  apiKey: process.env.OPENROUTER_API_KEY ?? "",
});

/**
 * 分层路由(落实 BRD 生死条件①:成本-质量)。
 * - cheap:绝大多数日常对话,最便宜且质量可控。
 * - premium:情绪高强度轮次临时升级,给更细腻的回应。
 * 用 OpenRouter 的模型 slug;换模型/换厂商只改此处。
 */
export const MODEL_IDS: Record<ModelTier, string> = {
  cheap: "anthropic/claude-haiku-4.5", // 入 $1 / 出 $5 每 1M
  premium: "anthropic/claude-sonnet-4.6", // 入 $3 / 出 $15 每 1M
};

/** 提炼用户事实的专用档(始终用最便宜档,控成本) */
export const EXTRACT_MODEL_ID = MODEL_IDS.cheap;

export function getModel(tier: ModelTier): LanguageModel {
  return openrouter(MODEL_IDS[tier]);
}

/** 记忆提炼用的模型(便宜档),集中在模型层便于替换 */
export function getExtractModel(): LanguageModel {
  return openrouter(EXTRACT_MODEL_ID);
}

/**
 * 极简情绪强度启发式:决定本轮用哪个档位。
 * 不引入额外模型调用(保持最小方案);命中情绪信号或长倾诉则升级 premium。
 * 复杂版路由留 V2(见 PRD 不做清单 B)。
 */
const EMOTION_SIGNALS = [
  "难过", "崩溃", "想哭", "好累", "撑不下去", "孤独", "焦虑", "害怕", "绝望",
  "抑郁", "压力", "痛苦", "失恋", "分手", "去世", "生病", "讨厌自己", "没意义",
  "活不下去", "想死", "救救", "救命",
];

export function pickTier(latestUserText: string): ModelTier {
  const text = (latestUserText || "").trim();
  const hitSignal = EMOTION_SIGNALS.some((w) => text.includes(w));
  // 长倾诉(>180 字)往往是情绪浓度高的时刻,一并升级
  const isLongVent = text.length > 180;
  return hitSignal || isLongVent ? "premium" : "cheap";
}
