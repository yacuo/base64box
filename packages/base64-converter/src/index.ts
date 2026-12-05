export class Base64BoxError extends Error {
  readonly code: string;

  constructor(code: string, message?: string) {
    super(message ?? code);
    this.name = "Base64BoxError";
    this.code = code;
  }
}

export type Base64Variant = "standard" | "url-safe";

export interface ConvertOptions {
  /** 目标字母表。 */
  target: Base64Variant;
  /** 输出是否带 `=` 补位，默认 `true`。 */
  padding?: boolean;
}

export interface DetectResult {
  variant: Base64Variant | "unknown";
  padding: boolean;
}

/**
 * 识别一段 Base64 使用的是标准字母表还是 URL-safe 字母表。
 */
export function detectBase64Variant(input: string): DetectResult {
  const cleaned = input.replace(/\s+/g, "");
  const hasStandard = /[+/]/.test(cleaned);
  const hasUrlSafe = /[-_]/.test(cleaned);

  if (hasStandard && hasUrlSafe) {
    return { variant: "unknown", padding: /=+$/.test(cleaned) };
  }

  return {
    variant: hasUrlSafe ? "url-safe" : "standard",
    padding: /=+$/.test(cleaned),
  };
}

/**
 * 在标准字母表与 URL-safe 字母表之间转换，可同时控制补位。
 */
export function convertBase64(input: string, options: ConvertOptions): string {
  const { target, padding = true } = options;
  const cleaned = input.replace(/\s+/g, "").replace(/=+$/, "");

  if (!/^[A-Za-z0-9+/_-]*$/.test(cleaned)) {
    throw new Base64BoxError(
      "INVALID_BASE64",
      "Input contains characters outside the Base64 alphabet.",
    );
  }

  if (cleaned.length % 4 === 1) {
    throw new Base64BoxError("INVALID_BASE64", "Invalid Base64 length.");
  }

  let standard = cleaned.replace(/-/g, "+").replace(/_/g, "/");

  if (padding) {
    standard += "=".repeat((4 - (standard.length % 4)) % 4);
  }

  return target === "standard" ? standard : standard.replace(/\+/g, "-").replace(/\//g, "_");
}
