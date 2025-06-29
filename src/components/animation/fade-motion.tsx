"use client";

import { motion, useInView } from "framer-motion";
import { ReactNode, useRef } from "react";

interface FadeProps {
  children: ReactNode;
  className?: string;
  duration?: number;
  delay?: number;
  enableBlur?: boolean;
}

export default function FadeMotion({
  children,
  className,
  duration = 0.5,
  delay = 0,
  enableBlur = false,
}: FadeProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  return (
    <motion.div
      ref={ref}
      initial={{
        opacity: 0,
        filter: enableBlur ? `blur(5px)` : "none",
      }}
      animate={
        isInView
          ? { opacity: 1, filter: "none" }
          : {
              opacity: 0,
              filter: enableBlur ? `blur(5px)` : "none",
            }
      }
      exit={{
        opacity: 0,
        filter: enableBlur ? `blur(5px)` : "none",
      }}
      transition={{
        duration: duration,
        delay: delay,
        ease: "easeOut",
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
