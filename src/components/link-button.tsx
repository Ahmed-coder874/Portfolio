import type { AnchorHTMLAttributes, ReactNode } from "react";

type Variant = "primary" | "secondary" | "quiet";

type LinkButtonProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  variant?: Variant;
  children: ReactNode;
};

const variants: Record<Variant, string> = {
  primary:
    "border border-inverse-bg bg-inverse-bg text-inverse-fg hover:opacity-90",
  secondary:
    "border border-line-strong bg-transparent text-foreground hover:bg-surface-subtle hover:border-foreground/40",
  quiet: "border border-transparent text-muted hover:text-foreground",
};

export function LinkButton({
  variant = "secondary",
  className = "",
  children,
  ...props
}: LinkButtonProps) {
  return (
    <a
      className={`inline-flex items-center justify-center gap-2 rounded-md px-4 py-2.5 text-sm font-medium transition-colors ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </a>
  );
}
