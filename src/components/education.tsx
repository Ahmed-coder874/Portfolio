import { profile, programs } from "@/data/portfolio";
import { Section } from "@/components/section";
import { Reveal } from "@/components/reveal";

export function Education() {
  return (
    <Section
      id="education"
      index="05"
      eyebrow="Credentials"
      title="Education"
      description="Academic background and completed learning programs."
    >
      <div className="grid gap-10 sm:grid-cols-12 sm:gap-12">
        <Reveal className="sm:col-span-5">
          <h3 className="font-mono text-[11px] uppercase tracking-wider text-subtle">
            Education
          </h3>
          <div className="mt-5 rounded-lg border border-line bg-surface p-6 sm:p-7">
            <p className="text-base font-semibold tracking-tight text-foreground">
              {profile.education.institution}
            </p>
            <p className="mt-1.5 text-sm text-muted">
              {profile.education.degree}
            </p>
            <p className="mt-5 border-t border-line pt-4 text-xs text-subtle">
              {profile.location}
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.06} className="sm:col-span-7">
          <h3 className="font-mono text-[11px] uppercase tracking-wider text-subtle">
            Certifications & Programs
          </h3>
          <ul className="mt-5 divide-y divide-line border-y border-line">
            {programs.map((program) => (
              <li
                key={program.title}
                className="flex flex-col gap-2 py-5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6"
              >
                <div>
                  <p className="text-sm font-medium text-foreground">
                    {program.title}
                  </p>
                  <p className="mt-1 text-xs text-muted">{program.issuer}</p>
                </div>
                <span className="w-fit rounded border border-line px-2 py-1 font-mono text-[11px] text-subtle">
                  {program.kind}
                </span>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </Section>
  );
}
