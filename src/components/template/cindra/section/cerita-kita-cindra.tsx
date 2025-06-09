import AnimatedContent from "@/components/animation/animated-content";
import Image from "next/image";
import React from "react";

export default function CeritaKitaCindra() {
  return (
    <section className="relative">
      <Image
        src={"/assets/images/cindra/contents/vector-gallery.svg"}
        alt="cindra-logo"
        width={500}
        height={500}
        className="absolute -top-6.5 left-1/2 transform -translate-x-1/2 w-full z-10"
      />

      <div className="py-5">
        <AnimatedContent duration={1.5} direction="vertical" distance={100}>
          <Image
            src={"/assets/images/cindra/contents/cerita-kita-2.webp"}
            alt="cindra-logo"
            width={500}
            height={500}
            className="w-full"
          />
        </AnimatedContent>
      </div>
    </section>
  );
}
