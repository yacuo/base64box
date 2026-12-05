import { useMemo, useState } from "react";
import { encodeBase64 } from "@base64box/base64-encode";
import { formatBytes, utf8ToBytes } from "@/shared/lib";

export function useBase64Encode() {
  const [input, setInput] = useState("Hello, Base64Box!");
  const [urlSafe, setUrlSafe] = useState(false);
  const [padding, setPadding] = useState(true);

  const result = useMemo(() => {
    try {
      const bytes = utf8ToBytes(input);
      const value = encodeBase64(bytes, { urlSafe, padding });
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
  }, [input, urlSafe, padding]);

  return { input, setInput, urlSafe, setUrlSafe, padding, setPadding, result };
}
