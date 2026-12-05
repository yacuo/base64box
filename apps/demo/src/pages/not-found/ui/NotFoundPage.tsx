export function NotFoundPage() {
  return (
    <section className="notfound">
      <div className="notfound__code">404</div>
      <p>没有找到这个工具，可能是链接写错了。</p>
      <a className="button button--primary" href="#/">
        返回工具总览
      </a>
    </section>
  );
}
