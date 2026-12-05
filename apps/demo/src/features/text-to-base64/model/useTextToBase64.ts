import { useMemo, useState } from "react";
import { textToBase64 } from "@base64box/text-to-base64";

export function useTextToBase64() {
  const [input, setInput] = useState("你好，Base64Box");
  const [urlSafe, setUrlSafe] = useState(false);
  const [padding, setPadding] = useState(true);

  const result = useMemo(() => {
    try {
      const value = textToBase64(input, { urlSafe, padding });
      return {
        value,
        error: null as string | null,
        meta: `${input.length} 字符 · 输出 ${value.length} 字符`,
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
