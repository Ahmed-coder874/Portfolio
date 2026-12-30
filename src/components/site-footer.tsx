import { profile } from "@/data/portfolio";
import { GitHubIcon, LinkedInIcon } from "@/components/brand-icons";

export function SiteFooter() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex w-full max-w-[1040px] flex-col gap-4 px-6 py-8 text-xs text-subtle sm:flex-row sm:items-center sm:justify-between sm:px-8 lg:px-10">
        <p>
          © {new Date().getFullYear()} {profile.name}. All rights reserved.
        </p>
        <div className="flex items-center gap-5">
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 transition-colors hover:text-foreground"
            aria-label="GitHub"
          >
            <GitHubIcon className="size-3.5" />
            <span>GitHub</span>
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 transition-colors hover:text-foreground"
            aria-label="LinkedIn"
          >
            <LinkedInIcon className="size-3.5" />
            <span>LinkedIn</span>
          </a>
          <a href="#top" className="transition-colors hover:text-foreground">
            Back to top ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
