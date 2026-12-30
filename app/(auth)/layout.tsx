import Link from "next/link";
import LogoDark from "@/app/assets/logo-dark.svg";
import OtherLinks from "./OtherLinks";

function Layout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <main className="relative mx-auto min-h-dvh w-full max-w-[32rem] bg-paper px-5 pt-[clamp(1.25rem,5dvh,4rem)] pb-[calc(2rem+env(safe-area-inset-bottom))] text-ink max-[22rem]:px-2">
      <Link
        href="/"
        aria-label="DashClue home"
        className="mb-5 flex min-h-11 w-fit items-center gap-2 text-[1.6rem] font-extrabold tracking-[-0.05em]"
      >
        <LogoDark className="size-[2.4rem]" aria-hidden />
        DashClue
      </Link>
      <div className="section-rule pt-5">{children}</div>
      <OtherLinks />
    </main>
  );
}

export default Layout;
