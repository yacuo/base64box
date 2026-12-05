import type { ToolCategory } from "@/entities/tool";
import { ALL_CATEGORIES, type ToolFilterValue } from "../model/filter";

export interface ToolFilterProps {
  value: ToolFilterValue;
  options: ToolCategory[];
  counts: Record<string, number>;
  onChange: (value: ToolFilterValue) => void;
}

export function ToolFilter({ value, options, counts, onChange }: ToolFilterProps) {
  const items: ToolFilterValue[] = [ALL_CATEGORIES, ...options];

  return (
    <div className="tool-filter" role="group" aria-label="按分类筛选工具">
      {items.map((item) => (
        <button
          key={item}
          type="button"
          className="tool-filter__chip"
          aria-pressed={value === item}
          onClick={() => onChange(item)}
        >
          <span>{item}</span>
          <span className="tool-filter__count">{counts[item] ?? 0}</span>
        </button>
      ))}
    </div>
  );
}
