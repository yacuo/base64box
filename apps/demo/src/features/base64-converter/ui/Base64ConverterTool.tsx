import { CopyButton, ErrorText, Segmented, TextArea, Toggle } from "@/shared/ui";
import { ToolWorkbench } from "@/widgets/tool-workbench";
import { useBase64Converter } from "../model/useBase64Converter";

export function Base64ConverterTool() {
  const tool = useBase64Converter();

  return (
    <ToolWorkbench
      options={
        <>
          <Segmented
            label="目标格式"
            value={tool.target}
            onChange={tool.setTarget}
            options={[
              { value: "standard", label: "标准 Base64" },
              { value: "url-safe", label: "URL-safe" },
            ]}
          />
          <Toggle label="输出补位" checked={tool.padding} onChange={tool.setPadding} />
        </>
      }
      input={
        <TextArea
          label="输入 Base64"
          value={tool.input}
          onChange={tool.setInput}
          placeholder="粘贴 Base64 字符串"
          hint="只做字符集和补位转换，不解码内容"
        />
      }
      output={
        <TextArea
          label="转换结果"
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
