"use client";

import Image, { ImageProps } from "next/image";
import { useState } from "react";
import { User } from "lucide-react";

interface ImageWithFallbackProps extends Omit<ImageProps, "onError"> {
  fallbackType?: "user" | "image";
}

export function ImageWithFallback({
  src,
  alt,
  fallbackType = "user",
  ...props
}: ImageWithFallbackProps) {
  const [error, setError] = useState(false);

  if (error) {
    if (fallbackType === "user") {
      return (
        <div className="w-full h-full flex items-center justify-center bg-surface-variant text-on-surface-variant">
          <User className="w-1/2 h-1/2 opacity-50" />
        </div>
      );
    }
    return (
      <div className="w-full h-full flex items-center justify-center bg-surface-variant text-on-surface-variant">
         <span className="text-xs">Image not found</span>
      </div>
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      onError={() => setError(true)}
      {...props}
    />
  );
}
