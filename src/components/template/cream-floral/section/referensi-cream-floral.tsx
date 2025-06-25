import React from "react";
import Image from "next/image";

// ** UI
import ImageBackground from "@/components/ui/image-background";
import Text from "@/components/ui/text";

// ** Constans
import { COLORS_CREAM_FLORAL } from "@/constans/colors";
import { BASE_URL_CREAM_FLORAL } from "@/constans/base";

// ** Animation
import AnimatedZoom from "@/components/animation/animated-zoom";

export default function ReferensiCreamFloral() {
  return (
    <section className="relative">
      <AnimatedZoom type="zoomInRight" className="relative z-[999]">
        <Image
          src={`${BASE_URL_CREAM_FLORAL}/contents/flower-right.svg`}
          alt="flower"
          width={190}
          height={369}
          className="absolute -right-10 top-0  h-[369px]"
        />
      </AnimatedZoom>

      <ImageBackground url={`${BASE_URL_CREAM_FLORAL}/contents/bg-1.svg`} />

      <AnimatedZoom type="zoomInLeft" className="relative z-[999]">
        <Image
          src={`${BASE_URL_CREAM_FLORAL}/contents/flower-left.svg`}
          alt="flower"
          width={190}
          height={369}
          className="absolute -left-10 top-44  h-[369px]"
        />
      </AnimatedZoom>

      <div className="pt-16">
        <Image
          src={`${BASE_URL_CREAM_FLORAL}/contents/bg-invitation.svg`}
          alt="image"
          width={297}
          height={430}
          className="border border-gray-100 mx-auto rounded-[60px] h-[430px] object-cover object -center"
        />
      </div>

      <div className="text-center mt-8 space-y-4 pb-10">
        <AnimatedZoom type="zoomInUp">
          <Text
            font="royalexquisite"
            size={30}
            color={COLORS_CREAM_FLORAL.yellow}
          >
            Referensi Cinta
          </Text>
        </AnimatedZoom>

        <AnimatedZoom type="zoomInUp">
          <Text
            font="royalexquisite"
            size={22}
            color={COLORS_CREAM_FLORAL.black}
            className="px-16"
          >
            وَمِنْ اٰيٰتِهٖٓ اَنْ خَلَقَ لَكُمْ مِّنْ اَنْفُسِكُمْ اَزْوَاجًا
            لِّتَسْكُنُوْٓا اِلَيْهَا وَجَعَلَ بَيْنَكُمْ مَّوَدَّةً وَّرَحْمَةً
            ۗاِنَّ فِيْ ذٰلِكَ لَاٰيٰتٍ لِّقَوْمٍ يَّتَفَكَّرُوْنَ
          </Text>
        </AnimatedZoom>

        <AnimatedZoom type="zoomInUp">
          <Text
            className="px-5"
            font="minnion"
            size={15}
            color={COLORS_CREAM_FLORAL.black}
          >
            “Dan diantara tanda-tanda kekuasaanNya ialah Dia menciptakan untukmu
            isteri-isteri dari jenismu sendiri, supaya kamu cenderung dan merasa
            tenteram kepadanya, dan dijadikanNya diantaramu rasa kasih dan
            sayang. Sesungguhnya pada yang demikian itu benar-benar terdapat
            tanda-tanda bagi kaum yang berpikir.”
          </Text>
        </AnimatedZoom>
      </div>
    </section>
  );
}
