import { CopyButton, ErrorText, TextArea, Toggle } from "@/shared/ui";
import { ToolWorkbench } from "@/widgets/tool-workbench";
import { useTextToBase64 } from "../model/useTextToBase64";

export function TextToBase64Tool() {
  const tool = useTextToBase64();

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
          placeholder="输入任意文本，包括中文和 emoji"
        />
      }
      output={
        <TextArea
          label="Base64 输出"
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
