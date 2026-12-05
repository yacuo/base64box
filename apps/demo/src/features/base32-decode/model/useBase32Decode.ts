import { useMemo, useState } from "react";
import { decodeBase32 } from "@base64box/base32-decode";
import { bytesToUtf8 } from "@/shared/lib";

export function useBase32Decode() {
  const [input, setInput] = useState("NBSWY3DP");
  const [padding, setPadding] = useState(true);

  const result = useMemo(() => {
    try {
      const bytes = decodeBase32(input, { padding });
      return {
        value: bytesToUtf8(bytes),
        error: null as string | null,
        meta: `${bytes.length} 字节`,
      };
    } catch (error) {
      return {
        value: "",
        error: error instanceof Error ? error.message : "解码失败",
        meta: "",
      };
    }
  }, [input, padding]);

  return { input, setInput, padding, setPadding, result };
}
