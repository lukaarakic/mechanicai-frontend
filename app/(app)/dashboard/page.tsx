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
import ProblemForm from "./ProblemForm";

export const metadata: Metadata = {
  title: "Garage",
  description: "Your cars, what's been wrong with them, and new diagnoses.",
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
      <div>
        <h1>Your garage is empty</h1>
        <p>
          Tell us what you drive so DashClue can tailor the diagnosis to your
          car.
        </p>
        <ButtonLink href="/settings/cars">
          Add your car
          <ArrowRight className="size-5" aria-hidden />
        </ButtonLink>
        <CarDrawing type="sedan" sizes="50vw" preload />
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
        <h1>
          {car.year} {car.model}
        </h1>
        <nav aria-label="Your cars">
          <ul>
            {cars.map(({ id, year, make, model }) => (
              <li key={id}>
                <Link
                  href={`/dashboard?car=${id}`}
                  aria-current={id === car.id ? "true" : undefined}
                  aria-label={`${year} ${make} ${model}`}
                >
                  {model}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/settings/cars">
                <Plus className="size-4" aria-hidden />
                Add car
              </Link>
            </li>
          </ul>
        </nav>
        <CarDrawing type={bodyTypeOf(car)} sizes="50vw" preload />

        {remaining === 0 ? (
          <div>
            <p>No free diagnostics left this month</p>
            <p>
              They reset next month. Pro gives you up to{" "}
              {PRO_MESSAGES_PER_MONTH} messages a month.
            </p>
            <ButtonLink href="/settings/subscription">See plans</ButtonLink>
          </div>
        ) : (
          <ProblemForm carId={car.id} carName={car.model} />
        )}
        {remaining !== null && remaining > 0 && (
          <p>
            <strong>
              {remaining} free {remaining === 1 ? "diagnostic" : "diagnostics"}
            </strong>{" "}
            left this month.
          </p>
        )}
      </div>

      <section>
        <h2>What we&apos;ve looked at</h2>
        <HistoryList solutions={chats} />
        {!user.subscribed && <LockedHistory />}
      </section>
    </div>
  );
};

export default Garage;
