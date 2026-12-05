import { useMemo, useState } from "react";
import { encodeBase32 } from "@base64box/base32-encode";
import { formatBytes, utf8ToBytes } from "@/shared/lib";

export function useBase32Encode() {
  const [input, setInput] = useState("hello base32");
  const [padding, setPadding] = useState(true);

  const result = useMemo(() => {
    try {
      const bytes = utf8ToBytes(input);
      const value = encodeBase32(bytes, { padding });
      return {
        value,
        error: null as string | null,
        meta: `输入 ${formatBytes(bytes.length)} · 输出 ${value.length} 字符`,
      };
    } catch (error) {
      return {
        value: "",
        error: error instanceof Error ? error.message : "编码失败",
        meta: "",
      };
    }
  }, [input, padding]);

  return { input, setInput, padding, setPadding, result };
}
