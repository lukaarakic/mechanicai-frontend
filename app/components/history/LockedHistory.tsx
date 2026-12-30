import Link from "next/link";
import { ArrowRight } from "lucide-react";

const LockedHistory = () => (
  <div className="flex flex-wrap items-center justify-between gap-x-4 py-3 text-base text-ink-muted">
    <p className="flex-1 basis-36">Pro includes your full history.</p>
    <Link
      href="/settings/subscription"
      className="inline-flex min-h-11 items-center gap-1.5 font-bold text-ink text-link"
    >
      Upgrade to Pro
      <ArrowRight className="size-4" aria-hidden />
    </Link>
  </div>
);

export default LockedHistory;
