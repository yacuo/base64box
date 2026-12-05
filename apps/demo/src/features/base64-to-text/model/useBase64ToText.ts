import { useMemo, useState } from "react";
import { base64ToText } from "@base64box/base64-to-text";

export function useBase64ToText() {
  const [input, setInput] = useState("5L2g5aW9");
  const [urlSafe, setUrlSafe] = useState(false);
  const [strict, setStrict] = useState(false);

  const result = useMemo(() => {
    try {
      const value = base64ToText(input, { urlSafe, strict });
      return { value, error: null as string | null, meta: `${value.length} 字符` };
    } catch (error) {
      return {
        value: "",
        error: error instanceof Error ? error.message : "解码失败",
        meta: "",
      };
    }
  }, [input, urlSafe, strict]);

  return { input, setInput, urlSafe, setUrlSafe, strict, setStrict, result };
}
