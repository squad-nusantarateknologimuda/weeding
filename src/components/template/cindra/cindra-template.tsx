"use client";

import Image from "next/image";
import React from "react";
import { scroller } from "react-scroll";

export default function Cindra() {
  const [openInvitation, setOpenInvitation] = React.useState(false);
  const [isPlaying, setIsPlaying] = React.useState(false);
  const audioRef = React.useRef<HTMLAudioElement>(null);

  const handleOpenInvitation = () => {
    setOpenInvitation(true);

    scroller.scrollTo("nav", {
      duration: 800,
      delay: 0,
      smooth: true,
      offset: 80,
    });
  };

  const toggleMusic = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  React.useEffect(() => {
    if (openInvitation) {
      // Auto play music when invitation is opened
      if (audioRef.current) {
        audioRef.current
          .play()
          .then(() => {
            setIsPlaying(true);
          })
          .catch((error) => {
            console.log("Auto-play was prevented:", error);
          });
      }

      setTimeout(() => {
        scroller.scrollTo("nav", {
          duration: 800,
          delay: 0,
          smooth: "easeInOutQuart",
          offset: 120,
        });
      }, 100);
    }
  }, [openInvitation]);

  return (
    <main className="relative">
      {/* Audio element */}
      <audio
        ref={audioRef}
        src="/assets/music/cindra/sheila.mp3"
        loop
        preload="auto"
      />

      {/* Floating music control */}
      {openInvitation && (
        <div className="fixed bottom-4 right-4 z-50">
          <button
            onClick={toggleMusic}
            className="bg-black/70 text-white p-3 rounded-full shadow-lg hover:bg-black/80 transition-all duration-300"
          >
            {isPlaying ? (
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M10 9v6m4-6v6"
                />
              </svg>
            ) : (
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M14.828 14.828a4 4 0 01-5.656 0M9 10h1.586a1 1 0 01.707.293l2.414 2.414a1 1 0 00.707.293H15a2 2 0 012 2v0a2 2 0 01-2 2h-1.586a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 0010 14H9a2 2 0 01-2-2v0a2 2 0 012-2z"
                />
              </svg>
            )}
          </button>
        </div>
      )}
      {/* Fixed Parallax Background */}
      <div
        className="fixed inset-0 w-full h-full bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: "url('/assets/images/cindra/contents/hero.png')",
          zIndex: -1,
        }}
      />

      <main
        className={`max-w-lg mx-auto relative z-10 ${
          !openInvitation ? "overflow-hidden h-screen" : ""
        }`}
      >
        {/* Hero */}
        <section className="h-[100dvh]  relative px-5 xs:px-12 text-black overflow-hidden">
          <div className="w-[2px] h-[20%] bg-black"></div>

          <div className="pt-3 pb-3 space-y-5 -ml-3">
            <Image
              src={"/assets/images/cindra/icons/cincin.svg"}
              alt="cincin"
              width={29}
              height={29}
            />

            <div>
              <h1 className="font-newsreader text-[18px] xs:text-[20px] font-semibold">
                Undangan Pernikahan
              </h1>

              <h1 className="font-blacksword text-[26px] xs:text-[30px] font-medium">
                Dian & Cindra
              </h1>
            </div>
          </div>

          <div className="w-[2px] h-[70%]  bg-black"></div>

          <div className="absolute bottom-10 xs:bottom-24 left-1/2 transform -translate-x-1/2 w-full max-w-[250px] px-4 space-y-6 sm:space-y-10">
            <div className="relative text-center bg-black/30 py-3 px-6 sm:px-8 shadow-lg text-white font-semibold text-[14px] sm:text-[15px] font-royalexquisite drop-shadow-lg">
              <div className="space-y-3 sm:space-y-4 text-[15px] xs:text-[17px]">
                <h1 className="drop-shadow-md leading-tight ">
                  Kepada YTH <br />
                  Bapak/Ibu/Saudara/i
                </h1>

                <h1 className="drop-shadow-md">Alvitto & Nindya</h1>
              </div>

              <Image
                src={"/assets/images/cindra/icons/poligon-right-banner.svg"}
                alt="poligon-right-banner"
                width={16}
                height={26}
                className="absolute -right-[2px] sm:-right-[2.5px] -top-[1px] drop-shadow-sm"
              />

              <Image
                src={"/assets/images/cindra/icons/poligon-left-banner.svg"}
                alt="poligon-right-banner"
                width={16}
                height={26}
                className="absolute -left-[3px] sm:-left-[3.5px] -bottom-[3px] sm:-bottom-[4px] drop-shadow-sm"
              />
            </div>

            {!openInvitation && (
              <button
                onClick={handleOpenInvitation}
                className="rounded-full w-full px-4 py-2 flex justify-center bg-black/30 text-center text-white font-medium text-[14px] sm:text-[17px] shadow-lg drop-shadow-lg cursor-pointer hover:bg-black/40 transition-colors"
              >
                <h1>BUKA UNDANGAN</h1>
              </button>
            )}
          </div>
        </section>

        {openInvitation && (
          <>
            <div id="nav">
              <Image
                src={"/assets/images/cindra/contents/splash-image-1.svg"}
                alt="iamge"
                width={500}
                height={500}
                className="rounded-none w-full"
              />
            </div>

            {/* Countdown */}
            <section className="z-0 relative  text-black overflow-hidden -mt-10">
              <div className="mt-10 space-y-8 pb-10">
                <div className="space-y-7 px-12">
                  <div className="flex justify-between items-center">
                    <div className="font-royalexquisite">
                      <div>
                        <h1
                          className="text-[30px] font-bold text-white tracking-widest"
                          style={{
                            textShadow:
                              "2px 2px 4px rgba(0,0,0,0.8), 4px 4px 8px rgba(0,0,0,0.6)",
                          }}
                        >
                          14
                        </h1>
                        <p
                          className="text-white"
                          style={{
                            textShadow:
                              "1px 1px 2px rgba(0,0,0,0.5), 2px 2px 4px rgba(0,0,0,0.3)",
                          }}
                        >
                          Hari
                        </p>
                      </div>
                    </div>

                    <div className="font-royalexquisite">
                      <div>
                        <h1
                          className="text-[30px] font-bold text-white tracking-widest"
                          style={{
                            textShadow:
                              "2px 2px 4px rgba(0,0,0,0.8), 4px 4px 8px rgba(0,0,0,0.6)",
                          }}
                        >
                          03
                        </h1>
                        <p
                          className="text-white"
                          style={{
                            textShadow:
                              "1px 1px 2px rgba(0,0,0,0.5), 2px 2px 4px rgba(0,0,0,0.3)",
                          }}
                        >
                          Jam
                        </p>
                      </div>
                    </div>

                    <div className="font-royalexquisite">
                      <div>
                        <h1
                          className="text-[30px] font-bold text-white tracking-widest"
                          style={{
                            textShadow:
                              "2px 2px 4px rgba(0,0,0,0.8), 4px 4px 8px rgba(0,0,0,0.6)",
                          }}
                        >
                          40
                        </h1>
                        <p
                          className="text-white"
                          style={{
                            textShadow:
                              "1px 1px 2px rgba(0,0,0,0.5), 2px 2px 4px rgba(0,0,0,0.3)",
                          }}
                        >
                          Menit
                        </p>
                      </div>
                    </div>

                    <div className="font-royalexquisite">
                      <div>
                        <h1
                          className="text-[30px] font-bold text-white tracking-widest"
                          style={{
                            textShadow:
                              "2px 2px 4px rgba(0,0,0,0.8), 4px 4px 8px rgba(0,0,0,0.6)",
                          }}
                        >
                          12
                        </h1>
                        <p
                          className="text-white"
                          style={{
                            textShadow:
                              "1px 1px 2px rgba(0,0,0,0.5), 2px 2px 4px rgba(0,0,0,0.3)",
                          }}
                        >
                          Detik
                        </p>
                      </div>
                    </div>
                  </div>

                  <h1 className="underline underline-offset-2 text-center text-[20px] font-javanese">
                    Jadikan Pengingat
                  </h1>
                </div>

                <div>
                  <div className="flex items-center justify-center gap-1">
                    <div className="flex-1 h-[1.5px] bg-black rounded-r-3xl"></div>

                    <h1 className="text-[30px] font-photograph text-center whitespace-nowrap">
                      Menuju Hari Bahagia
                    </h1>

                    <div className="flex-1 h-[1.5px] rounded-l-3xl bg-black"></div>
                  </div>

                  <div className="px-8 mt-6">
                    <p className="font-blacksword text-[30px] text-center">
                      وَمِنْ اٰيٰتِهٖٓ اَنْ خَلَقَ لَكُمْ مِّنْ اَنْفُسِكُمْ
                      اَزْوَاجًا لِّتَسْكُنُوْٓا اِلَيْهَا وَجَعَلَ بَيْنَكُمْ
                      مَّوَدَّةً وَّرَحْمَةًۗ اِنَّ فِيْ ذٰلِكَ لَاٰيٰتٍ
                      لِّقَوْمٍ يَّتَفَكَّرُوْنَ
                    </p>

                    <p className="font-sans-pro text-[15px] mt-6 font-medium">
                      Di antara tanda-tanda (kebesaran)-Nya ialah bahwa Dia
                      menciptakan pasangan-pasangan untukmu dari (jenis) dirimu
                      sendiri agar kamu merasa tenteram kepadanya. Dia
                      menjadikan di antaramu rasa cinta dan kasih sayang.
                      Sesungguhnya pada yang demikian itu benar-benar terdapat
                      tanda-tanda (kebesaran Allah) bagi kaum yang berpikir.{" "}
                      <br />
                      <span className="font-bold">QS. Ar-Rum: 21</span>
                    </p>

                    <div className="mt-6 space-y-5">
                      <p className="font-blacksword font-semibold text-center  text-[30px]">
                        ﷽
                      </p>

                      <p className="text-[12px] text-center font-semibold">
                        {" "}
                        Assalamu&apos;alaikum Warahmatullahi Wabarokatuh.
                      </p>

                      <p className="font-sans-pro text-[12px] font-semibold text-center">
                        Maha Suci Allah Yang telah menciptakan makhluk-Nya
                        berpasang-pasangan. Dengan memohon Ridho dAN Rahmat
                        Allah S W T. kami bermaksud mengundang
                        Bapak/Ibu/Saudara/i pada pernikahan kami.{" "}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* Bride and Groom */}
            <section className="relative bg-white">
              <Image
                src={"/assets/images/cindra/contents/vector-countdown.svg"}
                alt="cindra-logo"
                width={500}
                height={500}
                className="absolute -top-6 xs:-top-8 left-0 w-full z-50"
              />

              <div className="relative">
                <div className=" bg-[url('/assets/images/cindra/contents/mempelai-1.svg')] h-[375px] w-full bg-cover bg-center bg-no-repeat">
                  <div className="py-7 px-5 relative">
                    <h1
                      className="font-times text-[15px] font-semibold"
                      style={{
                        textShadow:
                          "1px 1px 2px rgba(255,255,255,0.5), 2px 2px 4px rgba(255,255,255,0.3)",
                      }}
                    >
                      Mempelai Wanita
                    </h1>

                    <div className="font-ghost font-medium text-[50px]">
                      <h1>Dian</h1>

                      <h1 className="-mt-12 ml-4">Septiorin</h1>
                    </div>

                    <p
                      className="font-singlet text-[15px] "
                      style={{
                        textShadow:
                          "1px 1px 2px rgba(255,255,255,0.5), 2px 2px 4px rgba(255,255,255,0.3)",
                      }}
                    >
                      Putri ketiga dari <br />
                      Bapak Sudaryatno <br /> & Ibu Hj. Dayat Supriyanti
                    </p>

                    {/* <Image
                  src={"/assets/images/cindra/icons/poligon-mempelai-1.svg"}
                  alt="poligon-mempelai-1"
                  width={35}
                  height={38}
                  className="absolute top-56 left-40 z-50"
                /> */}
                  </div>
                </div>

                <h1 className="text-[40px] font-medium font-britany absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                  Dengan
                </h1>

                <div className=" bg-[url('/assets/images/cindra/contents/mempelai-2.svg')] h-[375px] flex flex-col justify-end w-full bg-cover bg-center bg-no-repeat">
                  <div className="py-7 px-5">
                    <h1
                      className="font-times text-[15px] font-semibold"
                      style={{
                        textShadow:
                          "1px 1px 2px rgba(255,255,255,0.5), 2px 2px 4px rgba(255,255,255,0.3)",
                      }}
                    >
                      Mempelai Pria
                    </h1>

                    <div className="font-ghost text-[50px] font-medium">
                      <h1>Cindra</h1>

                      <h1 className="-mt-12 ml-4">Mustika</h1>
                    </div>

                    <p
                      className="font-singlet text-[15px] text-black"
                      style={{
                        textShadow:
                          "1px 1px 2px rgba(255,255,255,0.5), 2px 2px 4px rgba(255,255,255,0.3)",
                      }}
                    >
                      Putri ketiga dari <br /> Bapak Yudi Suryaman <br /> & Ibu
                      Enik Yulianti
                    </p>
                  </div>
                </div>
              </div>
            </section>

            {/* Timeline */}
            <section className="relative">
              <Image
                src={"/assets/images/cindra/contents/vector-timeline.svg"}
                alt="cindra-logo"
                width={500}
                height={500}
                className="absolute -top-5 xs:-top-6.5 left-0 w-full z-50"
              />

              <div className="py-9 px-5">
                <div className="relative">
                  <p className="font-ghost text-[50px] text-white font-medium absolute -top-9 left-1/2 transform -translate-x-1/2">
                    Acara
                  </p>

                  <h1 className="font-wallyoz text-[30px] font-semibold text-center">
                    PERNIKAHAN
                  </h1>
                </div>

                <p className="font-libre text-[15px] text-center">
                  Insyaallah Akan Diselenggarakan Pada:
                </p>

                <div className="grid grid-cols-3 gap-5 mt-6">
                  <div className="text-center relative">
                    <div className="flex flex-col justify-between">
                      <h1 className="font-wallyoz text-[20px] font-semibold leading-tight">
                        Akad Nikah <br /> Pukul
                      </h1>

                      <p
                        className="font-bebas-neue text-[20px] font-semibold text-white leading-tight"
                        style={{
                          textShadow:
                            "1px 1px 2px rgba(0,0,0,0.3), 2px 2px 3px rgba(0,0,0,0.2)",
                        }}
                      >
                        08.00-09.00
                      </p>

                      <h1 className="font-bebas-neue text-[20px] font-semibold leading-tight tracking-widest">
                        WIB
                      </h1>
                    </div>
                  </div>

                  <div className="text-center relative">
                    <div className="flex flex-col justify-between h-full">
                      <h1 className="font-wallyoz text-[20px] font-semibold leading-tight">
                        SABTU
                      </h1>

                      <p
                        className="font-bebas-neue text-[40px] font-semibold text-white leading-tight"
                        style={{
                          textShadow:
                            "1px 1px 2px rgba(0,0,0,0.3), 2px 2px 3px rgba(0,0,0,0.2)",
                        }}
                      >
                        21
                      </p>

                      <h1 className="font-bebas-neue text-[20px] font-semibold leading-none tracking-widest">
                        JUNI 2025
                      </h1>
                    </div>
                    <Image
                      src={"/assets/images/cindra/icons/line.svg"}
                      alt="line"
                      width={2}
                      height={73}
                      className="absolute left-0 top-0 h-full w-[2px"
                    />
                    <Image
                      src={"/assets/images/cindra/icons/line.svg"}
                      alt="line"
                      width={2}
                      height={73}
                      className="absolute right-0 top-0 h-full w-[2px"
                    />
                  </div>

                  <div className="text-center">
                    <div className="flex flex-col justify-between h-full">
                      <h1 className="font-wallyoz text-[20px] font-semibold leading-tight">
                        Resepsi <br /> Pukul
                      </h1>

                      <p
                        className="font-bebas-neue text-[20px] font-semibold text-white leading-tight"
                        style={{
                          textShadow:
                            "1px 1px 2px rgba(0,0,0,0.3), 2px 2px 3px rgba(0,0,0,0.2)",
                        }}
                      >
                        08.00-09.00
                      </p>

                      <h1 className="font-bebas-neue text-[20px] font-semibold leading-none tracking-widest">
                        WIB
                      </h1>
                    </div>
                  </div>
                </div>

                <div className="mt-10">
                  {/* date */}
                  <div>
                    <h1 className="font-wallyoz text-[30px] font-semibold text-center">
                      LOKASI
                    </h1>

                    <p className="font-wallyoz text-[20px] font-medium text-center">
                      Gelanggang Remaja Pulogadung
                    </p>

                    <p className="font-schib text-[15px] text-center mt-3">
                      Jl. Raya Kedungjaya No.1, Kedungjaya, Kec. Kedungjaya,
                      Kabupaten Kudus, Jawa Tengah 59353
                    </p>
                  </div>

                  {/* maps */}
                  <div className="mt-10">
                    <div className="bg-[#7E7E7E] w-[50%] mx-auto py-2 rounded-full font-bebas-neue text-[20px] text-white text-center ">
                      PETUNJUK LOKASI
                    </div>

                    <div className="mt-5">
                      <iframe
                        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3966.521260322283!2d106.8341861!3d-6.1944901!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e69f5390917b759%3A0x6b45e67356080477!2sGelanggang%20Remaja%20Pulogadung!5e0!3m2!1sen!2sid!4v1635724000000!5m2!1sen!2sid"
                        width="100%"
                        height="250"
                        style={{ border: 1 }}
                        allowFullScreen
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                        className="rounded-lg"
                      ></iframe>
                    </div>
                  </div>

                  {/* Gallery */}

                  <div className="mt-10">
                    <h1 className="text-[30px] font-britany text-center">
                      Gallery Foto
                    </h1>

                    <p className="mt-5 text-[15px] font-minnion font-medium text-justify">
                      <span className="font-bold text-[17px] ml-10">H</span>
                      adirmu adalah jawaban atas doa yang selalu ku langitkan.
                      Episode Kehidupan yang ku tunggu dan ku serahkan
                      sekenarionya kepada sang maha membolak balikkan hati
                      manusia. Tuhan menghadirkan kamu, lebih dari apa yang ku
                      semogakan. Ya Rabbi, izinkanlah kami menjadi hamba yang
                      dapat mengisi menara-menara langit-Mu yang engkau janjikan
                      akan terisi dengan mereka yang mencintai karena-Mu
                    </p>

                    {/* Main Scrollable Gallery */}
                    <div className="mt-4 overflow-x-auto scrollbar-hide">
                      <div className="flex space-x-4 w-max">
                        {images.map((image, index) => (
                          <div
                            key={index}
                            className={`flex-shrink-0 group cursor-pointer 
                  w-[116] h-[150px]`}
                          >
                            <div className="relative w-full h-full overflow-hidden rounded-xl sm:rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 group-hover:scale-105">
                              <Image
                                src={image.src}
                                width={500}
                                height={500}
                                alt={image.alt}
                                className="w-full h-full object-cover"
                              />
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* Cerita Kita */}
            <section className="relative">
              <Image
                src={"/assets/images/cindra/contents/vector-gallery.svg"}
                alt="cindra-logo"
                width={500}
                height={500}
                className="absolute -top-6.5 left-1/2 transform -translate-x-1/2 w-full z-10"
              />

              <div className="py-16 px-5">
                <h1 className="text-[30px] font-britany text-center">
                  Cerita Kita
                </h1>

                <div className="mt-8 space-y-5">
                  <div className="flex gap-4 items-start">
                    <div className="flex-shrink-0 w-28">
                      <Image
                        src={"/assets/images/cindra/contents/cerita-1.svg"}
                        alt="cerita"
                        width={200}
                        height={200}
                        className="w-full h-auto object-cover rounded-lg"
                      />
                    </div>

                    <div className="flex-1">
                      <p className="text-[12px] font-minnion text-justify">
                        Dian Septiorini & Cindra Mustika, dipertemukan dalam
                        satu wadah organisasi yang sama Karang Taruna tempat di
                        mana kebersamaan, kerja sama, dan semangat membangun
                        lingkungan menjadi bagian dari keseharian. Dari
                        ruang-ruang diskusi, kegiatan sosial, dan kerja sama
                        organisasi, keduanya mulai saling mengenal. Kebersamaan
                        itu tumbuh menjadi kedekatan
                        <span className="font-bold"> sejak Maret 2019</span>.
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-4 items-start">
                    <div className="flex-shrink-0 w-28">
                      <Image
                        src={"/assets/images/cindra/contents/cerita-1.svg"}
                        alt="cerita"
                        width={200}
                        height={200}
                        className="w-full h-auto object-cover rounded-lg"
                      />
                    </div>

                    <div className="flex-1">
                      <p className="text-[12px] font-minnion text-justify">
                        Dian Septiorini & Cindra Mustika, dipertemukan dalam
                        satu wadah organisasi yang sama Karang Taruna tempat di
                        mana kebersamaan, kerja sama, dan semangat membangun
                        lingkungan menjadi bagian dari keseharian. Dari
                        ruang-ruang diskusi, kegiatan sosial, dan kerja sama
                        organisasi, keduanya mulai saling mengenal. Kebersamaan
                        itu tumbuh menjadi kedekatan
                        <span className="font-bold"> sejak Maret 2019</span>.
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-4 items-start">
                    <div className="flex-shrink-0 w-28">
                      <Image
                        src={"/assets/images/cindra/contents/cerita-2.svg"}
                        alt="cerita"
                        width={200}
                        height={200}
                        className="w-full h-auto object-cover rounded-lg"
                      />
                    </div>

                    <div className="flex-1 space-y-4">
                      <p className="text-[12px] font-minnion">
                        Komitmen itu diwujudkan saat Cindra melamar Dian pada{" "}
                        <span className="font-bold">1 Desember 2024</span>,
                        sebuah momen yang menjadi tonggak awal menuju kehidupan
                        Bersama, juga sebagai bentuk keseriusan dan ikhtiar
                        menjaga cinta dalam koridor syariat. &ldquo;Sekiranya
                        ini cinta yang baik, Semoga Allah SWT. Mempersatukan
                        kita dengan sebai baiknya ikatan&rdquo;.
                      </p>

                      <p className="text-[12px] font-minnion">
                        Hingga pada{" "}
                        <span className="font-bold">21 Juni 2025</span>, mereka
                        akan resmi dipersatukan dalam ikatan pernikahan,
                        mengawali kehidupan baru sebagai pasangan suami istri.
                        Semoga Allah SWT menjadikan pernikahan ini sebagai jalan
                        menuju sakinah, mawaddah, wa rahmah.
                      </p>

                      <p className="font-minnion text-[12px] font-bold">
                        Dari organisasi, menuju ibadah. Dari kerja sama, menuju
                        surga Bersama. Aditya Karya Mahatva Yodha
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* Gift */}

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
                  <h1 className="font-britany text-[30px] text-center">
                    Hadiah Penikahan
                  </h1>

                  <p className="text-[15px] font-minnion mt-5 font-medium text-center">
                    Doa restu dan kehadiran anda di acara pernikahan kami sudah
                    cukup bagi kami. Namun jika anda ingin memberikan kado kami
                    menyediakan Amplop Digital agar lebih memudahkan anda.
                    Terima kasih.
                  </p>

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

                      <button className="bg-white rounded-full  px-2 py-0. text-gray-500 text-[14px] font-bebas-neue font-medium">
                        SALIN REKENING
                      </button>
                    </div>

                    <div className="flex justify-between font-abe">
                      <h1 className="text-[15px]">an Cindra Mustika</h1>

                      <h1 className="text-[15px]">21/06</h1>
                    </div>
                  </div>
                </div>

                <div className="mt-14">
                  <h1 className="font-britany text-[30px] text-center">
                    Harapan Penikahan
                  </h1>

                  <form className="mt-10 space-y-5">
                    <input
                      type="text"
                      id="nama"
                      placeholder="Nama"
                      className="bg-white/60 rounded-lg px-3 py-3 w-full font-wallyoz text-[15px]"
                    />

                    <textarea
                      placeholder="Sampaikan doa mu"
                      rows={4}
                      className="bg-white/60 rounded-lg px-3 py-3 w-full font-wallyoz text-[15px]"
                    />

                    <button className="font-wallyoz text-[15px] font-medium border border-black px-6 py-1 rounded-xl">
                      Send
                    </button>
                  </form>

                  <div className="mt-6 max-h-80 overflow-y-auto space-y-4">
                    <div className="bg-white/60 rounded-md p-5 space-y-2 font-newsreader">
                      <h1 className="text-[20px]  font-semibold">Katsudoto</h1>

                      <p className="text-[15px]">16 May 2025, 18:00</p>

                      <p className="text-[15px]">
                        May your marriage be filled with all the right
                        ingredients: a heap of love, a dash of humor, a touch or
                        romance and a spoonful of understanding. May your joy
                        last forever. Congratulation!🕊️
                      </p>
                    </div>

                    <div className="bg-white/60 rounded-md p-5 space-y-2 font-newsreader">
                      <h1 className="text-[20px]  font-semibold">Katsudoto</h1>

                      <p className="text-[15px]">16 May 2025, 18:00</p>

                      <p className="text-[15px]">
                        May your marriage be filled with all the right
                        ingredients: a heap of love, a dash of humor, a touch or
                        romance and a spoonful of understanding. May your joy
                        last forever. Congratulation!🕊️
                      </p>
                    </div>

                    <div className="bg-white/60 rounded-md p-5 space-y-2 font-newsreader">
                      <h1 className="text-[20px]  font-semibold">Katsudoto</h1>

                      <p className="text-[15px]">16 May 2025, 18:00</p>

                      <p className="text-[15px]">
                        May your marriage be filled with all the right
                        ingredients: a heap of love, a dash of humor, a touch or
                        romance and a spoonful of understanding. May your joy
                        last forever. Congratulation!🕊️
                      </p>
                    </div>

                    <div className="bg-white/60 rounded-md p-5 space-y-2 font-newsreader">
                      <h1 className="text-[20px]  font-semibold">Katsudoto</h1>

                      <p className="text-[15px]">16 May 2025, 18:00</p>

                      <p className="text-[15px]">
                        May your marriage be filled with all the right
                        ingredients: a heap of love, a dash of humor, a touch or
                        romance and a spoonful of understanding. May your joy
                        last forever. Congratulation!🕊️
                      </p>
                    </div>

                    <div className="bg-white/60 rounded-md p-5 space-y-2 font-newsreader">
                      <h1 className="text-[20px]  font-semibold">Katsudoto</h1>

                      <p className="text-[15px]">16 May 2025, 18:00</p>

                      <p className="text-[15px]">
                        May your marriage be filled with all the right
                        ingredients: a heap of love, a dash of humor, a touch or
                        romance and a spoonful of understanding. May your joy
                        last forever. Congratulation!🕊️
                      </p>
                    </div>

                    <div className="bg-white/60 rounded-md p-5 space-y-2 font-newsreader">
                      <h1 className="text-[20px]  font-semibold">Katsudoto</h1>

                      <p className="text-[15px]">16 May 2025, 18:00</p>

                      <p className="text-[15px]">
                        May your marriage be filled with all the right
                        ingredients: a heap of love, a dash of humor, a touch or
                        romance and a spoonful of understanding. May your joy
                        last forever. Congratulation!🕊️
                      </p>
                    </div>
                  </div>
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
          </>
        )}
      </main>
    </main>
  );
}

// Sample images data - replace with your actual image paths
const images = [
  {
    src: "/assets/images/cindra/contents/gallery-1.svg",
    alt: "Happy couple moment",
  },
  {
    src: "/assets/images/cindra/contents/gallery-2.svg",
    alt: "Professional portrait",
  },
  {
    src: "/assets/images/cindra/contents/gallery-3.svg",
    alt: "Family gathering",
  },
  {
    src: "/assets/images/cindra/contents/gallery-1.svg",
    alt: "Casual moment",
  },
  {
    src: "/assets/images/cindra/contents/gallery-2.svg",
    alt: "Group photo",
  },
  {
    src: "/assets/images/cindra/contents/gallery-3.svg",
    alt: "Portrait session",
  },
  {
    src: "/assets/images/cindra/contents/gallery-1.svg",
    alt: "Special moment",
  },
];
