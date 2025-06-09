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

      <div className="py-16 px-5">
        <AnimatedContent duration={1.5} direction="vertical" distance={100}>
          <h1 className="text-[30px] font-britany text-center">Cerita Kita</h1>
        </AnimatedContent>

        <div className="mt-8 space-y-5">
          <div className="flex gap-4 items-start">
            <AnimatedContent
              duration={2}
              direction="horizontal"
              reverse
              distance={100}
            >
              <div className="flex-shrink-0 w-28">
                <Image
                  src={"/assets/images/cindra/contents/cerita-1.svg"}
                  alt="cerita"
                  width={200}
                  height={200}
                  className="w-full h-auto object-cover rounded-lg"
                />
              </div>
            </AnimatedContent>

            <AnimatedContent
              duration={2.5}
              direction="horizontal"
              distance={100}
            >
              <div className="flex-1">
                <p className="text-[12px] font-minnion text-justify">
                  Dian Septiorini & Cindra Mustika, dipertemukan dalam satu
                  wadah organisasi yang sama Karang Taruna tempat di mana
                  kebersamaan, kerja sama, dan semangat membangun lingkungan
                  menjadi bagian dari keseharian. Dari ruang-ruang diskusi,
                  kegiatan sosial, dan kerja sama organisasi, keduanya mulai
                  saling mengenal. Kebersamaan itu tumbuh menjadi kedekatan
                  <span className="font-bold"> sejak Maret 2019</span>.
                </p>
              </div>
            </AnimatedContent>
          </div>

          <div className="flex gap-4 items-start">
            <AnimatedContent
              duration={2}
              direction="horizontal"
              reverse
              distance={100}
            >
              <div className="flex-shrink-0 w-28">
                <Image
                  src={"/assets/images/cindra/contents/cerita-1.svg"}
                  alt="cerita"
                  width={200}
                  height={200}
                  className="w-full h-auto object-cover rounded-lg"
                />
              </div>
            </AnimatedContent>

            <AnimatedContent
              duration={2.5}
              direction="horizontal"
              distance={100}
            >
              <div className="flex-1">
                <p className="text-[12px] font-minnion text-justify">
                  Dian Septiorini & Cindra Mustika, dipertemukan dalam satu
                  wadah organisasi yang sama Karang Taruna tempat di mana
                  kebersamaan, kerja sama, dan semangat membangun lingkungan
                  menjadi bagian dari keseharian. Dari ruang-ruang diskusi,
                  kegiatan sosial, dan kerja sama organisasi, keduanya mulai
                  saling mengenal. Kebersamaan itu tumbuh menjadi kedekatan
                  <span className="font-bold"> sejak Maret 2019</span>.
                </p>
              </div>
            </AnimatedContent>
          </div>

          <div className="flex gap-4 items-start">
            <AnimatedContent
              duration={2}
              direction="horizontal"
              reverse
              distance={100}
            >
              <div className="flex-shrink-0 w-28">
                <Image
                  src={"/assets/images/cindra/contents/cerita-2.svg"}
                  alt="cerita"
                  width={200}
                  height={200}
                  className="w-full h-auto object-cover rounded-lg"
                />
              </div>
            </AnimatedContent>

            <AnimatedContent
              duration={2.5}
              direction="horizontal"
              distance={100}
            >
              <div className="flex-1 space-y-4">
                <p className="text-[12px] font-minnion">
                  Komitmen itu diwujudkan saat Cindra melamar Dian pada{" "}
                  <span className="font-bold">1 Desember 2024</span>, sebuah
                  momen yang menjadi tonggak awal menuju kehidupan Bersama, juga
                  sebagai bentuk keseriusan dan ikhtiar menjaga cinta dalam
                  koridor syariat. &ldquo;Sekiranya ini cinta yang baik, Semoga
                  Allah SWT. Mempersatukan kita dengan sebai baiknya
                  ikatan&rdquo;.
                </p>

                <p className="text-[12px] font-minnion">
                  Hingga pada <span className="font-bold">21 Juni 2025</span>,
                  mereka akan resmi dipersatukan dalam ikatan pernikahan,
                  mengawali kehidupan baru sebagai pasangan suami istri. Semoga
                  Allah SWT menjadikan pernikahan ini sebagai jalan menuju
                  sakinah, mawaddah, wa rahmah.
                </p>

                <p className="font-minnion text-[12px] font-bold">
                  Dari organisasi, menuju ibadah. Dari kerja sama, menuju surga
                  Bersama. Aditya Karya Mahatva Yodha
                </p>
              </div>
            </AnimatedContent>
          </div>
        </div>
      </div>
    </section>
  );
}
