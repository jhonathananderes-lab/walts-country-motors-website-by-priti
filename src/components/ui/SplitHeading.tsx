import type { ElementType, ReactNode } from "react";
import { cn } from "@/lib/utils";

type Line = ReactNode;

type Props = {
  as?: ElementType;
  lines: Line[];
  /** Plain-text version announced to assistive tech. */
  label: string;
  className?: string;
  lineClassName?: string;
  variant?: "scroll" | "hero";
  id?: string;
};

/**
 * Accessible line splitter: screen readers get one clean string, sighted users
 * get masked lines that GSAP reveals. Without JS, lines render statically.
 */
export function SplitHeading({ as: Tag = "h2", lines, label, className, lineClassName, variant = "scroll", id }: Props) {
  return (
    <Tag className={className} data-split={variant === "hero" ? "hero" : ""} id={id}>
      <span className="sr-only">{label}</span>
      <span aria-hidden="true" className="block">
        {lines.map((line, i) => (
          <span key={i} className={cn("split-line", lineClassName)}>
            <span className="split-inner">{line}</span>
          </span>
        ))}
      </span>
    </Tag>
  );
}
