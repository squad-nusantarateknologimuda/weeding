import React from "react";
import Image from "next/image";

interface ImageBackgroundProps {
  url: string;
  isDark?: boolean;
  opacity?: number;
}

export default function ImageBackground({
  url,
  isDark = false,
  opacity = 0.6,
}: ImageBackgroundProps) {
  return (
    <div className="absolute inset-0 -z-10 max-w-md mx-auto">
      <Image
        src={url}
        alt="Background Image"
        fill
        className={`object-cover object-center`}
        style={{
          filter: `brightness(${isDark ? opacity : 1})`,
        }}
        priority
      />
    </div>
  );
}
