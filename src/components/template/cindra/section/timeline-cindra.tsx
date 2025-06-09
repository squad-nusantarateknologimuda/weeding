import AnimatedContent from "@/components/animation/animated-content";
import Image from "next/image";
import React from "react";

export default function TimelineCindra() {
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
            <AnimatedContent
              duration={1.5}
              direction="horizontal"
              reverse
              distance={100}
            >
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

            <AnimatedContent duration={1.5} direction="vertical" distance={100}>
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

            <AnimatedContent
              duration={1.5}
              direction="horizontal"
              distance={100}
            >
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
                  Jl. Raya Kedungjaya No.1, Kedungjaya, Kec. Kedungjaya,
                  Kabupaten Kudus, Jawa Tengah 59353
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
                <button className="bg-[#7E7E7E] flex justify-center w-[50%] mx-auto py-2 rounded-full font-bebas-neue text-[20px] text-white text-center ">
                  PETUNJUK LOKASI
                </button>
              </AnimatedContent>

              <AnimatedContent duration={2} direction="vertical" distance={100}>
                <div className="mt-5">
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3966.521260322283!2d106.8341861!3d-6.1944901!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e69f5390917b759%3A0x6b45e67356080477!2sGelanggang%20Remaja%20Pulogadung!5e0!3m2!1sen!2sid!4v1635724000000!5m2!1sen!2sid"
                    width="100%"
                    height="250"
                    style={{ border: 1 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="rounded-lg"
                  ></iframe>
                </div>
              </AnimatedContent>
            </div>

            {/* Gallery */}

            <div className="mt-10">
              <AnimatedContent
                duration={1.5}
                direction="vertical"
                distance={100}
              >
                <h1 className="text-[30px] font-britany text-center">
                  Gallery Foto
                </h1>
              </AnimatedContent>

              <AnimatedContent duration={2} direction="vertical" distance={100}>
                <p className="mt-5 text-[15px] font-minnion font-medium text-justify">
                  <span className="font-bold text-[17px] ml-10">H</span>
                  adirmu adalah jawaban atas doa yang selalu ku langitkan.
                  Episode Kehidupan yang ku tunggu dan ku serahkan sekenarionya
                  kepada sang maha membolak balikkan hati manusia. Tuhan
                  menghadirkan kamu, lebih dari apa yang ku semogakan. Ya Rabbi,
                  izinkanlah kami menjadi hamba yang dapat mengisi menara-menara
                  langit-Mu yang engkau janjikan akan terisi dengan mereka yang
                  mencintai karena-Mu
                </p>
              </AnimatedContent>

              {/* Main Scrollable Gallery */}
              <AnimatedContent
                duration={2}
                direction="horizontal"
                reverse
                distance={300}
              >
                <div className="mt-4 overflow-x-auto scrollbar-hide">
                  <div className="flex space-x-4 w-max">
                    {images.map((image, index) => (
                      <div
                        key={index}
                        className={`flex-shrink-0 group cursor-pointer 
        w-[116] h-[150px]`}
                      >
                        <div className="relative w-full h-full overflow-hidden rounded-xl sm:rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 group-hover:scale-105">
                          <Image
                            src={image.src}
                            width={500}
                            height={500}
                            alt={image.alt}
                            className="w-full h-full object-cover"
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </AnimatedContent>
            </div>
          </div>
        </div>
      </section>
    </AnimatedContent>
  );
}

const images = [
  {
    src: "/assets/images/cindra/contents/gallery-1.svg",
    alt: "Happy couple moment",
  },
  {
    src: "/assets/images/cindra/contents/gallery-2.svg",
    alt: "Professional portrait",
  },
  {
    src: "/assets/images/cindra/contents/gallery-3.svg",
    alt: "Family gathering",
  },
  {
    src: "/assets/images/cindra/contents/gallery-1.svg",
    alt: "Casual moment",
  },
  {
    src: "/assets/images/cindra/contents/gallery-2.svg",
    alt: "Group photo",
  },
  {
    src: "/assets/images/cindra/contents/gallery-3.svg",
    alt: "Portrait session",
  },
  {
    src: "/assets/images/cindra/contents/gallery-1.svg",
    alt: "Special moment",
  },
];
