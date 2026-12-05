export type ToolCategory = "文本编码" | "文本解码" | "格式转换" | "哈希" | "文件与图片";

export interface ToolMeta {
  slug: string;
  name: string;
  category: ToolCategory;
  summary: string;
  packageName: string;
}
