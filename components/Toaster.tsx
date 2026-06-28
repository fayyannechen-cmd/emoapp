"use client";

import { useEffect, useState } from "react";
import { subscribe, type ToastItem } from "@/lib/toast";

const KIND_STYLE: Record<ToastItem["kind"], string> = {
  info: "border-hairline text-primary",
  success: "border-success/40 text-success",
  error: "border-danger/40 text-danger",
};

export default function Toaster() {
  const [items, setItems] = useState<ToastItem[]>([]);
  useEffect(() => subscribe(setItems), []);

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-6 z-50 flex flex-col items-center gap-2 px-4">
      {items.map((t) => (
        <div
          key={t.id}
          className={`pointer-events-auto rounded-card border bg-surface px-4 py-2.5 text-sm shadow-lg ${KIND_STYLE[t.kind]}`}
        >
          {t.message}
        </div>
      ))}
    </div>
  );
}
