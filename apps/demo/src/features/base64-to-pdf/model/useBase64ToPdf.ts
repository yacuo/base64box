import { useEffect, useState } from "react";
import { base64ToPdf, revokeObjectUrl, type PdfResult } from "@base64box/base64-to-pdf";
import { formatBytes } from "@/shared/lib";

export function useBase64ToPdf() {
  const [input, setInput] = useState("");
  const [result, setResult] = useState<PdfResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!input.trim()) {
      setResult(null);
      setError(null);
      return;
    }

    let cancelled = false;
    let created: string | null = null;

    setResult(null);
    setError(null);

    base64ToPdf(input)
      .then((next) => {
        if (cancelled) {
          revokeObjectUrl(next.url);
          return;
        }
        created = next.url;
        setResult(next);
      })
      .catch((cause) => {
        if (!cancelled) {
          setError(cause instanceof Error ? cause.message : "解码失败");
        }
      });

    return () => {
      cancelled = true;
      if (created) revokeObjectUrl(created);
    };
  }, [input]);

  const meta = result ? `${formatBytes(result.size)} · 已生成 PDF` : "";

  return { input, setInput, result, error, meta };
}
