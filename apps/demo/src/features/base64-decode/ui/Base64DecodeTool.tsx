import { CopyButton, ErrorText, TextArea, Toggle } from "@/shared/ui";
import { ToolWorkbench } from "@/widgets/tool-workbench";
import { useBase64Decode } from "../model/useBase64Decode";

export function Base64DecodeTool() {
  const tool = useBase64Decode();

  return (
    <ToolWorkbench
      options={
        <>
          <Toggle label="URL-safe" checked={tool.urlSafe} onChange={tool.setUrlSafe} />
          <Toggle
            label="允许缺少补位"
            checked={tool.allowMissingPadding}
            onChange={tool.setAllowMissingPadding}
          />
        </>
      }
      input={
        <TextArea
          label="输入 Base64"
          value={tool.input}
          onChange={tool.setInput}
          placeholder="粘贴 Base64 字符串"
          hint="空白字符会被自动忽略"
        />
      }
      output={
        <TextArea
          label="解码结果"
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
