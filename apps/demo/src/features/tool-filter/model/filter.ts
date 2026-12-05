import type { ToolCategory } from "@/entities/tool";

export const ALL_CATEGORIES = "全部" as const;

export type ToolFilterValue = ToolCategory | typeof ALL_CATEGORIES;
