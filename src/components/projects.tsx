import { projects } from "@/data/portfolio";
import { Section } from "@/components/section";
import { ProjectCard } from "@/components/project-card";
import { Reveal } from "@/components/reveal";

export function Projects() {
  return (
    <Section
      id="projects"
      index="03"
      eyebrow="Selected Work"
      title="Projects"
      description="Practical work across autonomous agents, machine learning, and DevOps tooling. Each repository includes documentation on setup and implementation."
    >
      <div className="grid gap-4 sm:grid-cols-2">
        {projects.map((project, index) => (
          <Reveal
            key={project.id}
            delay={Math.min(index, 3) * 0.04}
            className={project.featured ? "sm:col-span-2" : ""}
          >
            <ProjectCard project={project} />
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
