"use client";

import Image from "next/image";
import { Film } from "lucide-react";
import React, { useState } from "react";

interface ImageWithFallbackProps {
  src: string;
  alt: string;
  className?: string;
  sizes?: string;
  fallbackSrc?: string;
  priority?: boolean;
}

export function ImageWithFallback({
  src,
  alt,
  className = "",
  sizes = "(max-width: 768px) 100vw, 50vw",
  fallbackSrc = "/images/hero-main.jpg",
  priority = false,
}: ImageWithFallbackProps) {
  const [state, setState] = useState({ src, failed: false });
  const currentSrc = state.src === src ? state.src : src;
  const failed = state.src === src ? state.failed : false;

  if (failed) {
    return (
      <div
        className={`flex items-center justify-center bg-gradient-to-br from-[#26231f] via-[#181818] to-[#101010] text-amber/40 ${className}`}
        role="img"
        aria-label={alt}
      >
        <Film size={28} strokeWidth={1.2} />
      </div>
    );
  }

  return (
    <Image
      src={currentSrc}
      alt={alt}
      fill
      sizes={sizes}
      priority={priority}
      className={`object-cover ${className}`}
      onError={() => {
        if (currentSrc !== fallbackSrc) {
          setState({ src: fallbackSrc, failed: false });
        } else {
          setState({ src: currentSrc, failed: true });
        }
      }}
    />
  );
}
