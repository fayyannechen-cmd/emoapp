import { generateText } from "ai";
import { z } from "zod";
import { getExtractModel } from "@/lib/model";
import type { MemoryRecord } from "@/lib/types";

export const maxDuration = 30;

interface ExtractRequestBody {
  userText: string;
  assistantText: string;
  memories: Pick<MemoryRecord, "id" | "text">[];
}

const ExtractSchema = z.object({
  facts: z.array(
    z.object({
      text: z.string(),
      category: z.enum(["preference", "fact", "date", "other"]),
    }),
  ),
  referencedMemoryIds: z.array(z.string()),
});

const EMPTY = { facts: [], referencedMemoryIds: [] };

/** 从模型文本里稳健地抠出 JSON(容忍 ```json 围栏与多余解说) */
function parseJsonLoose(text: string): unknown {
  let s = text.trim();
  // 去掉 ```json ... ``` 或 ``` ... ``` 围栏
  const fence = s.match(/```(?:json)?\s*([\s\S]*?)```/i);
  if (fence) s = fence[1].trim();
  // 截取第一个 { 到最后一个 }
  const start = s.indexOf("{");
  const end = s.lastIndexOf("}");
  if (start === -1 || end === -1 || end <= start) return null;
  return JSON.parse(s.slice(start, end + 1));
}

export async function POST(req: Request) {
  if (!process.env.OPENROUTER_API_KEY) {
    return Response.json(EMPTY);
  }

  let body: ExtractRequestBody;
  try {
    body = (await req.json()) as ExtractRequestBody;
  } catch {
    return Response.json(EMPTY);
  }

  const { userText = "", assistantText = "", memories = [] } = body;

  const memoryList =
    memories.length > 0
      ? memories.map((m) => `- (${m.id}) ${m.text}`).join("\n")
      : "(none)";

  const prompt = `
你在维护一个情感陪伴 AI 对用户的长期记忆。读完下面的内容,完成两件事:

1) 提炼"新的、值得长期记住的用户事实":只记关于用户本人的持久信息(偏好/重要事实/重要日期等),
   忽略寒暄、一次性情绪、转瞬即逝的闲聊;与"现有记忆"重复或意思相近的不要重复添加;
   不要记录可识别第三方身份的隐私;每条简洁(≤60字)。没有就给空数组。
2) 判断 AI 这条回复实际呼应/用到了哪些"现有记忆",给出它们的 id 列表。没有就给空数组。

现有记忆:
${memoryList}

用户刚说:
${userText}

AI 刚回复:
${assistantText}

只输出一个 JSON 对象,不要任何解释文字、不要 markdown 代码块。严格使用如下字段名与结构:
{"facts":[{"text":"中文事实","category":"preference|fact|date|other"}],"referencedMemoryIds":["id"]}
`.trim();

  try {
    const { text } = await generateText({
      model: getExtractModel(),
      prompt,
    });
    const parsed = parseJsonLoose(text);
    const result = ExtractSchema.safeParse(parsed);
    if (!result.success) {
      console.warn("[extract] schema mismatch, returning empty");
      return Response.json(EMPTY);
    }
    return Response.json(result.data);
  } catch (e) {
    console.error("[extract] failed:", e);
    return Response.json(EMPTY);
  }
}
