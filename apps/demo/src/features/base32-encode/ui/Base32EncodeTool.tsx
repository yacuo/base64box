import { CopyButton, ErrorText, TextArea, Toggle } from "@/shared/ui";
import { ToolWorkbench } from "@/widgets/tool-workbench";
import { useBase32Encode } from "../model/useBase32Encode";

export function Base32EncodeTool() {
  const tool = useBase32Encode();

  return (
    <ToolWorkbench
      options={<Toggle label="保留补位" checked={tool.padding} onChange={tool.setPadding} />}
      input={
        <TextArea
          label="输入文本"
          value={tool.input}
          onChange={tool.setInput}
          placeholder="输入要编码的文本"
        />
      }
      output={
        <TextArea
          label="Base32 输出"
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
