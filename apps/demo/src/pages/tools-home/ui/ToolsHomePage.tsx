import { useMemo, useState } from "react";
import { TOOL_CATEGORIES, TOOLS } from "@/entities/tool";
import { ALL_CATEGORIES, ToolFilter, type ToolFilterValue } from "@/features/tool-filter";
import { SITE } from "@/shared/config";
import { ToolCard } from "@/widgets/tool-card";

export function ToolsHomePage() {
  const [filter, setFilter] = useState<ToolFilterValue>(ALL_CATEGORIES);
  const [animate, setAnimate] = useState(false);

  const handleFilterChange = (next: ToolFilterValue) => {
    if (next === filter) return;
    setFilter(next);
    setAnimate(true);
  };

  const counts = useMemo(() => {
    const result: Record<string, number> = { [ALL_CATEGORIES]: TOOLS.length };
    for (const tool of TOOLS) {
      result[tool.category] = (result[tool.category] ?? 0) + 1;
    }
    return result;
  }, []);

  const visibleTools = useMemo(
    () => (filter === ALL_CATEGORIES ? TOOLS : TOOLS.filter((tool) => tool.category === filter)),
    [filter],
  );

  const title = filter === ALL_CATEGORIES ? "全部工具" : filter;

  return (
    <>
      <section className="hero">
        <span className="hero__eyebrow">Zero dependency · TypeScript · MIT</span>
        <h1>
          Base64 工具站，
          <br />
          <span className="gradient-text">从算法内核开始。</span>
        </h1>
        <p>
          14 个可单独安装的算法包，覆盖 Base64、Base32、哈希与文件转换。演示站按 FSD
          六层组织，点进任意工具就能直接测试。
        </p>
        <div className="hero__stats">
          <div>
            <div className="stat__value">{SITE.packageCount}</div>
            <div className="stat__label">Packages</div>
          </div>
          <div>
            <div className="stat__value">0</div>
            <div className="stat__label">Runtime deps</div>
          </div>
          <div>
            <div className="stat__value">6</div>
            <div className="stat__label">FSD layers</div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="section__head">
          <h2 className="section__title">{title}</h2>
          <span className="section__count">{visibleTools.length} 个工具</span>
        </div>

        <ToolFilter
          value={filter}
          options={TOOL_CATEGORIES}
          counts={counts}
          onChange={handleFilterChange}
        />

        <div className={`cards${animate ? " cards--animate" : ""}`} key={filter}>
          {visibleTools.map((tool) => (
            <ToolCard key={tool.slug} tool={tool} index={TOOLS.indexOf(tool)} />
          ))}
        </div>
      </section>
    </>
  );
}
