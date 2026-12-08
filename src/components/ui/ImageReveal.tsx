import Image from "@/lib/next-image";
import { cn } from "@/lib/utils";

type Props = {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  sizes?: string;
  priority?: boolean;
  parallax?: number;
  grade?: "color" | "mono" | "none";
  reveal?: boolean;
};

/** Framed image with clip-path reveal and optional restrained parallax. */
export function ImageReveal({
  src,
  alt,
  className,
  imgClassName,
  sizes = "(min-width: 1024px) 50vw, 100vw",
  priority,
  parallax,
  grade = "color",
  reveal = true,
}: Props) {
  return (
    <div className={cn("relative overflow-hidden bg-ink-2", className)} data-reveal={reveal ? "clip" : undefined}>
      <div className={cn("absolute inset-0", parallax ? "-inset-y-[8%]" : "")} data-parallax={parallax ? String(parallax) : undefined}>
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          priority={priority}
          className={cn(
            "object-cover",
            grade === "color" && "img-grade",
            grade === "mono" && "img-mono",
            imgClassName,
          )}
        />
      </div>
    </div>
  );
}
