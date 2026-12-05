import { CopyButton, ErrorText, TextArea } from "@/shared/ui";
import { ToolWorkbench } from "@/widgets/tool-workbench";
import { useSha256 } from "../model/useSha256";

export function Sha256Tool() {
  const tool = useSha256();

  return (
    <ToolWorkbench
      input={
        <TextArea
          label="输入文本"
          value={tool.input}
          onChange={tool.setInput}
          placeholder="输入要计算 SHA-256 的内容"
        />
      }
      output={
        <TextArea
          label="SHA-256 摘要"
          value={tool.result.value}
          readOnly
          action={<CopyButton value={tool.result.value} />}
        />
      }
      meta={tool.result.meta}
      status={<ErrorText>{tool.result.error}</ErrorText>}
    />
  );
}
