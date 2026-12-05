import type { ReactNode } from "react";

export interface ToolWorkbenchProps {
  options?: ReactNode;
  input: ReactNode;
  output: ReactNode;
  meta?: ReactNode;
  status?: ReactNode;
}

export function ToolWorkbench({ options, input, output, meta, status }: ToolWorkbenchProps) {
  return (
    <section className="workbench">
      {options ? <div className="workbench__options">{options}</div> : null}
      <div className="workbench__grid">
        {input}
        {output}
      </div>
      <div className="workbench__footer">
        <span>{meta}</span>
        <span>{status}</span>
      </div>
    </section>
  );
}
