// ** Import UI
import Text from "@/components/ui/text";
import ImageBackground from "@/components/ui/image-background";

// ** Import Constans
import { BASE_URL_CREAM_FLORAL } from "@/constans/base";
import { COLORS_CREAM_FLORAL } from "@/constans/colors";
import AnimatedZoom from "@/components/animation/animated-zoom";

export default function InvitationCreamFloral() {
  return (
    <section
      className="relative h-screen flex flex-col items-center justify-center gap-36 xs:gap-72 
      px-5 text-center"
      style={{ color: COLORS_CREAM_FLORAL.white }}
    >
      <ImageBackground
        isDark
        opacity={0.7}
        url={`${BASE_URL_CREAM_FLORAL}/contents/bg-invitation.svg`}
      />

      <AnimatedZoom type="zoomIn" delay={1}>
        <div>
          <Text size={20} font="royalexquisite">
            Weeding Invitation
          </Text>

          <Text className="font-bold" size={35} font="newsreader">
            Nindya & Alvitto
          </Text>

          <Text font="newsreader" size={15}>
            20 07 2025
          </Text>
        </div>
      </AnimatedZoom>

      <div className="space-y-8">
        <div>
          <Text size={15} font="newsreader" color={COLORS_CREAM_FLORAL.gray}>
            Kepada YTH
          </Text>

          <Text size={20} className="font-bold" font="newsreader">
            Tim Klakklik
          </Text>
        </div>

        <button
          className="px-5 py-2 rounded-full text-[15px] font-newsreader "
          style={{
            backgroundColor: COLORS_CREAM_FLORAL.yellow,
            color: COLORS_CREAM_FLORAL.white,
          }}
        >
          Buka Undangan
        </button>
      </div>
    </section>
  );
}
