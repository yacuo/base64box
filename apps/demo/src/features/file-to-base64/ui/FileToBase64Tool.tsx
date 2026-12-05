import { CopyButton, ErrorText, FileDrop, TextArea, Toggle } from "@/shared/ui";
import { ToolWorkbench } from "@/widgets/tool-workbench";
import { useFileToBase64 } from "../model/useFileToBase64";

export function FileToBase64Tool() {
  const tool = useFileToBase64();

  return (
    <ToolWorkbench
      options={
        <Toggle label="返回 data URI" checked={tool.dataUri} onChange={tool.toggleDataUri} />
      }
      input={
        <FileDrop
          accept="*/*"
          title="选择任意文件"
          fileName={tool.file?.name ?? null}
          disabled={tool.loading}
          onFile={tool.select}
        />
      }
      output={
        <TextArea
          label="Base64 输出"
          value={tool.output}
          readOnly
          action={<CopyButton value={tool.output} />}
          hint={tool.loading ? "读取中…" : undefined}
        />
      }
      meta={tool.meta}
      status={<ErrorText>{tool.error}</ErrorText>}
    />
  );
}
