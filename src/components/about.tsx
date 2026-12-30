import { profile } from "@/data/portfolio";
import { Section } from "@/components/section";
import { Reveal } from "@/components/reveal";

export function About() {
  return (
    <Section id="about" index="01" eyebrow="Introduction" title="About">
      <div className="grid gap-10 sm:grid-cols-12 sm:gap-12">
        <Reveal className="sm:col-span-4">
          <dl className="space-y-5 border-l border-line pl-5 text-sm">
            <div>
              <dt className="font-mono text-[11px] uppercase tracking-wider text-subtle">
                Education
              </dt>
              <dd className="mt-1.5 text-foreground">
                {profile.education.degree}
              </dd>
              <dd className="text-muted">{profile.education.institution}</dd>
            </div>
            <div>
              <dt className="font-mono text-[11px] uppercase tracking-wider text-subtle">
                Location
              </dt>
              <dd className="mt-1.5 text-foreground">{profile.location}</dd>
            </div>
            <div>
              <dt className="font-mono text-[11px] uppercase tracking-wider text-subtle">
                Status
              </dt>
              <dd className="mt-1.5 text-foreground">{profile.availability}</dd>
            </div>
          </dl>
        </Reveal>

        <Reveal delay={0.06} className="space-y-5 sm:col-span-8">
          {profile.about.map((paragraph) => (
            <p
              key={paragraph}
              className="text-[15px] leading-7 text-muted sm:text-base sm:leading-8"
            >
              {paragraph}
            </p>
          ))}
        </Reveal>
      </div>
    </Section>
  );
}
