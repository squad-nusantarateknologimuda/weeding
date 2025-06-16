// ** Import React
import React from "react";

// ** Import Next
import Image from "next/image";

// ** Constants
import { COLORS_NIKAHFIX } from "@/constans/colors";
import { INikahfixSection5 } from "@/types/nikahfix";
// ** Import Icons
import { FaInstagram } from "react-icons/fa";
import Link from "next/link";

export default function BridgeNikahfix({ data }: { data: INikahfixSection5 }) {
  return (
    <>
      <section className="px-6 pt-14 space-y-6 font-nikahfix">
        <h1
          className="font-nikahfix text-[24px] font-semibold"
          style={{ color: COLORS_NIKAHFIX.white }}
        >
          Bridge & Groom
        </h1>

        <div className="grid grid-cols-2 gap-4">
          {data.multi.map((item, key) => (
            <div
              key={key}
              className="space-y-4"
              style={{
                color: COLORS_NIKAHFIX.white,
              }}
            >
              <Image src={item.image} alt="bridal" width={153} height={184} />

              <div className="space-y-2">
                <h1 className="font-nikahfix text-[20px] font-semibold">
                  {item.name}
                </h1>

                <div className="space-y-3">
                  <div dangerouslySetInnerHTML={{ __html: item.text }} />

                  <Link
                    href={item.instagram}
                    target="_blank"
                    style={{ backgroundColor: COLORS_NIKAHFIX.red }}
                    className="py-1 px-3 rounded-full flex items-center gap-2 w-fit"
                  >
                    <FaInstagram />

                    <p className="text-[14px]">Instagram</p>
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="px-6 pt-14">
        <Image
          src={data.single}
          alt="bacgkround"
          width={328}
          height={200}
          className="w-full object-cover"
        />
      </section>
    </>
  );
}
