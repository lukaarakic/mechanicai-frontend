# DashClue redesign: prompts for Codex

Run the steps in order, one Codex run per step. Each run gets the "Shared rules" section followed by one step. Review and commit after each step before starting the next.

---

## Shared rules (sent with every step)

This is a full redesign, not a polish. Rebuild every page's layout, type, colour and components from scratch, and do not treat the current look as a starting point. If a page still resembles the old one with new colours, it is not finished. What stays is the DashClue name, the logo, the features and the behaviour.

DashClue is a web app that diagnoses car problems with AI. A driver describes a problem, answers up to 3 questions, and gets the likely causes, whether the car is safe to drive, and a repair cost range. Most visitors are not car people, many are on a phone, and some are worried or standing next to a broken car. The business goal is signups first, then upgrades to Pro at $7 a month.

The stack is Next.js App Router, React 19, TypeScript and Tailwind CSS v4. Design tokens live in the `@theme` block of `app/globals.css`; there is no Tailwind config file.

### Design direction: Luka's portfolio, in a workshop

The first version of this redesign (cool grey, Anton, DM Mono, strong blue) was rejected. The new style comes from the owner's own portfolio. The approved mock-up is in `codex/mockup/`: open `home.html`, `app.html`, `c.css` and `v2.css` (homepage only) there, and look at the attached screenshots. Match the mock-up's look closely, but build it with the app's real components and content.

- **Colours:** ink `#171611`, warm paper `#fffcf3`, muted text `#565348`, thin line `#c9c6ba`, and one accent, `#7fa9bf`. The accent fills whole sections. It is never small text on paper, where its contrast is too low; it may be large headline text on ink.
- **Theme tokens:** keep the token names already in `app/globals.css` and give them the new values. Never write a raw colour in a component. `accent-ink` is now ink.
- **Status colours:** flat, solid fills with ink text for caution and safe, and a red fill with paper text for "Stop driving". They only mean severity, drive safety, success and error, and always come with words.
- **Type:** Inter only, in normal case. Page headlines are huge, bold and tightly spaced (line height about 1, letter spacing about -0.06em), some almost as wide as the screen. No Anton, no DM Mono, no small capital labels.
- **Structure:** full-width blocks that switch between accent, ink and paper. On the homepage, no two neighbouring sections share a layout. In the app and on text pages, a section is a 2px ink rule with a big heading on the left and content on the right. No rows of cards.
- **Controls:** 2px ink borders, 4px corners. The main button is ink with paper text and inverts on hover. On an ink block, the main button is the accent.
- **Drawings:** black engraved ink drawings with dotted shading and warm ivory fills. The car is the only one available, at `codex/mockup/car.webp`. Do not create or imitate other drawings, and do not use emoji. The simple line symbols for warning lights in `home.html` are allowed on the homepage.
- **Motion:** only the lines that pin symptoms to the car may draw in, once. Everything else is a short colour change. Respect `prefers-reduced-motion`.
- **Signed-in app:** the same type, colours and lines, but calmer: no drawings beyond an empty page, and smaller headlines.

### Accessibility and mobile

- All text, including muted text and placeholders, has a contrast of at least 4.5:1 with its background. Much of the current text is too faint.
- Every interactive element has a visible `focus-visible` style, and a touch target of at least 44px on phones.
- Inputs and textareas keep a 16px font size on phones, because iOS zooms the page in on anything smaller.
- Design for 390px wide first, then 768px and 1280px. Nothing scrolls sideways.
- Keep the existing `env(safe-area-inset-bottom)` padding.

### Change the design, not the behaviour

This branch already includes recent functional work: starting a diagnosis without an account, signup tracking, onboarding and billing fixes. All of it must keep working. You may change JSX structure, `className`, CSS, and purely visual components.

Leave these exactly as they behave today:

- State, hooks, effects, refs, event handlers, server actions, form `action`s, data fetching, redirects and component props, unless a step names an exception.
- Every `name`, `id`, `type`, `autoComplete`, `min`, `max`, `maxLength`, `role`, `aria-*` and `sr-only` text. You may add accessibility attributes.
- Every loading, pending, error, success, empty, locked and limit-reached state. Restyle them all; drop none.
- Metadata, JSON-LD and link destinations.

Do not edit `package.json`, `package-lock.json`, `next.config.ts`, `proxy.ts`, `.github/`, or anything in `app/lib/`, `app/types/`, `app/api/` or `app/content/`. Add no packages. `lucide-react` is installed; use it for icons. The site's security policy blocks outside fonts, scripts and most outside images, so load nothing from another domain.

You may reorder and merge sections, and rewrite headlines and short interface text to fit the new layout. Keep every fact, limit, price, refund term and safety disclaimer accurate. Leave the text of legal, OBD2 code, problem and blog pages alone. Never invent reviews, ratings, user counts, logos, guarantees or accuracy figures.

### Traps in this codebase

- Links inside sentences (`.markdown`, `.legal`) stay inline text. The 44px target size does not apply to them; never give them a minimum height or `inline-block`.
- `@theme` overrides some spacing steps with pixel values. `10, 15, 20, 25, 30, 35, 40, 45, 50, 55, 60, 64, 70, 80, 85, 100, 120` mean that many pixels, so `p-10` is 10px, not 40px. Do not redefine them, because existing pages rely on them. For Tailwind's normal scale, use steps not in that list, such as 4, 6, 8, 12, 14, 16 or 24.
- `white` and `black` are redefined as `#f1f1f1` and `#080808`, and the old pages use classes such as `text-white/60` and `bg-black`. Replace these with the new tokens in every file you work on. Pages that later steps cover will look broken until then; that is expected.
- SVG files import as React components.
- In the signed-in app the `<main>` element scrolls, not the window. Chat scrolling looks it up with `closest("main")`, so keep `<main>`, its `relative` class and its `overflow-y-auto`.

### How to work

Read each file before you change it. Do not install packages, start a dev server, run a build or commit: the laptop is slow, and lint, type checks, build and screenshots run elsewhere. Before finishing, reread `git diff` and undo any change to behaviour. End with a short list of the files you changed, anything you left undone, and anything you were unsure about.

---

## Step 1: Foundation and shared parts

Replace the rejected look with the new one. The earlier version of this step is already in the code: keep its improvements in structure, contrast and touch targets, and change the style.

Files: `app/globals.css`, `app/layout.tsx`, everything in `app/components/ui/`, `app/components/chat/DiagnosisCard.tsx`, `app/utils/categories.ts` (the `categoryStyles` values only), and the two colour fields in `public/manifest.json`.

1. In `app/layout.tsx`, remove Anton and DM Mono, and keep Inter with its variable on `<html>`. Set `themeColor` to the accent. Leave the metadata and `<SiteAnalytics />` alone.
2. In `@theme`, give the colour tokens the new values, and add shared classes for the poster headline, the section heading and the 2px rule. Point `--font-display` and `--font-mono` at Inter for now, because pages that later steps cover still use them; step 6 removes both.
3. Restyle `Button`: primary is ink that inverts on hover, outline is a 2px ink border, destructive stays red. Both must also work on accent and ink blocks. Keep the `buttonClassName` and `ButtonLink` exports and the variant names.
4. Restyle `Field`, `Textarea`, `FormMessage`, `Section` and `Avatar` to match. Give `FormMessage` an icon as well as its colour.
5. Restyle `DiagnosisCard` as the job card in the mock-up: the drive-safety verdict is one full-width block of colour with a large headline. It is the most important object in the product. It appears in the chat, on the homepage and on every OBD2 code page, so it must work from about 320px to 900px wide. A worried driver should get three answers from the top without scrolling on a phone: **can I drive it, what is it, what will it cost**. Give the drive-safety verdict the most weight, with "Stop driving" unmistakable. Then show the ranked causes as a list with thin lines with their likelihood and quick check, then the DIY verdict with its expandable steps, then the full cost list. Show every field that is shown now, and keep handling null notes, an empty `steps` list and an empty `costs` list.
6. Calm `categoryStyles` down to one neutral tag style, so that category tags stop competing with severity colours. Keep every key.
7. Use `app/assets/logo-dark.svg` wherever the logo now sits on a light background, starting with `DiagnosisCard`; later steps do the same on their pages.
8. Restyle the `.markdown` and `.legal` text styles to match.

Done when: the shared parts look like one family, and no component's props or exports have changed.

---

## Step 2: Homepage

Files: `app/(marketing)/page.tsx`, everything in `app/components/landing/`, `app/components/marketing/MarketingHeader.tsx`, `app/components/marketing/MarketingFooter.tsx`, and one new image in `public/images/`.

The homepage has one job: get a visitor to type their car problem into the box, which takes them to signup.

The owner reviewed the mock-up, approved its hero, and asked for better layouts below it. The new layouts are in `codex/mockup/home.html` with `c.css` and `v2.css`. Follow that file's section order, layouts, sizes and headlines. Where the mock-up and the app's content differ, the app's plan features, questions, answers and prices win.

1. **Hero:** the accent block from the mock-up, with the header on it. The headline is "What's that noise?", almost as wide as the screen, with the introduction and problem box at the lower left. On a 390x844 phone, the headline, the box and its submit button are all visible without scrolling. The submit button reads "Diagnose my car". Keep the three short promises.
2. **Car:** beside the hero on desktop and below the box on phones. Copy `codex/mockup/car.webp` to `public/images/` and show it with `next/image`, with a fixed size so the page does not jump. The three example problems become labels pinned to the car. Each label is a button that fills in the problem box, as the example chips do today; on phones they are chips under the box. This replaces `ServiceSheet.tsx`, which can be deleted. Labels must not cover the car's main features or run off the screen at 1024px.
3. **"Can I drive it?"** (ink): the headline in the accent colour on two lines, one sentence that says this is an example, the three drive-safety answers with coloured dots, and the safety disclaimer, all on the left. On the right, the example diagnosis as a job card, tilted about one degree on desktop and straight on phones: a caution-coloured block with the car and a huge "Drive with caution", then the likely causes with a three-part likelihood meter, then cost and "Can I fix it myself?" side by side. Use `DiagnosisCard` if a small, optional `showcase` variant can give this layout without changing how it looks in chat; otherwise build a separate landing component that uses the same labels.
4. **"Three questions, tops."** (paper, id `how-it-works`): headline and a short introduction on the left, staying in view while the right side scrolls on desktop. On the right, an example conversation: the driver's messages in ink boxes on the right, the three numbered questions as large text on the left, and a caution-coloured "Likely worn brake pads" bar at the end. The bar is not a link, so leave out the arrow. Mark it up as an ordered list, with hidden text that says who is speaking. It replaces both "How it works" and "What you get"; do not lose a fact from those that appears nowhere else on the page.
5. **"What lit up?"** (accent): the problem areas as warning lights on one ink panel, six across on desktop and three on phones. Take the twelve line symbols from the mock-up into one component, hidden from screen readers because each has a visible name. Every light is a button with its current click behaviour. Brakes is lit in the caution colour at rest; when another light is hovered or focused, only that one is lit. The thirteenth area, "Something else", is the underlined text button below the panel, also with its current behaviour. The lit light is the one place where the caution colour does not mean severity.
6. **Pricing** (id `pricing`): two halves that reach the screen edges, Free on paper and the wider Pro on ink, each with a giant price. No box around them and no "recommended" badge. Keep every feature line, including the one Free does not include, and the refund note. Phones stack them.
7. **"Fair questions"** (paper, id `faq`): the existing `details` elements. On desktop, the question about replacing a mechanic is open in a bordered box on the left and the others are a list on the right. On phones it is one column. Keep the structured data for search engines unchanged.
8. **"Get a clue."** (accent): the headline as wide as the mock-up shows, with the introduction and problem box below.
9. **Header and footer:** restyle to match. On phones, the header currently hides both the navigation and the signup button. Show the signup button there too, and make sure it fits beside "Log in" at 360px.

Keep these ids, which links and the sticky phone button depend on: `hero`, `hero-problem`, `get-started`, `site-footer`, `how-it-works`, `pricing`, `faq`. Keep the logic in `ProblemInput`, `ProblemGrid` and `MobileStickyCta`. `ProblemInput` is also used on the OBD2 code pages, so it must work in a narrow column too.

Done when: a first-time visitor on a phone can tell what DashClue does and where to type within a few seconds, and no two neighbouring sections share the same layout.

---

## Step 3: App navigation and dashboard

Files: `app/(app)/layout.tsx`, `app/components/Navbar.tsx`, `app/(app)/dashboard/page.tsx`, `app/components/history/HistoryCard.tsx`, `app/components/history/HistoryList.tsx`, `app/components/history/LockedHistory.tsx`, `app/(app)/loading.tsx`.

1. **Navigation:** the structure from the earlier version is right, so keep it: a labelled sidebar, an icon strip from 768px to 1023px, and a labelled bottom bar on phones. Restyle it as in `app.html`: the sidebar in the accent colour, and the current page in ink.
2. **Account menu:** keep the popover, its state and its contents, restyled. The mobile and desktop versions keep working separately.
3. **Dashboard, top:** keep the left-aligned page with a short greeting in the new headline style, then one dominant "Start a new diagnostic" action linking to `/chat`.
4. **Dashboard, free users:** show how many free diagnostics are left this month, using `user.free_chats_remaining`, which the page already loads. It can be `null`, `0` or a positive number. At `0`, say that they reset next month and link to `/settings/subscription`.
5. **Dashboard, recent list:** show recent diagnostics as rows separated by thin lines with the title, car, category and date. Car names are cut to a few letters today; make them readable at every width.
6. **Locked history:** a free user sees their latest diagnostic, then this large block, so the page feels closed. Reduce it to a slim row that says what Pro adds, with its upgrade link. It is also used on the History page, so it must look right in both places.
7. **Empty list:** keep the current message and make it feel like a starting point.

Keep `<PendingProblemRedirect />` and the redirect to `/claim` on the dashboard, and the onboarding condition in the layout. Do not add data requests.

Done when: a free user's first impression is "start here", not "locked", and every navigation item has a visible name on desktop and phone.

---

## Step 4: Chat

Files: `app/(app)/chat/page.tsx`, `app/(app)/chat/NewChatForm.tsx`, `app/(app)/chat/[id]/page.tsx`, `app/(app)/chat/[id]/ChatMessages.tsx`, `app/(app)/chat/[id]/MessageForm.tsx`, everything in `app/(marketing)/start/`, `app/components/onboarding/CarForm.tsx`.

**New diagnostic page**

1. Make the description box the focus, with the car choice above it as clear selectable options showing make, model and year. Keep the `radiogroup` and `radio` roles.
2. Restyle all three versions of the page: the form, "no free diagnostics left", and "add a car first".

**Conversation page**

3. Tell the two speakers apart at a glance. The driver's messages sit to the right in a compact solid block. DashClue's replies sit to the left as plain text without a bubble, at a comfortable reading width.
4. Let `DiagnosisCard` use the full column width, without the current left indent.
5. Tighten the vertical space between messages, so that a question and its answer are visible together on a phone.
6. Keep the sticky header with the back link and title, and make the title readable.
7. Keep the message box fixed at the bottom with a solid background, so text does not show through. Make the send button at least 44px on phones. The free messages left and the "can make mistakes" note are nearly invisible today; make both readable without taking more than two lines on a phone.
8. The reply can take a while, so make the waiting state calm and obvious. Do not show made-up progress steps.
9. Restyle the "used all free messages" state as a clear upgrade prompt.

**Start page, for visitors without an account**

10. `/start` is where the homepage's problem box leads, so it decides whether a visitor stays. Show the problem and the car form as one short, calm page, with the main button easy to reach on a phone. Mark clearly which car fields are optional. `CarForm` is also used in the onboarding dialog, so it must fit both; replace its car emoji with an icon and keep that area small.
11. The guest conversation reuses `ChatMessages` inside the public page, with a `footer` in place of the message box once the questions are answered. Make that footer, with "See my diagnosis", the strongest moment on the page. Do not imply that a diagnosis is already visible or finished.
12. Keep the question counter ("Question 1 of 3 before your diagnosis") and make it easy to notice.

Do not touch the scrolling code, optimistic messages, `seenIds`, draft handling, the hydration check, or Enter and Shift+Enter behaviour. Keep `aria-live`, the `ref`s on the same elements, and a `scroll-mt` value that clears the sticky header.

Done when: a long conversation is easy to scan, and the diagnosis stands out as the result of it.

---

## Step 5: History and settings

Files: `app/(app)/history/page.tsx`, `app/components/history/PaginatedHistory.tsx`, `app/(app)/settings/layout.tsx`, `app/(app)/settings/SettingsLink.tsx`, `app/(app)/settings/account/page.tsx`, `app/(app)/settings/cars/page.tsx`, `app/(app)/settings/subscription/page.tsx`, and the components beside those pages.

1. **History:** use the rows separated by thin lines from the dashboard, with a clear page title and the "Load more" button.
2. **Settings layout:** remove the large empty space at the top, and the box that wraps every section. Use sections separated by ink rules. Keep the three links as tabs on phones and a side list on desktop.
3. **Account:** restyle the forms. Keep the delete-account confirmation clearly separate and hard to trigger by accident.
4. **Cars:** show each car as a row with its make and model prominent and its year, engine and power. Replace the car emoji with an icon. Make "Remove" quieter until it is pressed; the confirmation step stays loud.
5. **Subscription:** this page asks people for money, so make it the clearest page in the app. For free users, lead with what Pro adds, the price and the upgrade button. Keep Free as a quiet comparison. For Pro users, lead with the plan status and renewal date. Restyle all states: free, Pro active, Pro cancelling, failed renewal, delayed activation, checkout unavailable, activating, and the cancel confirmation.

In `SubscribeButton.tsx` and `CancelButton.tsx`, change only class names and markup around the existing logic.

Done when: each settings page starts near the top of the screen, and a free user can see the price and the upgrade button on a phone with little or no scrolling.

---

## Step 6: Sign-in, onboarding and remaining pages

Files: `app/(auth)/` (layout, forms and pages, including `verify` and `claim`), `app/components/AuthHeader.tsx`, everything in `app/components/onboarding/`, everything in `app/components/seo/`, `app/(marketing)/codes/`, `app/(marketing)/problems/`, `app/(marketing)/blog/`, `app/components/blog/PostBody.tsx`, `app/components/marketing/LegalPage.tsx`, `app/not-found.tsx`, `app/global-error.tsx`, `app/(app)/error.tsx`, `app/(app)/settings/error.tsx`. Do not edit any `opengraph-image.tsx` or `twitter-image.tsx` file.

1. **Sign-up and log-in:** a plain form on the page background, with the logo linking home. On sign-up, make the "we saved your problem" message prominent, because it is the reason the visitor is there. Restyle the verification, reset and error messages. If a form contains `<BotCheck … />`, keep it exactly where it is and never remove, hide or restyle its hidden `company_website` field, or the server rejects every signup and reset. Leave room above the submit button for its 300 by 65 pixel box. Give the "Preparing your diagnosis" page a calm waiting state, without made-up progress steps.
2. **Onboarding:** two short steps with a clear "Step 1 of 2". On a 390x844 phone, the fields and the main button of step 1 are visible without scrolling, so shrink the avatar area. Replace the dice and car emoji with icons. Keep it a dialog, and keep it scrollable on small screens.
3. **OBD2 code and problem pages:** these bring in search traffic, so the answer comes first. Make codes bold, show the quick facts as one strip, and keep the problem box clearly visible after the answer. Keep the code search behaviour. Keep all headings, their order and all text, because search engines rely on them.
4. **Blog and legal pages:** comfortable reading width and matching type.
5. **Error and 404 pages:** simple, on-brand and without emoji. Keep the "Try again" and home actions.
6. **Clean-up:** search `app/` for leftover `by-the-sea`, `blur-3xl`, gradient classes, emoji icons, `logo-white` on light backgrounds, raw hex colours, and any `white` or `black` colour class that should now be a token. Replace what remains, then remove the `by-the-sea` utility and its token, `--font-display` and `--font-mono` once nothing uses them.

Done when: no page still has an old look, and a search for the items in item 6, plus `font-display`, `font-mono`, `uppercase` and `tracking-widest`, finds nothing that is still in use.

---

## Step 7: Paid offers

**Part A, the pricing layout.** It can run any time after step 2. Create a server component `app/components/landing/OfferPricing.tsx` that follows `codex/mockup/offers.html` with `offers.css`: Free as a full-width paper strip, then two halves that reach the screen edges, Shop Report on the accent and Pro on ink, each with a giant price. Phones stack them. Its props are the three offers (name, price, price note, summary, feature lines, limits, button label and link) and an optional refund line. Do not write prices or features inside it, and do not use it on any page yet: the live homepage keeps the Free and $7 plans until checkout for the new offers works.

**Part B, the new screens.** Run this only after the pull request that adds them has been merged into this branch. It uses plain markup; restyle it without changing its behaviour, wording, prices or limits.

1. **Offer under a finished diagnosis, in the chat:** four points, a price button and a "See a sample" link. It comes after the diagnosis and is clearly separate from it. Severity and "stop driving" warnings stay above it and louder than it.
2. **Report page, `/chat/[id]/report`:** first a box for the shop's quote, then the finished report: quote check table, questions to ask, warning signs, and the Print and Share buttons. It is something to hold up at a repair shop's counter, so make it look like a well-made work order. On phones the table must not scroll sideways.
3. **Print style:** black on white, no navigation, buttons or filled colour blocks, and no row split across pages.
4. **Shared report, `/report/[token]`, and sample, `/sample-report`:** the same report without the app navigation. Label the sample clearly as a sample.
5. **"Your Shop Reports" in History:** the same rows as the rest of the page.

Done when: the report is readable at arm's length on a phone and on one or two printed pages, and nobody could mistake the offer for part of the safety advice.

---

## Emails (run after step 3, on its own)

Create two files, `codex/emails/verify-account.html` and `codex/emails/reset-password.html`. Change nothing else. Another developer connects them to the backend, which sends them.

They are the first thing a new user sees after signing up, so they should feel like the homepage: warm paper, ink, workshop blue, a big tight headline, thick rules, 4px corners. They must also survive Outlook, Gmail and Apple Mail.

- **Content, both emails:** the word "DashClue" as plain bold text at the top (no logo image), a headline, one or two short sentences, one button, the full link as text for people whose button does not work, and a last line that says what to do if they did not ask for the email.
- **Verify:** headline "Start your engine." Say that confirming the email address opens their account. Button "Verify my email". Last line: "Didn't sign up for DashClue? Ignore this email. The account can't be used until the address is verified."
- **Reset:** headline "Lost your keys?" Say that the button lets them choose a new password. Button "Choose a new password". Last line: "Didn't ask for this? Ignore this email. Your password stays the same."
- **Link:** write `{{link}}` in the button's `href`, in the text link's `href` and as the visible text of the text link. Use no other placeholders. Do not state how long the link works, and do not add a greeting with a name.
- **Technique:** a complete HTML document with `lang="en"`, a `<title>` and hidden preview text. Table layout with `role="presentation"`, inline styles, at most 600px wide, and readable at 320px. A small `<style>` block may only add improvements, such as smaller side padding on phones and dark mode; the email must look right without it. Set backgrounds with both `bgcolor` and CSS. Make the button a padded table cell that also works in Outlook.
- **Not allowed:** JavaScript, SVG, images, web fonts, CSS variables, flexbox, grid, `rem` units, tracking, social links and marketing text. Use the font stack `Inter, 'Helvetica Neue', Helvetica, Arial, sans-serif`.
- **Accessibility:** text at least 16px except the last line (14px), strong contrast, a button at least 48px tall, and long links that wrap instead of widening the email.

Done when: each email makes sense with only the headline and button read, and looks deliberate in an email app that ignores the `<style>` block.
