const ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";

export class Base64BoxError extends Error {
  readonly code: string;

  constructor(code: string, message?: string) {
    super(message ?? code);
    this.name = "Base64BoxError";
    this.code = code;
  }
}

export interface ImageInfo {
  /** 不带 data URI 前缀的 Base64。 */
  base64: string;
  /** 完整 data URI。 */
  dataUri: string;
  mime: string;
  width: number;
  height: number;
  size: number;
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
 * 把浏览器里的图片 File / Blob 转成 Base64 和 data URI。
 * 只做基础 MIME 识别，不做 HEIC / AVIF 等格式转码。
 */
export async function imageToBase64(file: Blob): Promise<ImageInfo> {
  if (!file || typeof file.arrayBuffer !== "function") {
    throw new Base64BoxError("INVALID_FILE", "Expected an image File or Blob.");
  }

  const bytes = new Uint8Array(await file.arrayBuffer());
  const declared = (file.type || "").toLowerCase();
  const mime = declared.startsWith("image/") ? declared : sniffImageMime(bytes);

  if (!mime || !mime.startsWith("image/")) {
    throw new Base64BoxError("NOT_IMAGE", "The selected file is not a supported image.");
  }

  const base64 = encodeBytes(bytes);
  const { width, height } = await readDimensions(file);

  return {
    base64,
    dataUri: `data:${mime};base64,${base64}`,
    mime,
    width,
    height,
    size: bytes.length,
  };
}
