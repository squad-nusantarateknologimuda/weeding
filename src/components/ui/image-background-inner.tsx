import React from "react";

type Props = {
  url: string;
  children: React.ReactNode;
  className?: string;
  height?: number;
};

export default function ImageBackgroundInner({
  url,
  children,
  className,
  height,
}: Props) {
  return (
    <div
      className={`relative w-[90%]  mx-auto `}
      style={{ height: `${height}px` }}
    >
      <div
        className="absolute inset-0 rounded-[20px]"
        style={{
          backgroundImage: `url("${url}")`,
          backgroundPosition: "center",
          backgroundSize: "cover",
          backgroundRepeat: "no-repeat",
          filter: "brightness(0.5)",
        }}
      />
      <div className={`relative ${className}`}>{children}</div>
    </div>
  );
}
