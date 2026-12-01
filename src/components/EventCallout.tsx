import type { ReactElement, ReactNode } from "react";

export interface EventCalloutProps {
  title: ReactNode;
  description: string;
  href: string;
  signupNotice?: ReactNode;
}

export function EventCallout({
  title,
  description,
  href,
  signupNotice,
}: EventCalloutProps): ReactElement {
  return (
    <section className="bg-jade-green px-4 py-4 text-white">
      <div className="mx-auto flex max-w-5xl flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <p className="text-sm font-semibold uppercase tracking-wider text-white/80">
            Upcoming Event
          </p>
          <h2 className="text-2xl font-bold tracking-tight">{title}</h2>
          <p className="mt-1 text-sm text-white/90">{description}</p>
          {signupNotice && (
            <p className="mt-3 border-l-2 border-white/70 pl-3 text-sm leading-relaxed text-white">
              {signupNotice}
            </p>
          )}
        </div>
        <a
          href={href}
          className="inline-flex shrink-0 items-center rounded-md bg-white px-5 py-3 text-sm font-semibold text-jade-green transition-colors hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-jade-green"
        >
          Learn more
        </a>
      </div>
    </section>
  );
}
