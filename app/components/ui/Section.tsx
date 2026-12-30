const Section = ({
  title,
  description,
  children,
}: {
  title: string;
  description?: string;
  children: React.ReactNode;
}) => (
  <div className="flex min-w-0 flex-col gap-5 border-b border-rule py-8 first:pt-0 last:border-0 last:pb-0">
    <div>
      <h3 className="text-xl font-bold tracking-tight text-ink">{title}</h3>
      {description && (
        <p className="mt-1 text-sm leading-relaxed text-ink-muted">{description}</p>
      )}
    </div>
    {children}
  </div>
);

export default Section;
