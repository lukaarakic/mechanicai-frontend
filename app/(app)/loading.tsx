// Shown right away on navigation, so a slow API doesn't make a tap look ignored.
const Loading = () => (
  <div role="status" className="bg-accent text-accent-ink">
    <div className="page-wrap flex min-h-[min(50svh,26rem)] items-center pb-8">
      <span className="section-heading">Loading…</span>
    </div>
  </div>
);

export default Loading;
