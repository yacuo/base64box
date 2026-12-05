import { CopyButton, ErrorText, TextArea, Toggle } from "@/shared/ui";
import { ToolWorkbench } from "@/widgets/tool-workbench";
import { useBase32Decode } from "../model/useBase32Decode";

export function Base32DecodeTool() {
  const tool = useBase32Decode();

  return (
    <ToolWorkbench
      options={<Toggle label="接受补位" checked={tool.padding} onChange={tool.setPadding} />}
      input={
        <TextArea
          label="输入 Base32"
          value={tool.input}
          onChange={tool.setInput}
          placeholder="粘贴 Base32 字符串"
          hint="大小写不敏感"
        />
      }
      output={
        <TextArea
          label="解码结果"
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
