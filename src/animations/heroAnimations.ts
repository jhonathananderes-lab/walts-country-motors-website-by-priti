import { EASE, MQ, ScrollTrigger, gsap } from "./gsap";

type HeroRefs = {
  root: HTMLElement;
  playIntro: boolean;
};

/**
 * Cinematic hero sequence:
 * black curtain → wordmark → video fades up → headline stagger → copy → CTAs → scroll cue.
 * Returns a cleanup function (gsap.context revert).
 */
export function runHeroAnimation({ root, playIntro }: HeroRefs): () => void {
  const ctx = gsap.context(() => {
    const q = gsap.utils.selector(root);
    const curtain = document.querySelector<HTMLElement>(".intro-curtain");
    const nav = document.querySelectorAll<HTMLElement>("[data-hero-nav]");
    const video = q("[data-hero-video]");
    const lines = q("[data-split='hero'] .split-inner");
    const fades = q("[data-hero-fade]");

    const tl = gsap.timeline({ defaults: { ease: EASE.out } });

    if (playIntro && curtain) {
      const letters = curtain.querySelectorAll(".intro-letter");
      const rule = curtain.querySelector(".intro-rule");
      const meta = curtain.querySelector(".intro-meta");
      tl.set(curtain, { autoAlpha: 1 })
        .fromTo(letters, { yPercent: 115, y: 0 }, { yPercent: 0, duration: 1, stagger: 0.045 }, 0.25)
        .fromTo(rule, { scaleX: 0, transformOrigin: "left" }, { scaleX: 1, duration: 0.9, ease: EASE.inOut }, 0.55)
        .fromTo(meta, { autoAlpha: 0, yPercent: 115, y: 0 }, { autoAlpha: 1, yPercent: 0, duration: 0.8 }, 0.85)
        .to([letters, meta], { yPercent: -115, duration: 0.7, stagger: 0.02, ease: "power3.in" }, 1.55)
        .to(rule, { scaleX: 0, transformOrigin: "right", duration: 0.6, ease: "power3.in" }, 1.6)
        .to(curtain, { yPercent: -100, duration: 1.1, ease: EASE.inOut }, 2.0)
        .set(curtain, { autoAlpha: 0, display: "none" });
    } else if (curtain) {
      tl.set(curtain, { autoAlpha: 0, display: "none" });
    }

    const start = playIntro ? 2.1 : 0.1;

    tl.fromTo(video, { opacity: 0, scale: 1.08 }, { opacity: 1, scale: 1, duration: 2.6, ease: EASE.soft }, start - 0.2)
      .to(nav, { opacity: 1, duration: 1, ease: EASE.soft }, start + 0.3)
      .fromTo(lines, { yPercent: 108, y: 0 }, { yPercent: 0, duration: 1.4, stagger: 0.1 }, start + 0.35)
      .to(fades, { opacity: 1, y: 0, duration: 1.1, stagger: 0.12, ease: EASE.soft }, start + 1.0);

    // Restrained scroll-out: content drifts and dims as the next chapter arrives.
    const mm = gsap.matchMedia();
    mm.add(`${MQ.motion} and ${MQ.desktop}`, () => {
      gsap.to(q("[data-hero-content]"), {
        yPercent: -12,
        opacity: 0.15,
        ease: "none",
        scrollTrigger: { trigger: root, start: "top top", end: "bottom top", scrub: true },
      });
      gsap.to(q("[data-hero-media]"), {
        yPercent: 12,
        ease: "none",
        scrollTrigger: { trigger: root, start: "top top", end: "bottom top", scrub: true },
      });
    });
  }, root);

  return () => {
    ctx.revert();
    ScrollTrigger.refresh();
  };
}
