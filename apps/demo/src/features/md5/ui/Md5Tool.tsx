import { CopyButton, ErrorText, TextArea } from "@/shared/ui";
import { ToolWorkbench } from "@/widgets/tool-workbench";
import { useMd5 } from "../model/useMd5";

export function Md5Tool() {
  const tool = useMd5();

  return (
    <ToolWorkbench
      input={
        <TextArea
          label="输入文本"
          value={tool.input}
          onChange={tool.setInput}
          placeholder="输入要计算 MD5 的内容"
        />
      }
      output={
        <TextArea
          label="MD5 摘要"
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
