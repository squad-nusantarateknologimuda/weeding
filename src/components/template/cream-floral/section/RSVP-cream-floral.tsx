import Text from "@/components/ui/text";
import { COLORS_CREAM_FLORAL } from "@/constans/colors";
import React from "react";

export default function RSVPCreamFloral() {
  return (
    <section className="bg-gradient-to-b from-[#AF9E81] to-[#FFF7EA] ">
      <div className="py-8 px-5 space-y-10 text-center">
        <div className="space-y-8">
          <Text font="sfpro" size={20} color={COLORS_CREAM_FLORAL.white}>
            KIRIM UCAPAN
          </Text>

          <Text
            font="sfpro"
            className="max-w-xs mx-auto"
            size={15}
            color={COLORS_CREAM_FLORAL.white}
          >
            Tekan tombol di bawah ini untuk mengirim ucapan dan konfirmasi
            kehadiran
          </Text>

          <button className="bg-gradient-to-r from-[#C2A46E] to-[#BE9A59]  font-bold py-4 px-4 rounded-3xl w-full shadow-lg">
            <Text font="sfpro" size={15} color={COLORS_CREAM_FLORAL.white}>
              CONFIRMATION
            </Text>
          </button>
        </div>

        <div className="h-[482px] overflow-y-scroll space-y-5">
          <div className="p-5  bg-gray-200/50 rounded-[15px] text-left">
            <div className="space-y-1">
              <Text
                font="newsreader"
                size={20}
                color={COLORS_CREAM_FLORAL.black}
              >
                Alvitto Aprilian Gumay
              </Text>

              <div className="space-y-2">
                <Text
                  font="newsreader"
                  size={15}
                  color={COLORS_CREAM_FLORAL.black}
                >
                  May your marriage be filled with all the right ingredients: a
                  heap of love, a dash of humor, a touch or romance and a
                  spoonful of understanding. May your joy last forever.
                  Congratulation!🕊️
                </Text>

                <Text font="newsreader" size={15} color={"#494949"}>
                  16 May 2025, 18:00
                </Text>
              </div>
            </div>
          </div>

          <div className="p-5  bg-gray-200/50 rounded-[15px] text-left">
            <div className="space-y-1">
              <Text
                font="newsreader"
                size={20}
                color={COLORS_CREAM_FLORAL.black}
              >
                Alvitto Aprilian Gumay
              </Text>

              <div className="space-y-2">
                <Text
                  font="newsreader"
                  size={15}
                  color={COLORS_CREAM_FLORAL.black}
                >
                  May your marriage be filled with all the right ingredients: a
                  heap of love, a dash of humor, a touch or romance and a
                  spoonful of understanding. May your joy last forever.
                  Congratulation!🕊️
                </Text>

                <Text font="newsreader" size={15} color={"#494949"}>
                  16 May 2025, 18:00
                </Text>
              </div>
            </div>
          </div>

          <div className="p-5  bg-gray-200/50 rounded-[15px] text-left">
            <div className="space-y-1">
              <Text
                font="newsreader"
                size={20}
                color={COLORS_CREAM_FLORAL.black}
              >
                Alvitto Aprilian Gumay
              </Text>

              <div className="space-y-2">
                <Text
                  font="newsreader"
                  size={15}
                  color={COLORS_CREAM_FLORAL.black}
                >
                  May your marriage be filled with all the right ingredients: a
                  heap of love, a dash of humor, a touch or romance and a
                  spoonful of understanding. May your joy last forever.
                  Congratulation!🕊️
                </Text>

                <Text font="newsreader" size={15} color={"#494949"}>
                  16 May 2025, 18:00
                </Text>
              </div>
            </div>
          </div>

          <div className="p-5  bg-gray-200/50 rounded-[15px] text-left">
            <div className="space-y-1">
              <Text
                font="newsreader"
                size={20}
                color={COLORS_CREAM_FLORAL.black}
              >
                Alvitto Aprilian Gumay
              </Text>

              <div className="space-y-2">
                <Text
                  font="newsreader"
                  size={15}
                  color={COLORS_CREAM_FLORAL.black}
                >
                  May your marriage be filled with all the right ingredients: a
                  heap of love, a dash of humor, a touch or romance and a
                  spoonful of understanding. May your joy last forever.
                  Congratulation!🕊️
                </Text>

                <Text font="newsreader" size={15} color={"#494949"}>
                  16 May 2025, 18:00
                </Text>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
