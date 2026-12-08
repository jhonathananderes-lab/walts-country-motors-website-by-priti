import { Phone } from "lucide-react";
import Image from "@/lib/next-image";
import Link from "@/lib/next-link";
import { usePathname } from "@/lib/next-navigation";
import { useEffect, useState } from "react";
import { business } from "@/data/business";
import { primaryNav, serviceNav } from "@/data/navigation";
import { cn } from "@/lib/utils";
import { MobileMenu } from "./MobileMenu";
import { SocialLinks } from "./SocialLinks";
import { MobileSocialIcons, MobileHamburgerButton } from "./MobileNavIcons";

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const isHome = pathname === "/";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 48);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // eslint-disable-next-line react-hooks/set-state-in-effect
  useEffect(() => setOpen(false), [pathname]);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : !href.includes("#") && pathname.startsWith(href));

  return (
    <>
      <header
        {...(isHome ? { "data-hero-nav": "" } : {})}
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-700 ease-out-expo",
          scrolled || open ? "border-b border-white/10 bg-ink/80 backdrop-blur-xl" : "border-b border-transparent bg-ink/30 backdrop-blur-md",
        )}
      >
        <nav aria-label="Primary" className="shell flex h-18 items-center justify-between gap-6 min-[1200px]:gap-4 xl:gap-6 lg:h-22">
          <Link href="/" className="flex items-center gap-3" aria-label={`${business.name} — home`}>
            <Image
              src="/images/logo-walts.png"
              alt={business.logoAlt}
              width={640}
              height={640}
              className="h-12 w-auto sm:h-14 lg:h-16"
              priority
            />
          </Link>

          <ul className="hidden items-center gap-7 min-[1200px]:gap-5 xl:gap-7 lg:flex">
            {primaryNav.map((item) => {
              if (item.label === "Services") {
                return (
                  <li key={item.href} className="relative" onMouseEnter={() => setServicesOpen(true)} onMouseLeave={() => setServicesOpen(false)}>
                    <button
                      type="button"
                      aria-expanded={servicesOpen}
                      aria-haspopup="true"
                      className="link-line text-[0.68rem] font-medium tracking-[0.22em] text-bone/80 uppercase transition-colors hover:text-bone"
                      onClick={() => setServicesOpen((v) => !v)}
                      onFocus={() => setServicesOpen(true)}
                    >
                      Services
                    </button>
                    <div
                      className={cn(
                        "absolute left-1/2 top-full z-50 pt-3 w-64 -translate-x-1/2 rounded-xl border border-white/10 bg-ink/95 p-2 shadow-2xl backdrop-blur-xl transition",
                        servicesOpen ? "visible opacity-100" : "invisible opacity-0",
                      )}
                    >
                      <Link href="/services" className="block rounded-lg px-4 py-2 text-sm text-bone/80 hover:bg-white/5 hover:text-bone">
                        All Services
                      </Link>
                      {serviceNav.map((s) => (
                        <Link key={s.href} href={s.href} className="block rounded-lg px-4 py-2 text-sm text-bone/80 hover:bg-white/5 hover:text-bone">
                          {s.label}
                        </Link>
                      ))}
                    </div>
                  </li>
                );
              }
              if (item.label === "Book Now") {
                return (
                  <li key={item.href}>
                    <Link href={item.href} className="btn min-h-10 px-4 text-xs">
                      Book Now
                    </Link>
                  </li>
                );
              }
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={isActive(item.href) ? "page" : undefined}
                    className="link-line text-[0.68rem] font-medium tracking-[0.22em] text-bone/80 uppercase transition-colors hover:text-bone aria-[current=page]:text-bone"
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
            {/* Social icons join the row only where it fits without squeezing the existing buttons. */}
            <li className="hidden shrink-0 min-[1200px]:flex min-[1200px]:ml-0.5 xl:-ml-1.5 xl:mr-3">
              <SocialLinks />
            </li>
          </ul>

          <div className="flex items-center gap-3">
            {/* Tablet (640px-1023px): Call Now button only */}
            <a
              href={business.phone.href}
              className="btn hidden min-h-11 px-5 sm:inline-flex lg:hidden"
              aria-label={`Call ${business.name} at ${business.phone.display}`}
            >
              <Phone aria-hidden="true" className="size-3.5" strokeWidth={1.5} />
              <span>Call Now</span>
            </a>

            {/* Mobile/Tablet (<1024px): Facebook, Instagram, Phone, Hamburger in a row */}
            <div className="flex items-center gap-2 lg:hidden">
              <MobileSocialIcons />
              <MobileHamburgerButton open={open} onClick={() => setOpen((v) => !v)} />
            </div>
          </div>
        </nav>
      </header>
      <MobileMenu open={open} onClose={() => setOpen(false)} isActive={isActive} />
    </>
  );
}
