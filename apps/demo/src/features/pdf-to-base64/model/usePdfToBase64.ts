import { useState } from "react";
import { pdfToBase64, type PdfBase64Result } from "@base64box/pdf-to-base64";
import { formatBytes } from "@/shared/lib";

export function usePdfToBase64() {
  const [file, setFile] = useState<File | null>(null);
  const [result, setResult] = useState<PdfBase64Result | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function select(next: File) {
    setFile(next);
    setLoading(true);
    setError(null);
    setResult(null);

    try {
      setResult(await pdfToBase64(next));
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "转换失败");
    } finally {
      setLoading(false);
    }
  }

  const meta = result
    ? `${formatBytes(result.size)} · 输出 ${result.base64.length} 字符`
    : file
      ? `${file.name} · ${formatBytes(file.size)}`
      : "尚未选择 PDF";

  return { file, result, error, loading, select, meta };
}
