"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import type { UIMessage } from "ai";
import { getCompanion, getMessages } from "@/lib/storage";
import { getPersona } from "@/lib/personas";
import type { Companion } from "@/lib/types";
import ChatRoom from "@/components/chat/ChatRoom";

/** 加载门控:在拿到 companion 与初始消息前不挂载 useChat,避免初始化竞态 */
export default function ChatPage() {
  const router = useRouter();
  const [state, setState] = useState<{
    companion: Companion;
    initial: UIMessage[];
  } | null>(null);

  useEffect(() => {
    const companion = getCompanion();
    if (!companion) {
      router.replace("/onboarding");
      return;
    }
    let stored = getMessages();
    // 新角色首聊:用人设开场白作为第一条 assistant 消息(PRD 2.3 空状态)
    if (stored.length === 0) {
      const persona = getPersona(companion.personaPresetId);
      if (persona?.opener) {
        stored = [
          {
            id: "opener",
            role: "assistant",
            content: persona.opener,
            createdAt: new Date().toISOString(),
          },
        ];
      }
    }
    const initial: UIMessage[] = stored.map((m) => ({
      id: m.id,
      role: m.role,
      parts: [{ type: "text", text: m.content }],
    }));
    setState({ companion, initial });
  }, [router]);

  if (!state) return null;

  return <ChatRoom companion={state.companion} initialMessages={state.initial} />;
}
