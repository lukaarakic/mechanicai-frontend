// Shown right away on navigation, so a slow API doesn't make a tap look ignored.
const Loading = () => (
  <div
    role="status"
    className="flex min-h-full items-center justify-center gap-3 text-sm font-medium text-ink-muted before:h-0.5 before:w-8 before:bg-accent"
  >
    Loading…
  </div>
);

export default Loading;
