import AnimatedContent from "@/components/animation/animated-content";

import Image from "next/image";
import React from "react";

export default function BridgeAndGroomCindra() {
  return (
    <AnimatedContent duration={1.5} direction="vertical" distance={100}>
      <section className="relative bg-white">
        <Image
          src={"/assets/images/cindra/contents/vector-countdown.svg"}
          alt="cindra-logo"
          width={500}
          height={500}
          className="absolute -top-6 xs:-top-8 left-0 w-full z-50"
          loading="eager"
          priority
        />

        <div className="relative">
          <div className=" bg-[url('/assets/images/cindra/contents/mempelai-1.svg')] h-[450px] w-full bg-cover bg-center bg-no-repeat">
            <div className="pt-6 px-5 relative">
              <AnimatedContent duration={3} direction="horizontal" reverse>
                <h1
                  className="font-times text-[15px] font-black"
                  style={{
                    textShadow:
                      "2px 2px 4px rgba(255,255,255,0.8), 3px 3px 6px rgba(255,255,255,0.6), 1px 1px 0px rgba(255,255,255,1)",
                  }}
                >
                  Mempelai Wanita
                </h1>
              </AnimatedContent>

              <AnimatedContent duration={3.5} direction="horizontal" reverse>
                <div
                  className="font-ghost font-medium text-[50px]"
                  style={{
                    textShadow:
                      "2px 2px 4px rgba(255,255,255,0.8), 3px 3px 6px rgba(255,255,255,0.6), 1px 1px 0px rgba(255,255,255,1)",
                  }}
                >
                  <h1>Dian </h1>

                  <h1 className="-mt-12 ml-4 text-[40px]">Septiorini</h1>
                </div>
              </AnimatedContent>

              <AnimatedContent duration={4} direction="horizontal" reverse>
                <p
                  className="font-singlet text-[15px] "
                  style={{
                    textShadow:
                      "2px 2px 4px rgba(255,255,255,0.8), 4px 4px 8px rgba(255,255,255,0.6), 6px 6px 12px rgba(255,255,255,0.4)",
                  }}
                >
                  Putri ketiga dari <br />
                  Bapak Sudaryatno <br /> & Ibu Hj. Dayat <br />
                  Supriyanti
                </p>
              </AnimatedContent>

              {/* <Image
        src={"/assets/images/cindra/icons/poligon-mempelai-1.svg"}
        alt="poligon-mempelai-1"
        width={35}
        height={38}
        className="absolute top-56 left-40 z-50"
      /> */}
            </div>
          </div>

          <AnimatedContent duration={1.5} direction="vertical" distance={100}>
            <h1 className="text-[40px] font-medium font-britany absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
              Dengan
            </h1>
          </AnimatedContent>

          <div className=" bg-[url('/assets/images/cindra/contents/mempelai-2.svg')] h-[450px] flex flex-col justify-end w-full bg-cover bg-center bg-no-repeat">
            <div className="py-7 px-5">
              <AnimatedContent duration={1.5} direction="horizontal" reverse>
                <h1
                  className="font-times text-[15px] font-semibold"
                  style={{
                    textShadow:
                      "2px 2px 4px rgba(255,255,255,0.8), 4px 4px 8px rgba(255,255,255,0.6), 6px 6px 12px rgba(255,255,255,0.4)",
                  }}
                >
                  Mempelai Pria
                </h1>
              </AnimatedContent>

              <AnimatedContent duration={2} direction="horizontal" reverse>
                <div
                  className="font-ghost text-[50px] font-normal"
                  style={{
                    textShadow:
                      "2px 2px 4px rgba(255,255,255,0.8), 4px 4px 8px rgba(255,255,255,0.6), 6px 6px 12px rgba(255,255,255,0.4)",
                  }}
                >
                  <h1>Cindra</h1>

                  <h1 className="-mt-12 ml-4 text-[40px]">Mustika</h1>
                </div>
              </AnimatedContent>

              <AnimatedContent duration={2.5} direction="horizontal" reverse>
                <p
                  className="font-singlet text-[15px] text-black"
                  style={{
                    textShadow:
                      "1px 1px 2px rgba(255,255,255,0.5), 2px 2px 4px rgba(255,255,255,0.3)",
                  }}
                >
                  Putra ketiga dari <br /> Bapak Yudi Suryaman <br /> & Ibu Enok
                  Yulianti
                </p>
              </AnimatedContent>
            </div>
          </div>
        </div>
      </section>
    </AnimatedContent>
  );
}
