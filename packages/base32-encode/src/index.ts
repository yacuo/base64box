const ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZ234567";

export interface Base32EncodeOptions {
  /** 是否保留末尾的 `=` 补位，默认 `true`。 */
  padding?: boolean;
}

/**
 * 把字节数组编码为 Base32（RFC 4648）字符串。
 */
export function encodeBase32(bytes: Uint8Array, options: Base32EncodeOptions = {}): string {
  const { padding = true } = options;
  let bits = 0;
  let value = 0;
  let output = "";

  for (const byte of bytes) {
    value = (value << 8) | byte;
    bits += 8;

    while (bits >= 5) {
      output += ALPHABET[(value >>> (bits - 5)) & 31];
      bits -= 5;
    }
  }

  if (bits > 0) {
    output += ALPHABET[(value << (5 - bits)) & 31];
  }

  if (!padding) return output;

  while (output.length % 8 !== 0) output += "=";
  return output;
}
