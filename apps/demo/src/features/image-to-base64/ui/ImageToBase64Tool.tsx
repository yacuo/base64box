import { CopyButton, ErrorText, FileDrop, TextArea } from "@/shared/ui";
import { ToolWorkbench } from "@/widgets/tool-workbench";
import { useImageToBase64 } from "../model/useImageToBase64";

export function ImageToBase64Tool() {
  const tool = useImageToBase64();

  return (
    <ToolWorkbench
      input={
        <FileDrop
          accept="image/*"
          title="选择图片"
          hint="支持 PNG / JPEG / GIF / WebP / BMP / SVG"
          fileName={tool.file?.name ?? null}
          disabled={tool.loading}
          onFile={tool.select}
        />
      }
      output={
        <div className="preview">
          <TextArea
            label="data URI"
            value={tool.info?.dataUri ?? ""}
            readOnly
            rows={7}
            action={<CopyButton value={tool.info?.dataUri ?? ""} />}
            placeholder="选择图片后生成"
          />
          <div className="preview__frame">
            {tool.info ? (
              <img src={tool.info.dataUri} alt="图片预览" />
            ) : (
              <span className="field__hint">预览会显示在这里</span>
            )}
          </div>
        </div>
      }
      meta={tool.meta}
      status={<ErrorText>{tool.error}</ErrorText>}
    />
  );
}
