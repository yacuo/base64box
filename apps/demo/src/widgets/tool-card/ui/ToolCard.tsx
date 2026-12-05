import type { ToolMeta } from "@/entities/tool";

export interface ToolCardProps {
  tool: ToolMeta;
  index: number;
}

export function ToolCard({ tool, index }: ToolCardProps) {
  return (
    <a className="card" href={`#/tool/${tool.slug}`}>
      <span className="card__top">
        <span className="card__cat">{tool.category}</span>
        <span className="card__index">{String(index + 1).padStart(2, "0")}</span>
      </span>
      <h3>{tool.name}</h3>
      <p>{tool.summary}</p>
      <code>{tool.packageName}</code>
      <span className="card__arrow">→</span>
    </a>
  );
}
