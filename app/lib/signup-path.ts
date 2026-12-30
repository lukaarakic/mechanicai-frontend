// The page a visitor signed up from travels in the URL (/register?from=/codes/p0420)
// rather than in a cookie, so it needs no consent. The API stores it with the
// new account; see SignupFunnel in mechanicai-backend.
const SIGNUP_PATH = /^\/[a-z0-9/-]{0,99}$/;

export const registerHref = (from: string) =>
  `/register?from=${encodeURIComponent(from)}`;

export const parseSignupPath = (value: unknown) =>
  typeof value === "string" && SIGNUP_PATH.test(value) ? value : undefined;
