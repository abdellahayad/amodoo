import { Link } from "react-router-dom";

export default function LegalPage({ title, intro, updatedAt, sections, otherPage }) {
  return (
    <main className="min-h-screen px-4 py-10 pb-28 sm:px-6 md:py-14 md:pb-14">
      <article className="mx-auto max-w-4xl rounded-2xl border border-border bg-card px-5 py-8 shadow-sm sm:px-9 sm:py-10">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-3">
          <Link to="/" className="text-sm font-semibold no-underline">
            ← Back to WanderMatch
          </Link>
          <span className="rounded-full bg-secondary px-3 py-1 text-xs text-secondary-foreground">
            Last updated: {updatedAt}
          </span>
        </div>

        <header className="mb-9 border-b border-border pb-7">
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.18em] text-primary">
            WanderMatch · Legal
          </p>
          <h1 className="mb-4 text-3xl sm:text-4xl">{title}</h1>
          <p className="max-w-3xl text-sm leading-7 text-muted-foreground sm:text-base">
            {intro}
          </p>
        </header>

        <div className="space-y-8">
          {sections.map((section) => (
            <section key={section.heading} aria-labelledby={section.id}>
              <h2 id={section.id} className="mb-3 text-lg font-semibold sm:text-xl">
                {section.heading}
              </h2>
              {section.paragraphs?.map((paragraph, index) => (
                <p key={index} className="mb-3 text-sm leading-7 text-foreground/85">
                  {paragraph}
                </p>
              ))}
              {section.items && (
                <ul className="ml-5 list-disc space-y-2 text-sm leading-7 text-foreground/85">
                  {section.items.map((item) => <li key={item}>{item}</li>)}
                </ul>
              )}
            </section>
          ))}
        </div>

        <div className="mt-10 border-t border-border pt-6 text-sm text-muted-foreground">
          Read our <Link to={otherPage.to} className="font-medium">{otherPage.label}</Link>.
        </div>
      </article>
    </main>
  );
}
