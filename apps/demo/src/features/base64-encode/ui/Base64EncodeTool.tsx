import { CopyButton, ErrorText, TextArea, Toggle } from "@/shared/ui";
import { ToolWorkbench } from "@/widgets/tool-workbench";
import { useBase64Encode } from "../model/useBase64Encode";

export function Base64EncodeTool() {
  const tool = useBase64Encode();

  return (
    <ToolWorkbench
      options={
        <>
          <Toggle label="URL-safe" checked={tool.urlSafe} onChange={tool.setUrlSafe} />
          <Toggle label="保留补位" checked={tool.padding} onChange={tool.setPadding} />
        </>
      }
      input={
        <TextArea
          label="输入文本"
          value={tool.input}
          onChange={tool.setInput}
          placeholder="输入要编码的文本"
          hint="文本会先按 UTF-8 转成字节，再编码成 Base64"
        />
      }
      output={
        <TextArea
          label="Base64 输出"
          value={tool.result.value}
          readOnly
          action={<CopyButton value={tool.result.value} />}
          placeholder="编码结果会实时出现在这里"
        />
      }
      meta={tool.result.meta}
      status={<ErrorText>{tool.result.error}</ErrorText>}
    />
  );
}
