## Shared rules (sent with every step)

This is a full redesign, not a polish. Rebuild every page's layout, type, colour and components from scratch, and do not treat the current look as a starting point. If a page still resembles the old one with new colours, it is not finished. What stays is the DashClue name, the logo, the features and the behaviour.

DashClue is a web app that diagnoses car problems with AI. A driver describes a problem, answers up to 3 questions, and gets the likely causes, whether the car is safe to drive, and a repair cost range. Most visitors are not car people, many are on a phone, and some are worried or standing next to a broken car. The business goal is signups first, then a $9 report or Pro at $39 a year.

The stack is Next.js App Router, React 19, TypeScript and Tailwind CSS v4. Design tokens live in the `@theme` block of `app/globals.css`; there is no Tailwind config file.

### Design direction: Luka's portfolio, in a workshop

The first version of this redesign (cool grey, Anton, DM Mono, strong blue) was rejected. The new style comes from the owner's own portfolio. The public pages are already built in this style; take type, spacing and controls from them.

- **Colours:** ink `#171611`, warm paper `#fffcf3`, muted text `#565348`, thin line `#c9c6ba`, and one accent, `#7fa9bf`. The accent fills whole sections. It is never small text on paper, where its contrast is too low; it may be large headline text on ink.
- **Theme tokens:** keep the token names already in `app/globals.css` and give them the new values. Never write a raw colour in a component. `accent-ink` is now ink.
- **Status colours:** flat, solid fills with ink text for caution and safe, and a red fill with paper text for "Stop driving". They only mean severity, drive safety, success and error, and always come with words.
- **Type:** Inter only, in normal case. Page headlines are huge, bold and tightly spaced (line height about 1, letter spacing about -0.06em), some almost as wide as the screen. No Anton, no DM Mono, no small capital labels.
- **Structure:** full-width blocks that switch between accent, ink and paper. On the homepage, no two neighbouring sections share a layout. In the app and on text pages, a section is a 2px ink rule with a big heading on the left and content on the right. No rows of cards.
- **Controls:** 2px ink borders, 4px corners. The main button is ink with paper text and inverts on hover. On an ink block, the main button is the accent.
- **Drawings:** black engraved ink drawings with dotted shading and warm ivory fills. The car is the only one available, (one per body type) in `public/images/cars/`. Do not create or imitate other drawings, and do not use emoji. The simple line symbols for warning lights in `home.html` are allowed on the homepage.
- **Motion:** only the lines that pin symptoms to the car may draw in, once. Everything else is a short colour change. Respect `prefers-reduced-motion`.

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

## Step 9: "Your garage", the new design for the signed-in app

The owner picked this direction from three pictures. The picture is `codex/garage.png` (attached): top left is the garage on desktop, bottom left a chat on desktop, right the garage on a phone. Match it closely. Where this step differs from the shared rules, this step wins. The functional code is already in place and mostly unstyled; your job is layout and styling.

Files: `app/(app)/layout.tsx`, `app/components/Navbar.tsx`, `app/(app)/dashboard/page.tsx`, `app/(app)/dashboard/ProblemForm.tsx`, `app/(app)/chat/[id]/page.tsx`, `app/(app)/chat/[id]/ChatMessages.tsx` (class names only), `app/(app)/chat/[id]/MessageForm.tsx` (class names only), `app/components/history/*`, `app/components/report/ShopReportList.tsx` (class names only), `app/(app)/history/page.tsx`, `app/(app)/settings/layout.tsx`, `app/(app)/settings/SettingsLink.tsx`, `app/(app)/settings/cars/page.tsx`, `app/(app)/settings/cars/components/BodyTypePicker.tsx`, `app/(app)/settings/cars/components/RemoveCarForm.tsx`, `app/(app)/loading.tsx`, `app/(app)/error.tsx`. New CSS goes in Tailwind classes, or in `app/globals.css` if several files need it.

1. **Navigation:** replace the sidebar with one top bar in the accent colour, at every width: the logo and "DashClue" on the left; Garage (`/dashboard`), History and Settings on the right as bold text, the current one with a 3px ink underline; then the account button, a 40px square around the avatar. Garage is also current on `/chat/...`. On phones (below 768px) the three links move to a bottom bar on paper with a 2px ink top border, labelled Garage, History and Settings, with the icons above the words, and the top bar keeps the logo and the account button. One popover for the account menu is enough now; keep its contents. There is no "New chat" item any more: a diagnosis starts in the garage. Remove the sidebar's left margin on `<main>`. Keep `<main>` as the scrolling element, `h-svh`, and every `print:` class: the Shop Report prints from this layout, and the bars must not print.
2. **Garage, top** (`dashboard/page.tsx`): the accent block continues from the top bar without a line. On the left, the year and model as the poster headline on two lines ("2019" / "Golf"), about 170px at 1280px wide and 92px on a phone. Model names are typed by the owner and can be long ("Grand Cherokee", "Santa Fe Hybrid", up to 50 letters), so choose the size from the length of the longest word and of the whole name, and let it wrap; it must never run under the drawing, off the screen, or push the problem box off a 1280x800 screen. Below it, the owner's cars as text links, the current one underlined, then "Add car". On the right, the car drawing, about half the width; on phones below the car links, at most 60% of the width of a tall phone so the problem box is visible without scrolling at 390x844. The first screen on a phone must show the car name, the drawing and the whole problem box.
3. **Problem box:** paper, 2px ink border, the full content width, straddling the lower edge of the accent block, with the "Diagnose" button inside it on the right. The text area grows with its text up to about five lines (`field-sizing: content` with a sensible `min-height` is fine) and starts at one line on desktop. On phones it must fit two lines of placeholder next to or above the button. The error message goes below the box. The free diagnostics left are a quiet line under the box. When none are left, the same box holds the "No free diagnostics left this month" text and "See plans" instead.
4. **Garage, below:** heading "What we've looked at" on the left and the list on the right, as in the picture. A row is the title, the date and the `SafetyTag`; the whole row is the link. In the garage the car is already known, so give `HistoryList` and `HistoryCard` an optional `showCar` prop, true by default, and pass `false` here. History keeps the car, the category and the date.
5. **Empty garage** (no car): the same accent block with "Your garage is empty" as the headline, the text, the button and the sedan drawing.
6. **Chat:** on desktop from 1024px, two columns: on the left a 330px accent panel, sticky to the full height, with the back link, the car drawing, the year and model as a section heading, the engine details, and the chat's title; on the right the conversation on paper, at a comfortable width. Below 1024px, the panel becomes a slim accent header, sticky at the top: the back link, the title, the car's year and model in small text and a small drawing on the right (about 72px wide), at most 72px tall in total. The page must have exactly one `h1`. Messages scroll into view with `--chat-offset`; set it to match the sticky header at each width. The message box stays fixed at the bottom. `chat.car` can be null: then leave out the drawing and the car lines.
7. **History:** the accent block with the poster headline "History" at a medium size (about 96px on desktop, 64px on phones), then the list on paper. The free version keeps its text and buttons.
8. **Settings:** the same accent block with "Settings", and the three section links in it as a row of text links with the current one underlined, like the cars in the garage. The sections stay as they are on paper below. This replaces the ink-filled tabs.
9. **Car shape picker** (`BodyTypePicker`): the eight drawings as a grid, four across on desktop and two on phones, each with its name below; the selected one is on the accent colour with a 2px ink border. The hidden radio input needs a visible focus style on its label (`has-[:focus-visible]`). Put it inside a `details` element with the summary "Change the drawing" so the page stays short, and show the car's current drawing (`CarDrawing` with `bodyTypeOf(car)`, about 120px wide) in place of the small car icon in `RemoveCarForm`.
10. **Loading and error:** the loading screen shows the accent block, so the page does not flash from paper to blue.

The drawings are transparent WebP files in `public/images/cars/`, all 3:2 with the same pose. Set `sizes` to the real rendered width on each breakpoint.

Motion: when the garage opens, the car may roll in from the right once, about 24px in 400ms with a fade, through CSS only, and not with `prefers-reduced-motion`. The existing `rise-in` on list rows stays.

Done when: at 390, 768, 1024 and 1280px the garage reads as "this is my car, tell me what it's doing", the first screen always shows the problem box, nothing scrolls sideways at 320px, and every state in the code (no car, no history, free, no free diagnostics left, Pro with several cars, long names, a chat without a diagnosis, a limit reached) still has a styled version.
