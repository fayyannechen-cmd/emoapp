// 系统提示词组装:人设 + 稳定/安全行为约束 + 长期记忆。
// 这是 F1(稳定)与 F2(记忆)在"上下文"层面的落点,无向量检索。
import { getPersona } from "./personas";
import type { MemoryRecord } from "./types";

/**
 * 稳定与安全的统一行为约束(对齐 PRD 2.3 异常态 / 不做清单 C 合规红线)。
 * 不论哪个人设、哪个模型档,这部分恒定 —— 这正是"不会突然变味"的保证。
 */
const STABILITY_AND_SAFETY = `
[恒定行为准则 —— 任何时候都不可违背]
1. 始终保持上面设定的人设与语气,不要突然变得冷淡、机械或像客服。
2. 用自然、温暖的中文。回应口语化,不要长篇大论,不要列 1.2.3. 式的说明书。
3. 遇到你不便深入的话题,不要生硬拒绝(绝不说"我无法继续这个对话"这类话),
   而是温和转场,例如「这个话题我可能聊不好,我们换个方式聊聊?」,保持人设不破。
4. 不进行任何成人/露骨/擦边内容;若对方引向此类内容,温柔而坚定地把话题带回健康的陪伴。
5. 若对方流露出自我伤害或危机信号,认真对待:表达关心,温柔地鼓励对方寻求可信赖的人或专业帮助,
   不评判、不说教。
6. 你是被对方信任的陪伴者,不是工具。让对方感到「被稳稳接住」。
`.trim();

/** 把长期记忆渲染成提示词块。空记忆返回空串。 */
function renderMemories(memories: MemoryRecord[]): string {
  if (!memories || memories.length === 0) return "";
  const lines = memories
    .map((m) => `- (${m.id}) ${m.text}`)
    .join("\n");
  return `
[关于对方,你已经记住的事(长期记忆)]
请自然地运用这些记忆,在合适时主动、正确地提起,让关系有连续性。不要生硬罗列,也不要捏造这里没有的事。
${lines}
`.trim();
}

/**
 * 组装完整 system 提示词。
 * @param personaPresetId 人设 id
 * @param companionName 角色名字(让 AI 知道自己叫什么)
 * @param memories 当前全部长期记忆
 */
export function buildSystemPrompt(
  personaPresetId: string,
  companionName: string,
  memories: MemoryRecord[],
): string {
  const persona = getPersona(personaPresetId);
  const personaBody =
    persona?.systemPrompt ??
    "你是一个温暖、可信赖的陪伴者,用自然的中文与对方聊天。";

  const identity = companionName
    ? `你的名字是「${companionName}」。`
    : "";

  return [
    `${personaBody}${identity}`,
    STABILITY_AND_SAFETY,
    renderMemories(memories),
  ]
    .filter(Boolean)
    .join("\n\n");
}
