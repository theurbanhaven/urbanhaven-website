"use client";

import { useState } from "react";
import Image from "next/image";

/* Photo with a branded fallback if the source file is unavailable. */
export default function BlogImage({
  src,
  alt,
  label = "",
  priority = false,
  className = "",
  sizes = "(min-width: 1024px) 50vw, 100vw"
}: {
  src: string;
  alt: string;
  label?: string;
  priority?: boolean;
  className?: string;
  sizes?: string;
}) {
  const [failedSrc, setFailedSrc] = useState<string | null>(null);

  if (failedSrc === src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className="absolute inset-0 grid place-items-center bg-[linear-gradient(135deg,#fff1ee,#ffd3cb)]"
      >
        <div className="px-6 text-center text-[var(--uh-accent)]">
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            className="mx-auto h-9 w-9"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M4 5h16v14H4zM8 9h8M8 13h5" />
          </svg>
          {label && (
            <span className="mt-2 block text-sm font-medium">{label}</span>
          )}
        </div>
      </div>
    );
  }

  return (
    <Image
      key={src}
      src={src}
      alt={alt}
      fill
      priority={priority}
      sizes={sizes}
      className={`object-cover ${className}`}
      onError={() => setFailedSrc(src)}
    />
  );
}
