// ** UI
import ImageBackground from "@/components/ui/image-background";
import React from "react";

interface MainRoomAdatJawaProps {
  children: React.ReactNode;
  backgroundImage?: string;
}

export default function MainRoomAdatJawa({
  children,
  backgroundImage,
}: MainRoomAdatJawaProps) {
  return (
    <div className="relative h-screen w-full overflow-hidden">
      {/* * Background ruangan tradisional Jawa */}
      <ImageBackground
        url={
          backgroundImage ||
          "/assets/images/cindra/asetmodaloverlay/bgmodaljawa.webp"
        }
        opacity={1}
      />

      {/* * Content */}
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}
