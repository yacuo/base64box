const ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";

export class Base64BoxError extends Error {
  readonly code: string;

  constructor(code: string, message?: string) {
    super(message ?? code);
    this.name = "Base64BoxError";
    this.code = code;
  }
}

export interface Base64ToTextOptions {
  /** 允许 `-` / `_` 形式的 URL-safe 输入。 */
  urlSafe?: boolean;
  /** 允许省略末尾的 `=` 补位，默认 `true`。 */
  allowMissingPadding?: boolean;
  /** 遇到非 UTF-8 字节时抛错，默认 `false`（替换为 U+FFFD）。 */
  strict?: boolean;
}

/**
 * 把 Base64 字符串解码为 UTF-8 文本。
 */
export function base64ToText(input: string, options: Base64ToTextOptions = {}): string {
  const { strict = false, ...decodeOptions } = options;
  const bytes = decodeToBytes(input, decodeOptions);

  try {
    return new TextDecoder("utf-8", { fatal: strict }).decode(bytes);
  } catch {
    throw new Base64BoxError(
      "INVALID_UTF8",
      "Decoded bytes are not valid UTF-8. Use { strict: false } for replacement characters.",
    );
  }
}

function decodeToBytes(
  input: string,
  options: { urlSafe?: boolean; allowMissingPadding?: boolean },
): Uint8Array {
  const { urlSafe = false, allowMissingPadding = true } = options;
  const cleaned = input.replace(/\s+/g, "");

  if (cleaned === "") return new Uint8Array(0);

  if (!urlSafe && /[-_]/.test(cleaned)) {
    throw new Base64BoxError(
      "INVALID_BASE64",
      "Input contains URL-safe characters. Pass { urlSafe: true }.",
    );
  }

  const match = /^([A-Za-z0-9+/_-]*)(={0,2})$/.exec(cleaned);
  if (!match) {
    throw new Base64BoxError(
      "INVALID_BASE64",
      "Input contains characters outside the Base64 alphabet.",
    );
  }

  const body = (match[1] ?? "").replace(/-/g, "+").replace(/_/g, "/");
  const paddingCount = cleaned.length - body.length;
  const remainder = body.length % 4;

  if (remainder === 1) {
    throw new Base64BoxError("INVALID_BASE64", "Invalid Base64 length.");
  }

  if (paddingCount > 0) {
    if (remainder === 0 || paddingCount !== 4 - remainder) {
      throw new Base64BoxError("INVALID_PADDING", "Invalid Base64 padding.");
    }
  } else if (!allowMissingPadding && remainder !== 0) {
    throw new Base64BoxError("INVALID_PADDING", "Base64 padding is required.");
  }

  const output = new Uint8Array(Math.floor((body.length * 6) / 8));
  let bits = 0;
  let value = 0;
  let index = 0;

  for (let position = 0; position < body.length; position += 1) {
    const char = body[position] ?? "";
    const digit = ALPHABET.indexOf(char);

    if (digit === -1) {
      throw new Base64BoxError(
        "INVALID_BASE64",
        `Unexpected character "${char}" at position ${position + 1}.`,
      );
    }

    value = (value << 6) | digit;
    bits += 6;

    if (bits >= 8) {
      bits -= 8;
      output[index] = (value >>> bits) & 0xff;
      index += 1;
    }
  }

  return output;
}
