import type { ComponentType } from "react";
import type { ToolMeta } from "@/entities/tool";
import { Base64EncodeTool } from "@/features/base64-encode";
import { Base64DecodeTool } from "@/features/base64-decode";
import { Base64ConverterTool } from "@/features/base64-converter";
import { Base64ToImageTool } from "@/features/base64-to-image";
import { Base64ToPdfTool } from "@/features/base64-to-pdf";
import { Base64ToTextTool } from "@/features/base64-to-text";
import { Base32DecodeTool } from "@/features/base32-decode";
import { Base32EncodeTool } from "@/features/base32-encode";
import { FileToBase64Tool } from "@/features/file-to-base64";
import { ImageToBase64Tool } from "@/features/image-to-base64";
import { Md5Tool } from "@/features/md5";
import { PdfToBase64Tool } from "@/features/pdf-to-base64";
import { Sha256Tool } from "@/features/sha256";
import { TextToBase64Tool } from "@/features/text-to-base64";
import { CopyButton } from "@/shared/ui";

const PANELS: Record<string, ComponentType> = {
  "base64-encode": Base64EncodeTool,
  "base64-decode": Base64DecodeTool,
  "text-to-base64": TextToBase64Tool,
  "base64-to-text": Base64ToTextTool,
  "base64-converter": Base64ConverterTool,
  "base32-encode": Base32EncodeTool,
  "base32-decode": Base32DecodeTool,
  md5: Md5Tool,
  sha256: Sha256Tool,
  "file-to-base64": FileToBase64Tool,
  "image-to-base64": ImageToBase64Tool,
  "base64-to-image": Base64ToImageTool,
  "pdf-to-base64": PdfToBase64Tool,
  "base64-to-pdf": Base64ToPdfTool,
};

export function ToolDetailPage({ tool }: { tool: ToolMeta }) {
  const Panel = PANELS[tool.slug];
  const install = `npm i ${tool.packageName}`;

  return (
    <article className="detail">
      <a className="back" href="#/">
        ← 返回工具总览
      </a>

      <header className="detail__head">
        <div>
          <span className="eyebrow">{tool.category}</span>
          <h1>{tool.name}</h1>
          <p className="detail__summary">{tool.summary}</p>
        </div>
      </header>

      <div className="install">
        <code>{install}</code>
        <CopyButton value={install} label="复制安装命令" />
      </div>

      {Panel ? <Panel /> : <p className="error">该工具的演示尚未实现。</p>}
    </article>
  );
}
