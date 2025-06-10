import AnimatedContent from "@/components/animation/animated-content";
import Image from "next/image";
import React from "react";

export default function InvitationCindra({
  openInvitation,
  handleOpenInvitation,
  name,
}: {
  openInvitation: boolean;
  handleOpenInvitation: () => void;
  name: string[];
}) {
  return (
    <section className="h-[100dvh]  relative px-5 xs:px-12 text-black overflow-hidden">
      <div className="w-[2px] h-[20%] bg-black"></div>

      <div className="pt-3 pb-3 space-y-5 -ml-3">
        <Image
          src={"/assets/images/cindra/icons/cincin.png"}
          alt="cincin"
          width={40}
          height={40}
          loading="eager"
          priority
        />

        <div>
          <AnimatedContent distance={500} direction="horizontal" duration={1}>
            <h1 className="font-newsreader text-[18px] xs:text-[20px] font-semibold">
              Undangan Pernikahan
            </h1>
          </AnimatedContent>

          <AnimatedContent distance={500} direction="horizontal" duration={2}>
            <h1 className="font-blacksword text-[26px] xs:text-[30px] font-medium">
              Dian <span className="font-paradise ml-2"> &</span> Cindra
            </h1>
          </AnimatedContent>
        </div>
      </div>

      <div className="w-[2px] h-[70%]  bg-black"></div>

      <div className="absolute bottom-10 xs:bottom-24 left-1/2 transform -translate-x-1/2 w-full max-w-[250px] px-4 space-y-6 sm:space-y-10">
        <AnimatedContent
          direction="vertical"
          duration={3}
          distance={100}
          initialOpacity={0}
        >
          <div className="relative text-center bg-black/30 py-4 px-8 sm:px-10 shadow-lg text-white font-semibold text-[14px] rounded-tl-xl rounded-br-xl sm:text-[15px] font-royalexquisite drop-shadow-lg">
            <div className="space-y-3 sm:space-y-4 text-[15px] xs:text-[17px] text-center">
              <h1 className="drop-shadow-md leading-tight text-center">
                Kepada YTH <br />
                Bapak/Ibu/Saudara/i
              </h1>

              <h1 className="drop-shadow-md text-center">
                {name.length === 0
                  ? "Tamu"
                  : name.map((item, index) => (
                      <span key={item}>
                        {item === "dan" ? " & " : item}
                        {index < name.length - 1 && item !== "dan" && " "}
                      </span>
                    ))}
              </h1>
            </div>

            <Image
              src={"/assets/images/cindra/icons/poligon-right-banner.svg"}
              alt="poligon-right-banner"
              width={16}
              height={26}
              className="absolute -right-[2px] sm:-right-[2.5px] -top-[1px] drop-shadow-sm"
              loading="eager"
              priority
            />

            <Image
              src={"/assets/images/cindra/icons/poligon-left-banner.svg"}
              alt="poligon-right-banner"
              width={16}
              height={26}
              className="absolute -left-[3px] sm:-left-[3.5px] -bottom-[3px] sm:-bottom-[4px] drop-shadow-sm"
              loading="eager"
              priority
            />
          </div>
        </AnimatedContent>

        {!openInvitation && (
          <div
            onClick={handleOpenInvitation}
            className="rounded-full w-full px-4 py-2 flex justify-center bg-black/30 text-center text-white font-medium text-[14px] sm:text-[17px] shadow-lg drop-shadow-lg cursor-pointer hover:bg-black/40 transition-colors"
          >
            <h1>BUKA UNDANGAN</h1>
          </div>
        )}
      </div>
    </section>
  );
}
