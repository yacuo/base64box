import { getTool } from "@/entities/tool";
import { NotFoundPage, ToolsHomePage, ToolDetailPage } from "@/pages";
import { matchToolRoute, useHashPath } from "@/shared/lib";
import { AppHeader } from "@/widgets/app-header";

export function App() {
  const path = useHashPath();

  return (
    <div className="app">
      <AppHeader />
      <main className="app__main">{renderPage(path)}</main>
      <footer className="app__footer">
        Base64Box Core · 14 zero-dependency packages · MIT License
      </footer>
    </div>
  );
}

function renderPage(path: string) {
  if (path === "/") return <ToolsHomePage />;

  const slug = matchToolRoute(path);
  const tool = slug ? getTool(slug) : undefined;

  if (tool) return <ToolDetailPage tool={tool} />;

  return <NotFoundPage />;
}
