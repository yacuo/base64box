import { useState } from "react";
import { fileToBase64 } from "@base64box/file-to-base64";
import { formatBytes } from "@/shared/lib";

export function useFileToBase64() {
  const [file, setFile] = useState<File | null>(null);
  const [dataUri, setDataUri] = useState(false);
  const [output, setOutput] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function run(target: File, asDataUri: boolean) {
    setLoading(true);
    setError(null);

    try {
      setOutput(await fileToBase64(target, { dataUri: asDataUri }));
    } catch (cause) {
      setOutput("");
      setError(cause instanceof Error ? cause.message : "转换失败");
    } finally {
      setLoading(false);
    }
  }

  function select(next: File) {
    setFile(next);
    void run(next, dataUri);
  }

  function toggleDataUri(next: boolean) {
    setDataUri(next);
    if (file) void run(file, next);
  }

  return {
    file,
    dataUri,
    toggleDataUri,
    output,
    error,
    loading,
    select,
    meta: file ? `${file.name} · ${formatBytes(file.size)}` : "尚未选择文件",
  };
}
