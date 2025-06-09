import AnimatedContent from "@/components/animation/animated-content";
import Image from "next/image";
import React from "react";
import GalleryCindra from "./gallery-cindra";

export default function TimelineCindra() {
  const handleLocationClick = () => {
    const googleMapsUrl =
      "https://www.google.com/maps/place/Gedung+Gelanggang+Remaja+Pulogadung/@-6.1932166,106.8868853,17z/data=!4m16!1m9!3m8!1s0x2e69f4eaf1689905:0xc36a61fd0a89c1d!2sGedung+Gelanggang+Remaja+Pulogadung!8m2!3d-6.1932166!4d106.8868853!9m1!1b1!16s%2Fg%2F1ptxb9xf7!3m5!1s0x2e69f4eaf1689905:0xc36a61fd0a89c1d!8m2!3d-6.1932166!4d106.8868853!16s%2Fg%2F1ptxb9xf7?entry=ttu&g_ep=EgoyMDI1MDYwNC4wIKXMDSoASAFQAw%3D%3D";

    window.open(googleMapsUrl, "_blank");
  };

  return (
    <AnimatedContent duration={1.5} direction="vertical" distance={100}>
      <section className="relative">
        <Image
          src={"/assets/images/cindra/contents/vector-timeline.svg"}
          alt="cindra-logo"
          width={500}
          height={500}
          className="absolute -top-5 xs:-top-6.5 left-0 w-full z-50"
        />

        <div className="py-9 px-5">
          <div className="relative">
            <AnimatedContent duration={1.5} direction="vertical" distance={100}>
              <p className="font-ghost text-[50px] text-white font-medium absolute -top-9 left-1/2 transform -translate-x-1/2">
                Acara
              </p>
            </AnimatedContent>

            <AnimatedContent duration={2} direction="vertical" distance={100}>
              <h1 className="font-wallyoz text-[30px] font-semibold text-center">
                PERNIKAHAN
              </h1>
            </AnimatedContent>
          </div>

          <AnimatedContent duration={3} direction="vertical" distance={100}>
            <p className="font-libre text-[15px] text-center">
              Insyaallah Akan Diselenggarakan Pada:
            </p>
          </AnimatedContent>

          <div className="grid grid-cols-3 gap-5 mt-6">
            <AnimatedContent duration={1.5} direction="vertical" distance={100}>
              <div className="text-center relative">
                <div className="flex flex-col justify-between">
                  <h1 className="font-wallyoz text-[20px] font-semibold leading-tight">
                    Akad Nikah <br /> Pukul
                  </h1>

                  <p
                    className="font-bebas-neue text-[20px] font-semibold text-white leading-tight"
                    style={{
                      textShadow:
                        "1px 1px 2px rgba(0,0,0,0.3), 2px 2px 3px rgba(0,0,0,0.2)",
                    }}
                  >
                    08.00-09.00
                  </p>

                  <h1 className="font-bebas-neue text-[20px] font-semibold leading-tight tracking-widest">
                    WIB
                  </h1>
                </div>
              </div>
            </AnimatedContent>

            <AnimatedContent duration={1.8} direction="vertical" distance={100}>
              <div className="text-center relative">
                <div className="flex flex-col justify-between h-full">
                  <h1 className="font-wallyoz text-[20px] font-semibold leading-tight">
                    SABTU
                  </h1>

                  <p
                    className="font-bebas-neue text-[40px] font-semibold text-white leading-tight"
                    style={{
                      textShadow:
                        "1px 1px 2px rgba(0,0,0,0.3), 2px 2px 3px rgba(0,0,0,0.2)",
                    }}
                  >
                    21
                  </p>

                  <h1 className="font-bebas-neue text-[20px] font-semibold leading-none tracking-widest">
                    JUNI 2025
                  </h1>
                </div>
                <Image
                  src={"/assets/images/cindra/icons/line.svg"}
                  alt="line"
                  width={2}
                  height={73}
                  className="absolute left-0 top-0 h-full w-[2px"
                />
                <Image
                  src={"/assets/images/cindra/icons/line.svg"}
                  alt="line"
                  width={2}
                  height={73}
                  className="absolute right-0 top-0 h-full w-[2px"
                />
              </div>
            </AnimatedContent>

            <AnimatedContent duration={2.1} direction="vertical" distance={100}>
              <div className="text-center">
                <div className="flex flex-col justify-between h-full">
                  <h1 className="font-wallyoz text-[20px] font-semibold leading-tight">
                    Resepsi <br /> Pukul
                  </h1>

                  <p
                    className="font-bebas-neue text-[20px] font-semibold text-white leading-tight"
                    style={{
                      textShadow:
                        "1px 1px 2px rgba(0,0,0,0.3), 2px 2px 3px rgba(0,0,0,0.2)",
                    }}
                  >
                    08.00-09.00
                  </p>

                  <h1 className="font-bebas-neue text-[20px] font-semibold leading-none tracking-widest">
                    WIB
                  </h1>
                </div>
              </div>
            </AnimatedContent>
          </div>

          <div className="mt-10">
            {/* date */}
            <div>
              <AnimatedContent
                duration={1.5}
                direction="vertical"
                distance={100}
              >
                <h1 className="font-wallyoz text-[30px] font-semibold text-center">
                  LOKASI
                </h1>
              </AnimatedContent>

              <AnimatedContent duration={2} direction="vertical" distance={100}>
                <p className="font-wallyoz text-[20px] font-medium text-center">
                  Gelanggang Remaja Pulogadung
                </p>
              </AnimatedContent>

              <AnimatedContent
                duration={2.5}
                direction="vertical"
                distance={100}
              >
                <p className="font-schib text-[15px] text-center mt-3">
                  Jl Pemuda No 18 RT 8/RW 6 Rawamangun Kec Pulo Gadung Kota
                  Jakarta Timur Daerah Khusus Ibukota Jakarta 13220
                </p>
              </AnimatedContent>
            </div>

            {/* maps */}
            <div className="mt-10">
              <AnimatedContent
                duration={1.5}
                direction="vertical"
                distance={100}
              >
                <button
                  onClick={handleLocationClick}
                  className="bg-[#7E7E7E] flex justify-center w-[50%] mx-auto py-2 rounded-full font-bebas-neue text-[20px] text-white text-center hover:bg-[#6B6B6B] transition-colors duration-300"
                >
                  PETUNJUK LOKASI
                </button>
              </AnimatedContent>

              <AnimatedContent duration={2} direction="vertical" distance={100}>
                <div className="mt-5">
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3966.4642599999997!2d106.8843000!3d-6.1932166!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e69f4eaf1689905%3A0xc36a61fd0a89c1d!2sGedung%20Gelanggang%20Remaja%20Pulogadung!5e0!3m2!1sen!2sid!4v1635724000000!5m2!1sen!2sid&disableDefaultUI=true&gestureHandling=none&scrollwheel=false&zoomControl=false&mapTypeControl=false&scaleControl=false&streetViewControl=false&rotateControl=false&fullscreenControl=false"
                    width="100%"
                    height="250"
                    style={{ border: 1, pointerEvents: "none" }}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="rounded-lg"
                  ></iframe>
                </div>
              </AnimatedContent>
            </div>

            {/* Gallery */}

            <GalleryCindra />
          </div>
        </div>
      </section>
    </AnimatedContent>
  );
}
