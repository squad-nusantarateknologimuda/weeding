import AnimatedContent from "@/components/animation/animated-content";
import Image from "next/image";
import React from "react";

export default function GiftCindra() {
  const [isCopied, setIsCopied] = React.useState(false);

  const copyToClipboard = () => {
    const rekening = "1230 0103 9793 5";
    navigator.clipboard.writeText(rekening);
    setIsCopied(true);
  };

  return (
    <AnimatedContent duration={1.5} direction="vertical" distance={100}>
      <section className="relative">
        <Image
          src={"/assets/images/cindra/contents/vector-cerita.svg"}
          alt="cindra-logo"
          width={500}
          height={500}
          className="absolute -top-6.5 left-1/2 transform -translate-x-1/2 w-full z-10"
        />

        <div className="py-16 px-5 xs:px-10">
          <div>
            <AnimatedContent duration={2} direction="vertical" distance={100}>
              <h1 className="font-britany text-[30px] text-center">
                Hadiah Penikahan
              </h1>
            </AnimatedContent>

            <AnimatedContent duration={2.5} direction="vertical" distance={100}>
              <p className="text-[15px] font-minnion mt-5 font-medium text-center">
                Doa restu dan kehadiran anda di acara pernikahan kami sudah
                cukup bagi kami. Namun jika anda ingin memberikan kado kami
                menyediakan Amplop Digital agar lebih memudahkan anda. Terima
                kasih.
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

          <div className="mt-14">
            <AnimatedContent duration={1.5} direction="vertical" distance={100}>
              <h1 className="font-britany text-[30px] text-center">
                Harapan Penikahan
              </h1>
            </AnimatedContent>

            <form className="mt-10 space-y-5">
              <AnimatedContent
                duration={1.5}
                direction="vertical"
                distance={100}
              >
                <input
                  type="text"
                  id="nama"
                  placeholder="Nama"
                  className="bg-white/60 rounded-lg px-3 py-3 w-full font-wallyoz text-[15px]"
                />
              </AnimatedContent>

              <AnimatedContent duration={2} direction="vertical" distance={100}>
                <textarea
                  placeholder="Sampaikan doa mu"
                  rows={4}
                  className="bg-white/60 rounded-lg px-3 py-3 w-full font-wallyoz text-[15px]"
                />
              </AnimatedContent>

              <AnimatedContent
                duration={2.5}
                direction="vertical"
                distance={100}
              >
                <button className="font-wallyoz text-[15px] font-medium border border-black px-6 py-1 rounded-xl">
                  Send
                </button>
              </AnimatedContent>
            </form>

            <AnimatedContent duration={1.5} direction="vertical" distance={100}>
              <div className="mt-6 max-h-80 overflow-y-auto space-y-4">
                <div className="bg-white/60 rounded-md p-5 space-y-2 font-newsreader">
                  <h1 className="text-[20px]  font-semibold">Katsudoto</h1>

                  <p className="text-[15px]">16 May 2025, 18:00</p>

                  <p className="text-[15px]">
                    May your marriage be filled with all the right ingredients:
                    a heap of love, a dash of humor, a touch or romance and a
                    spoonful of understanding. May your joy last forever.
                    Congratulation!🕊️
                  </p>
                </div>

                <div className="bg-white/60 rounded-md p-5 space-y-2 font-newsreader">
                  <h1 className="text-[20px]  font-semibold">Katsudoto</h1>

                  <p className="text-[15px]">16 May 2025, 18:00</p>

                  <p className="text-[15px]">
                    May your marriage be filled with all the right ingredients:
                    a heap of love, a dash of humor, a touch or romance and a
                    spoonful of understanding. May your joy last forever.
                    Congratulation!🕊️
                  </p>
                </div>

                <div className="bg-white/60 rounded-md p-5 space-y-2 font-newsreader">
                  <h1 className="text-[20px]  font-semibold">Katsudoto</h1>

                  <p className="text-[15px]">16 May 2025, 18:00</p>

                  <p className="text-[15px]">
                    May your marriage be filled with all the right ingredients:
                    a heap of love, a dash of humor, a touch or romance and a
                    spoonful of understanding. May your joy last forever.
                    Congratulation!🕊️
                  </p>
                </div>

                <div className="bg-white/60 rounded-md p-5 space-y-2 font-newsreader">
                  <h1 className="text-[20px]  font-semibold">Katsudoto</h1>

                  <p className="text-[15px]">16 May 2025, 18:00</p>

                  <p className="text-[15px]">
                    May your marriage be filled with all the right ingredients:
                    a heap of love, a dash of humor, a touch or romance and a
                    spoonful of understanding. May your joy last forever.
                    Congratulation!🕊️
                  </p>
                </div>

                <div className="bg-white/60 rounded-md p-5 space-y-2 font-newsreader">
                  <h1 className="text-[20px]  font-semibold">Katsudoto</h1>

                  <p className="text-[15px]">16 May 2025, 18:00</p>

                  <p className="text-[15px]">
                    May your marriage be filled with all the right ingredients:
                    a heap of love, a dash of humor, a touch or romance and a
                    spoonful of understanding. May your joy last forever.
                    Congratulation!🕊️
                  </p>
                </div>

                <div className="bg-white/60 rounded-md p-5 space-y-2 font-newsreader">
                  <h1 className="text-[20px]  font-semibold">Katsudoto</h1>

                  <p className="text-[15px]">16 May 2025, 18:00</p>

                  <p className="text-[15px]">
                    May your marriage be filled with all the right ingredients:
                    a heap of love, a dash of humor, a touch or romance and a
                    spoonful of understanding. May your joy last forever.
                    Congratulation!🕊️
                  </p>
                </div>
              </div>
            </AnimatedContent>
          </div>

          <div className="text-center mt-24 space-y-3">
            <p className="font-newsreader text-[15px] font-bold">
              Kami yang berbahagia
            </p>

            <h1 className="font-blacksword text-[30px] text-white drop-shadow-lg">
              Dian & Cindra
            </h1>
          </div>
        </div>
      </section>
    </AnimatedContent>
  );
}
