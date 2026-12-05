import { CopyButton, ErrorText, FileDrop, TextArea } from "@/shared/ui";
import { ToolWorkbench } from "@/widgets/tool-workbench";
import { usePdfToBase64 } from "../model/usePdfToBase64";

export function PdfToBase64Tool() {
  const tool = usePdfToBase64();

  return (
    <ToolWorkbench
      input={
        <FileDrop
          accept="application/pdf,.pdf"
          title="选择 PDF 文件"
          hint="会校验 %PDF- 文件头"
          fileName={tool.file?.name ?? null}
          disabled={tool.loading}
          onFile={tool.select}
        />
      }
      output={
        <TextArea
          label="Base64 输出"
          value={tool.result?.base64 ?? ""}
          readOnly
          action={<CopyButton value={tool.result?.base64 ?? ""} />}
          placeholder="选择 PDF 后生成"
          hint={tool.loading ? "读取中…" : undefined}
        />
      }
      meta={tool.meta}
      status={<ErrorText>{tool.error}</ErrorText>}
    />
  );
}
