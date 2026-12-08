import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { SplitHeading } from "./SplitHeading";

type Props = {
  index?: string;
  eyebrow: string;
  lines: ReactNode[];
  label: string;
  size?: "lg" | "md" | "xl";
  className?: string;
  as?: "h1" | "h2";
  id?: string;
};

/** Chapter marker + split headline — the recurring editorial heading. */
export function SectionHeading({ index, eyebrow, lines, label, size = "lg", className, as = "h2", id }: Props) {
  return (
    <div className={cn("flex flex-col gap-8", className)}>
      <p className="eyebrow flex items-center gap-4" data-reveal="fade">
        {index ? <span className="text-bone">{index}</span> : null}
        {index ? <span aria-hidden="true" className="h-px w-10 bg-line" /> : null}
        <span>{eyebrow}</span>
      </p>
      <SplitHeading
        as={as}
        id={id}
        label={label}
        lines={lines}
        className={size === "xl" ? "display-xl" : size === "md" ? "display-md" : "display-lg"}
      />
    </div>
  );
}
