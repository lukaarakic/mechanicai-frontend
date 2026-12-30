import Link from "next/link";
import { ArrowRight } from "lucide-react";

const LockedHistory = () => (
  <div className="flex items-center justify-between gap-4 border-b border-rule py-2 text-sm text-ink-muted">
    <p>Pro gives you access to your full diagnostic history.</p>
    <Link
      href="/settings/subscription"
      className="inline-flex min-h-11 shrink-0 items-center gap-2 font-semibold text-accent transition-colors duration-150 hover:text-accent-hover hover:underline hover:underline-offset-4"
    >
      Upgrade to Pro
      <ArrowRight className="size-4" aria-hidden />
    </Link>
  </div>
);

export default LockedHistory;
