import { useState } from "react";
import { copyText } from "@/shared/lib";

export interface CopyButtonProps {
  value: string;
  label?: string;
}

type CopyState = "idle" | "copied" | "failed";

export function CopyButton({ value, label = "复制" }: CopyButtonProps) {
  const [state, setState] = useState<CopyState>("idle");

  const text = state === "copied" ? "已复制" : state === "failed" ? "复制失败" : label;

  return (
    <button
      type="button"
      className="button button--ghost"
      disabled={!value}
      onClick={async () => {
        const ok = await copyText(value);
        setState(ok ? "copied" : "failed");
        window.setTimeout(() => setState("idle"), 1600);
      }}
    >
      {text}
    </button>
  );
}
