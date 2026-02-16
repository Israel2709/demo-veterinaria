import { type ReactNode } from "react";

interface BadgeProps {
  children: ReactNode;
  className?: string;
}

export function Badge({ children, className = "" }: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center rounded-full bg-primary-light px-2.5 py-0.5 text-xs font-medium text-primary dark:bg-primary-light dark:text-primary ${className}`}
    >
      {children}
    </span>
  );
}
