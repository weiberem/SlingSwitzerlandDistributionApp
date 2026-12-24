import type { ComponentPropsWithoutRef } from "react";

/** Link in neuem Tab, mit Hinweis für Screenreader. */
export default function ExternalLink({
  newTabLabel,
  children,
  ...props
}: ComponentPropsWithoutRef<"a"> & { newTabLabel: string }) {
  return (
    <a target="_blank" rel="noopener noreferrer" {...props}>
      {children}
      <span className="sr-only"> ({newTabLabel})</span>
    </a>
  );
}
