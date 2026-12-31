import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { ArrowRight, Plus } from "lucide-react";
import CarDrawing from "../../components/CarDrawing";
import { ButtonLink } from "../../components/ui/Button";
import { bodyTypeOf } from "../../lib/body-type";
import { getCars } from "../../lib/get-cars";
import { getUser } from "../../lib/get-user";
import { getGuestToken } from "../../lib/guest-chat";
import { PRO_MESSAGES_PER_MONTH } from "../../lib/site";
import HistoryList from "../../components/history/HistoryList";
import LockedHistory from "../../components/history/LockedHistory";
import { getChats, getLatestChat } from "../../lib/actions/chat/get-chats";
import CountryPicker from "./CountryPicker";
import ProblemForm from "./ProblemForm";

export const metadata: Metadata = {
  title: "Garage",
  description: "Your cars, what's been wrong with them, and new diagnoses.",
};

const drawingSizes =
  "(min-width: 80rem) calc(40rem - min(3vw, 3.5rem)), (min-width: 48rem) 47vw, min(78vw, 36svh)";

// Size against the text column: the longest word must fit on a line, and a long
// name wraps to a few lines that together stay about as tall as a short one.
const headlineSize = (model: string) => {
  const longest = Math.max(...model.split(/\s+/).map((word) => word.length));
  const width = Math.min(28.5, 145 / longest, 82 / Math.sqrt(model.length));
  return `clamp(1.625rem, ${width}cqw, var(--headline-max))`;
};

const Garage = async ({
  searchParams,
}: {
  searchParams: Promise<{ car?: string | string[] }>;
}) => {
  const user = await getUser();
  // The API knows about a guest chat even if the user verified their email in
  // another browser; the cookie covers logging in to an existing account.
  if (user.guest_chat_waiting || (await getGuestToken())) redirect("/claim");

  const [{ car: carId }, cars, latest] = await Promise.all([
    searchParams,
    getCars(),
    getLatestChat(),
  ]);
  // The car that was picked, or else the one last asked about.
  const car =
    cars.find(({ id }) => id === carId) ??
    cars.find(({ id }) => id === latest?.car?.id) ??
    cars[0];

  if (!car) {
    return (
      <div className="bg-accent text-accent-ink">
        <div className="page-wrap grid items-center gap-y-6 py-8 md:grid-cols-2 md:pb-12">
          <div className="md:pr-6">
            <h1 className="poster-headline text-[clamp(3.5rem,16vw,5.75rem)] md:text-[min(8vw,6.5rem)] md:leading-[0.94]">
              Your garage is empty
            </h1>
            <p className="mt-5 max-w-sm text-lg leading-snug">
              Tell us what you drive so DashClue can tailor the diagnosis to your
              car.
            </p>
            <ButtonLink href="/settings/cars" className="mt-5">
              Add your car
              <ArrowRight className="size-5" aria-hidden />
            </ButtonLink>
          </div>
          <CarDrawing
            type="sedan"
            sizes={drawingSizes}
            className="h-auto w-[min(78vw,36svh)] justify-self-center md:w-full"
            preload
          />
        </div>
      </div>
    );
  }

  // Free users only see their latest diagnosis.
  const chats = user.subscribed
    ? await getChats({ limit: 5, carId: car.id })
    : latest?.car?.id === car.id
      ? [latest]
      : [];
  const remaining = user.free_chats_remaining;

  return (
    <div>
      <div className="bg-accent text-accent-ink">
        <div className="page-wrap grid grid-cols-1 items-start gap-y-3 py-3 md:grid-cols-2">
          <div className="@container min-w-0 md:pr-5">
            <h1
              className="poster-headline leading-[0.88] text-balance [--headline-max:min(5.75rem,12svh)] md:[--headline-max:min(10.75rem,22svh)]"
              style={{ fontSize: headlineSize(car.model) }}
            >
              <span className="block">{car.year}</span> {car.model}
            </h1>
            <nav
              aria-label="Your cars"
              className="mt-3 max-h-24 overflow-y-auto md:mt-2"
            >
              <ul className="flex flex-wrap gap-x-4 text-base leading-tight md:text-lg">
                {cars.map(({ id, year, make, model }) => (
                  <li key={id} className="min-w-0">
                    <Link
                      href={`/dashboard?car=${id}`}
                      aria-current={id === car.id ? "true" : undefined}
                      aria-label={`${year} ${make} ${model}`}
                      className="app-link py-2 focus-visible:-outline-offset-3"
                    >
                      <span className="max-w-56 truncate pb-1.5">{model}</span>
                    </Link>
                  </li>
                ))}
                <li>
                  <Link
                    href="/settings/cars"
                    className="app-link gap-1 focus-visible:-outline-offset-3"
                  >
                    <Plus className="size-4" aria-hidden />
                    Add car
                  </Link>
                </li>
              </ul>
            </nav>
          </div>
          <CarDrawing
            type={bodyTypeOf(car)}
            sizes={drawingSizes}
            className="h-auto w-[min(78vw,36svh)] place-self-center motion-safe:animate-[from-right_400ms_ease-out_backwards] md:w-full"
            preload
          />
        </div>
      </div>

      {remaining === 0 ? (
        <div className="garage-prompt">
          <div className="page-wrap">
            <div className="garage-box flex-wrap justify-between gap-x-4">
              <div className="flex-1 basis-[16rem] px-2 py-1 md:px-3">
                <p className="text-xl leading-tight font-bold tracking-tight">
                  No free diagnostics left this month
                </p>
                <p className="mt-1 text-base text-ink-muted">
                  They reset next month. Pro gives you up to{" "}
                  {PRO_MESSAGES_PER_MONTH} messages a month.
                </p>
              </div>
              <ButtonLink
                href="/settings/subscription"
                className="w-full sm:w-fit"
              >
                See plans
              </ButtonLink>
            </div>
          </div>
        </div>
      ) : (
        <ProblemForm carId={car.id} carName={car.model} />
      )}
      {remaining !== 0 && (
        <div className="page-wrap mt-2 flex flex-wrap items-center justify-between gap-x-6 gap-y-1 text-sm text-ink-muted md:text-base">
          <CountryPicker country={user.country ?? ""} />
          {remaining !== null && (
            <p>
              <strong>
                {remaining} free{" "}
                {remaining === 1 ? "diagnostic" : "diagnostics"}
              </strong>{" "}
              left this month.
            </p>
          )}
        </div>
      )}

      <section className="page-wrap grid gap-3 pt-6 pb-12 md:grid-cols-[minmax(0,1fr)_minmax(0,2.7fr)] md:gap-8 md:pt-8">
        <h2 className="section-heading text-[clamp(1.625rem,2.5vw,2rem)] md:max-w-[10ch]">
          What we&apos;ve looked at
        </h2>
        <div className="min-w-0">
          <HistoryList solutions={chats} showCar={false} />
          {!user.subscribed && <LockedHistory />}
        </div>
      </section>
    </div>
  );
};

export default Garage;
