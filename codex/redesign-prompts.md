# DashClue redesign: prompts for Codex

Run the steps in order, one Codex run per step. Each run gets the "Shared rules" section followed by one step. Review and commit after each step before starting the next.

---

## Shared rules (sent with every step)

You are redesigning the look of DashClue, a web app that diagnoses car problems with AI. A driver describes a problem, answers up to 3 questions, and gets the likely causes, whether the car is safe to drive, and a repair cost range. Most visitors are not car people, many are on a phone, and some are worried or standing next to a broken car. The business goal is signups first, then upgrades to Pro at $7 a month.

The stack is Next.js App Router, React 19, TypeScript and Tailwind CSS v4. Design tokens live in the `@theme` block of `app/globals.css`; there is no Tailwind config file.

### Design direction: a workshop service sheet

The share-image template, `app/lib/og-card.tsx`, already has a stronger identity than the site: near-black paper, off-white ink, Anton capitals, DM Mono labels, thin ruled lines and one blue accent. Bring the whole product in line with it. Read that file first, but do not edit it.

- **Background:** `#080808`, with `#0f0f0f` for raised surfaces. The site stays dark only.
- **Type:** Anton in capitals for page-level headlines only. Inter for everything people read or type. DM Mono for short labels and data: codes, prices, years, dates, step numbers. Never set a sentence in Anton or DM Mono.
- **Colour:** one accent, blue `#1eadff` (`blue-500`), for the main action, links and the current selection. Green, amber, orange and red only carry meaning: severity, drive safety, success and error. Always pair them with a word or icon.
- **Structure:** separate content with ruled lines, alignment and space. Use a bordered box only for something that is one object, such as a diagnosis, a plan or a form. Avoid boxes inside boxes.
- **Remove:** the blue-to-purple gradient, gradient text, blurred glows, grid-paper backgrounds, emoji used as icons, and the small pill with a green dot above page titles.
- **Shape:** corner radius of 8px or less on controls and surfaces. Avatars stay round.
- **Motion:** colour and opacity transitions of 150ms or less. Respect `prefers-reduced-motion`.

### Accessibility and mobile

- Text people need to read is `text-white/60` or brighter; placeholders are `text-white/50` or brighter. The current `/20` to `/40` text is too faint.
- Every interactive element has a visible `focus-visible` style, and a touch target of at least 44px on phones.
- Inputs and textareas keep a 16px font size on phones, because iOS zooms the page in on anything smaller.
- Design for 390px wide first, then 768px and 1280px. Nothing scrolls sideways.
- Keep the existing `env(safe-area-inset-bottom)` padding.

### Only change how things look

Other people are changing dependencies and functional code in this repo right now. You may change JSX structure, `className`, CSS, and purely visual components.

Leave these exactly as they behave today:

- State, hooks, effects, refs, event handlers, server actions, form `action`s, data fetching, redirects and component props, unless a step names an exception.
- Every `name`, `id`, `type`, `autoComplete`, `min`, `max`, `maxLength`, `role`, `aria-*` and `sr-only` text. You may add accessibility attributes.
- Every loading, pending, error, success, empty, locked and limit-reached state. Restyle them all; drop none.
- Metadata, JSON-LD and link destinations.

Do not edit `package.json`, `package-lock.json`, `next.config.ts`, `proxy.ts`, `.github/`, or anything in `app/lib/`, `app/types/`, `app/api/` or `app/content/`. Add no packages. `lucide-react` is installed; use it for icons. The site's security policy blocks outside fonts, scripts and most outside images, so load nothing from another domain.

Keep the current wording unless a step asks for a change. Never invent reviews, ratings, user counts, logos, guarantees or accuracy figures.

### Traps in this codebase

- `@theme` overrides some spacing steps with pixel values. `10, 15, 20, 25, 30, 35, 40, 45, 50, 55, 60, 64, 70, 80, 85, 100, 120` mean that many pixels, so `p-10` is 10px, not 40px. Do not redefine them, because existing pages rely on them. For Tailwind's normal scale, use steps not in that list, such as 4, 6, 8, 12, 14, 16 or 24.
- `white` and `black` are redefined as `#f1f1f1` and `#080808`.
- SVG files import as React components.
- In the signed-in app the `<main>` element scrolls, not the window. Chat scrolling looks it up with `closest("main")`, so keep `<main>`, its `relative` class and its `overflow-y-auto`.

### How to work

Read each file before you change it. Do not install packages, start a dev server, run a build or commit: the laptop is slow, and lint, type checks, build and screenshots run elsewhere. Before finishing, reread `git diff` and undo any change to behaviour. End with a short list of the files you changed, anything you left undone, and anything you were unsure about.

---

## Step 1: Foundation and shared parts

Set up the visual system that the later steps build on.

Files: `app/globals.css`, `app/layout.tsx`, everything in `app/components/ui/`, `app/components/chat/DiagnosisCard.tsx`, `app/utils/categories.ts` (the `categoryStyles` values only).

1. In `app/layout.tsx`, load Anton and DM Mono with `next/font/local` from `assets/fonts/Anton-Regular.ttf` and `assets/fonts/DMMono-Medium.ttf`, and expose them as CSS variables beside `--font-inter`. Put all three variables on `<html>` or `<body>`. Today `--font-inter` is declared but its variable class is never applied; fix that. Leave the metadata, viewport and `<Analytics />` alone.
2. In `@theme`, add `--font-display` and `--font-mono` for the two faces, plus a small set of named colours for raised surface, ruled line and muted text. Keep all existing tokens. Keep the `by-the-sea` utility for now, because pages still use it until later steps.
3. Restyle `Button`. Primary is the blue accent with near-black text, outline is a ruled border, and destructive stays red. Keep the `buttonClassName` and `ButtonLink` exports and the three variant names.
4. Restyle `Field`, `Textarea`, `FormMessage`, `Section` and `Avatar` to match. Give `FormMessage` an icon as well as its colour.
5. Redesign `DiagnosisCard`, the most important object in the product. It appears in the chat, on the homepage and on every OBD2 code page, so it must work from about 320px to 900px wide. A worried driver should get three answers from the top without scrolling on a phone: **can I drive it, what is it, what will it cost**. Give the drive-safety verdict the most weight, with "Stop driving" unmistakable. Then show the ranked causes as a ruled list with their likelihood and quick check, then the DIY verdict with its expandable steps, then the full cost list. Show every field that is shown now, and keep handling null notes, an empty `steps` list and an empty `costs` list.
6. Calm `categoryStyles` down to one neutral tag style, so that category tags stop competing with severity colours. Keep every key.
7. Restyle the `.markdown` and `.legal` text styles to match.

Done when: the shared parts look like one family, and no component's props or exports have changed.

---

## Step 2: Homepage

Files: `app/(marketing)/page.tsx`, everything in `app/components/landing/`, `app/components/marketing/MarketingHeader.tsx`, `app/components/marketing/MarketingFooter.tsx`.

The homepage has one job: get a visitor to type their car problem into the box, which takes them to signup. Today it is a stack of similar dark sections with matching rounded cards, so nothing stands out.

1. **Hero:** the headline in Anton, large, with the problem box as the clear focus directly below. On a 390x844 phone, the headline, the box and its submit button are all visible without scrolling. Give the submit button a visible text label, "Diagnose my car", instead of only an arrow. Keep the example chips and the three short promises.
2. **Beside the hero on desktop:** replace the phone mock-up's look with a service-sheet excerpt that shows the same conversation. Keep its `role="img"` and label.
3. **Example diagnosis:** place it straight after the hero at a generous width, clearly labelled as an example. This is the proof, so let `DiagnosisCard` carry the section. Keep the safety disclaimer readable.
4. **How it works:** three numbered steps in one ruled row on desktop and a ruled list on phones. These are a real sequence, so number them.
5. **What you get:** the four questions as large text with short answers, not four icon cards.
6. **Problems we cover:** a compact ruled index of the 13 areas. Each stays a button with its current click behaviour.
7. **Pricing:** the two plans side by side as a comparison, with Pro clearly recommended. Show the price in DM Mono. Keep every feature line and the refund note.
8. **FAQ:** a ruled list using the existing `details` elements.
9. **Final call to action:** solid blue or plain black, with no gradient. Keep the problem box.
10. **Header and footer:** restyle to match. On phones, the header currently hides both the navigation and the signup button. Show the signup button there too, and make sure it fits beside "Log in" at 360px.

Keep these ids, which links and the sticky phone button depend on: `hero`, `hero-problem`, `get-started`, `site-footer`, `how-it-works`, `pricing`, `faq`. Keep the logic in `ProblemInput`, `ProblemGrid` and `MobileStickyCta`. `ProblemInput` is also used on the OBD2 code pages, so it must work in a narrow column too.

Done when: a first-time visitor on a phone can tell what DashClue does and where to type within a few seconds, and no two neighbouring sections share the same layout.

---

## Step 3: App navigation and dashboard

Files: `app/(app)/layout.tsx`, `app/components/Navbar.tsx`, `app/(app)/dashboard/page.tsx`, `app/components/history/HistoryCard.tsx`, `app/components/history/HistoryList.tsx`, `app/components/history/LockedHistory.tsx`.

1. **Navigation:** the desktop sidebar is a narrow strip of faint icons with no visible names. Widen it to about 220px with an icon and a text label for each item, and "New chat" as its main button. Change the matching left margin on `<main>` in the layout. From 768px to 1023px, keep the narrow icon strip with brighter icons. On phones, keep the bottom bar and add short visible labels.
2. **Account menu:** keep the popover, its state and its contents, restyled. The mobile and desktop versions keep working separately.
3. **Dashboard, top:** replace the centred greeting with a left-aligned page: a short greeting, then one dominant "Start a new diagnostic" action linking to `/chat`.
4. **Dashboard, free users:** show how many free diagnostics are left this month, using `user.free_chats_remaining`, which the page already loads. It can be `null`, `0` or a positive number. At `0`, say that they reset next month and link to `/settings/subscription`.
5. **Dashboard, recent list:** show recent diagnostics as ruled rows with the title, car, category and date. Car names are cut to a few letters today; make them readable at every width.
6. **Locked history:** this is now the largest thing on a free user's dashboard, so the page feels closed. Reduce it to a slim row that says what Pro adds, with its upgrade link. It is also used on the History page, so it must look right in both places.
7. **Empty list:** keep the current message and make it feel like a starting point.

Keep `<PendingProblemRedirect />` on the dashboard and the onboarding condition in the layout. Do not add data requests.

Done when: a free user's first impression is "start here", not "locked", and every navigation item has a visible name on desktop and phone.

---

## Step 4: Chat

Files: `app/(app)/chat/page.tsx`, `app/(app)/chat/NewChatForm.tsx`, `app/(app)/chat/[id]/page.tsx`, `app/(app)/chat/[id]/ChatMessages.tsx`, `app/(app)/chat/[id]/MessageForm.tsx`.

**New diagnostic page**

1. Make the description box the focus, with the car choice above it as clear selectable options showing make, model and year. Keep the `radiogroup` and `radio` roles.
2. Restyle all three versions of the page: the form, "no free diagnostics left", and "add a car first".

**Conversation page**

3. Tell the two speakers apart at a glance. The driver's messages sit to the right in a compact raised block. DashClue's replies sit to the left as plain text without a bubble, at a comfortable reading width.
4. Let `DiagnosisCard` use the full column width, without the current left indent.
5. Tighten the vertical space between messages, so that a question and its answer are visible together on a phone.
6. Keep the sticky header with the back link and title, and make the title readable.
7. Keep the message box fixed at the bottom with a solid background, so text does not show through. Make the send button at least 44px on phones. The free messages left and the "can make mistakes" note are nearly invisible today; make both readable without taking more than two lines on a phone.
8. The reply can take a while, so make the waiting state calm and obvious. Do not show made-up progress steps.
9. Restyle the "used all free messages" state as a clear upgrade prompt.

Do not touch the scrolling code, optimistic messages, `seenIds`, draft handling, the hydration check, or Enter and Shift+Enter behaviour. Keep `aria-live`, the `ref`s on the same elements, and a `scroll-mt` value that clears the sticky header.

Done when: a long conversation is easy to scan, and the diagnosis stands out as the result of it.

---

## Step 5: History and settings

Files: `app/(app)/history/page.tsx`, `app/components/history/PaginatedHistory.tsx`, `app/(app)/settings/layout.tsx`, `app/(app)/settings/SettingsLink.tsx`, `app/(app)/settings/account/page.tsx`, `app/(app)/settings/cars/page.tsx`, `app/(app)/settings/subscription/page.tsx`, and the components beside those pages.

1. **History:** use the ruled rows from the dashboard, with a clear page title and the "Load more" button.
2. **Settings layout:** remove the large empty space at the top, and the box that wraps every section. Use ruled sections. Keep the three links as tabs on phones and a side list on desktop.
3. **Account:** restyle the forms. Keep the delete-account confirmation clearly separate and hard to trigger by accident.
4. **Cars:** show each car as a row with its make and model prominent and its year, engine and power in DM Mono. Replace the car emoji with an icon. Make "Remove" quieter until it is pressed; the confirmation step stays loud.
5. **Subscription:** this page asks people for money, so make it the clearest page in the app. For free users, lead with what Pro adds, the price and the upgrade button. Keep Free as a quiet comparison. For Pro users, lead with the plan status and renewal date. Restyle all states: free, Pro active, Pro cancelling, checkout unavailable, activating, and the cancel confirmation.

In `SubscribeButton.tsx` and `CancelButton.tsx`, change only class names and markup around the existing logic.

Done when: each settings page starts near the top of the screen, and a free user can see the price and the upgrade button on a phone with little or no scrolling.

---

## Step 6: Sign-in, onboarding and remaining pages

Files: `app/(auth)/` (layout, forms and pages), `app/components/AuthHeader.tsx`, everything in `app/components/onboarding/`, everything in `app/components/seo/`, `app/(marketing)/codes/`, `app/(marketing)/problems/`, `app/(marketing)/blog/`, `app/components/blog/PostBody.tsx`, `app/components/marketing/LegalPage.tsx`, `app/not-found.tsx`, `app/global-error.tsx`, `app/(app)/error.tsx`, `app/(app)/settings/error.tsx`. Do not edit any `opengraph-image.tsx` or `twitter-image.tsx` file.

1. **Sign-up and log-in:** a plain form on the page background, with the logo linking home. On sign-up, make the "we saved your problem" message prominent, because it is the reason the visitor is there. Restyle the verification, reset and error messages.
2. **Onboarding:** two short steps with a clear "Step 1 of 2". On a 390x844 phone, the fields and the main button of step 1 are visible without scrolling, so shrink the avatar area. Replace the dice and car emoji with icons. Keep it a dialog, and keep it scrollable on small screens.
3. **OBD2 code and problem pages:** these bring in search traffic, so the answer comes first. Set codes in DM Mono, show the quick facts as one ruled strip, and keep the problem box clearly visible after the answer. Keep the code search behaviour. Keep all headings, their order and all text, because search engines rely on them.
4. **Blog and legal pages:** comfortable reading width and matching type.
5. **Error and 404 pages:** simple, on-brand and without emoji. Keep the "Try again" and home actions.
6. **Clean-up:** search `app/` for leftover `by-the-sea`, `blur-3xl`, gradient classes, emoji icons, and text at `/40` or fainter. Replace what remains, then remove the `by-the-sea` utility and its token once nothing uses them.

Done when: no page still has the old look, and the search in item 6 finds nothing.
