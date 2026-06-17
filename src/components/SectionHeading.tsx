type SectionHeadingProps = {
  eyebrow?: string;
  title: string;
  description?: string;
};

export function SectionHeading({ eyebrow, title, description }: SectionHeadingProps) {
  return (
    <div className="mb-8">
      {eyebrow && <p className="mb-2 text-sm font-semibold text-blue-700">{eyebrow}</p>}
      <h2 className="text-2xl font-bold tracking-normal text-slate-950 sm:text-3xl">{title}</h2>
      {description && <p className="mt-3 max-w-3xl leading-7 text-slate-600">{description}</p>}
    </div>
  );
}
