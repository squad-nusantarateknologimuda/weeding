"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import React from "react";

import { BASE_URL_CREAM_FLORAL } from "@/constans/base";

/**
 * Animated Cream Floral side ornament with entrance slide and continuous left-right sway.
 */
export default function SwayingFlower({
  side,
  className,
  delay = 0,
}: {
  side: "left" | "right";
  className: string;
  delay?: number;
}) {
  const isRight = side === "right";

  return (
    <motion.div
      initial={{ opacity: 0, x: isRight ? 40 : -40 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.9, delay, ease: "easeOut" }}
      className={`pointer-events-none absolute z-[999] ${className}`}
    >
      <motion.div
        animate={{
          x: isRight ? [0, -10, 0, 8, 0] : [0, 10, 0, -8, 0],
          rotate: isRight ? [0, -4, 0, 3, 0] : [0, 4, 0, -3, 0],
        }}
        transition={{
          duration: isRight ? 6 : 6.5,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        style={{ transformOrigin: isRight ? "right center" : "left center" }}
      >
        <Image
          src={`${BASE_URL_CREAM_FLORAL}/contents/flower-${side}.svg`}
          alt="flower"
          width={190}
          height={369}
          className="h-[369px] w-auto"
        />
      </motion.div>
    </motion.div>
  );
}
