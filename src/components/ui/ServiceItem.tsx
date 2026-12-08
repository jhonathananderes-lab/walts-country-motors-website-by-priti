import { ArrowUpRight } from "lucide-react";
import Image from "@/lib/next-image";
import Link from "@/lib/next-link";
import type { Service } from "@/types";
import { pad } from "@/lib/utils";

/** Editorial index row: number · name · summary, with a clip-revealed image on hover (desktop). */
export function ServiceRow({ service, index, href }: { service: Service; index: number; href: string }) {
  return (
    <li className="border-b border-line">
      <Link
        href={href}
        className="group relative grid grid-cols-[2.5rem_1fr_auto] items-center gap-4 py-7 md:grid-cols-[4rem_minmax(0,1.1fr)_minmax(0,1fr)_auto] md:gap-8 md:py-9"
      >
        <span className="eyebrow self-start pt-2 transition-colors duration-500 group-hover:text-bone">{pad(index + 1)}</span>
        <span className="text-[clamp(1.5rem,3.2vw,3rem)] leading-none font-light tracking-[-0.03em] uppercase transition-transform duration-700 ease-out-expo md:group-hover:translate-x-3">
          {service.name}
        </span>
        <span className="col-start-2 row-start-2 max-w-md text-sm leading-relaxed text-mute md:col-start-3 md:row-start-1 md:translate-y-2 md:opacity-0 md:transition-[opacity,transform] md:duration-700 md:ease-out-expo md:group-hover:translate-y-0 md:group-hover:opacity-100 md:group-focus-visible:translate-y-0 md:group-focus-visible:opacity-100">
          {service.summary}
        </span>
        <span className="col-start-3 row-start-1 flex size-11 items-center justify-center border border-line transition-[border-color,background-color,color] duration-500 group-hover:border-bone group-hover:bg-bone group-hover:text-ink md:col-start-4">
          <ArrowUpRight aria-hidden="true" className="size-4 transition-transform duration-500 ease-out-expo group-hover:translate-x-0.5 group-hover:-translate-y-0.5" strokeWidth={1.5} />
        </span>
        <span
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 right-24 z-10 hidden aspect-[4/3] w-56 -translate-y-1/2 overflow-hidden [clip-path:inset(50%_0_50%_0)] transition-[clip-path] duration-700 ease-out-expo group-hover:[clip-path:inset(0_0_0_0)] xl:block"
        >
          <Image
            src={service.image}
            alt=""
            fill
            sizes="224px"
            className="img-grade scale-125 object-cover transition-transform duration-[1200ms] ease-out-expo group-hover:scale-100"
          />
        </span>
      </Link>
    </li>
  );
}

/** Large image-led feature tile. */
export function ServiceFeature({ service, index, href }: { service: Service; index: number; href: string }) {
  return (
    <Link href={href} className="group block">
      <div className="relative aspect-[4/5] overflow-hidden bg-ink-2" data-reveal="clip">
        <Image
          src={service.image}
          alt={service.alt}
          fill
          sizes="(min-width: 1024px) 30vw, (min-width: 640px) 50vw, 100vw"
          className="img-grade object-cover transition-transform duration-[1400ms] ease-out-expo group-hover:scale-[1.06]"
        />
        <span className="eyebrow absolute top-5 left-5 text-bone">{pad(index + 1)}</span>
      </div>
      <div className="mt-6 flex items-start justify-between gap-6 border-t border-line pt-6">
        <div>
          <h3 className="text-2xl font-light tracking-tight uppercase">{service.name}</h3>
          <p className="mt-3 max-w-xs text-sm leading-relaxed text-mute">{service.summary}</p>
        </div>
        <ArrowUpRight aria-hidden="true" className="mt-1 size-5 shrink-0 transition-transform duration-500 ease-out-expo group-hover:translate-x-1 group-hover:-translate-y-1" strokeWidth={1.25} />
      </div>
    </Link>
  );
}
