import type { Metadata } from "next";
import Section from "../../../components/ui/Section";
import { getCars } from "@/app/lib/get-cars";
import { getUser } from "@/app/lib/get-user";
import { Car } from "@/app/types/car";
import RemoveCarForm from "./components/RemoveCarForm";
import BodyTypePicker from "./components/BodyTypePicker";
import AddCar from "./components/AddCar";
import { ButtonLink } from "@/app/components/ui/Button";

export const metadata: Metadata = {
  title: "Car Settings",
  description: "Add, edit, and remove vehicles linked to your account.",
};

const CarSettings = async () => {
  const [cars, user] = await Promise.all([getCars(), getUser()]);
  const canAddCar = user.subscribed || cars.length === 0;

  return (
    <div className="flex flex-col">
      <Section title="Your cars">
        {cars.length === 0 ? (
          <p className="text-base text-ink-muted">No cars added yet.</p>
        ) : (
          <ul className="divide-y divide-rule">
            {cars.map((car: Car) => (
              <li key={car.id} className="py-6 first:pt-0 last:pb-0">
                <RemoveCarForm car={car} />
                <details className="mt-2">
                  <summary className="min-h-11 w-fit cursor-pointer py-2 text-base font-bold text-link">
                    Change the drawing
                  </summary>
                  <BodyTypePicker car={car} />
                </details>
              </li>
            ))}
          </ul>
        )}
      </Section>

      <Section
        title="Add a car"
        description={
          canAddCar
            ? "Engine size and power are optional."
            : "The free plan includes one car. Upgrade to Pro to add more."
        }
      >
        {canAddCar ? (
          <AddCar />
        ) : (
          <ButtonLink href="/settings/subscription" className="w-full sm:w-fit">
            Upgrade to Pro
          </ButtonLink>
        )}
      </Section>
    </div>
  );
};

export default CarSettings;
