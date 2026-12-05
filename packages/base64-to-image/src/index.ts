const ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";

export class Base64BoxError extends Error {
  readonly code: string;

  constructor(code: string, message?: string) {
    super(message ?? code);
    this.name = "Base64BoxError";
    this.code = code;
  }
}

export interface DecodedImage {
  blob: Blob;
  /** 需要自行调用 `revokeObjectUrl` 释放。 */
  url: string;
  mime: string;
  width: number;
  height: number;
  size: number;
  base64: string;
}

function decodeBytes(input: string): Uint8Array {
  const cleaned = input.replace(/\s+/g, "").replace(/-/g, "+").replace(/_/g, "/");
  const body = cleaned.replace(/=+$/, "");
  const remainder = body.length % 4;

  if (remainder === 1) {
    throw new Base64BoxError("INVALID_BASE64", "Invalid Base64 length.");
  }

  if (cleaned.length > body.length && cleaned.length % 4 !== 0) {
    throw new Base64BoxError("INVALID_PADDING", "Invalid Base64 padding.");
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

function splitDataUri(input: string): { base64: string; mime: string | null } {
  const trimmed = input.trim();
  const match = /^data:([^,]*),(.*)$/s.exec(trimmed);

  if (!match) return { base64: trimmed, mime: null };

  const meta = match[1] ?? "";
  const body = match[2] ?? "";

  if (!/;\s*base64\b/i.test(meta)) {
    throw new Base64BoxError("INVALID_DATA_URI", "Only base64 data URIs are supported.");
  }

  const mime = (meta.split(";")[0] ?? "").trim().toLowerCase() || null;
  return { base64: body, mime };
}

function sniffImageMime(bytes: Uint8Array): string | null {
  if (
    bytes.length >= 8 &&
    bytes[0] === 0x89 &&
    bytes[1] === 0x50 &&
    bytes[2] === 0x4e &&
    bytes[3] === 0x47
  ) {
    return "image/png";
  }
  if (bytes.length >= 3 && bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff) {
    return "image/jpeg";
  }
  if (bytes.length >= 6 && bytes[0] === 0x47 && bytes[1] === 0x49 && bytes[2] === 0x46) {
    return "image/gif";
  }
  if (
    bytes.length >= 12 &&
    bytes[0] === 0x52 &&
    bytes[1] === 0x49 &&
    bytes[2] === 0x46 &&
    bytes[3] === 0x46 &&
    bytes[8] === 0x57 &&
    bytes[9] === 0x45 &&
    bytes[10] === 0x42 &&
    bytes[11] === 0x50
  ) {
    return "image/webp";
  }
  if (bytes.length >= 2 && bytes[0] === 0x42 && bytes[1] === 0x4d) {
    return "image/bmp";
  }
  return null;
}

function toArrayBuffer(bytes: Uint8Array): ArrayBuffer {
  return bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.byteLength) as ArrayBuffer;
}

async function readDimensions(blob: Blob): Promise<{ width: number; height: number }> {
  if (typeof createImageBitmap !== "function") return { width: 0, height: 0 };

  try {
    const bitmap = await createImageBitmap(blob);
    const size = { width: bitmap.width, height: bitmap.height };
    bitmap.close();
    return size;
  } catch {
    return { width: 0, height: 0 };
  }
}

/**
 * 把 Base64 或图片 data URI 还原为 Blob 和 object URL。
 */
export async function base64ToImage(input: string): Promise<DecodedImage> {
  if (!input.trim()) {
    throw new Base64BoxError("EMPTY_INPUT", "Input is empty.");
  }

  const { base64, mime: declared } = splitDataUri(input);
  const bytes = decodeBytes(base64);
  const mime = declared ?? sniffImageMime(bytes);

  if (!mime || !mime.startsWith("image/")) {
    throw new Base64BoxError("NOT_IMAGE", "The input is not a supported image.");
  }

  const blob = new Blob([toArrayBuffer(bytes)], { type: mime });
  const url = URL.createObjectURL(blob);
  const { width, height } = await readDimensions(blob);

  return { blob, url, mime, width, height, size: bytes.length, base64 };
}

/**
 * 释放 `base64ToImage` 创建的 object URL。
 */
export function revokeObjectUrl(url: string): void {
  URL.revokeObjectURL(url);
}
