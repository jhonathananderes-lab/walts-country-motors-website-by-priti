import { EASE, MQ, ScrollTrigger, gsap } from "./gsap";

/**
 * Declarative scroll motion. Server-rendered markup opts in via data attributes:
 *  - [data-hscroll] + [data-hscroll-track]  pinned horizontal gallery (desktop only)
 *  - [data-split]                           line-by-line headline reveal (.split-inner)
 *  - [data-reveal="fade" | "clip"]           fade-up or clip-path image reveal
 *  - [data-stagger]                          staggered children entrance
 *  - [data-parallax="0.15"]                  restrained parallax (desktop only)
 *  - [data-story] / [data-story-step] / [data-story-image]  sticky image storytelling
 */
export function initScrollAnimations(root: HTMLElement): () => void {
  const mm = gsap.matchMedia(root);

  // Sticky storytelling works with or without motion (instant swap when reduced).
  const storyCtx = gsap.context(() => {
    root.querySelectorAll<HTMLElement>("[data-story]").forEach((story) => {
      const steps = story.querySelectorAll<HTMLElement>("[data-story-step]");
      const images = story.querySelectorAll<HTMLElement>("[data-story-image]");
      const setActive = (index: number) => {
        const imageIndex = Number(steps[index]?.dataset.image ?? index);
        images.forEach((img, i) => img.setAttribute("data-active", String(i === imageIndex)));
        steps.forEach((s, i) => s.setAttribute("data-active", String(i === index)));
      };
      setActive(0);
      steps.forEach((step, i) => {
        ScrollTrigger.create({
          trigger: step,
          start: "top 60%",
          end: "bottom 60%",
          onToggle: (self) => self.isActive && setActive(i),
        });
      });
    });
  }, root);

  mm.add({ motion: MQ.motion, desktop: MQ.desktop }, (context) => {
    const { motion, desktop } = context.conditions as { motion: boolean; desktop: boolean };
    if (!motion) return;

    // 1 — Pinned horizontal gallery first, so later triggers account for pin spacing.
    if (desktop) {
      root.querySelectorAll<HTMLElement>("[data-hscroll]").forEach((section) => {
        const track = section.querySelector<HTMLElement>("[data-hscroll-track]");
        const progress = section.querySelector<HTMLElement>("[data-hscroll-progress]");
        if (!track) return;
        const distance = () => Math.max(0, track.scrollWidth - window.innerWidth);
        gsap.to(track, {
          x: () => -distance(),
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: () => `+=${distance()}`,
            pin: true,
            scrub: 0.8,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              if (progress) progress.style.transform = `scaleX(${self.progress})`;
            },
          },
        });
      });
    }

    // 2 — Headline line reveals.
    root.querySelectorAll<HTMLElement>("[data-split]:not([data-split='hero'])").forEach((el) => {
      gsap.fromTo(
        el.querySelectorAll(".split-inner"),
        { yPercent: 108, y: 0 },
        {
          yPercent: 0,
          duration: 1.3,
          stagger: 0.09,
          ease: EASE.out,
          scrollTrigger: { trigger: el, start: "top 88%", once: true },
        },
      );
    });

    // 3 — Fade-ups.
    root.querySelectorAll<HTMLElement>("[data-reveal='fade']").forEach((el) => {
      gsap.fromTo(
        el,
        { opacity: 0, y: 28 },
        {
          opacity: 1,
          y: 0,
          duration: 1.2,
          delay: Number(el.dataset.delay ?? 0),
          ease: EASE.soft,
          scrollTrigger: { trigger: el, start: "top 90%", once: true },
        },
      );
    });

    // 4 — Clip-path image reveals with a gentle inner scale settle.
    root.querySelectorAll<HTMLElement>("[data-reveal='clip']").forEach((el) => {
      const inner = el.querySelector("img, video");
      const tl = gsap.timeline({ scrollTrigger: { trigger: el, start: "top 85%", once: true } });
      tl.fromTo(
        el,
        { clipPath: "inset(100% 0% 0% 0%)", y: 0 },
        { clipPath: "inset(0% 0% 0% 0%)", duration: 1.5, ease: EASE.inOut },
      );
      if (inner) tl.fromTo(inner, { scale: 1.22 }, { scale: 1, duration: 1.9, ease: EASE.out }, 0);
    });

    // 5 — Staggered groups.
    root.querySelectorAll<HTMLElement>("[data-stagger]").forEach((group) => {
      gsap.fromTo(
        group.children,
        { opacity: 0, y: 28 },
        {
          opacity: 1,
          y: 0,
          duration: 1.1,
          stagger: Number(group.dataset.stagger || 0.07),
          ease: EASE.soft,
          scrollTrigger: { trigger: group, start: "top 88%", once: true },
        },
      );
    });

    // 6 — Restrained parallax, desktop only.
    if (desktop) {
      root.querySelectorAll<HTMLElement>("[data-parallax]").forEach((el) => {
        const speed = Number(el.dataset.parallax || 0.12);
        gsap.fromTo(
          el,
          { yPercent: -speed * 50 },
          {
            yPercent: speed * 50,
            ease: "none",
            scrollTrigger: { trigger: el.parentElement ?? el, start: "top bottom", end: "bottom top", scrub: true },
          },
        );
      });
    }
  });

  ScrollTrigger.sort();
  const refreshId = window.setTimeout(() => ScrollTrigger.refresh(), 200);

  return () => {
    window.clearTimeout(refreshId);
    storyCtx.revert();
    mm.revert();
  };
}
