import type { ReactNode } from "react";
import { Reveal } from "@/components/reveal";

type SectionProps = {
  id: string;
  index: string;
  eyebrow: string;
  title: string;
  description?: string;
  children: ReactNode;
  className?: string;
};

export function Section({
  id,
  index,
  eyebrow,
  title,
  description,
  children,
  className = "",
}: SectionProps) {
  const headingId = `${id}-heading`;

  return (
    <section
      id={id}
      aria-labelledby={headingId}
      className={`scroll-mt-20 border-t border-line py-20 sm:py-28 ${className}`}
    >
      <div className="mx-auto w-full max-w-[1040px] px-6 sm:px-8 lg:px-10">
        <Reveal>
          <div className="mb-12 sm:mb-16">
            <div className="flex items-center gap-3 font-mono text-xs tracking-wider text-subtle">
              <span className="text-accent">{index}</span>
              <span aria-hidden="true">/</span>
              <span className="uppercase">{eyebrow}</span>
            </div>
            <h2
              id={headingId}
              className="mt-4 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl"
            >
              {title}
            </h2>
            {description ? (
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted sm:text-base">
                {description}
              </p>
            ) : null}
          </div>
        </Reveal>
        {children}
      </div>
    </section>
  );
}
