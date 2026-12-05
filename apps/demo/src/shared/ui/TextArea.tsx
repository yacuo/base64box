import type { ReactNode } from "react";

export interface TextAreaProps {
  label: string;
  value: string;
  onChange?: (value: string) => void;
  readOnly?: boolean;
  placeholder?: string;
  rows?: number;
  action?: ReactNode;
  hint?: ReactNode;
}

export function TextArea({
  label,
  value,
  onChange,
  readOnly = false,
  placeholder,
  rows = 9,
  action,
  hint,
}: TextAreaProps) {
  return (
    <div className="field">
      <div className="field__head">
        <span className="field__label">{label}</span>
        {action}
      </div>
      <textarea
        className="textarea"
        aria-label={label}
        value={value}
        rows={rows}
        readOnly={readOnly}
        placeholder={placeholder}
        spellCheck={false}
        onChange={(event) => onChange?.(event.target.value)}
      />
      {hint ? <span className="field__hint">{hint}</span> : null}
    </div>
  );
}
