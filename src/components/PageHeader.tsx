import { Container } from './Container';

type PageHeaderProps = {
  eyebrow?: string;
  title: string;
  description?: string;
};

export function PageHeader({ eyebrow, title, description }: PageHeaderProps) {
  return (
    <section className="border-b border-slate-200 bg-white">
      <Container className="py-12 sm:py-16">
        {eyebrow && (
          <p className="mb-3 text-sm font-semibold uppercase text-blue-700">{eyebrow}</p>
        )}
        <h1 className="max-w-3xl text-3xl font-bold tracking-normal text-slate-950 sm:text-4xl">
          {title}
        </h1>
        {description && (
          <p className="mt-4 max-w-3xl text-base leading-8 text-slate-600 sm:text-lg">
            {description}
          </p>
        )}
      </Container>
    </section>
  );
}
