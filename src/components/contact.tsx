import { ArrowUpRight, Download, Mail } from "lucide-react";
import { profile } from "@/data/portfolio";
import { Section } from "@/components/section";
import { Reveal } from "@/components/reveal";
import { GitHubIcon, LinkedInIcon } from "@/components/brand-icons";

type ContactLink = {
  label: string;
  value: string;
  href: string;
  external?: boolean;
  download?: boolean;
  icon: "mail" | "github" | "linkedin" | "resume";
};

const contactLinks: ContactLink[] = [
  ...(profile.email
    ? [
        {
          label: "Email",
          value: profile.email,
          href: `mailto:${profile.email}`,
          icon: "mail" as const,
        },
      ]
    : []),
  {
    label: "GitHub",
    value: "github.com/Ahmed-coder874",
    href: profile.github,
    external: true,
    icon: "github",
  },
  {
    label: "LinkedIn",
    value: "linkedin.com/in/sheik-ahmed",
    href: profile.linkedin,
    external: true,
    icon: "linkedin",
  },
  {
    label: "Resume",
    value: "Download PDF",
    href: profile.resumeUrl,
    download: true,
    icon: "resume",
  },
];

function ContactIcon({ kind }: { kind: ContactLink["icon"] }) {
  switch (kind) {
    case "mail":
      return <Mail className="size-4" aria-hidden="true" />;
    case "github":
      return <GitHubIcon className="size-4" />;
    case "linkedin":
      return <LinkedInIcon className="size-4" />;
    case "resume":
      return <Download className="size-4" aria-hidden="true" />;
  }
}

export function Contact() {
  return (
    <Section
      id="contact"
      index="06"
      eyebrow="Get in Touch"
      title="Contact"
      className="pb-16 sm:pb-24"
    >
      <div className="grid gap-12 sm:grid-cols-12">
        <Reveal className="sm:col-span-6">
          <h3 className="max-w-lg text-2xl font-semibold tracking-tight text-foreground sm:text-3xl sm:leading-tight">
            Have an idea or opportunity? Let&apos;s connect.
          </h3>
          <p className="mt-4 max-w-md text-sm leading-7 text-muted sm:text-[15px]">
            {profile.availability} Reach out about software engineering,
            machine learning, or DevOps work.
          </p>
        </Reveal>

        <Reveal delay={0.06} className="sm:col-span-6">
          <ul className="divide-y divide-line border-y border-line">
            {contactLinks.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  target={link.external ? "_blank" : undefined}
                  rel={link.external ? "noopener noreferrer" : undefined}
                  download={link.download ? true : undefined}
                  className="group flex items-center justify-between gap-4 py-4 text-sm transition-colors hover:text-accent"
                >
                  <span className="flex items-center gap-3">
                    <span className="text-subtle transition-colors group-hover:text-accent">
                      <ContactIcon kind={link.icon} />
                    </span>
                    <span className="font-medium text-foreground transition-colors group-hover:text-accent">
                      {link.label}
                    </span>
                  </span>
                  <span className="flex items-center gap-2 text-xs text-muted transition-colors group-hover:text-accent">
                    <span className="truncate font-mono">{link.value}</span>
                    <ArrowUpRight className="size-3.5 shrink-0" aria-hidden="true" />
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </Section>
  );
}
