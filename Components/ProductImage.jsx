"use client";

import Image from "next/image";
import { normalizeImageSrc } from "@/lib/productHelpers";

export default function ProductImage({
  src,
  alt,
  className = "",
  fill = false,
  width,
  height,
  priority = false,
}) {
  const safeSrc = normalizeImageSrc(src);

  if (fill) {
    return (
      <Image
        src={safeSrc}
        alt={alt || "Product"}
        fill
        className={`object-contain ${className}`}
        sizes="(max-width: 768px) 100vw, 33vw"
        priority={priority}
      />
    );
  }

  return (
    <Image
      src={safeSrc}
      alt={alt || "Product"}
      width={width || 400}
      height={height || 400}
      className={className}
      priority={priority}
    />
  );
}
