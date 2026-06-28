"use client";

interface ConfirmDialogProps {
  open: boolean;
  title: string;
  description?: string;
  confirmLabel?: string;
  cancelLabel?: string;
  danger?: boolean;
  onConfirm: () => void;
  onCancel: () => void;
}

export default function ConfirmDialog({
  open,
  title,
  description,
  confirmLabel = "确定",
  cancelLabel = "取消",
  danger,
  onConfirm,
  onCancel,
}: ConfirmDialogProps) {
  if (!open) return null;
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
      onClick={onCancel}
    >
      <div
        className="w-full max-w-sm rounded-card border border-hairline bg-surface p-5"
        onClick={(e) => e.stopPropagation()}
      >
        <h3 className="text-base font-medium text-primary">{title}</h3>
        {description && (
          <p className="mt-2 text-sm leading-relaxed text-secondary">
            {description}
          </p>
        )}
        <div className="mt-5 flex justify-end gap-2">
          <button
            onClick={onCancel}
            className="rounded-bubble px-4 py-2 text-sm text-secondary transition hover:text-primary"
          >
            {cancelLabel}
          </button>
          <button
            onClick={onConfirm}
            className={`rounded-bubble px-4 py-2 text-sm font-medium transition ${
              danger
                ? "bg-danger/15 text-danger hover:bg-danger/25"
                : "bg-accent text-base hover:bg-accent-hover"
            }`}
          >
            {confirmLabel}
          </button>
        </div>
      </div>
    </div>
  );
}
