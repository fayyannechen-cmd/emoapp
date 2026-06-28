import { getAvatar } from "@/lib/personas";

export default function Avatar({
  avatarId,
  size = 40,
}: {
  avatarId: string;
  size?: number;
}) {
  const a = getAvatar(avatarId);
  return (
    <span
      className="inline-flex shrink-0 items-center justify-center rounded-full"
      style={{
        width: size,
        height: size,
        background: a.color,
        fontSize: size * 0.5,
      }}
      aria-hidden
    >
      {a.emoji}
    </span>
  );
}
