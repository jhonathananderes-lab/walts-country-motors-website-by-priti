import { ChevronDown } from "lucide-react";
import Link from "@/lib/next-link";
import { useEffect, useRef, useState } from "react";
import { business, fullAddress } from "@/data/business";
import { primaryNav, serviceNav } from "@/data/navigation";
import { cn, pad } from "@/lib/utils";
import { SocialLinks } from "./SocialLinks";

type Props = { open: boolean; onClose: () => void; isActive: (href: string) => boolean };

export function MobileMenu({ open, onClose, isActive }: Props) {
  const panelRef = useRef<HTMLDivElement>(null);
  const onCloseRef = useRef(onClose);
  const [servicesOpen, setServicesOpen] = useState(false);

  // Keep the latest callback without re-locking/re-focusing the menu on parent re-renders.
  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  // Collapse the Services accordion every time the menu is dismissed.
  useEffect(() => {
    if (!open) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setServicesOpen(false);
    }
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const lenis = window.__lenis;
    lenis?.stop();
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.body.classList.add("menu-open");
    panelRef.current?.focus({ preventScroll: true });

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onCloseRef.current();
      if (e.key === "Tab" && panelRef.current) {
        const focusables = panelRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
        );
        const firstEl = focusables[0];
        const lastEl = focusables[focusables.length - 1];
        if (!firstEl || !lastEl) return;
        if (e.shiftKey && document.activeElement === firstEl) {
          e.preventDefault();
          lastEl.focus();
        } else if (!e.shiftKey && document.activeElement === lastEl) {
          e.preventDefault();
          firstEl.focus();
        }
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
      document.body.classList.remove("menu-open");
      lenis?.start();
      // Return keyboard users to the control that opened the menu.
      document.querySelector<HTMLElement>('button[aria-controls="mobile-menu"]')?.focus();
    };
  }, [open]);

  const closeMenu = () => {
    setServicesOpen(false);
    onClose();
  };

  return (
    <div
      id="mobile-menu"
      ref={panelRef}
      role="dialog"
      aria-modal="true"
      aria-label="Site menu"
      aria-hidden={!open}
      inert={!open}
      tabIndex={-1}
      className={cn(
        "fixed inset-0 z-40 flex h-[100dvh] max-h-[100dvh] flex-col overflow-hidden bg-ink pt-18 outline-none transition-[clip-path,visibility] duration-700 ease-in-out-quart motion-reduce:transition-none lg:hidden",
        open ? "visible [clip-path:inset(0_0_0_0)]" : "invisible [clip-path:inset(0_0_100%_0)]",
      )}
    >
      <nav
        aria-label="Mobile"
        data-lenis-prevent
        className="shell flex min-h-0 flex-1 flex-col justify-between overflow-x-hidden overflow-y-auto overscroll-y-contain pb-10 touch-pan-y [-webkit-overflow-scrolling:touch] [scrollbar-width:thin]"
      >
        <ul className="flex flex-col border-t border-line">
          {primaryNav.map((item, i) => {
            const isServices = item.label === "Services";
            return (
              <li key={item.href} className="border-b border-line">
                {isServices ? (
                  <button
                    type="button"
                    aria-expanded={servicesOpen}
                    aria-controls="mobile-services"
                    onClick={() => setServicesOpen((v) => !v)}
                    className={cn(
                      "flex w-full items-center justify-between gap-5 py-4 text-left transition-[opacity,transform] duration-700 ease-out-expo motion-reduce:transition-none",
                      open ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0",
                    )}
                    style={{ transitionDelay: open ? `${120 + i * 50}ms` : "0ms" }}
                  >
                    <span className="flex items-baseline gap-5">
                      <span className="eyebrow w-6">{pad(i + 1)}</span>
                      <span className="text-3xl font-light tracking-tight uppercase">{item.label}</span>
                    </span>
                    <ChevronDown
                      aria-hidden="true"
                      className={cn(
                        "size-5 shrink-0 text-accent transition-transform duration-[250ms] ease-out motion-reduce:transition-none",
                        servicesOpen && "rotate-180",
                      )}
                      strokeWidth={1.75}
                    />
                  </button>
                ) : (
                  <Link
                    href={item.href}
                    onClick={closeMenu}
                    aria-current={isActive(item.href) ? "page" : undefined}
                    className={cn(
                      "flex items-baseline gap-5 py-4 transition-[opacity,transform] duration-700 ease-out-expo motion-reduce:transition-none",
                      open ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0",
                    )}
                    style={{ transitionDelay: open ? `${120 + i * 50}ms` : "0ms" }}
                  >
                    <span className="eyebrow w-6">{pad(i + 1)}</span>
                    <span className="text-3xl font-light tracking-tight uppercase">{item.label}</span>
                  </Link>
                )}

                {isServices ? (
                  <div
                    id="mobile-services"
                    className={cn(
                      "grid overflow-hidden transition-[grid-template-rows] duration-[250ms] ease-out motion-reduce:transition-none",
                      servicesOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
                    )}
                    aria-hidden={!servicesOpen}
                    inert={!servicesOpen}
                  >
                    <ul className="min-h-0 overflow-hidden border-t border-line/50 pl-12">
                      <li className="border-b border-line/50">
                        <Link
                          href="/services"
                          onClick={closeMenu}
                          className="flex min-h-11 items-center py-3 text-lg font-medium text-accent"
                        >
                          All Services
                        </Link>
                      </li>
                      {serviceNav.map((s) => (
                        <li key={s.href} className="border-b border-line/50">
                          <Link
                            href={s.href}
                            onClick={closeMenu}
                            className="flex min-h-11 items-center py-3 text-lg text-bone/80"
                          >
                            {s.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                ) : null}
              </li>
            );
          })}
        </ul>

        <div className="mt-10 grid gap-6 text-sm text-mute">
          <SocialLinks />
          <a href={business.phone.href} onClick={closeMenu} className="btn btn-solid w-full">
            Call {business.phone.display}
          </a>
          <p>{fullAddress}</p>
        </div>
      </nav>
    </div>
  );
}
