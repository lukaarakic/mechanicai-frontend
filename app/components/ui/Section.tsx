const Section = ({
  title,
  description,
  children,
}: {
  title: string;
  description?: string;
  children: React.ReactNode;
}) => (
  <div className="section-rule @container min-w-0 py-8 text-ink first:border-0 first:pt-0 last:pb-0">
    <div className="grid grid-cols-1 gap-5 @xl:grid-cols-[1fr_1.8fr] @xl:gap-8">
      <div>
        <h3 className="section-heading text-[1.75rem]">{title}</h3>
        {description && (
          <p className="mt-2 text-base text-ink-muted">{description}</p>
        )}
      </div>
      <div className="flex min-w-0 flex-col gap-4">{children}</div>
    </div>
  </div>
);

export default Section;
