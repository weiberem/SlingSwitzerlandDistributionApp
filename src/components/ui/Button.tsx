import type { ReactNode } from "react";
import Link from "next/link";
import { clsx } from "clsx";
import ExternalLink from "./ExternalLink";

const variants = {
  primary:
    "bg-brand-600 text-white hover:bg-brand-500 shadow-lg shadow-brand-600/30",
  outline:
    "border-2 border-neutral-500 bg-black/30 text-white hover:border-white hover:bg-white/10",
  white:
    "bg-white text-brand-700 hover:bg-neutral-200 shadow-xl shadow-black/30",
};

const sizes = {
  sm: "px-4 py-2.5 text-sm",
  md: "px-6 py-3 text-sm",
  lg: "px-7 py-4 text-base",
};

interface ButtonStyle {
  variant?: keyof typeof variants;
  size?: keyof typeof sizes;
  className?: string;
}

export function buttonClasses({
  variant = "primary",
  size = "md",
  className,
}: ButtonStyle = {}) {
  return clsx(
    "inline-flex items-center justify-center gap-2 rounded-lg text-center font-semibold transition-colors duration-200",
    variants[variant],
    sizes[size],
    className,
  );
}

type ButtonProps = ButtonStyle & {
  href: string;
  children: ReactNode;
  /** Gesetzt = externer Link in neuem Tab; Wert ist der Hinweis für Screenreader. */
  newTabLabel?: string;
};

export default function Button({
  href,
  newTabLabel,
  children,
  ...style
}: ButtonProps) {
  const className = buttonClasses(style);
  return newTabLabel ? (
    <ExternalLink href={href} newTabLabel={newTabLabel} className={className}>
      {children}
    </ExternalLink>
  ) : (
    <Link href={href} className={className}>
      {children}
    </Link>
  );
}
