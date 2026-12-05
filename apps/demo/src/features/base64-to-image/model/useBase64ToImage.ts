import { useEffect, useState } from "react";
import { base64ToImage, revokeObjectUrl, type DecodedImage } from "@base64box/base64-to-image";
import { formatBytes } from "@/shared/lib";

const SAMPLE =
  "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNkYAAAAAYAAjCB0C8AAAAASUVORK5CYII=";

export function useBase64ToImage() {
  const [input, setInput] = useState(SAMPLE);
  const [result, setResult] = useState<DecodedImage | null>(null);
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

    base64ToImage(input)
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

  const meta = result
    ? `${result.mime} · ${result.width}×${result.height} · ${formatBytes(result.size)}`
    : "";

  return { input, setInput, result, error, meta };
}
