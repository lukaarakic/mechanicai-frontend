import "server-only";

// Checks for forms that make the API send an email. Bots use them to flood
// strangers' inboxes, so a submission has to pass before the API is called.
// The matching form fields are in components/ui/BotCheck.tsx.

// Filling in a form takes a person longer than this, even with autofill.
const MIN_FILL_MS = 2000;

const SITEVERIFY_URL =
  "https://challenges.cloudflare.com/turnstile/v0/siteverify";

export const BOT_CHECK_ERROR =
  "We couldn't check that you're human. Please try again in a few seconds.";

// Turnstile is off until both keys are set.
async function passesTurnstile(token: FormDataEntryValue | null) {
  const secret = process.env.TURNSTILE_SECRET_KEY;
  if (!secret || !process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY) return true;
  if (typeof token !== "string" || !token) return false;

  try {
    const res = await fetch(SITEVERIFY_URL, {
      method: "POST",
      body: new URLSearchParams({ secret, response: token }),
      cache: "no-store",
      signal: AbortSignal.timeout(5000),
    });
    const result = (await res.json()) as { success?: boolean };
    return result.success === true;
  } catch (err) {
    console.error("Turnstile check failed", err);
    return false;
  }
}

export async function isLikelyBot(form: string, formData: FormData) {
  let reason: string | null = null;

  // Hidden from people, so only a script fills it in. A missing field means
  // the request didn't come from our form.
  if (formData.get("company_website") !== "") {
    reason = "trap field";
  } else if (!(Number(formData.get("fill_ms")) >= MIN_FILL_MS)) {
    reason = "filled in too fast";
  } else if (!(await passesTurnstile(formData.get("cf-turnstile-response")))) {
    reason = "turnstile";
  }

  // No personal data here: these lines are for counting blocked attempts.
  if (reason) console.warn(`Blocked ${form} submission: ${reason}`);
  return reason !== null;
}
