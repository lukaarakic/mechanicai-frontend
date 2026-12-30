import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { Check } from "lucide-react";
import SubscribeButton from "./SubscribeButton";
import CancelButton from "./CancelButton";
import Section from "@/app/components/ui/Section";
import { buttonClassName } from "@/app/components/ui/Button";
import { FREE_FEATURES, PRO_FEATURES } from "@/app/content/offers";
import { getUser } from "@/app/lib/get-user";
import {
  CONTACT_EMAIL,
  PRO_MESSAGES_PER_MONTH,
  PRO_PRICE,
  REPORT_PRICE,
} from "@/app/lib/site";
import { cn } from "@/app/lib/cn";
import { getSubscription } from "@/app/lib/actions/settings/subscription/get-subscription";

export const metadata: Metadata = {
  title: "Subscription",
  description: "Manage your DashClue plan and billing details.",
};

const FREE_PLAN = [...FREE_FEATURES, "Standard AI model", "No history access"];

const SubscriptionPage = async () => {
  const [subscription, user] = await Promise.all([
    getSubscription(),
    getUser(),
  ]);
  const isPro = subscription.subscribed;
  // Bought Pro to see a diagnosis that was kept when the free chats ran out.
  if (isPro && user.guest_chat_waiting) redirect("/claim");

  const isPastDue = !isPro && subscription.status === "past_due";
  const isCancelling = subscription.cancel_at_period_end;

  return (
    <div className="@container">
      {isPastDue && (
        <Section title="Pro is paused">
          <p
            role="alert"
            className="rounded-sm bg-error px-4 py-3 font-bold text-paper"
          >
            Your last payment failed.
          </p>
          <p className="text-base">
            Update your payment method. Pro will resume when the payment goes
            through.
          </p>
          {subscription.update_payment_url ? (
            <a
              href={subscription.update_payment_url}
              className={buttonClassName("primary", "w-full @sm:w-fit")}
            >
              Update payment method
            </a>
          ) : (
            <p className="text-base wrap-anywhere text-ink-muted">
              Use the link in the email from Paddle, or write to{" "}
              {CONTACT_EMAIL}.
            </p>
          )}
        </Section>
      )}

      <section className="grid grid-cols-1 gap-4 bg-ink p-5 text-paper @xl:grid-cols-[1fr_1.5fr] @xl:gap-6 @xl:p-7">
        <div className="min-w-0">
          <h2 className="section-heading text-[2rem]">DashClue Pro</h2>
          {isPro && (
            <div className="mt-4">
              <span
                className={cn(
                  "inline-block rounded-sm px-2.5 py-1 text-base font-bold",
                  isCancelling
                    ? "bg-warning-bg text-warning"
                    : "bg-success-bg text-success",
                )}
              >
                {isCancelling ? "Cancelling" : "Active"}
              </span>
              {subscription.renews_at && (
                <p className="mt-3 text-xl leading-tight font-semibold tracking-tight">
                  {isCancelling
                    ? `Cancels on ${new Date(subscription.renews_at).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })}`
                    : `Renews on ${new Date(subscription.renews_at).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })}`}
                </p>
              )}
              <p className="mt-2 text-base text-rule">
                {user.pro_messages_remaining ?? 0} of {PRO_MESSAGES_PER_MONTH}{" "}
                messages left this month.
              </p>
            </div>
          )}
          <p className="mt-3 flex flex-wrap items-baseline gap-x-3 gap-y-1 leading-none font-bold">
            <span className="text-[clamp(3.75rem,12cqw,5rem)] tracking-[-0.065em] wrap-anywhere text-accent">
              {PRO_PRICE}
            </span>
            <span className="tracking-tight">a year</span>
          </p>
        </div>

        <div className="min-w-0">
          <ul className="divide-y divide-paper/25 border-y border-paper/25 text-base">
            {PRO_FEATURES.map((feature) => (
              <li key={feature} className="flex items-start gap-2.5 py-1.5 @xl:py-2">
                <Check className="mt-0.5 size-5 shrink-0" aria-hidden />
                {feature}
              </li>
            ))}
          </ul>
          {!isPro && !isPastDue && (
            <div className="mt-5">
              <SubscribeButton />
              <p className="mt-3 text-base">
                Only have one problem? Get a Shop Report for {REPORT_PRICE}{" "}
                under its diagnosis.
              </p>
              <p className="mt-3 text-sm text-rule">
                Cancel anytime. You can request a refund within 14 days of
                your first payment.
              </p>
            </div>
          )}
        </div>
      </section>

      <Section
        title="Free"
        description={isPro ? "$0 forever" : "Current plan · $0 forever"}
      >
        <ul className="divide-y divide-rule text-base text-ink-muted">
          {FREE_PLAN.map((feature) => (
            <li key={feature} className="py-2 first:pt-0 last:pb-0">
              {feature}
            </li>
          ))}
        </ul>
      </Section>

      {((isPro && !isCancelling) || isPastDue) && (
        <Section title="Cancel subscription">
          <p className="text-base">
            {isPastDue
              ? "Cancelling stops us from trying the payment again."
              : "You'll keep Pro access until the end of your billing period."}
          </p>
          <CancelButton />
        </Section>
      )}
    </div>
  );
};

export default SubscriptionPage;
