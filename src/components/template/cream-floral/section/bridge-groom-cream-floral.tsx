import React from "react";
import Image from "next/image";
import Text from "@/components/ui/text";
import { COLORS_CREAM_FLORAL } from "@/constans/colors";
import { BASE_URL_CREAM_FLORAL } from "@/constans/base";
import ImageBackgroundInner from "@/components/ui/image-background-inner";

export default function BridgeGroomCreamFloral() {
  return (
    <section className="relative bg-gradient-to-b from-[#FFF7EA] to-[#AF9E81]">
      <div className="py-10">
        <ImageBackgroundInner
          url="/assets/images/cream-floral/contents/bridge-bg.svg"
          className="text-center py-10"
        >
          <Text
            font="royalexquisite"
            color={COLORS_CREAM_FLORAL.white}
            size={30}
          >
            Bridge & Groom
          </Text>

          <div className="mt-8 space-y-6">
            <div className="space-y-4">
              <Image
                src={`${BASE_URL_CREAM_FLORAL}/contents/bridge.svg`}
                alt="Bridge & Groom"
                width={150}
                height={150}
                className="mx-auto rounded-full"
              />

              <Text
                font="royalexquisite"
                color={COLORS_CREAM_FLORAL.yellow}
                size={25}
              >
                Nindya Putri
              </Text>

              <div className="space-y-2">
                <Text
                  font="minnion"
                  color={COLORS_CREAM_FLORAL.white}
                  size={15}
                  className="px-20"
                >
                  Anak keempat dari <br /> Bapak Ahyat mullama <br /> & Ibu Cici
                  Shartani
                </Text>

                <button
                  className="px-2  rounded-full text-[15px] font-newsreader "
                  style={{
                    backgroundColor: COLORS_CREAM_FLORAL.yellow,
                    color: COLORS_CREAM_FLORAL.white,
                  }}
                >
                  Instagram
                </button>
              </div>
            </div>

            <Image
              src={`${BASE_URL_CREAM_FLORAL}/contents/and_bridge.svg`}
              alt="Bridge & Groom"
              width={53}
              height={53}
              className="mx-auto"
            />

            <div className="space-y-4">
              <Image
                src={`${BASE_URL_CREAM_FLORAL}/contents/bridge.svg`}
                alt="Bridge & Groom"
                width={150}
                height={150}
                className="mx-auto rounded-full"
              />

              <Text
                font="royalexquisite"
                color={COLORS_CREAM_FLORAL.yellow}
                size={25}
              >
                Alvitto Gumay
              </Text>

              <div className="space-y-2">
                <Text
                  font="minnion"
                  color={COLORS_CREAM_FLORAL.white}
                  size={15}
                  className="px-20"
                >
                  Anak keempat dari <br /> Bapak Ahyat mullama <br /> & Ibu Cici
                  Shartani
                </Text>

                <button
                  className="px-2  rounded-full text-[15px] font-newsreader "
                  style={{
                    backgroundColor: COLORS_CREAM_FLORAL.yellow,
                    color: COLORS_CREAM_FLORAL.white,
                  }}
                >
                  Instagram
                </button>
              </div>
            </div>
          </div>
        </ImageBackgroundInner>
      </div>
    </section>
  );
}
