const ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";

export class Base64BoxError extends Error {
  readonly code: string;

  constructor(code: string, message?: string) {
    super(message ?? code);
    this.name = "Base64BoxError";
    this.code = code;
  }
}

export interface FileToBase64Options {
  /** 返回完整 data URI，默认只返回 Base64。 */
  dataUri?: boolean;
  /** 覆盖 data URI 中声明的 MIME。 */
  mime?: string;
}

function encodeBytes(bytes: Uint8Array): string {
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

  return output;
}

/**
 * 读取浏览器 File / Blob，输出 Base64 或 data URI。
 */
export async function fileToBase64(file: Blob, options: FileToBase64Options = {}): Promise<string> {
  if (!file || typeof file.arrayBuffer !== "function") {
    throw new Base64BoxError("INVALID_FILE", "Expected a File or Blob.");
  }

  const bytes = new Uint8Array(await file.arrayBuffer());
  const base64 = encodeBytes(bytes);

  if (!options.dataUri) return base64;

  const mime = options.mime ?? (file.type || "application/octet-stream");
  return `data:${mime};base64,${base64}`;
}
