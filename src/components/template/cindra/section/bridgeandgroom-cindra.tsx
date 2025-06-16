import AnimatedContent from "@/components/animation/animated-content";

import Image from "next/image";
import React from "react";

export default function BridgeAndGroomCindra() {
  return (
    <AnimatedContent duration={1.5} direction="vertical" distance={100}>
      <section className="relative bg-gradient-to-b from-white via-pink-50 to-white overflow-hidden">
        <Image
          src={"/assets/images/cindra/contents/vector-countdown.svg"}
          alt="cindra-logo"
          width={500}
          height={500}
          className="absolute -top-6 xs:-top-8 left-0 w-full z-50"
          loading="eager"
          priority
        />

        <div className="relative pt-8">
          {/* Mempelai Wanita */}
          <div className="relative mb-4">
            <Image
              src={"/assets/images/cindra/contents/mempelai-1.svg"}
              alt="mempelai-wanita"
              width={500}
              height={450}
              className="w-full h-auto"
            />

            <div className="absolute top-0 left-0 w-full h-full flex flex-col justify-start pt-12 px-8 space-y-4">
              <AnimatedContent duration={3} direction="horizontal" reverse>
                <div className="bg-white/70 backdrop-blur-sm rounded-lg px-4 py-2 shadow-md inline-block">
                  <h1 className="font-times text-lg sm:text-xl font-bold text-rose-800">
                    Mempelai Wanita
                  </h1>
                </div>
              </AnimatedContent>

              <AnimatedContent duration={3.5} direction="horizontal" reverse>
                <div className="bg-white/80 backdrop-blur-sm rounded-xl px-6 py-4 shadow-lg">
                  <div className="font-ghost font-medium text-gray-800">
                    <h1 className="text-5xl sm:text-6xl leading-tight text-rose-700">
                      Dian
                    </h1>
                    <h1 className="-mt-6 ml-6 text-4xl sm:text-5xl text-rose-600">
                      Septiorini
                    </h1>
                  </div>
                </div>
              </AnimatedContent>

              <AnimatedContent duration={4} direction="horizontal" reverse>
                <div className="bg-white/75 backdrop-blur-sm rounded-lg px-5 py-3 shadow-md max-w-xs">
                  <p className="font-singlet text-sm sm:text-base text-gray-700 leading-relaxed">
                    Putri ketiga dari
                    <br />
                    <span className="font-medium">Bapak Sudaryatno</span>
                    <br />&{" "}
                    <span className="font-medium">
                      Ibu Hj. Dayat Supriyanti
                    </span>
                  </p>
                </div>
              </AnimatedContent>
            </div>
          </div>

          {/* Separator "Dengan" dengan ornament */}
          <div className="relative py-8">
            <AnimatedContent duration={1.5} direction="vertical" distance={50}>
              <div className="flex justify-center items-center relative">
                {/* Decorative lines */}
                <div className="absolute w-full flex items-center justify-center">
                  <div className="h-px bg-gradient-to-r from-transparent via-rose-300 to-transparent w-3/4"></div>
                </div>

                {/* Main badge */}
                <div className="relative bg-gradient-to-r from-rose-100 to-pink-100 backdrop-blur-sm rounded-full px-8 py-4 shadow-xl border border-rose-200">
                  <h1 className="text-4xl sm:text-5xl font-medium font-britany text-rose-700 relative z-10">
                    Dengan
                  </h1>

                  {/* Decorative elements */}
                  <div className="absolute -top-2 -left-2 w-4 h-4 bg-rose-300 rounded-full opacity-60"></div>
                  <div className="absolute -bottom-2 -right-2 w-3 h-3 bg-pink-300 rounded-full opacity-60"></div>
                </div>
              </div>
            </AnimatedContent>
          </div>

          {/* Mempelai Pria */}
          <div className="relative">
            <Image
              src={"/assets/images/cindra/contents/mempelai-2.svg"}
              alt="mempelai-pria"
              width={500}
              height={450}
              className="w-full h-auto object-cover"
            />

            <div className="absolute bottom-0 right-0 w-full flex flex-col justify-end items-end pb-12 px-8 space-y-4">
              <AnimatedContent duration={1.5} direction="horizontal" reverse>
                <div className="bg-white/70 backdrop-blur-sm rounded-lg px-4 py-2 shadow-md">
                  <h1 className="font-times text-lg sm:text-xl font-bold text-blue-800">
                    Mempelai Pria
                  </h1>
                </div>
              </AnimatedContent>

              <AnimatedContent duration={2} direction="horizontal" reverse>
                <div className="bg-white/80 backdrop-blur-sm rounded-xl px-6 py-4 shadow-lg">
                  <div className="font-ghost font-medium text-gray-800 text-right">
                    <h1 className="text-5xl sm:text-6xl leading-tight text-blue-700">
                      Cindra
                    </h1>
                    <h1 className="-mt-6 -mr-6 text-4xl sm:text-5xl text-blue-600">
                      Mustika
                    </h1>
                  </div>
                </div>
              </AnimatedContent>

              <AnimatedContent duration={2.5} direction="horizontal" reverse>
                <div className="bg-white/75 backdrop-blur-sm rounded-lg px-5 py-3 shadow-md max-w-xs">
                  <p className="font-singlet text-sm sm:text-base text-gray-700 leading-relaxed text-right">
                    Putra ketiga dari
                    <br />
                    <span className="font-medium">Bapak Yudi Suryaman</span>
                    <br />&{" "}
                    <span className="font-medium">Ibu Enok Yulianti</span>
                  </p>
                </div>
              </AnimatedContent>
            </div>
          </div>
        </div>

        {/* Bottom decorative element */}
        <div className="absolute bottom-0 left-0 w-full h-20 bg-gradient-to-t from-white/80 to-transparent"></div>
      </section>
    </AnimatedContent>
  );
}
