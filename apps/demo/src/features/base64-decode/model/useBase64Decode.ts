import { useMemo, useState } from "react";
import { decodeBase64 } from "@base64box/base64-decode";
import { bytesToHex, bytesToUtf8 } from "@/shared/lib";

export function useBase64Decode() {
  const [input, setInput] = useState("5L2g5aW977yMQmFzZTY0");
  const [urlSafe, setUrlSafe] = useState(false);
  const [allowMissingPadding, setAllowMissingPadding] = useState(true);

  const result = useMemo(() => {
    try {
      const bytes = decodeBase64(input, { urlSafe, allowMissingPadding });
      const hex = bytesToHex(bytes);
      return {
        value: bytesToUtf8(bytes),
        error: null as string | null,
        meta: `${bytes.length} 字节 · hex ${hex.slice(0, 40)}${hex.length > 40 ? "…" : ""}`,
      };
    } catch (error) {
      return {
        value: "",
        error: error instanceof Error ? error.message : "解码失败",
        meta: "",
      };
    }
  }, [input, urlSafe, allowMissingPadding]);

  return {
    input,
    setInput,
    urlSafe,
    setUrlSafe,
    allowMissingPadding,
    setAllowMissingPadding,
    result,
  };
}
