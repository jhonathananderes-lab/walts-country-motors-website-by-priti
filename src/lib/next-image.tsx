import type { CSSProperties, ImgHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

type ImageProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src"> & {
  src: string;
  alt: string;
  fill?: boolean;
  width?: number;
  height?: number;
  sizes?: string;
  priority?: boolean;
  quality?: number;
  placeholder?: "empty" | "blur" | string;
  blurDataURL?: string;
  unoptimized?: boolean;
};

/**
 * Local replacement for next/image. Keeps the same call sites while rendering a
 * standard <img>; the original project serves fixed local assets, so no runtime
 * optimisation is required to preserve the visuals.
 */
export default function Image({
  src,
  alt,
  fill,
  width,
  height,
  sizes,
  priority,
  quality: _quality,
  placeholder: _placeholder,
  blurDataURL: _blurDataURL,
  unoptimized: _unoptimized,
  className,
  style,
  loading,
  ...rest
}: ImageProps) {
  const fillStyle: CSSProperties | undefined = fill
    ? { position: "absolute", inset: 0, width: "100%", height: "100%" }
    : undefined;

  return (
    <img
      src={src}
      alt={alt}
      width={fill ? undefined : width}
      height={fill ? undefined : height}
      sizes={sizes}
      loading={loading ?? (priority ? "eager" : "lazy")}
      fetchPriority={priority ? "high" : undefined}
      decoding="async"
      className={cn(fill && "absolute inset-0 h-full w-full", className)}
      style={{ ...fillStyle, ...style }}
      {...rest}
    />
  );
}

/** Minimal stand-in for next/image's getImageProps used by VideoBackground. */
export function getImageProps({
  src,
  alt = "",
  sizes,
}: {
  src: string;
  alt?: string;
  sizes?: string;
  fill?: boolean;
  priority?: boolean;
  quality?: number;
}) {
  return { props: { src, srcSet: src, sizes, alt } };
}
