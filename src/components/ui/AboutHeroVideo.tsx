import { Volume2, VolumeX } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { prefersReducedMotion } from "@/animations/gsap";

const SOURCES = {
  desktop: "/videos/about-hero.mp4",
  mobile: "/videos/about-hero-mobile.mp4",
  poster: "/images/about-hero-poster.jpg",
};

/**
 * About-page introduction film. Tries to open with the original voiceover, falls
 * back to muted autoplay when the browser blocks sound, and keeps the speaker
 * toggle in sync with the element's real state. The single <video> instance is
 * torn down on unmount so navigating away stops the audio immediately.
 */
export function AboutHeroVideo() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const inView = useRef(true);
  const [muted, setMuted] = useState(true);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    video.src = window.matchMedia("(max-width: 767px)").matches ? SOURCES.mobile : SOURCES.desktop;
    video.poster = SOURCES.poster;
    video.playsInline = true;
    video.loop = true;
    video.preload = "auto";

    const syncMuted = () => setMuted(video.muted);
    const onPlaying = () => setMuted(video.muted);

    video.addEventListener("volumechange", syncMuted);
    video.addEventListener("playing", onPlaying);

    const playMuted = () => {
      video.muted = true;
      setMuted(true);
      return video.play();
    };

    // Start from the beginning on every entry and ask for sound first.
    video.currentTime = 0;
    if (prefersReducedMotion()) {
      video.preload = "metadata";
      video.load();
    } else {
      video.muted = false;
      video.play().catch(() => {
        // Sound was blocked: immediately retry with muted autoplay.
        playMuted().catch(() => undefined);
      });
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        inView.current = entry.isIntersecting;
        if (!entry.isIntersecting) {
          video.pause();
        } else if (!prefersReducedMotion()) {
          video.play().catch(() => undefined);
        }
      },
      { threshold: 0.15 },
    );
    observer.observe(video);

    // Pause while the tab is hidden; resume only if the hero is still on screen.
    const onVisibilityChange = () => {
      if (document.hidden) {
        video.pause();
      } else if (inView.current && !prefersReducedMotion()) {
        video.play().catch(() => undefined);
      }
    };
    document.addEventListener("visibilitychange", onVisibilityChange);

    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", onVisibilityChange);
      video.removeEventListener("volumechange", syncMuted);
      video.removeEventListener("playing", onPlaying);
      video.pause();
      video.currentTime = 0;
      video.removeAttribute("src");
      video.load();
    };
  }, []);

  const toggleMute = () => {
    const video = videoRef.current;
    if (!video) return;
    const next = !video.muted;
    video.muted = next;
    setMuted(next);
  };

  return (
    <>
      <video
        ref={videoRef}
        aria-label="Walt's Country Motors introduction with a representative in front of the shop"
        muted
        playsInline
        preload="auto"
        disablePictureInPicture
        // Starts below the fixed navbar (72px / 88px tall) so the presenter's head clears it,
        // and runs past the hero's bottom edge to avoid any uncovered strip.
        className="absolute inset-x-0 top-[4.5rem] h-[calc(100%+4.5rem)] w-full object-cover object-center lg:top-[5.5rem] lg:h-[calc(100%+5.5rem)]"
      />
      {/* Offset left of the floating chat launcher so the two never overlap. */}
      <button
        type="button"
        onClick={toggleMute}
        aria-label={muted ? "Unmute introduction video" : "Mute introduction video"}
        aria-pressed={!muted}
        title={muted ? "Unmute introduction video" : "Mute introduction video"}
        className="absolute bottom-8 right-[6.5rem] z-30 flex size-11 items-center justify-center rounded-full bg-accent text-black motion-safe:transition-transform motion-safe:duration-200 motion-safe:ease-out motion-safe:hover:scale-[1.08] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent sm:right-[14.5rem]"
      >
        {muted ? (
          <VolumeX aria-hidden="true" className="size-[22px]" strokeWidth={1.75} />
        ) : (
          <Volume2 aria-hidden="true" className="size-[22px]" strokeWidth={1.75} />
        )}
      </button>
    </>
  );
}
