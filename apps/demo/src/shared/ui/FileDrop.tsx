import { useRef, useState } from "react";

export interface FileDropProps {
  accept: string;
  title: string;
  hint?: string;
  fileName?: string | null;
  disabled?: boolean;
  onFile: (file: File) => void;
}

export function FileDrop({
  accept,
  title,
  hint,
  fileName,
  disabled = false,
  onFile,
}: FileDropProps) {
  const [active, setActive] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const pick = (files: FileList | null) => {
    const file = files?.[0];
    if (file) onFile(file);
  };

  return (
    <div
      className={`drop${active ? " drop--active" : ""}`}
      role="button"
      tabIndex={0}
      aria-disabled={disabled}
      onClick={() => {
        if (!disabled) inputRef.current?.click();
      }}
      onKeyDown={(event) => {
        if (!disabled && (event.key === "Enter" || event.key === " ")) {
          event.preventDefault();
          inputRef.current?.click();
        }
      }}
      onDragOver={(event) => {
        event.preventDefault();
        if (!disabled) setActive(true);
      }}
      onDragLeave={() => setActive(false)}
      onDrop={(event) => {
        event.preventDefault();
        setActive(false);
        if (!disabled) pick(event.dataTransfer.files);
      }}
    >
      <input
        ref={inputRef}
        type="file"
        accept={accept}
        disabled={disabled}
        onChange={(event) => {
          pick(event.target.files);
          event.target.value = "";
        }}
      />
      <span className="drop__icon">⇪</span>
      <span className="drop__title">{fileName ?? title}</span>
      <span className="drop__hint">{hint ?? "点击选择文件，或拖进来"}</span>
    </div>
  );
}
