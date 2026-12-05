import type { ToolCategory, ToolMeta } from "./types";

export const TOOL_CATEGORIES: ToolCategory[] = [
  "文本编码",
  "文本解码",
  "格式转换",
  "哈希",
  "文件与图片",
];

export const TOOLS: ToolMeta[] = [
  {
    slug: "base64-encode",
    name: "Base64 编码",
    category: "文本编码",
    summary: "把 UTF-8 文本编码为标准或 URL-safe Base64。",
    packageName: "@base64box/base64-encode",
  },
  {
    slug: "text-to-base64",
    name: "文本转 Base64",
    category: "文本编码",
    summary: "面向文本的 Base64 编码，自动处理 UTF-8。",
    packageName: "@base64box/text-to-base64",
  },
  {
    slug: "base32-encode",
    name: "Base32 编码",
    category: "文本编码",
    summary: "RFC 4648 Base32 编码，支持补位开关。",
    packageName: "@base64box/base32-encode",
  },
  {
    slug: "base64-decode",
    name: "Base64 解码",
    category: "文本解码",
    summary: "把 Base64 解码成原始字节，同时展示十六进制。",
    packageName: "@base64box/base64-decode",
  },
  {
    slug: "base64-to-text",
    name: "Base64 转文本",
    category: "文本解码",
    summary: "宽松解码为 UTF-8 文本，非法字节替换为 �。",
    packageName: "@base64box/base64-to-text",
  },
  {
    slug: "base32-decode",
    name: "Base32 解码",
    category: "文本解码",
    summary: "把 Base32 字符串还原为原始字节。",
    packageName: "@base64box/base32-decode",
  },
  {
    slug: "base64-converter",
    name: "Base64 互转",
    category: "格式转换",
    summary: "标准与 URL-safe 字母表互转，可增删补位。",
    packageName: "@base64box/base64-converter",
  },
  {
    slug: "md5",
    name: "MD5 哈希",
    category: "哈希",
    summary: "纯 JS 同步 MD5，适合校验与缓存键。",
    packageName: "@base64box/md5",
  },
  {
    slug: "sha256",
    name: "SHA-256 哈希",
    category: "哈希",
    summary: "纯 JS 同步 SHA-256 摘要。",
    packageName: "@base64box/sha256",
  },
  {
    slug: "file-to-base64",
    name: "文件转 Base64",
    category: "文件与图片",
    summary: "任意文件转 Base64 或 data URI。",
    packageName: "@base64box/file-to-base64",
  },
  {
    slug: "image-to-base64",
    name: "图片转 Base64",
    category: "文件与图片",
    summary: "读取图片并输出 Base64、data URI 与尺寸。",
    packageName: "@base64box/image-to-base64",
  },
  {
    slug: "base64-to-image",
    name: "Base64 转图片",
    category: "文件与图片",
    summary: "把 Base64 图片还原成 Blob 并即时预览。",
    packageName: "@base64box/base64-to-image",
  },
  {
    slug: "pdf-to-base64",
    name: "PDF 转 Base64",
    category: "文件与图片",
    summary: "校验 PDF 文件头后转成 Base64。",
    packageName: "@base64box/pdf-to-base64",
  },
  {
    slug: "base64-to-pdf",
    name: "Base64 转 PDF",
    category: "文件与图片",
    summary: "把 Base64 PDF 还原成可预览、可下载的文件。",
    packageName: "@base64box/base64-to-pdf",
  },
];

export function getTool(slug: string): ToolMeta | undefined {
  return TOOLS.find((tool) => tool.slug === slug);
}
