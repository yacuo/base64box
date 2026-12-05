const ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
const PDF_HEADER = [0x25, 0x50, 0x44, 0x46, 0x2d];

export class Base64BoxError extends Error {
  readonly code: string;

  constructor(code: string, message?: string) {
    super(message ?? code);
    this.name = "Base64BoxError";
    this.code = code;
  }
}

export interface PdfResult {
  blob: Blob;
  /** 需要自行调用 `revokeObjectUrl` 释放。 */
  url: string;
  size: number;
  base64: string;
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

  return { base64: body, mime: (meta.split(";")[0] ?? "").trim().toLowerCase() || null };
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

function toArrayBuffer(bytes: Uint8Array): ArrayBuffer {
  return bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.byteLength) as ArrayBuffer;
}

function hasPdfHeader(bytes: Uint8Array): boolean {
  const limit = Math.min(bytes.length - PDF_HEADER.length, 1024);

  for (let offset = 0; offset <= limit; offset += 1) {
    let matched = true;

    for (let index = 0; index < PDF_HEADER.length; index += 1) {
      if (bytes[offset + index] !== PDF_HEADER[index]) {
        matched = false;
        break;
      }
    }

    if (matched) return true;
  }

  return false;
}

/**
 * 把 Base64 或 PDF data URI 还原成 Blob 和 object URL。
 */
export async function base64ToPdf(input: string): Promise<PdfResult> {
  if (!input.trim()) {
    throw new Base64BoxError("EMPTY_INPUT", "Input is empty.");
  }

  const { base64 } = splitDataUri(input);
  const bytes = decodeBytes(base64);

  if (!hasPdfHeader(bytes)) {
    throw new Base64BoxError("NOT_PDF", "The decoded bytes are not a PDF.");
  }

  const blob = new Blob([toArrayBuffer(bytes)], { type: "application/pdf" });
  const url = URL.createObjectURL(blob);

  return { blob, url, size: bytes.length, base64 };
}

/**
 * 释放 `base64ToPdf` 创建的 object URL。
 */
export function revokeObjectUrl(url: string): void {
  URL.revokeObjectURL(url);
}
