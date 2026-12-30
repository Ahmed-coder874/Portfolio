import { ArrowRight, Download, MapPin } from "lucide-react";
import { profile } from "@/data/portfolio";
import { LinkButton } from "@/components/link-button";
import { GitHubIcon, LinkedInIcon } from "@/components/brand-icons";
import { Reveal } from "@/components/reveal";

export function Hero() {
  return (
    <section id="top" aria-labelledby="hero-heading" className="relative">
      <div className="mx-auto w-full max-w-[1040px] px-6 pt-20 pb-16 sm:px-8 sm:pt-32 sm:pb-24 lg:px-10">
        <Reveal>
          <p className="flex items-center gap-2.5 font-mono text-xs tracking-wide text-muted sm:text-sm">
            <span className="size-1.5 rounded-full bg-accent" aria-hidden="true" />
            {profile.intro}
          </p>
        </Reveal>

        <Reveal delay={0.06}>
          <h1
            id="hero-heading"
            className="mt-6 text-5xl font-semibold tracking-[-0.045em] text-foreground sm:text-7xl lg:text-[5.25rem] lg:leading-[1.03]"
          >
            {profile.name}.
          </h1>
        </Reveal>

        <Reveal delay={0.12}>
          <p className="mt-7 max-w-2xl text-xl font-medium tracking-tight text-foreground sm:text-2xl">
            {profile.supportingHeadline}
          </p>
          <p className="mt-5 max-w-2xl text-[15px] leading-7 text-muted sm:text-base sm:leading-8">
            {profile.description}
          </p>
        </Reveal>

        <Reveal delay={0.18}>
          <div className="mt-9 flex flex-wrap items-center gap-3">
            <LinkButton href="#projects" variant="primary">
              View Projects
              <ArrowRight className="size-4" aria-hidden="true" />
            </LinkButton>
            <LinkButton href={profile.resumeUrl} variant="secondary" download>
              <Download className="size-4" aria-hidden="true" />
              Resume
            </LinkButton>
            <LinkButton
              href={profile.github}
              variant="quiet"
              target="_blank"
              rel="noopener noreferrer"
            >
              <GitHubIcon className="size-4" />
              GitHub
            </LinkButton>
            <LinkButton
              href={profile.linkedin}
              variant="quiet"
              target="_blank"
              rel="noopener noreferrer"
            >
              <LinkedInIcon className="size-4" />
              LinkedIn
            </LinkButton>
          </div>
        </Reveal>
      </div>

      <div className="border-t border-line">
        <div className="mx-auto flex w-full max-w-[1040px] flex-col gap-3 px-6 py-5 text-xs text-muted sm:flex-row sm:items-center sm:justify-between sm:px-8 sm:text-sm lg:px-10">
          <span className="inline-flex items-center gap-2">
            <MapPin className="size-3.5 text-subtle" aria-hidden="true" />
            {profile.location}
          </span>
          <span className="inline-flex items-center gap-2">
            <span
              className="size-1.5 rounded-full bg-accent"
              aria-hidden="true"
            />
            {profile.availability}
          </span>
        </div>
      </div>
    </section>
  );
}
