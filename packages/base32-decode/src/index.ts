const ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZ234567";
const INVALID_LENGTHS = new Set([1, 3, 6]);

export class Base64BoxError extends Error {
  readonly code: string;

  constructor(code: string, message?: string) {
    super(message ?? code);
    this.name = "Base64BoxError";
    this.code = code;
  }
}

export interface Base32DecodeOptions {
  /** 输入是否允许带 `=` 补位，默认 `true`。 */
  padding?: boolean;
}

/**
 * 把 Base32（RFC 4648）字符串解码为原始字节。空白字符会被忽略，大小写不敏感。
 */
export function decodeBase32(input: string, options: Base32DecodeOptions = {}): Uint8Array {
  const { padding = true } = options;
  const cleaned = input.replace(/\s+/g, "").toUpperCase();

  if (cleaned === "") return new Uint8Array(0);

  let body = cleaned;

  if (padding) {
    const bodyMatch = /^([A-Z2-7]*)(=*)$/.exec(cleaned);
    if (!bodyMatch) {
      const badIndex = Array.from(cleaned).findIndex((char) => !/[A-Z2-7=]/.test(char));
      const bad = cleaned[badIndex] ?? "";
      throw new Base64BoxError(
        "INVALID_BASE32",
        `Input is not valid Base32. Unexpected "${bad}" at position ${badIndex + 1}.`,
      );
    }

    body = bodyMatch[1] ?? "";
    const padCount = cleaned.length - body.length;

    if (padCount > 6) {
      throw new Base64BoxError("INVALID_BASE32", "Too much Base32 padding.");
    }

    if (padCount > 0 && (body.length + padCount) % 8 !== 0) {
      throw new Base64BoxError("INVALID_BASE32", "Invalid Base32 padding.");
    }
  } else if (cleaned.includes("=")) {
    throw new Base64BoxError("INVALID_BASE32", "Input contains padding while padding is disabled.");
  }

  if (INVALID_LENGTHS.has(body.length % 8)) {
    throw new Base64BoxError("INVALID_BASE32", "Invalid Base32 length.");
  }

  let bits = 0;
  let value = 0;
  const output: number[] = [];

  for (let index = 0; index < body.length; index += 1) {
    const char = body[index] ?? "";
    const digit = ALPHABET.indexOf(char);

    if (digit === -1) {
      throw new Base64BoxError(
        "INVALID_BASE32",
        `Input is not valid Base32. Unexpected "${char}" at position ${index + 1}.`,
      );
    }

    value = (value << 5) | digit;
    bits += 5;

    if (bits >= 8) {
      output.push((value >>> (bits - 8)) & 0xff);
      bits -= 8;
    }
  }

  if (bits > 0 && (value & ((1 << bits) - 1)) !== 0) {
    throw new Base64BoxError("INVALID_BASE32", "Base32 input has non-zero trailing bits.");
  }

  return Uint8Array.from(output);
}
