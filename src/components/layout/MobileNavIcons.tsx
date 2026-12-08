import { Facebook, Instagram, Phone, Menu } from "lucide-react";
import { business } from "@/data/business";
import { cn } from "@/lib/utils";

const socialIcons = [
  {
    label: "Facebook",
    href: business.social.find((s) => s.label === "Facebook")?.href,
    icon: Facebook,
    external: true,
  },
  {
    label: "Instagram",
    href: "", // No verified Instagram URL in business data
    icon: Instagram,
    external: true,
  },
  {
    label: `Call ${business.name}`,
    href: business.phone.href,
    icon: Phone,
    external: false,
  },
];

const ICON_SIZE = 19; // 18-20px range
const TOUCH_TARGET = 44; // 44px touch target

export function MobileSocialIcons() {
  return (
    <div className="flex items-center gap-3 shrink-0" role="navigation" aria-label="Social and contact">
      {socialIcons.map((social) => {
        const label = social.external
          ? `${business.name} on ${social.label} (opens in a new tab)`
          : social.label;
        const Icon = social.icon;
        const isDisabled = !social.href;

        const iconButton = (
          <span
            className={cn(
              "relative flex size-11 shrink-0 items-center justify-center rounded-full",
              "bg-transparent",
              "text-white",
              "transition-all duration-200 ease-out",
              "motion-safe:hover:bg-accent motion-safe:hover:text-black",
              "motion-safe:active:scale-[0.95]",
              "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent",
              isDisabled && "opacity-50 cursor-not-allowed",
            )}
            style={{
              width: TOUCH_TARGET,
              height: TOUCH_TARGET,
            }}
            aria-disabled={isDisabled}
            title={isDisabled ? `${social.label} link not available` : undefined}
          >
            <Icon
              aria-hidden="true"
              className="pointer-events-none"
              size={ICON_SIZE}
              strokeWidth={2}
            />
          </span>
        );

        if (isDisabled) {
          return <span key={social.label}>{iconButton}</span>;
        }

        return (
          <a
            key={social.label}
            href={social.href}
            {...(social.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            aria-label={label}
            className="flex items-center justify-center"
            style={{ width: TOUCH_TARGET, height: TOUCH_TARGET }}
          >
            {iconButton}
          </a>
        );
      })}
    </div>
  );
}

export function MobileHamburgerButton({
  open,
  onClick,
}: {
  open: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-expanded={open}
      aria-controls="mobile-menu"
      aria-label={open ? "Close menu" : "Open menu"}
      className={cn(
        "relative flex size-11 shrink-0 items-center justify-center rounded-full",
        "bg-transparent",
        "text-white",
        "transition-all duration-200 ease-out",
        "motion-safe:hover:bg-accent motion-safe:hover:text-black",
        "motion-safe:active:scale-[0.95]",
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent",
      )}
      style={{ width: TOUCH_TARGET, height: TOUCH_TARGET }}
    >
      <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
      <Menu
        aria-hidden="true"
        className="pointer-events-none"
        size={ICON_SIZE}
        strokeWidth={2}
      />
    </button>
  );
}