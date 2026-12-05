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

export interface PdfBase64Result {
  base64: string;
  dataUri: string;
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
 * 把 PDF 文件转成 Base64 / data URI，并校验 `%PDF-` 文件头。
 */
export async function pdfToBase64(file: Blob): Promise<PdfBase64Result> {
  if (!file || typeof file.arrayBuffer !== "function") {
    throw new Base64BoxError("INVALID_FILE", "Expected a PDF File or Blob.");
  }

  const bytes = new Uint8Array(await file.arrayBuffer());

  if (!hasPdfHeader(bytes)) {
    throw new Base64BoxError("NOT_PDF", "The selected file is not a PDF.");
  }

  const base64 = encodeBytes(bytes);

  return {
    base64,
    dataUri: `data:application/pdf;base64,${base64}`,
    size: bytes.length,
  };
}
