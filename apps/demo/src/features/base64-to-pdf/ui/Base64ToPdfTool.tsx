import { ErrorText, TextArea } from "@/shared/ui";
import { ToolWorkbench } from "@/widgets/tool-workbench";
import { downloadUrl } from "@/shared/lib";
import { useBase64ToPdf } from "../model/useBase64ToPdf";

export function Base64ToPdfTool() {
  const tool = useBase64ToPdf();
  const result = tool.result;

  return (
    <ToolWorkbench
      input={
        <TextArea
          label="Base64 / data URI"
          value={tool.input}
          onChange={tool.setInput}
          rows={12}
          placeholder="粘贴 PDF 的 Base64 或 data:application/pdf;base64,..."
          hint="会校验解码后的 %PDF- 文件头"
        />
      }
      output={
        <div className="preview">
          <div className="field__head">
            <span className="field__label">预览</span>
            {result ? (
              <div className="button-row">
                <a
                  className="button button--ghost"
                  href={result.url}
                  target="_blank"
                  rel="noreferrer"
                >
                  新标签打开
                </a>
                <button
                  type="button"
                  className="button button--ghost"
                  onClick={() => downloadUrl(result.url, "document.pdf")}
                >
                  下载 PDF
                </button>
              </div>
            ) : null}
          </div>
          <div className="preview__frame">
            {result ? (
              <iframe src={result.url} title="PDF 预览" />
            ) : (
              <span className="field__hint">解码成功后显示 PDF 预览</span>
            )}
          </div>
        </div>
      }
      meta={tool.meta}
      status={<ErrorText>{tool.error}</ErrorText>}
    />
  );
}
