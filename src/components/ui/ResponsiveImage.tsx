/* eslint-disable @next/next/no-img-element */
import type { CSSProperties, ReactEventHandler, Ref } from "react";
import { IMAGE_MANIFEST, type ManagedImageSrc } from "@/lib/imageManifest";

export interface ResponsiveImageProps {
  src: ManagedImageSrc;
  alt: string;
  sizes: string;
  priority?: boolean;
  className?: string;
  style?: CSSProperties;
  id?: string;
  onError?: ReactEventHandler<HTMLImageElement>;
  imgRef?: Ref<HTMLImageElement>;
}

/**
 * Renders a <picture> element with AVIF and WebP responsive srcSets,
 * explicit width/height attributes, and lazy-loading for below-the-fold images.
 */
export default function ResponsiveImage({
  src,
  alt,
  sizes,
  priority = false,
  className,
  style,
  id,
  onError,
  imgRef,
}: ResponsiveImageProps) {
  const entry = IMAGE_MANIFEST[src];
  const avifSrcSet = entry.widths
    .map((w) => `${entry.publicBase}-${w}w.avif ${w}w`)
    .join(", ");
  const webpSrcSet = entry.widths
    .map((w) => `${entry.publicBase}-${w}w.webp ${w}w`)
    .join(", ");

  return (
    <picture style={{ display: "contents" }}>
      <source type="image/avif" srcSet={avifSrcSet} sizes={sizes} />
      <source type="image/webp" srcSet={webpSrcSet} sizes={sizes} />
      <img
        ref={imgRef}
        id={id}
        src={entry.fallback}
        srcSet={webpSrcSet}
        sizes={sizes}
        width={entry.width}
        height={entry.height}
        alt={alt}
        className={className}
        style={style}
        loading={priority ? "eager" : "lazy"}
        decoding="async"
        fetchPriority={priority ? "high" : undefined}
        onError={onError}
      />
    </picture>
  );
}
