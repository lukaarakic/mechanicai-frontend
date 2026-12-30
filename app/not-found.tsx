import LogoDark from "./assets/logo-dark.svg";
import { ButtonLink } from "./components/ui/Button";

export default function NotFound() {
  return (
    <main className="flex min-h-dvh flex-col">
      <div className="flex flex-1 items-end bg-accent text-accent-ink">
        <div className="page-wrap w-full py-8">
          <div className="flex items-center gap-2 text-[1.6rem] font-extrabold tracking-[-0.05em]">
            <LogoDark className="size-[2.4rem]" aria-hidden />
            DashClue
          </div>
          <p className="poster-headline mt-6 text-[clamp(6rem,30vw,16rem)]">404</p>
        </div>
      </div>
      <div className="page-wrap page-split w-full flex-1 items-start">
        <h1 className="section-heading">Page not found</h1>
        <div className="max-w-md">
          <p className="mb-5 text-xl leading-snug">
            The page you&apos;re looking for doesn&apos;t exist or has been moved.
          </p>
          <ButtonLink href="/">Go home</ButtonLink>
        </div>
      </div>
    </main>
  );
}
