"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

export default function LoadingWrapper({
  children,
}: {
  children: React.ReactNode;
}) {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const handleLoad = () => setIsLoading(false);

    if (document.readyState === "complete") {
      setIsLoading(false);
    } else {
      window.addEventListener("load", handleLoad);
    }

    return () => {
      window.removeEventListener("load", handleLoad);
    };
  }, []);

  if (isLoading) {
    return (
      <div className="fixed inset-0 flex items-center justify-center bg-gradient-to-br from-white to-gray-50 z-50">
        <div className="flex flex-col items-center space-y-3">
          {/* Modern Loading Spinner */}
          <Image
            src="/assets/images/cindra/contents/wedesign.png"
            alt="logo"
            width={100}
            height={100}
            className="w-32 h-32"
            priority
            quality={50}
          />

          <div className="relative w-8 h-8">
            <div className="w-8 h-8 border-2 border-gray-200/50 rounded-full"></div>
            <div className="w-8 h-8 border-2 border-[#6cb476] border-t-transparent rounded-full animate-spin absolute inset-0"></div>
          </div>

          {/* Compact Loading Text */}
          <p className="text-gray-600 text-xs font-medium">Memuat...</p>
        </div>
      </div>
    );
  }

  return <>{children}</>;
}
