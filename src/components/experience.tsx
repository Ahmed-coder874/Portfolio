import { experiences } from "@/data/portfolio";
import { Section } from "@/components/section";
import { Reveal } from "@/components/reveal";

export function Experience() {
  return (
    <Section
      id="experience"
      index="04"
      eyebrow="Background"
      title="Experience"
      description="Internships and structured programs that shaped my work in machine learning, DevOps, and full stack development."
    >
      <ol className="relative ml-1.5 border-l border-line">
        {experiences.map((item, index) => (
          <li key={item.organization} className="relative pb-10 pl-7 last:pb-0 sm:pl-9">
            <span
              className={`absolute -left-[4.5px] top-1.5 size-2 rounded-full border ${
                index === 0
                  ? "border-accent bg-accent"
                  : "border-line-strong bg-background"
              }`}
              aria-hidden="true"
            />
            <Reveal delay={index * 0.04}>
              <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
                <div>
                  <h3 className="text-base font-semibold tracking-tight text-foreground">
                    {item.organization}
                  </h3>
                  <p className="mt-0.5 text-sm text-accent">{item.role}</p>
                </div>
                {item.period ? (
                  <span className="shrink-0 font-mono text-xs text-subtle">
                    {item.period}
                  </span>
                ) : null}
              </div>
              <p className="mt-3 max-w-2xl text-sm leading-7 text-muted">
                {item.description}
              </p>
            </Reveal>
          </li>
        ))}
      </ol>
    </Section>
  );
}
