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
        className="absolute -top-6 left-1/2 transform -translate-x-1/2 w-full z-10"
        loading="eager"
        priority
      />

      <div className="pt-5">
        <AnimatedContent
          duration={2}
          direction="vertical"
          reverse
          distance={100}
          initialOpacity={0}
        >
          <Image
            src={"/assets/images/cindra/contents/cerita-kita-2.webp"}
            alt="cindra-logo"
            width={500}
            height={500}
            className="w-full"
            loading="eager"
            priority
          />
        </AnimatedContent>
      </div>
    </section>
  );
}
