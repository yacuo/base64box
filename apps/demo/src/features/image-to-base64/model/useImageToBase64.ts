import { useState } from "react";
import { imageToBase64, type ImageInfo } from "@base64box/image-to-base64";
import { formatBytes } from "@/shared/lib";

export function useImageToBase64() {
  const [file, setFile] = useState<File | null>(null);
  const [info, setInfo] = useState<ImageInfo | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function select(next: File) {
    setFile(next);
    setLoading(true);
    setError(null);
    setInfo(null);

    try {
      setInfo(await imageToBase64(next));
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "转换失败");
    } finally {
      setLoading(false);
    }
  }

  const meta = info
    ? `${info.mime} · ${info.width}×${info.height} · ${formatBytes(info.size)}`
    : file
      ? `${file.name} · ${formatBytes(file.size)}`
      : "尚未选择图片";

  return { file, info, error, loading, select, meta };
}
