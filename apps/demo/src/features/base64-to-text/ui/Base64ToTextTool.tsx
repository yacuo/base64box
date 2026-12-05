import { CopyButton, ErrorText, TextArea, Toggle } from "@/shared/ui";
import { ToolWorkbench } from "@/widgets/tool-workbench";
import { useBase64ToText } from "../model/useBase64ToText";

export function Base64ToTextTool() {
  const tool = useBase64ToText();

  return (
    <ToolWorkbench
      options={
        <>
          <Toggle label="URL-safe" checked={tool.urlSafe} onChange={tool.setUrlSafe} />
          <Toggle label="严格 UTF-8" checked={tool.strict} onChange={tool.setStrict} />
        </>
      }
      input={
        <TextArea
          label="输入 Base64"
          value={tool.input}
          onChange={tool.setInput}
          placeholder="粘贴 Base64 字符串"
        />
      }
      output={
        <TextArea
          label="文本输出"
          value={tool.result.value}
          readOnly
          action={<CopyButton value={tool.result.value} />}
          placeholder="解码后的文本会出现在这里"
        />
      }
      meta={tool.result.meta}
      status={<ErrorText>{tool.result.error}</ErrorText>}
    />
  );
}
