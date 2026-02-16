import Link from "next/link";
import { type ReactNode } from "react";

type Variant = "primary" | "secondary" | "outline" | "ghost";

interface ButtonProps {
  variant?: Variant;
  children: ReactNode;
  className?: string;
  href?: string;
  type?: "button" | "submit";
  disabled?: boolean;
  onClick?: () => void;
}

const variantStyles: Record<Variant, string> = {
  primary:
    "bg-primary text-white hover:bg-primary-hover shadow-sm focus-visible:ring-primary",
  secondary:
    "bg-accent text-white hover:bg-accent-hover shadow-sm focus-visible:ring-accent",
  outline:
    "border-2 border-primary text-primary bg-transparent hover:bg-primary-light/30 dark:hover:bg-primary-light/20 focus-visible:ring-primary",
  ghost:
    "text-foreground hover:bg-primary-light/30 dark:hover:bg-primary-light/20 focus-visible:ring-primary",
};

const baseStyles =
  "inline-flex items-center justify-center gap-2 rounded-lg px-5 py-2.5 text-sm font-medium transition-colors focus-visible:ring-2 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50";

export function Button({
  variant = "primary",
  children,
  className = "",
  href,
  type = "button",
  disabled,
  onClick,
}: ButtonProps) {
  const styles = `${baseStyles} ${variantStyles[variant]} ${className}`;

  if (href) {
    return <Link href={href} className={styles}>{children}</Link>;
  }

  return (
    <button
      type={type}
      className={styles}
      disabled={disabled}
      onClick={onClick}
    >
      {children}
    </button>
  );
}
