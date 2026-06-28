import { convertToModelMessages, streamText, type UIMessage } from "ai";
import { getModel, MODEL_IDS, pickTier } from "@/lib/model";
import { buildSystemPrompt } from "@/lib/prompt";
import { RECENT_MESSAGES_WINDOW } from "@/lib/storage";
import type { MemoryRecord } from "@/lib/types";

// 流式对话可能较久,放宽函数时限
export const maxDuration = 60;

interface ChatRequestBody {
  messages: UIMessage[];
  companion: { name: string; personaPresetId: string };
  memories: MemoryRecord[];
}

/** 从 UIMessage 的 parts 中拼出纯文本 */
function textOf(msg: UIMessage | undefined): string {
  if (!msg) return "";
  return msg.parts
    .filter((p): p is { type: "text"; text: string } => p.type === "text")
    .map((p) => p.text)
    .join("");
}

/**
 * 取最近 N 条作为短期记忆窗口,并保证首条是 user
 * (Anthropic 要求消息序列以 user 开头;开场白等前导 assistant 需剔除)。
 */
function toWindowedUserFirst(messages: UIMessage[]): UIMessage[] {
  const conv = messages.filter(
    (m) => m.role === "user" || m.role === "assistant",
  );
  const windowed = conv.slice(-RECENT_MESSAGES_WINDOW);
  const firstUser = windowed.findIndex((m) => m.role === "user");
  return firstUser === -1 ? [] : windowed.slice(firstUser);
}

export async function POST(req: Request) {
  if (!process.env.OPENROUTER_API_KEY) {
    return new Response(
      JSON.stringify({
        error: "服务端未配置 OPENROUTER_API_KEY,请在项目根目录的 .env.local 中填写后重启。",
      }),
      { status: 500, headers: { "content-type": "application/json" } },
    );
  }

  let body: ChatRequestBody;
  try {
    body = (await req.json()) as ChatRequestBody;
  } catch {
    return new Response(JSON.stringify({ error: "请求体解析失败" }), {
      status: 400,
      headers: { "content-type": "application/json" },
    });
  }

  const { messages = [], companion, memories = [] } = body;

  const latestUserText = textOf(
    [...messages].reverse().find((m) => m.role === "user"),
  );
  const tier = pickTier(latestUserText);

  const system = buildSystemPrompt(
    companion?.personaPresetId ?? "",
    companion?.name ?? "",
    memories,
  );

  const result = streamText({
    model: getModel(tier),
    system,
    messages: await convertToModelMessages(toWindowedUserFirst(messages)),
    onFinish: ({ usage }) => {
      // 埋点(PRD 1.2 验收 / BRD 生死条件①):每轮记录模型档与 token 成本
      console.log(
        `[chat] tier=${tier} model=${MODEL_IDS[tier]} ` +
          `in=${usage?.inputTokens ?? "?"} out=${usage?.outputTokens ?? "?"}`,
      );
    },
  });

  return result.toUIMessageStreamResponse();
}
