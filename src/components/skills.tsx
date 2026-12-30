import { skillGroups } from "@/data/portfolio";
import { Section } from "@/components/section";
import { Reveal } from "@/components/reveal";

export function Skills() {
  return (
    <Section
      id="skills"
      index="02"
      eyebrow="Toolkit"
      title="Skills"
      description="Technologies and areas I work with across software development, machine learning, and infrastructure."
    >
      <div className="grid gap-4 sm:grid-cols-2">
        {skillGroups.map((group, index) => (
          <Reveal key={group.title} delay={index * 0.04}>
            <div className="h-full rounded-lg border border-line bg-surface p-6 transition-colors hover:border-line-strong sm:p-7">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-semibold tracking-tight text-foreground">
                  {group.title}
                </h3>
                <span className="font-mono text-[11px] text-subtle">
                  0{index + 1}
                </span>
              </div>
              <ul className="mt-5 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="rounded-md border border-line bg-background px-2.5 py-1.5 text-xs text-muted transition-colors hover:border-line-strong hover:text-foreground"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
