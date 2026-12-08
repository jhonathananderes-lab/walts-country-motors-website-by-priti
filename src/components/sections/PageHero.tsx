import Image from "@/lib/next-image";
import type { ReactNode } from "react";
import { AboutHeroVideo } from "@/components/ui/AboutHeroVideo";
import { SplitHeading } from "@/components/ui/SplitHeading";

type Props = {
  eyebrow: string;
  label: string;
  lines: ReactNode[];
  intro: string;
  image: string;
  alt: string;
  children?: ReactNode;
  grade?: "color" | "mono";
  video?: boolean;
};

const OVERLAY = "absolute inset-0 bg-[linear-gradient(180deg,rgba(16,17,18,0.7)_0%,rgba(16,17,18,0.35)_40%,rgba(16,17,18,0.95)_100%)]";
// The film variant keeps the scene a touch brighter at the bottom so the lot stays visible behind the copy.
const VIDEO_OVERLAY = "absolute inset-0 bg-[linear-gradient(180deg,rgba(16,17,18,0.7)_0%,rgba(16,17,18,0.32)_40%,rgba(16,17,18,0.88)_100%)]";

/** Chapter-opening hero used by secondary pages. */
export function PageHero({ eyebrow, label, lines, intro, image, alt, children, grade = "color", video = false }: Props) {
  return (
    <section
      aria-labelledby="page-heading"
      className={`relative isolate flex flex-col justify-end overflow-hidden pt-32 pb-16 lg:pb-24 ${video ? "min-h-[100svh]" : "min-h-[88svh]"}`}
    >
      {video ? (
        <div className="absolute inset-0">
          <AboutHeroVideo />
          <div aria-hidden="true" className={`pointer-events-none ${VIDEO_OVERLAY}`} />
        </div>
      ) : (
        <div className="absolute inset-0 -z-10">
          <div className="absolute -inset-y-[6%] inset-x-0" data-parallax="0.1">
            <Image
              src={image}
              alt={alt}
              fill
              priority
              sizes="100vw"
              className={`object-cover ${grade === "mono" ? "img-mono" : "img-grade"}`}
            />
          </div>
          <div aria-hidden="true" className={OVERLAY} />
        </div>
      )}
      <div className="shell relative z-10">
        <p className="eyebrow mb-8 text-bone/80" data-reveal="fade">
          {eyebrow}
        </p>
        <div className="grid items-end gap-10 lg:grid-cols-12">
          <SplitHeading as="h1" id="page-heading" label={label} lines={lines} className="display-xl lg:col-span-8" />
          <div className="space-y-8 lg:col-span-4" data-reveal="fade">
            <p className="max-w-md text-base leading-relaxed text-bone/80 md:text-lg">{intro}</p>
            {children}
          </div>
        </div>
      </div>
    </section>
  );
}
