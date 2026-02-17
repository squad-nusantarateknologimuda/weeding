// ** Import UI
import Text from "@/components/ui/text";
import ImageBackground from "@/components/ui/image-background";
import Image from "next/image";

// ** Import Constants
import { COLORS_ADAT_JAWA } from "@/constans/colors";

// ** Import Animation
import AnimatedZoom from "@/components/animation/animated-zoom";
import FadeMotion from "@/components/animation/fade-motion";

// ** Import Utils
import { formatName } from "@/lib/utils";

// ** Import Types
import { AdatJawaInvitationType } from "@/types/adat-jawa.type";

export default function InvitationAdatJawa({
  tamu,
  openInvitation,
  handleOpenInvitation,
  data,
  pengantin,
  tanggal_pernikahan,
}: {
  tamu: string[];
  openInvitation: boolean;
  handleOpenInvitation: () => void;
  data: AdatJawaInvitationType;
  pengantin: string;
  tanggal_pernikahan: string;
}) {
  return (
    <section
      className="relative h-screen flex flex-col items-center justify-center px-5 text-center"
      style={{ color: COLORS_ADAT_JAWA.white }}
    >
      {/* * Background pintu */}
      <ImageBackground isDark opacity={0.7} url={data.image} />

      <div className="relative z-10 flex flex-col items-center justify-center gap-8 w-full">
        {/* * Sign dengan dekorasi bunga di atas - hanya tampil jika belum openInvitation */}
        {!openInvitation && (
          <AnimatedZoom type="zoomInUp" delay={0.5}>
            <div
              className="relative px-8 py-6 rounded-lg border-4 shadow-2xl"
              style={{
                backgroundColor: COLORS_ADAT_JAWA.cream,
                borderColor: COLORS_ADAT_JAWA.brown,
              }}
            >
              {/* * Dekorasi bunga di atas sign */}
              <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 flex gap-2">
                <div className="w-8 h-8 rounded-full bg-pink-300"></div>
                <div className="w-8 h-8 rounded-full bg-pink-400"></div>
                <div className="w-8 h-8 rounded-full bg-pink-300"></div>
              </div>

              <div className="space-y-3">
                <Text
                  size={16}
                  font="javanese"
                  className="uppercase tracking-wider font-bold"
                  color={COLORS_ADAT_JAWA.black}
                >
                  THE WEDDING OF
                </Text>
                <Text
                  className="font-bold"
                  size={36}
                  font="javanese"
                  color={COLORS_ADAT_JAWA.black}
                >
                  {pengantin}
                </Text>

                {/* Dear tamu di dalam kotak mempelai, hanya jika !openInvitation */}
                <FadeMotion enableBlur delay={1}>
                  <div className="space-y-1 pt-4">
                    <Text
                      size={16}
                      font="javanese"
                      color={COLORS_ADAT_JAWA.black}
                      className="font-semibold"
                    >
                      Dear
                    </Text>
                    <Text
                      size={22}
                      className="font-bold"
                      font="javanese"
                      color={COLORS_ADAT_JAWA.black}
                    >
                      {formatName(tamu)}
                    </Text>
                  </div>
                </FadeMotion>
              </div>
            </div>
          </AnimatedZoom>
        )}

        {/* Guest name dipindahkan ke dalam kotak mempelai dan tidak ditampilkan lagi di sini */}

        {/* * Start button */}
        {!openInvitation && (
          <AnimatedZoom type="zoomIn" delay={1.5}>
            <button
              onClick={handleOpenInvitation}
              className="px-10 py-4 rounded-lg text-[20px] font-bold font-javanese shadow-xl transition-all hover:scale-105 active:scale-95"
              style={{
                backgroundColor: COLORS_ADAT_JAWA.orange,
                color: COLORS_ADAT_JAWA.white,
                boxShadow: "0 4px 15px rgba(255, 140, 66, 0.4)",
              }}
            >
              START
            </button>
          </AnimatedZoom>
        )}
      </div>
    </section>
  );
}
