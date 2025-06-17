// ** Import React
import React from "react";

// ** Import Next
import Image from "next/image";

// ** Constants
import { BASE_URL_NIKAHFIX } from "@/constans/base";
import { COLORS_NIKAHFIX } from "@/constans/colors";

// ** Components
import FadeMotion from "@/components/animation/fade-motion";
import AnimatedMotion from "@/components/animation/animated-motion";

export default function InvitationNikahfix({
  data,
  name,
  openInvitation,
  handleOpenInvitation,
}: {
  data: string;
  name: string[];
  openInvitation: boolean;
  handleOpenInvitation: () => void;
}) {
  return (
    <section className="h-[100dvh] flex justify-center  gap-5 flex-col items-center">
      <FadeMotion duration={1}>
        <Image
          src={`${BASE_URL_NIKAHFIX}/logo/nikahfix.svg`}
          alt="logo"
          width={250}
          height={250}
          className="mx-auto"
          loading="eager"
          priority
        />
      </FadeMotion>

      <div className="space-y-8">
        <AnimatedMotion duration={1}>
          <div style={{ color: COLORS_NIKAHFIX.white }} className="space-y-4">
            <h1 className="font-nikahfix text-[16px] font-bold text-center">
              THE WEEDING OF
            </h1>

            <h1 className="font-nikahfix-2 text-[40px] font-bold text-center">
              {data}
            </h1>
          </div>
        </AnimatedMotion>

        <FadeMotion duration={1}>
          <div className="text-center space-y-10">
            <p
              className="text-[16px] font-nikahfix"
              style={{ color: COLORS_NIKAHFIX.white }}
            >
              {`Who's`} is watching?
            </p>

            <div className="space-y-5">
              <Image
                src={`${BASE_URL_NIKAHFIX}/contens/invitation.svg`}
                alt="user"
                width={112}
                height={112}
                className="mx-auto"
              />

              <h5 className="text-red-600 font-nikahfix font-semibold text-[18px]">
                {name.length === 0
                  ? "Tamu"
                  : name.map((item, index) => (
                      <span key={item}>
                        {item === "dan" ? " & " : item}
                        {index < name.length - 1 && item !== "dan" && " "}
                      </span>
                    ))}
              </h5>
            </div>
          </div>
        </FadeMotion>
      </div>

      {!openInvitation && (
        <FadeMotion duration={1} delay={1}>
          <button
            onClick={handleOpenInvitation}
            className="border px-6 py-2 text-[15px] font-nikahfix font-medium"
            style={{
              color: COLORS_NIKAHFIX.gray50,
              borderColor: COLORS_NIKAHFIX.gray50,
            }}
          >
            OPEN INVITATION
          </button>
        </FadeMotion>
      )}
    </section>
  );
}
