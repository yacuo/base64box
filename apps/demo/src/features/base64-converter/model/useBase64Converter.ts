import { useMemo, useState } from "react";
import {
  convertBase64,
  detectBase64Variant,
  type Base64Variant,
} from "@base64box/base64-converter";

export function useBase64Converter() {
  const [input, setInput] = useState("aGVsbG8");
  const [target, setTarget] = useState<Base64Variant>("standard");
  const [padding, setPadding] = useState(true);

  const result = useMemo(() => {
    const detected = detectBase64Variant(input);

    try {
      const value = convertBase64(input, { target, padding });
      return {
        value,
        error: null as string | null,
        meta: `识别：${detected.variant} · ${detected.padding ? "带补位" : "无补位"}`,
      };
    } catch (error) {
      return {
        value: "",
        error: error instanceof Error ? error.message : "转换失败",
        meta: "",
      };
    }
  }, [input, target, padding]);

  return { input, setInput, target, setTarget, padding, setPadding, result };
}
