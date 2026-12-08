import { ArrowRight, ArrowUpRight, Phone } from "lucide-react";
import Link from "@/lib/next-link";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type Props = {
  href: string;
  children: ReactNode;
  variant?: "outline" | "solid";
  icon?: "arrow" | "external" | "phone" | "none";
  className?: string;
  external?: boolean;
  ariaLabel?: string;
};

const icons = { arrow: ArrowRight, external: ArrowUpRight, phone: Phone } as const;

export function Button({ href, children, variant = "outline", icon = "arrow", className, external, ariaLabel }: Props) {
  const Icon = icon === "none" ? null : icons[icon];
  const classes = cn("btn", variant === "solid" && "btn-solid", className);
  const content = (
    <>
      <span>{children}</span>
      {Icon ? <Icon aria-hidden="true" className="btn-arrow size-3.5" strokeWidth={1.5} /> : null}
    </>
  );
  const isNative = external || href.startsWith("tel:") || href.startsWith("mailto:") || href.startsWith("http");
  if (isNative) {
    return (
      <a
        href={href}
        className={classes}
        aria-label={ariaLabel}
        {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      >
        {content}
      </a>
    );
  }
  return (
    <Link href={href} className={classes} aria-label={ariaLabel}>
      {content}
    </Link>
  );
}
