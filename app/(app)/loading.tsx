// Shown right away on navigation, so a slow API doesn't make a tap look ignored.
const Loading = () => (
  <div
    role="status"
    className="flex min-h-full items-center justify-center text-sm text-white/40"
  >
    Loading…
  </div>
);

export default Loading;
