import { SITE } from "@/shared/config";

export function AppHeader() {
  return (
    <header className="header">
      <div className="header__inner">
        <a className="brand" href="#/">
          <span className="brand__mark">64</span>
          <span>
            {SITE.name.split(" ")[0]} <span className="brand__sub">Core</span>
          </span>
        </a>
        <nav className="header__nav">
          <a className="header__link" href="#/">
            工具总览
          </a>
          <span className="badge">{SITE.packageCount} packages</span>
          <span className="badge badge--ghost">MIT</span>
        </nav>
      </div>
    </header>
  );
}
