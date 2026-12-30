import ProblemInput from "@/app/components/landing/ProblemInput";

const ProblemSection = ({
  title,
  children,
  defaultText,
}: {
  title: string;
  children: React.ReactNode;
  defaultText?: string;
}) => (
  <section className="bg-accent text-accent-ink">
    <div className="page-wrap page-split max-md:gap-4 max-md:py-6">
      <div>
        <h2 className="section-heading max-md:text-[2rem]">{title}</h2>
        <p className="mt-3 max-w-xl text-base leading-snug md:text-lg">{children}</p>
      </div>
      <ProblemInput defaultText={defaultText} className="bg-accent p-0" />
    </div>
  </section>
);

export default ProblemSection;
