import { ClipboardList, Ellipsis } from "lucide-react";

const TRANSCRIPT = [
  { speaker: "Driver", text: "Squealing from the front wheels when I brake." },
  {
    speaker: "DashClue",
    text: "Does it squeal only when you brake, or also while driving?",
  },
  { speaker: "Driver", text: "Only when braking, mostly in the morning." },
  {
    speaker: "DashClue",
    text: "Got it. Is the noise high-pitched, or more of a grinding sound?",
  },
];

// Front view of the rotor and caliper on the sample service sheet.
const BrakeDiagram = () => (
  <svg
    viewBox="-64 -64 128 128"
    className="w-28 shrink-0 text-ink"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    aria-hidden
  >
    <circle r="51" />
    <circle r="46" strokeWidth="0.75" />
    <circle r="30" />
    <circle r="24" strokeWidth="0.75" />
    <circle r="10" />
    {[0, 72, 144, 216, 288].map((angle) => (
      <circle key={angle} cy="-17" r="3" transform={`rotate(${angle})`} />
    ))}
    <path d="M-61 0H61M0-61V61" strokeDasharray="5 3" strokeWidth="0.75" />
    <g transform="rotate(-32)" className="text-accent" strokeWidth="2">
      <path
        d="M31-28H46Q52-28 54-22Q61 0 54 22Q52 28 46 28H31L26 19Q35 0 26-19Z"
        className="fill-surface"
      />
      <path d="M32-19H47L50-10M32 19H47L50 10M38-12V12M44-8V8" />
    </g>
  </svg>
);

const ServiceSheet = () => (
  <div
    role="img"
    aria-label="Example chat: the user describes a squeal when braking and DashClue asks a follow-up question."
    className="hidden rounded-sm border border-ink bg-surface lg:block"
  >
    <div className="flex items-center justify-between bg-ink px-5 py-3 font-mono text-xs tracking-wider text-surface uppercase">
      <span className="flex items-center gap-2">
        <ClipboardList className="size-4" aria-hidden />
        Service notes
      </span>
      Example
    </div>

    <div className="px-5 xl:px-6">
      <div className="flex items-center justify-between gap-3 border-b-2 border-ink py-3">
        <div>
          <p className="font-mono text-xs tracking-wider text-ink-muted uppercase">
            Front brakes
          </p>
          <p className="mt-1 text-xl leading-tight font-bold tracking-tight xl:text-2xl">
            Squeal when braking
          </p>
          <p className="mt-2 text-sm text-ink-muted">
            <span className="font-mono">2019</span> Volkswagen Golf 1.5 TSI
          </p>
        </div>
        <BrakeDiagram />
      </div>

      {TRANSCRIPT.map(({ speaker, text }) => (
        <div
          key={text}
          className="grid grid-cols-[5rem_1fr] items-baseline gap-2 border-b border-rule py-3.5"
        >
          <span
            className={`font-mono text-xs tracking-wider uppercase ${
              speaker === "Driver" ? "text-ink-muted" : "text-accent"
            }`}
          >
            {speaker}
          </span>
          <p className="text-[0.9375rem] leading-snug">{text}</p>
        </div>
      ))}
      <div className="flex items-center gap-3 py-4 text-sm text-ink-muted">
        <Ellipsis className="size-5" aria-hidden />
        Reply or ask a follow-up question...
      </div>
    </div>
  </div>
);

export default ServiceSheet;
