const SHIFTS = [
  7, 12, 17, 22, 7, 12, 17, 22, 7, 12, 17, 22, 7, 12, 17, 22, 5, 9, 14, 20, 5, 9, 14, 20, 5, 9, 14,
  20, 5, 9, 14, 20, 4, 11, 16, 23, 4, 11, 16, 23, 4, 11, 16, 23, 4, 11, 16, 23, 6, 10, 15, 21, 6,
  10, 15, 21, 6, 10, 15, 21, 6, 10, 15, 21,
];

const K = Array.from(
  { length: 64 },
  (_, index) => Math.floor(Math.abs(Math.sin(index + 1)) * 0x100000000) >>> 0,
);

function rotateLeft(value: number, shift: number): number {
  return ((value << shift) | (value >>> (32 - shift))) >>> 0;
}

function toBytes(input: string | Uint8Array): Uint8Array {
  return typeof input === "string" ? new TextEncoder().encode(input) : input;
}

function toHex(bytes: Uint8Array): string {
  let output = "";
  for (const byte of bytes) output += byte.toString(16).padStart(2, "0");
  return output;
}

/**
 * 计算 MD5 摘要，返回 16 字节。
 */
export function md5(input: string | Uint8Array): Uint8Array {
  const bytes = toBytes(input);
  const length = bytes.length;
  const bitLength = BigInt(length) * 8n;
  const paddedLength = (((length + 8) >>> 6) + 1) * 64;
  const buffer = new Uint8Array(paddedLength);

  buffer.set(bytes);
  buffer[length] = 0x80;

  for (let index = 0; index < 8; index += 1) {
    buffer[paddedLength - 8 + index] = Number((bitLength >> BigInt(8 * index)) & 0xffn);
  }

  let a0 = 0x67452301;
  let b0 = 0xefcdab89;
  let c0 = 0x98badcfe;
  let d0 = 0x10325476;

  const words = new Uint32Array(16);

  for (let offset = 0; offset < paddedLength; offset += 64) {
    for (let index = 0; index < 16; index += 1) {
      const base = offset + index * 4;
      words[index] =
        (buffer[base] ?? 0) |
        ((buffer[base + 1] ?? 0) << 8) |
        ((buffer[base + 2] ?? 0) << 16) |
        ((buffer[base + 3] ?? 0) << 24);
    }

    let a = a0;
    let b = b0;
    let c = c0;
    let d = d0;

    for (let index = 0; index < 64; index += 1) {
      let f: number;
      let g: number;

      if (index < 16) {
        f = (b & c) | (~b & d);
        g = index;
      } else if (index < 32) {
        f = (d & b) | (~d & c);
        g = (5 * index + 1) % 16;
      } else if (index < 48) {
        f = b ^ c ^ d;
        g = (3 * index + 5) % 16;
      } else {
        f = c ^ (b | ~d);
        g = (7 * index) % 16;
      }

      const sum = (a + f + (K[index] ?? 0) + (words[g] ?? 0)) >>> 0;
      const rotated = rotateLeft(sum, SHIFTS[index] ?? 0);
      const nextB = (b + rotated) >>> 0;

      a = d;
      d = c;
      c = b;
      b = nextB;
    }

    a0 = (a0 + a) >>> 0;
    b0 = (b0 + b) >>> 0;
    c0 = (c0 + c) >>> 0;
    d0 = (d0 + d) >>> 0;
  }

  const digest = new Uint8Array(16);
  [a0, b0, c0, d0].forEach((word, wordIndex) => {
    for (let byteIndex = 0; byteIndex < 4; byteIndex += 1) {
      digest[wordIndex * 4 + byteIndex] = (word >>> (8 * byteIndex)) & 0xff;
    }
  });

  return digest;
}

/**
 * 计算 MD5 摘要并返回小写十六进制字符串。
 */
export function md5Hex(input: string | Uint8Array): string {
  return toHex(md5(input));
}
