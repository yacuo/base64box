const ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";

export interface EncodeOptions {
  /** 使用 URL-safe 字母表：`-` 和 `_` 代替 `+` 和 `/`。 */
  urlSafe?: boolean;
  /** 是否保留末尾的 `=` 补位，默认 `true`。 */
  padding?: boolean;
}

/**
 * 把字节数组编码为 Base64 字符串。
 */
export function encodeBase64(bytes: Uint8Array, options: EncodeOptions = {}): string {
  const { urlSafe = false, padding = true } = options;
  let output = "";

  for (let index = 0; index < bytes.length; index += 3) {
    const b0 = bytes[index] ?? 0;
    const b1 = bytes[index + 1] ?? 0;
    const b2 = bytes[index + 2] ?? 0;

    output += ALPHABET[b0 >> 2];
    output += ALPHABET[((b0 & 0x03) << 4) | (b1 >> 4)];
    output += index + 1 < bytes.length ? ALPHABET[((b1 & 0x0f) << 2) | (b2 >> 6)] : "=";
    output += index + 2 < bytes.length ? ALPHABET[b2 & 0x3f] : "=";
  }

  if (urlSafe) output = output.replace(/\+/g, "-").replace(/\//g, "_");
  if (!padding) output = output.replace(/=+$/, "");
  return output;
}
