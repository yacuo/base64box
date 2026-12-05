import { CopyButton, ErrorText, TextArea } from "@/shared/ui";
import { ToolWorkbench } from "@/widgets/tool-workbench";
import { downloadUrl } from "@/shared/lib";
import { useBase64ToImage } from "../model/useBase64ToImage";

function extensionOf(mime: string): string {
  const subtype = mime.split("/")[1] ?? "png";
  return subtype === "jpeg" ? "jpg" : subtype;
}

export function Base64ToImageTool() {
  const tool = useBase64ToImage();
  const result = tool.result;

  return (
    <ToolWorkbench
      input={
        <TextArea
          label="Base64 / data URI"
          value={tool.input}
          onChange={tool.setInput}
          rows={12}
          action={<CopyButton value={tool.input} />}
          hint="支持裸 Base64 或 data:image/...;base64,..."
        />
      }
      output={
        <div className="preview">
          <div className="field__head">
            <span className="field__label">预览</span>
            {result ? (
              <div className="button-row">
                <button
                  type="button"
                  className="button button--ghost"
                  onClick={() => downloadUrl(result.url, `image.${extensionOf(result.mime)}`)}
                >
                  下载图片
                </button>
              </div>
            ) : null}
          </div>
          <div className="preview__frame">
            {result ? (
              <img src={result.url} alt="解码预览" />
            ) : (
              <span className="field__hint">解码成功后显示预览</span>
            )}
          </div>
        </div>
      }
      meta={tool.meta}
      status={<ErrorText>{tool.error}</ErrorText>}
    />
  );
}
