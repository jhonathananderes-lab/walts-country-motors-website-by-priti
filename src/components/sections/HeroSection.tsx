import { useEffect, useRef } from "react";
import { prefersReducedMotion } from "@/animations/gsap";
import { runHeroAnimation } from "@/animations/heroAnimations";
import { Button } from "@/components/ui/Button";
import { SplitHeading } from "@/components/ui/SplitHeading";
import { VideoBackground } from "@/components/ui/VideoBackground";
import { business } from "@/data/business";

let introPlayed = false;

export function HeroSection() {
  const ref = useRef<HTMLElement>(null);
  // eslint-disable-next-line react-hooks/refs
  const showCurtain = useRef(!introPlayed).current;

  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    if (prefersReducedMotion()) {
      introPlayed = true;
      return;
    }
    const cleanup = runHeroAnimation({ root, playIntro: showCurtain });
    introPlayed = true;
    return cleanup;
  }, [showCurtain]);

  return (
    <section ref={ref} aria-labelledby="hero-heading" className="relative isolate h-[100svh] min-h-[620px] overflow-hidden bg-black">
      {showCurtain ? (
        <div className="intro-curtain fixed inset-0 z-[70] flex items-center justify-center bg-ink" aria-hidden="true">
          <div className="flex flex-col items-center gap-5">
            <div className="flex overflow-hidden">
              {business.wordmark.split("").map((l, i) => (
                <span key={i} className="intro-letter inline-block text-[clamp(2rem,6vw,4.5rem)] font-extralight tracking-[0.32em]">
                  {l}
                </span>
              ))}
            </div>
            <span className="intro-rule block h-px w-40 origin-left bg-accent" />
            <span className="overflow-hidden">
              <span className="intro-meta eyebrow block">Automotive · Since {business.founded}</span>
            </span>
          </div>
        </div>
      ) : null}

      <div className="absolute inset-0 -z-10" data-hero-media>
        <div className="absolute inset-0" data-hero-video>
          <VideoBackground alt="Black and gold sports cars driving along a highway at dusk and through a city at night" />
        </div>
        {/* Decorative layers only: must not catch clicks meant for the film controls underneath. */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(10,10,10,0.46)_0%,rgba(10,10,10,0)_30%,rgba(10,10,10,0.12)_55%,rgba(10,10,10,0.82)_100%)]" />
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_20%_80%,rgba(10,10,10,0.5),transparent_60%)]" />
      </div>

      <div className="shell pointer-events-none relative flex h-full flex-col justify-end pt-28 pb-28 sm:pb-24 lg:pb-20 [&_a]:pointer-events-auto" data-hero-content>
        <p className="eyebrow mb-7 flex flex-wrap items-center gap-4 text-bone/80" data-hero-fade>
          <span>Your Local Automotive Specialists in Colchester, CT</span>
          <span aria-hidden="true" className="hidden h-px w-10 bg-accent/50 sm:block" />
          <span className="hidden sm:inline">Domestic & Foreign Vehicles</span>
        </p>

        <div className="grid items-end gap-10 lg:grid-cols-12">
          <SplitHeading
            as="h1"
            id="hero-heading"
            variant="hero"
            label="Expert Auto Repair & Collision Services"
            className="font-light tracking-[-0.045em] uppercase leading-[0.9] text-[clamp(2.6rem,8.6vw,9.75rem)] lg:col-span-8"
            lines={[
              "Expert Auto Repair &",
              <span key="c" className="serif-accent pl-[0.6em] tracking-[-0.02em] text-accent">Collision Services</span>,
            ]}
          />

          <div className="flex flex-col gap-8 lg:col-span-4 lg:pb-3">
            <p className="max-w-sm text-base leading-relaxed text-bone/80 md:text-lg" data-hero-fade>
              From routine vehicle maintenance to engine rebuilding and collision restoration, Walt&apos;s Country Motors provides
              dependable automotive services for domestic and foreign vehicles.
            </p>
            <div className="flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row" data-hero-fade>
              <Button href="/booking" variant="solid">
                Request an Estimate
              </Button>
              <Button href="/services">Explore Our Services</Button>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-8 left-[clamp(1.25rem,4vw,4rem)] z-20 flex items-center gap-4" data-hero-fade>
        <span className="relative block h-12 w-px overflow-hidden bg-bone/20" aria-hidden="true">
          <span className="scroll-cue-bar absolute inset-0 bg-accent" />
        </span>
        <span className="eyebrow text-bone/70">Scroll to explore</span>
      </div>
    </section>
  );
}
