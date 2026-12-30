# Browser tests

These click through the built site the way a visitor does: signing up, logging
in, the free diagnosis, chats and their limits, and buying Pro or a Shop Report.
CI runs them on every pull request.

The site, the API and the database are the real ones. Only the outside services
are fakes (`services/fakes.mjs`): OpenAI, Paddle and email. So they show that our
side of a payment works, not that Paddle's own checkout does.

## Running them

You need Postgres running, and `mechanicai-backend` with its gems installed in
the folder next to this one (or set `E2E_BACKEND_DIR`).

```bash
npx playwright install chromium   # once
npm run e2e
npm run e2e -- chat.spec.ts       # one file
```

They use their own ports (3100 to 3102) and their own database, `dashclue_e2e`,
so development data is safe. `E2E_LOGS=1` prints the API's output.

## Changing the design

The tests look for labels, buttons and addresses, not for styling. Nearly all of
that wording is in `ui.ts`, so when a page's text changes, look there first.

## Changes to the API

CI tests against the API's `main`. If the API has a branch with the same name as
this one, CI adds it, so a change to both can be tested before either is merged.
