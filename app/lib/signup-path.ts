// The page a visitor came from travels in the URL (/start?from=/codes/p0420,
// then /register?from=...) rather than in a cookie, so it needs no consent. The
// API stores it with the new account; see SignupFunnel in mechanicai-backend.
const SIGNUP_PATH = /^\/[a-z0-9/-]{0,99}$/;

const withFrom = (path: string, from?: string, isNew = false) => {
  const params = new URLSearchParams();
  if (from) params.set("from", from);
  if (isNew) params.set("new", "1");
  return params.size ? `${path}?${params}` : path;
};

export const registerHref = (from?: string) => withFrom("/register", from);

// Without isNew, /start resumes the visitor's unfinished questions, if any.
export const startHref = (from?: string, isNew = false) =>
  withFrom("/start", from, isNew);

export const parseSignupPath = (value: unknown) =>
  typeof value === "string" && SIGNUP_PATH.test(value) ? value : undefined;
