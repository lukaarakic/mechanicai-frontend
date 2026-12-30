import { Fragment } from "react";

const exchanges = [
  {
    question: "Does it squeal only when you brake?",
    answer: "Yes, mostly in the morning.",
  },
  {
    question: "High-pitched, or more of a grind?",
    answer: "High-pitched.",
  },
  {
    question: "When were the pads last changed?",
    answer: "No idea, honestly.",
  },
];

const DriverMessage = ({ children }: { children: string }) => (
  <li
    data-reveal="right"
    className="max-w-3/4 self-end rounded-sm bg-ink px-[1.15rem] py-3 text-xl leading-snug tracking-[-0.03em] text-paper"
  >
    <span className="sr-only">Driver: </span>
    {children}
  </li>
);

const ExampleConversation = () => (
  <ol
    aria-label="Example chat: the user describes a squeal when braking and DashClue asks a follow-up question."
    className="flex flex-col gap-3.5"
  >
    <DriverMessage>Squealing from the front when I brake.</DriverMessage>
    {exchanges.map(({ question, answer }, index) => (
      <Fragment key={question}>
        <li
          data-reveal="left"
          className="flex items-center gap-4 py-2 text-[1.35rem] leading-[1.15] font-bold tracking-[-0.045em] lg:text-[1.6rem]"
        >
          <span className="sr-only">DashClue asks </span>
          <span
            aria-hidden
            className="grid size-[2.6rem] shrink-0 place-items-center rounded-full border-2 border-ink text-[1.15rem]"
          >
            {index + 1}
          </span>
          {question}
        </li>
        <DriverMessage>{answer}</DriverMessage>
      </Fragment>
    ))}
    <li
      data-reveal="stamp"
      className="mt-3 rounded-sm border-2 border-ink bg-warning-bg px-5 py-[1.1rem] text-[1.35rem] leading-snug font-bold tracking-[-0.045em] text-warning lg:text-[1.7rem]"
    >
      <span className="sr-only">DashClue diagnosis: </span>
      Likely worn brake pads
    </li>
  </ol>
);

export default ExampleConversation;
