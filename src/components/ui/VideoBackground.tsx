import { Pause, Play, Volume2, VolumeX } from "lucide-react";
import { getImageProps } from "@/lib/next-image";
import { useEffect, useRef, useState } from "react";
import { prefersReducedMotion } from "@/animations/gsap";

const SOURCES = {
  mp4: "/videos/hero-video.mp4",
  poster: "/images/hero-poster.jpg",
  posterMobile: "/images/hero-poster-mobile.jpg",
};

type NavigatorWithConnection = Navigator & { connection?: { saveData?: boolean } };

/**
 * Full-bleed background film. The single source is attached after hydration; the
 * poster (cropped per breakpoint) is the LCP element and fallback for
 * Save-Data / reduced motion / autoplay-blocked cases.
 */
export function VideoBackground({ alt }: { alt: string }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [ready, setReady] = useState(false);
  const [enabled, setEnabled] = useState(true);
  const [muted, setMuted] = useState(true);

  const common = { alt, fill: true as const, priority: true, quality: 75 };
  const { props: desktop } = getImageProps({ ...common, src: SOURCES.poster, sizes: "100vw" });
  const {
    props: { srcSet: mobileSrcSet },
  } = getImageProps({ ...common, src: SOURCES.posterMobile, sizes: "100vw" });

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const saveData = (navigator as NavigatorWithConnection).connection?.saveData === true;
    if (saveData) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setEnabled(false);
      return;
    }
    const isMobile = window.matchMedia("(max-width: 767px)").matches;
    video.src = SOURCES.mp4;
    video.poster = isMobile ? SOURCES.posterMobile : SOURCES.poster;
    video.muted = true;
    video.defaultMuted = true;
    video.playsInline = true;

    const onPlaying = () => {
      setPlaying(true);
      setReady(true);
    };
    const onPause = () => setPlaying(false);
    video.addEventListener("playing", onPlaying);
    video.addEventListener("pause", onPause);

    if (prefersReducedMotion()) {
      video.preload = "metadata";
      video.load();
    } else {
      video.play().catch(() => setPlaying(false));
    }

    return () => {
      video.removeEventListener("playing", onPlaying);
      video.removeEventListener("pause", onPause);
      video.pause();
      video.removeAttribute("src");
      video.load();
    };
  }, []);

  const inView = useRef(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        inView.current = entry.isIntersecting;
        if (!entry.isIntersecting) {
          video.pause();
        } else if (!prefersReducedMotion()) {
          video.play().catch(() => undefined);
        }
      },
      { threshold: 0.25 },
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  // Pause while the tab is hidden; resume only if the hero is still on screen.
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const onVisibilityChange = () => {
      if (document.hidden) {
        video.pause();
      } else if (inView.current && !prefersReducedMotion()) {
        video.play().catch(() => undefined);
      }
    };
    document.addEventListener("visibilitychange", onVisibilityChange);
    return () => document.removeEventListener("visibilitychange", onVisibilityChange);
  }, []);

  const togglePlayback = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) video.play().catch(() => undefined);
    else video.pause();
  };

  const toggleMute = () => {
    const video = videoRef.current;
    if (!video) return;
    const next = !video.muted;
    video.muted = next;
    setMuted(next);
  };

  const controlClass =
    "group flex size-10 items-center justify-center rounded-full border border-white/25 bg-black/20 transition-colors hover:border-accent hover:text-accent";

  return (
    <>
      <picture>
        <source media="(max-width: 767px)" srcSet={mobileSrcSet} />
        <img {...desktop} alt={alt} className="absolute inset-0 h-full w-full object-cover" fetchPriority="high" />
      </picture>
      {enabled ? (
        <video
          ref={videoRef}
          aria-hidden="true"
          tabIndex={-1}
          muted
          loop
          playsInline
          preload="auto"
          disablePictureInPicture
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-[1500ms] ${ready ? "opacity-100" : "opacity-0"}`}
        />
      ) : null}
      {enabled ? (
        // Sits left of the floating chat launcher (64px wide on phones, 191px from sm up) so the two never overlap.
        <div
          className="absolute bottom-8 z-20 flex items-center gap-3 eyebrow text-bone/80 max-[349px]:right-6 max-[349px]:bottom-[4.5rem] min-[350px]:right-[6.5rem] sm:right-[14.5rem]"
          data-hero-fade
        >
          <span className="hidden sm:inline">{playing ? "Film playing" : "Film paused"}</span>
          <button
            type="button"
            onClick={toggleMute}
            className={`${controlClass} max-[349px]:size-9`}
            aria-label={muted ? "Unmute background film" : "Mute background film"}
          >
            {muted ? (
              <VolumeX aria-hidden="true" className="size-4" strokeWidth={1.5} />
            ) : (
              <Volume2 aria-hidden="true" className="size-4" strokeWidth={1.5} />
            )}
          </button>
          <button
            type="button"
            onClick={togglePlayback}
            className={`${controlClass} hidden sm:flex`}
            aria-label={playing ? "Pause background film" : "Play background film"}
          >
            {playing ? (
              <Pause aria-hidden="true" className="size-3" strokeWidth={1.5} />
            ) : (
              <Play aria-hidden="true" className="size-3" strokeWidth={1.5} />
            )}
          </button>
        </div>
      ) : null}
    </>
  );
}
