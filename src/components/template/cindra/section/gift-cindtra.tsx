import AnimatedContent from "@/components/animation/animated-content";
import Image from "next/image";
import React from "react";
import FormSrvp from "./form-srvp";

export default function GiftCindra({ name }: { name: string[] }) {
  const [isCopied, setIsCopied] = React.useState(false);

  const copyToClipboard = () => {
    const rekening = "1230 0103 9793 5";
    navigator.clipboard.writeText(rekening);
    setIsCopied(true);
  };

  return (
    <AnimatedContent duration={1.5} direction="vertical" distance={100}>
      <section className="relative">
        <div className="py-10 px-5 xs:px-12">
          <div>
            <AnimatedContent duration={2} direction="vertical" distance={100}>
              <h1 className="font-britany text-[30px] text-center">
                Hadiah Penikahan
              </h1>
            </AnimatedContent>

            <AnimatedContent duration={2.5} direction="vertical" distance={100}>
              <p className="text-[15px] font-minnion mt-5 font-medium text-center">
                Doa Restu Anda merupakan karunia yang sangat berarti bagi kami.
                Dan jika memberi adalah ungkapan tanda kasih Anda, Anda dapat
                memberi kado secara cashless dengan mengirim amplop digital
                secara transfer pada akun di bawah ini :
              </p>
            </AnimatedContent>

            <AnimatedContent duration={1.5} direction="vertical" distance={100}>
              <div className="mt-5 bg-[url('/assets/images/cindra/contents/card-bg.svg')] bg-cover bg-center bg-no-repeat w-full h-[184px] rounded-3xl p-5 flex flex-col justify-between">
                <div className="flex justify-between items-end">
                  <Image
                    src={"/assets/images/cindra/icons/mandiri.svg"}
                    alt="mandiri"
                    width={100}
                    height={41}
                    loading="eager"
                    priority
                  />
                </div>

                <div>
                  <h1 className="font-bebas-neue text-[20px]">
                    1230 0103 9793 5
                  </h1>

                  <button
                    onClick={copyToClipboard}
                    className="bg-white rounded-full  px-2 py-0. text-gray-500 text-[14px] font-bebas-neue font-medium"
                  >
                    {isCopied ? "REKENING TELAH DISALIN" : "SALIN REKENING"}
                  </button>
                </div>

                <div className="flex justify-between font-abe">
                  <h1 className="text-[15px]">an Cindra Mustika</h1>

                  <h1 className="text-[15px]">21/06</h1>
                </div>
              </div>
            </AnimatedContent>
          </div>

          <FormSrvp name={name} />

          <div className="text-center mt-24 space-y-3">
            <p className="font-newsreader text-[15px] font-bold">
              Kami yang berbahagia
            </p>

            <h1 className="font-blacksword text-[35px] text-white drop-shadow-lg">
              Dian <span className="font-paradise ml-2">&</span> Cindra
            </h1>

            <Image
              src={"/assets/images/cindra/contents/wedesign.png"}
              className="mx-auto"
              alt="logo"
              width={100}
              height={100}
              loading="eager"
              priority
            />
          </div>
        </div>
      </section>
    </AnimatedContent>
  );
}
