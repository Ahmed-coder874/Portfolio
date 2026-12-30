import { ArrowUpRight, Check } from "lucide-react";
import type { Project } from "@/data/portfolio";

type ProjectCardProps = {
  project: Project;
};

export function ProjectCard({ project }: ProjectCardProps) {
  const isFeatured = Boolean(project.featured);

  return (
    <article
      className={`group flex h-full flex-col rounded-lg border border-line bg-surface p-6 transition-colors hover:border-line-strong sm:p-8 ${
        isFeatured ? "sm:col-span-2" : ""
      }`}
    >
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-wider text-subtle">
          <span className="text-accent">{project.number}</span>
          {project.context ? (
            <>
              <span aria-hidden="true">/</span>
              <span className="normal-case tracking-normal">
                {project.context}
              </span>
            </>
          ) : null}
        </div>
        <ArrowUpRight
          className="size-4 shrink-0 text-subtle transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-foreground"
          aria-hidden="true"
        />
      </div>

      <div
        className={
          isFeatured
            ? "mt-6 grid gap-6 sm:grid-cols-12 sm:gap-10"
            : "mt-6 flex flex-1 flex-col"
        }
      >
        <div className={isFeatured ? "sm:col-span-7" : ""}>
          <h3 className="text-lg font-semibold tracking-tight text-foreground sm:text-xl">
            {project.title}
          </h3>
          <p className="mt-3 text-sm leading-7 text-muted sm:text-[15px]">
            {project.description}
          </p>
        </div>

        {project.highlights ? (
          <ul className="space-y-2.5 sm:col-span-5">
            {project.highlights.map((highlight) => (
              <li
                key={highlight}
                className="flex items-start gap-2.5 text-[13px] leading-6 text-muted"
              >
                <Check
                  className="mt-1 size-3.5 shrink-0 text-accent"
                  aria-hidden="true"
                />
                <span>{highlight}</span>
              </li>
            ))}
          </ul>
        ) : null}
      </div>

      {project.related ? (
        <div className="mt-5 border-t border-line pt-4">
          <p className="font-mono text-[11px] uppercase tracking-wider text-subtle">
            Included projects
          </p>
          <ul className="mt-2.5 flex flex-wrap gap-x-5 gap-y-2">
            {project.related.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs text-muted transition-colors hover:text-accent"
                >
                  {link.label}
                  <ArrowUpRight className="size-3" aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      ) : null}

      <div className="mt-auto flex flex-col items-start gap-4 pt-7">
        <ul className="flex flex-wrap gap-1.5">
          {project.technologies.map((tech) => (
            <li
              key={tech}
              className="rounded border border-line px-2 py-1 font-mono text-[11px] text-muted"
            >
              {tech}
            </li>
          ))}
        </ul>

        <a
          href={project.href}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex shrink-0 items-center gap-1.5 text-xs font-medium text-foreground transition-colors hover:text-accent"
        >
          {project.hrefLabel}
          <ArrowUpRight className="size-3.5" aria-hidden="true" />
          <span className="sr-only">for {project.title}</span>
        </a>
      </div>
    </article>
  );
}
