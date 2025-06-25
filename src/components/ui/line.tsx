import React from "react";

interface LineProps {
  height?: number;
  width?: number;
  color?: string;
  vertical?: boolean;
  className?: string;
}

export default function Line({
  height = 16, // Default 4 * 4 = 16px (h-4)
  width = 1.5, // Default 1.5px
  color = "black",
  vertical = true,
  className = "",
}: LineProps) {
  return (
    <div
      className={className}
      style={{
        height: vertical ? `${height}px` : `${width}px`,
        width: vertical ? `${width}px` : `${height}px`,
        backgroundColor: color,
      }}
    />
  );
}
