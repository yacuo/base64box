import { useMemo, useState } from "react";
import { md5Hex } from "@base64box/md5";
import { utf8ToBytes } from "@/shared/lib";

export function useMd5() {
  const [input, setInput] = useState("hello");

  const result = useMemo(() => {
    try {
      const value = md5Hex(input);
      return {
        value,
        error: null as string | null,
        meta: `32 位十六进制 · ${utf8ToBytes(input).length} 字节输入`,
      };
    } catch (error) {
      return {
        value: "",
        error: error instanceof Error ? error.message : "计算失败",
        meta: "",
      };
    }
  }, [input]);

  return { input, setInput, result };
}
